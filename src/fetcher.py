"""Multi-source resilient market & official ETF share data fetcher.

Data sources (zero API-key required):
1. Tencent Quote (`qt.gtimg.cn`) — real-time / EOD price, volume, exact turnover (亿元),
   turnover rate (%), market cap (亿元), and implied live ETF shares (亿份).
2. Tencent / Sina Daily K-Line (`web.ifzq.gtimg.cn` / `money.finance.sina.com.cn`) —
   unadjusted daily OHLCV history (35 trading days) for 5D/20D analytics.
3. Shanghai Stock Exchange (`query.sse.com.cn`) — official daily ETF total shares (万份 -> 亿份)
   across historical trading dates.
4. Shenzhen Stock Exchange (`www.szse.cn`) — official daily SZSE ETF scale (`dqgm` 万份 -> 亿份),
   with HTTP/1.1 curl fallback and Tencent market-cap implied share cross-validation.
5. Eastmoney Fund F10 (`fundf10.eastmoney.com`) — latest semi-annual/annual institutional
   holder ratio (`机构持有比例`) cached locally for holding calibration.
"""

from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
import json
import logging
from pathlib import Path
import re
import subprocess
import urllib.parse
import urllib.request
from typing import Any

logger = logging.getLogger(__name__)

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
)


def _http_get(url: str, headers: dict[str, str] | None = None, timeout: float = 8.0, encoding: str = "utf-8") -> str:
    hdrs = {"User-Agent": USER_AGENT}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read()
        return raw.decode(encoding, errors="ignore")


def fetch_batch_quotes(etfs: list[dict[str, Any]]) -> dict[str, dict[str, Any]]:
    """Fetch real-time / EOD snapshot quotes for all ETFs in one batch call."""
    symbols = [f"{e['exchange']}{e['code']}" for e in etfs]
    url = f"https://qt.gtimg.cn/q={','.join(symbols)}"
    result: dict[str, dict[str, Any]] = {}
    try:
        text = _http_get(url, timeout=8.0, encoding="gbk")
    except Exception as exc:
        logger.warning("Tencent batch quote failed: %s", exc)
        return result

    for line in text.strip().split(";"):
        line = line.strip()
        if not line or "~" not in line:
            continue
        parts = line.split("~")
        if len(parts) < 46:
            continue
        code = parts[2].strip()
        try:
            price = float(parts[3] or 0)
            prev_close = float(parts[4] or 0)
            open_px = float(parts[5] or 0)
            vol_lots = float(parts[36] or 0)        # 手 (100 shares)
            amount_wan = float(parts[37] or 0)      # 万元
            turnover_pct = float(parts[38] or 0)    # 换手率 %
            high_px = float(parts[33] or price)
            low_px = float(parts[34] or price)
            chg_pct = float(parts[32] or 0)
            mcap_yi = float(parts[45] or parts[44] or 0)  # 总市值 (亿元)
            ts_raw = parts[30].strip()              # YYYYMMDDHHMMSS
            trade_date = (
                f"{ts_raw[:4]}-{ts_raw[4:6]}-{ts_raw[6:8]}"
                if len(ts_raw) >= 8
                else ""
            )
            amount_yi = amount_wan / 10000.0
            implied_shares_yi = (mcap_yi / price) if (price > 0 and mcap_yi > 0) else 0.0
            vwap = (amount_wan * 10000.0) / (vol_lots * 100.0) if vol_lots > 0 else price
            if vwap <= 0 or abs(vwap - price) / max(price, 0.01) > 0.15:
                vwap = price

            result[code] = {
                "code": code,
                "quote_name": parts[1].strip(),
                "trade_date": trade_date,
                "timestamp": ts_raw,
                "price": round(price, 4),
                "prev_close": round(prev_close, 4),
                "open": round(open_px, 4),
                "high": round(high_px, 4),
                "low": round(low_px, 4),
                "vwap": round(vwap, 4),
                "change_pct": round(chg_pct, 2),
                "volume_wan_lots": round(vol_lots / 10000.0, 2),  # 万手
                "amount_yi": round(amount_yi, 2),                 # 成交额 (亿元)
                "turnover_pct": round(turnover_pct, 2),
                "mcap_yi": round(mcap_yi, 2),
                "implied_shares_yi": round(implied_shares_yi, 2),
            }
        except (ValueError, IndexError) as exc:
            logger.debug("Parse quote failed for %s: %s", code, exc)
    return result


def fetch_single_kline(exchange: str, code: str, days: int = 35) -> list[dict[str, Any]]:
    """Fetch unadjusted daily K-lines for an ETF (Tencent primary, Sina fallback)."""
    symbol = f"{exchange}{code}"
    url = f"https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param={symbol},day,,,{days},"
    bars: list[dict[str, Any]] = []
    try:
        raw = _http_get(url, timeout=8.0)
        payload = json.loads(raw)
        sym_data = (payload.get("data") or {}).get(symbol) or {}
        rows = sym_data.get("day") or sym_data.get("qfqday") or []
        for row in rows:
            if len(row) < 6:
                continue
            dt = str(row[0])
            o, c, h, l, vol_lots = (
                float(row[1]),
                float(row[2]),
                float(row[3]),
                float(row[4]),
                float(row[5]),
            )
            typ_px = (o + c + h + l) / 4.0
            est_amt_yi = (vol_lots * 100.0 * typ_px) / 1e8
            bars.append(
                {
                    "date": dt,
                    "open": round(o, 4),
                    "close": round(c, 4),
                    "high": round(h, 4),
                    "low": round(l, 4),
                    "vol_lots": round(vol_lots, 2),
                    "amount_yi": round(est_amt_yi, 2),
                }
            )
        if bars:
            return bars
    except Exception as exc:
        logger.debug("Tencent kline failed for %s: %s", symbol, exc)

    # Fallback: Sina KLine API
    sina_url = (
        "https://money.finance.sina.com.cn/quotes_service/api/json_v2.php/"
        f"CN_MarketData.getKLineData?symbol={symbol}&scale=240&ma=no&datalen={days}"
    )
    try:
        raw = _http_get(sina_url, timeout=8.0)
        rows = json.loads(raw)
        for row in rows:
            o = float(row["open"])
            c = float(row["close"])
            h = float(row["high"])
            l = float(row["low"])
            vol_shares = float(row["volume"])
            typ_px = (o + c + h + l) / 4.0
            bars.append(
                {
                    "date": str(row["day"]),
                    "open": round(o, 4),
                    "close": round(c, 4),
                    "high": round(h, 4),
                    "low": round(l, 4),
                    "vol_lots": round(vol_shares / 100.0, 2),
                    "amount_yi": round((vol_shares * typ_px) / 1e8, 2),
                }
            )
    except Exception as exc:
        logger.warning("Both Tencent and Sina kline failed for %s: %s", symbol, exc)
    return bars


def fetch_all_klines(etfs: list[dict[str, Any]], days: int = 35) -> dict[str, list[dict[str, Any]]]:
    """Fetch K-lines concurrently for all ETFs."""
    klines: dict[str, list[dict[str, Any]]] = {}
    with ThreadPoolExecutor(max_workers=8) as pool:
        fut_map = {
            pool.submit(fetch_single_kline, e["exchange"], e["code"], days): e["code"]
            for e in etfs
        }
        for fut in as_completed(fut_map):
            code = fut_map[fut]
            try:
                klines[code] = fut.result()
            except Exception as exc:
                logger.warning("Kline worker error for %s: %s", code, exc)
                klines[code] = []
    return klines


def fetch_sse_shares_for_date(stat_date: str, target_codes: set[str]) -> dict[str, float]:
    """Fetch official SSE ETF total shares (in 亿份) for a specific YYYY-MM-DD."""
    url = (
        "https://query.sse.com.cn/commonQuery.do?"
        f"sqlId=COMMON_SSE_ZQPZ_ETFZL_XXPL_ETFGM_SEARCH_L&STAT_DATE={urllib.parse.quote(stat_date)}"
    )
    out: dict[str, float] = {}
    try:
        raw = _http_get(
            url,
            headers={"Referer": "https://www.sse.com.cn/"},
            timeout=8.0,
        )
        payload = json.loads(raw)
        for row in payload.get("result") or []:
            code = str(row.get("SEC_CODE") or "").strip()
            if code in target_codes:
                tot_vol_wan = float(str(row.get("TOT_VOL") or "0").replace(",", ""))
                if tot_vol_wan > 0:
                    out[code] = round(tot_vol_wan / 10000.0, 4)  # 万份 -> 亿份
    except Exception as exc:
        logger.debug("SSE share fetch failed on %s: %s", stat_date, exc)
    return out


def _fetch_one_szse_share(code: str) -> tuple[str, float]:
    url = (
        "https://www.szse.cn/api/report/ShowReport/data?"
        f"SHOWTYPE=JSON&CATALOGID=1945&TABKEY=tab1&txtQueryKeyAndJC={urllib.parse.quote(code)}"
    )
    raw = ""
    try:
        proc = subprocess.run(
            [
                "curl",
                "-s",
                "--http1.1",
                "--max-time",
                "6",
                "-H",
                f"User-Agent: {USER_AGENT}",
                "-H",
                "Referer: https://www.szse.cn/",
                url,
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        raw = proc.stdout.strip()
    except Exception:
        raw = ""

    if not raw:
        try:
            raw = _http_get(url, headers={"Referer": "https://www.szse.cn/"}, timeout=6.0)
        except Exception:
            return "", 0.0

    try:
        payload = json.loads(raw)
        if not payload or not isinstance(payload, list):
            return "", 0.0
        meta = payload[0].get("metadata") or {}
        r_date = str(meta.get("subname") or "").strip()
        for row in payload[0].get("data") or []:
            m = re.search(r"<u>(\d{6})</u>", str(row.get("sys_key") or ""))
            if m and m.group(1) == code:
                dqgm_wan = float(str(row.get("dqgm") or "0").replace(",", ""))
                if dqgm_wan > 0:
                    return r_date, round(dqgm_wan / 10000.0, 4)
    except Exception as exc:
        logger.debug("SZSE code %s parse error: %s", code, exc)
    return "", 0.0


def fetch_szse_latest_shares(target_codes: set[str]) -> tuple[str, dict[str, float]]:
    """Fetch official SZSE latest ETF total shares (in 亿份) via CATALOGID=1945 & txtQueryKeyAndJC."""
    out: dict[str, float] = {}
    report_date = ""
    with ThreadPoolExecutor(max_workers=6) as pool:
        fut_map = {pool.submit(_fetch_one_szse_share, c): c for c in target_codes}
        for fut in as_completed(fut_map):
            code = fut_map[fut]
            dt, sh_yi = fut.result()
            if sh_yi > 0:
                out[code] = sh_yi
                if dt:
                    report_date = dt
    return report_date, out


def fetch_inst_holder_ratio(code: str) -> dict[str, Any] | None:
    """Fetch latest semi-annual/annual institutional holder ratio from Eastmoney F10."""
    url = f"https://fundf10.eastmoney.com/FundArchivesDatas.aspx?type=cyrjg&code={code}"
    try:
        raw = _http_get(
            url,
            headers={"Referer": "https://fundf10.eastmoney.com/"},
            timeout=5.0,
        )
        m = re.search(
            r"<tbody><tr><td>(\d{4}-\d{2}-\d{2})</td><td[^>]*>([0-9.]+)%</td>"
            r"<td[^>]*>([0-9.]+)%</td><td[^>]*>([0-9.]+)%</td><td[^>]*>([0-9.,]+)</td>",
            raw,
        )
        if m:
            return {
                "report_date": m.group(1),
                "inst_ratio": round(float(m.group(2)) / 100.0, 4),
                "retail_ratio": round(float(m.group(3)) / 100.0, 4),
                "total_shares_yi": float(m.group(5).replace(",", "")),
            }
    except Exception:
        return None
    return None


def sync_share_history(
    etfs: list[dict[str, Any]],
    klines: dict[str, list[dict[str, Any]]],
    quotes: dict[str, dict[str, Any]],
    history_path: Path,
    backfill_days: int = 22,
) -> dict[str, Any]:
    """Load, backfill, and persist daily ETF share history (`shares_history.json`).

    Structure of `shares_history.json`:
    {
      "updated_at": "YYYY-MM-DD HH:MM:SS",
      "inst_structure": { "510300": {...} },
      "shares": {
        "510300": { "2026-12-23": 670.6939, ... }
      }
    }
    """
    if history_path.exists():
        try:
            store = json.loads(history_path.read_text(encoding="utf-8"))
        except Exception:
            store = {}
    else:
        store = {}

    shares_db: dict[str, dict[str, float]] = store.setdefault("shares", {})
    inst_db: dict[str, dict[str, Any]] = store.setdefault("inst_structure", {})

    for e in etfs:
        shares_db.setdefault(e["code"], {})

    # Collect trading dates from a representative flagship ETF K-line
    sample_bars = klines.get("510300") or next((v for v in klines.values() if v), [])
    recent_dates = [b["date"] for b in sample_bars[-backfill_days:]]

    # 1. Backfill missing SSE trading dates concurrently from SSE official endpoint
    sse_codes = {e["code"] for e in etfs if e["exchange"] == "sh"}
    dates_to_query = [
        dt
        for dt in recent_dates
        if any(dt not in shares_db.get(c, {}) for c in sse_codes)
    ]
    if dates_to_query:
        with ThreadPoolExecutor(max_workers=6) as pool:
            fut_map = {
                pool.submit(fetch_sse_shares_for_date, dt, sse_codes): dt
                for dt in dates_to_query
            }
            for fut in as_completed(fut_map):
                dt = fut_map[fut]
                day_map = fut.result()
                for code, sh_yi in day_map.items():
                    shares_db.setdefault(code, {})[dt] = sh_yi

    # 2. Fetch SZSE official latest shares.
    # Exchange convention note: SZSE CATALOGID=1945 `subname = T` denotes T-day morning
    # opening scale, i.e. post-settlement shares at the close of trading day T-1.
    szse_codes = {e["code"] for e in etfs if e["exchange"] == "sz"}
    szse_date, szse_latest = fetch_szse_latest_shares(szse_codes)
    if szse_date and szse_latest:
        settled_date = szse_date
        if recent_dates and len(recent_dates) >= 2 and szse_date >= recent_dates[-1]:
            # Map T-day opening scale to T-1 post-close settled date (matching SSE STAT_DATE)
            idx = recent_dates.index(szse_date) if szse_date in recent_dates else len(recent_dates) - 1
            if idx >= 1:
                settled_date = recent_dates[idx - 1]
        for code, sh_yi in szse_latest.items():
            shares_db.setdefault(code, {})[settled_date] = sh_yi

    # 3. Only fall back to quote implied shares if an ETF has NO official exchange share history at all
    # (During daytime before ChinaClear evening settlement, quote mcap uses T-1 settled shares).
    for e in etfs:
        code = e["code"]
        if shares_db.get(code):
            continue
        q = quotes.get(code)
        if not q:
            continue
        q_date = q.get("trade_date") or (recent_dates[-1] if recent_dates else "")
        imp_sh = q.get("implied_shares_yi") or 0.0
        if q_date and imp_sh > 0:
            shares_db.setdefault(code, {})[q_date] = round(imp_sh, 4)

    # 4. Refresh institutional holder structure if missing
    missing_inst = [e["code"] for e in etfs if e["code"] not in inst_db]
    if missing_inst:
        with ThreadPoolExecutor(max_workers=4) as pool:
            fut_map = {pool.submit(fetch_inst_holder_ratio, c): c for c in missing_inst}
            for fut in as_completed(fut_map):
                c = fut_map[fut]
                info = fut.result()
                if info:
                    inst_db[c] = info

    # Sort date keys and prune to last 120 trading days to keep repo lightweight
    for code in list(shares_db.keys()):
        ordered = dict(sorted(shares_db[code].items())[-120:])
        shares_db[code] = ordered

    history_path.parent.mkdir(parents=True, exist_ok=True)
    history_path.write_text(
        json.dumps(store, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return store
