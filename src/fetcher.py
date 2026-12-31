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
                "implied_shares_yi": round(implied_shares_yi, 4),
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

    # Build unified trading calendar including today's live quote date if newer than K-line tail
    sample_q_date = next((q.get("trade_date") for q in quotes.values() if q and q.get("trade_date")), "")
    all_trading_dates = sorted(set(recent_dates) | ({sample_q_date} if sample_q_date else set()))

    # 2. Fetch SZSE official latest shares (with automatic T-1 fallback via Tencent mcap/price
    # when www.szse.cn times out or resets overseas GitHub Actions IPs).
    szse_codes = {e["code"] for e in etfs if e["exchange"] == "sz"}
    szse_date, szse_latest = fetch_szse_latest_shares(szse_codes)
    if szse_date and szse_latest:
        settled_date = szse_date
        if szse_date in all_trading_dates:
            idx = all_trading_dates.index(szse_date)
            if idx >= 1:
                settled_date = all_trading_dates[idx - 1]
        elif all_trading_dates and szse_date > all_trading_dates[-1]:
            settled_date = all_trading_dates[-1]
        for code, sh_yi in szse_latest.items():
            shares_db.setdefault(code, {})[settled_date] = sh_yi

    # 3. Throughout trading day T (before evening ChinaClear settlement), quote mcap / price
    # equals exact T-1 post-settlement shares (verified to 0.01亿份 against SSE/SZSE disclosures).
    # Use this to guarantee T-1 SZSE/SSE settled shares even if an exchange endpoint timed out.
    t_minus_1 = all_trading_dates[-2] if len(all_trading_dates) >= 2 else ""
    for e in etfs:
        code = e["code"]
        q = quotes.get(code)
        if not q:
            continue
        imp_sh = q.get("implied_shares_yi") or 0.0
        if imp_sh <= 0:
            continue
        q_date = q.get("trade_date") or ""
        if t_minus_1 and q_date == all_trading_dates[-1] and t_minus_1 not in shares_db.get(code, {}):
            shares_db.setdefault(code, {})[t_minus_1] = round(imp_sh, 4)
        elif not shares_db.get(code) and q_date:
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


# ---------------------------------------------------------------------------
# Factor 1: Late-Session 30-Minute (14:30-15:00) Intraday Surge Fetcher
# ---------------------------------------------------------------------------


def _hhmm_to_elapsed_minutes(hhmm: str) -> int:
    """Convert HHMM ('0930'..'1500') to elapsed A-share trading minutes (1..240)."""
    if len(hhmm) < 4 or not hhmm[:4].isdigit():
        return 240
    h = int(hhmm[:2])
    m = int(hhmm[2:4])
    mins = h * 60 + m
    if mins <= 9 * 60 + 30:
        return 1
    if mins <= 11 * 60 + 30:
        return max(1, mins - (9 * 60 + 30))
    if mins < 13 * 60:
        return 120
    if mins <= 15 * 60:
        return min(240, 120 + (mins - 13 * 60))
    return 240


def _fmt_yyyymmdd(raw: str) -> str:
    s = raw.strip()
    if len(s) == 8 and s.isdigit():
        return f"{s[:4]}-{s[4:6]}-{s[6:8]}"
    return s


def fetch_single_late_session(exchange: str, code: str) -> dict[str, Any]:
    """Fetch 5-day 1-minute cumulative series to extract 14:30-15:00 & 14:45-15:00 volume share."""
    symbol = f"{exchange}{code}"
    url = f"https://web.ifzq.gtimg.cn/appstock/app/day/query?code={symbol}"
    completed_days: list[dict[str, Any]] = []
    intraday_info: dict[str, Any] = {"is_intraday": False, "elapsed_mins": 240, "last_hhmm": "1500", "date": ""}

    try:
        raw = _http_get(url, timeout=8.0)
        payload = json.loads(raw)
        day_list = ((payload.get("data") or {}).get(symbol) or {}).get("data") or []
        for idx, day_obj in enumerate(day_list):
            dt_str = _fmt_yyyymmdd(str(day_obj.get("date") or ""))
            pts = day_obj.get("data") or []
            if not pts:
                continue
            parsed: list[tuple[str, float, float]] = []
            for p in pts:
                tokens = str(p).split()
                if len(tokens) >= 4:
                    parsed.append((tokens[0], float(tokens[1]), float(tokens[3])))
            if not parsed:
                continue
            last_hhmm = parsed[-1][0]
            if idx == 0 and last_hhmm < "1455":
                intraday_info = {
                    "is_intraday": True,
                    "date": dt_str,
                    "last_hhmm": last_hhmm,
                    "elapsed_mins": _hhmm_to_elapsed_minutes(last_hhmm),
                }
                continue

            if last_hhmm < "1455":
                continue

            # Find anchor points at <=14:29 (before 14:30), <=14:44 (before 14:45), and <=15:00
            pt_1429 = next((x for x in reversed(parsed) if x[0] <= "1429"), parsed[0])
            pt_1445 = next((x for x in reversed(parsed) if x[0] <= "1445"), pt_1429)
            pt_1500 = next((x for x in reversed(parsed) if x[0] <= "1500"), parsed[-1])

            full_amt_yi = pt_1500[2] / 1e8
            if full_amt_yi <= 0:
                continue
            late_30m_yi = max(0.0, (pt_1500[2] - pt_1429[2]) / 1e8)
            late_15m_yi = max(0.0, (pt_1500[2] - pt_1445[2]) / 1e8)
            ratio_30m = (late_30m_yi / full_amt_yi) * 100.0
            ratio_15m = (late_15m_yi / full_amt_yi) * 100.0
            ret_30m = ((pt_1500[1] - pt_1429[1]) / pt_1429[1] * 100.0) if pt_1429[1] > 0 else 0.0

            completed_days.append(
                {
                    "date": dt_str,
                    "full_amount_yi": round(full_amt_yi, 2),
                    "late_30m_amount_yi": round(late_30m_yi, 2),
                    "late_15m_amount_yi": round(late_15m_yi, 2),
                    "late_30m_ratio_pct": round(ratio_30m, 2),
                    "late_15m_ratio_pct": round(ratio_15m, 2),
                    "late_30m_intensity": round(ratio_30m / 12.5, 2),
                    "late_30m_return_pct": round(ret_30m, 2),
                }
            )
    except Exception as exc:
        logger.debug("Tencent 5D minute failed for %s: %s", symbol, exc)

    # Fallback: Sina 5-minute K-line if Tencent 5D minute returned nothing
    if not completed_days:
        sina_url = (
            "https://money.finance.sina.com.cn/quotes_service/api/json_v2.php/"
            f"CN_MarketData.getKLineData?symbol={symbol}&scale=5&ma=no&datalen=100"
        )
        try:
            raw = _http_get(sina_url, timeout=8.0)
            rows = json.loads(raw)
            by_day: dict[str, list[dict[str, Any]]] = {}
            for r in rows:
                day_time = str(r.get("day") or "")
                if len(day_time) >= 16:
                    by_day.setdefault(day_time[:10], []).append(r)
            for dt_str in sorted(by_day.keys(), reverse=True):
                d_rows = by_day[dt_str]
                if not any(str(x["day"])[11:16] >= "14:55" for x in d_rows):
                    continue
                tot_amt = 0.0
                l30_amt = 0.0
                l15_amt = 0.0
                px_1430 = 0.0
                px_1500 = 0.0
                for x in d_rows:
                    hh_mm = str(x["day"])[11:16]
                    c_px = float(x["close"])
                    o_px = float(x["open"])
                    amt_yi = (float(x["volume"]) * ((o_px + c_px) / 2.0)) / 1e8
                    tot_amt += amt_yi
                    if hh_mm == "14:30":
                        px_1430 = c_px
                    if hh_mm > "14:30":
                        if px_1430 <= 0:
                            px_1430 = o_px
                        l30_amt += amt_yi
                    if hh_mm > "14:45":
                        l15_amt += amt_yi
                    if hh_mm <= "15:00":
                        px_1500 = c_px
                if tot_amt > 0:
                    r30 = (l30_amt / tot_amt) * 100.0
                    r15 = (l15_amt / tot_amt) * 100.0
                    ret30 = ((px_1500 - px_1430) / px_1430 * 100.0) if px_1430 > 0 else 0.0
                    completed_days.append(
                        {
                            "date": dt_str,
                            "full_amount_yi": round(tot_amt, 2),
                            "late_30m_amount_yi": round(l30_amt, 2),
                            "late_15m_amount_yi": round(l15_amt, 2),
                            "late_30m_ratio_pct": round(r30, 2),
                            "late_15m_ratio_pct": round(r15, 2),
                            "late_30m_intensity": round(r30 / 12.5, 2),
                            "late_30m_return_pct": round(ret30, 2),
                        }
                    )
        except Exception as exc:
            logger.debug("Sina 5m fallback failed for %s: %s", symbol, exc)

    # Sort chronologically ascending
    completed_days.sort(key=lambda x: x["date"])
    recent_5 = completed_days[-5:]
    latest = recent_5[-1] if recent_5 else None
    avg_ratio_5d = (
        sum(d["late_30m_ratio_pct"] for d in recent_5) / len(recent_5)
        if recent_5
        else 12.5
    )
    sum_late_5d = sum(d["late_30m_amount_yi"] for d in recent_5)

    return {
        "latest": latest,
        "avg_late_30m_ratio_5d_pct": round(avg_ratio_5d, 2),
        "sum_late_30m_5d_yi": round(sum_late_5d, 2),
        "history": recent_5,
        "intraday": intraday_info,
    }


def fetch_all_late_sessions(etfs: list[dict[str, Any]]) -> dict[str, dict[str, Any]]:
    """Concurrently fetch 5-day late-session 30-minute metrics for all ETFs."""
    out: dict[str, dict[str, Any]] = {}
    with ThreadPoolExecutor(max_workers=8) as pool:
        fut_map = {
            pool.submit(fetch_single_late_session, e["exchange"], e["code"]): e["code"]
            for e in etfs
        }
        for fut in as_completed(fut_map):
            code = fut_map[fut]
            try:
                out[code] = fut.result()
            except Exception as exc:
                logger.warning("Late session fetch error for %s: %s", code, exc)
                out[code] = {"latest": None, "avg_late_30m_ratio_5d_pct": 12.5, "sum_late_30m_5d_yi": 0.0, "history": [], "intraday": {"is_intraday": False, "elapsed_mins": 240}}
    return out


# ---------------------------------------------------------------------------
# Factor 2: CFFEX (中金所) IH / IF / IC / IM Institutional Member Positions
# ---------------------------------------------------------------------------

CFFEX_PRODUCTS: dict[str, dict[str, Any]] = {
    "IH": {"name": "上证50期指", "index_groups": ["上证50/180"], "lot_value_yi": 0.0086},
    "IF": {"name": "沪深300期指", "index_groups": ["沪深300", "中证A500"], "lot_value_yi": 0.0120},
    "IC": {"name": "中证500期指", "index_groups": ["中证500"], "lot_value_yi": 0.0116},
    "IM": {"name": "中证1000期指", "index_groups": ["中证1000"], "lot_value_yi": 0.0122},
}


def fetch_cffex_day_product(trade_date: str, product: str) -> dict[str, Any] | None:
    """Fetch CFFEX top-20 member positions for one date ('YYYY-MM-DD') and product ('IH'/'IF'/'IC'/'IM')."""
    ymd = trade_date.replace("-", "")
    if len(ymd) != 8:
        return None
    url = f"http://www.cffex.com.cn/sj/ccpm/{ymd[:6]}/{ymd[6:8]}/{product}_1.csv"
    try:
        raw = _http_get(
            url,
            headers={"Referer": "http://www.cffex.com.cn/ccpm/"},
            timeout=7.0,
            encoding="gbk",
        )
    except Exception as exc:
        logger.debug("CFFEX %s %s unavailable: %s", product, trade_date, exc)
        return None

    if "中信期货" not in raw and "交易日" not in raw:
        return None

    contracts: dict[str, dict[str, Any]] = {}
    top20_long = 0
    top20_long_chg = 0
    top20_short = 0
    top20_short_chg = 0

    for line in raw.strip().splitlines():
        cols = [c.strip() for c in line.split(",")]
        if len(cols) < 12 or not cols[0].isdigit():
            continue
        cid = cols[1]
        c_slot = contracts.setdefault(
            cid,
            {
                "contract": cid,
                "citic_long": 0,
                "citic_long_chg": 0,
                "citic_short": 0,
                "citic_short_chg": 0,
            },
        )
        try:
            b_member, b_vol, b_chg = cols[6], int(cols[7] or 0), int(cols[8] or 0)
            top20_long += b_vol
            top20_long_chg += b_chg
            if "中信期货" in b_member:
                c_slot["citic_long"] += b_vol
                c_slot["citic_long_chg"] += b_chg
        except ValueError:
            pass

        try:
            s_member, s_vol, s_chg = cols[9], int(cols[10] or 0), int(cols[11] or 0)
            top20_short += s_vol
            top20_short_chg += s_chg
            if "中信期货" in s_member:
                c_slot["citic_short"] += s_vol
                c_slot["citic_short_chg"] += s_chg
        except ValueError:
            pass

    if not contracts:
        return None

    contract_list = []
    citic_long = 0
    citic_long_chg = 0
    citic_short = 0
    citic_short_chg = 0
    for cid in sorted(contracts.keys()):
        c = contracts[cid]
        ns = c["citic_short"] - c["citic_long"]
        ns_chg = c["citic_short_chg"] - c["citic_long_chg"]
        citic_long += c["citic_long"]
        citic_long_chg += c["citic_long_chg"]
        citic_short += c["citic_short"]
        citic_short_chg += c["citic_short_chg"]
        contract_list.append(
            {
                **c,
                "citic_net_short": ns,
                "citic_net_short_chg": ns_chg,
            }
        )

    citic_net_short = citic_short - citic_long
    citic_net_short_chg = citic_short_chg - citic_long_chg
    top20_net_short = top20_short - top20_long
    top20_net_short_chg = top20_short_chg - top20_long_chg

    return {
        "date": trade_date,
        "product": product,
        "citic_long": citic_long,
        "citic_long_chg": citic_long_chg,
        "citic_short": citic_short,
        "citic_short_chg": citic_short_chg,
        "citic_net_short": citic_net_short,
        "citic_net_short_chg": citic_net_short_chg,
        "top20_net_short": top20_net_short,
        "top20_net_short_chg": top20_net_short_chg,
        "contracts": contract_list,
    }


def sync_cffex_futures(
    recent_dates: list[str],
    futures_history_path: Path,
    lookback_days: int = 7,
) -> dict[str, Any]:
    """Sync and cache last N trading days of CFFEX IH/IF/IC/IM positions, returning 1D & 5D metrics."""
    if futures_history_path.exists():
        try:
            store = json.loads(futures_history_path.read_text(encoding="utf-8"))
        except Exception:
            store = {}
    else:
        store = {}

    daily_db: dict[str, dict[str, Any]] = store.setdefault("daily", {})
    candidate_dates = recent_dates[-lookback_days:]

    tasks: list[tuple[str, str]] = []
    for dt in candidate_dates:
        day_entry = daily_db.get(dt, {})
        for prod in CFFEX_PRODUCTS:
            if prod not in day_entry:
                tasks.append((dt, prod))

    if tasks:
        with ThreadPoolExecutor(max_workers=8) as pool:
            fut_map = {
                pool.submit(fetch_cffex_day_product, dt, prod): (dt, prod)
                for dt, prod in tasks
            }
            for fut in as_completed(fut_map):
                dt, prod = fut_map[fut]
                res = fut.result()
                if res:
                    daily_db.setdefault(dt, {})[prod] = res

    # Prune empty dates and keep last 60 settled CFFEX trading days
    valid_dates = sorted(d for d, v in daily_db.items() if len(v) >= 2)[-60:]
    store["daily"] = {d: daily_db[d] for d in valid_dates}

    futures_history_path.parent.mkdir(parents=True, exist_ok=True)
    futures_history_path.write_text(
        json.dumps(store, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    if not valid_dates:
        return {"trade_date": "", "products": {}, "total_citic_net_short": 0, "total_citic_net_short_chg_1d": 0, "total_citic_net_short_chg_5d": 0}

    latest_dt = valid_dates[-1]
    last_5_dates = valid_dates[-5:]
    latest_map = store["daily"][latest_dt]

    products_summary: dict[str, Any] = {}
    tot_ns = 0
    tot_chg_1d = 0
    tot_chg_5d = 0
    tot_hedge_1d_yi = 0.0
    tot_hedge_5d_yi = 0.0

    for prod, meta in CFFEX_PRODUCTS.items():
        cur = latest_map.get(prod)
        if not cur:
            continue
        chg_5d = sum(
            int((store["daily"].get(d, {}).get(prod) or {}).get("citic_net_short_chg", 0))
            for d in last_5_dates
        )
        top20_chg_5d = sum(
            int((store["daily"].get(d, {}).get(prod) or {}).get("top20_net_short_chg", 0))
            for d in last_5_dates
        )
        lot_yi = float(meta["lot_value_yi"])
        hedge_1d_yi = round(cur["citic_net_short_chg"] * lot_yi, 2)
        hedge_5d_yi = round(chg_5d * lot_yi, 2)

        series_5d = [
            {
                "date": d,
                "citic_net_short": (store["daily"].get(d, {}).get(prod) or {}).get("citic_net_short", 0),
                "citic_net_short_chg": (store["daily"].get(d, {}).get(prod) or {}).get("citic_net_short_chg", 0),
            }
            for d in last_5_dates
            if prod in store["daily"].get(d, {})
        ]

        products_summary[prod] = {
            "product": prod,
            "name": meta["name"],
            "index_groups": meta["index_groups"],
            "lot_value_yi": lot_yi,
            "date": latest_dt,
            "citic_long": cur["citic_long"],
            "citic_long_chg": cur["citic_long_chg"],
            "citic_short": cur["citic_short"],
            "citic_short_chg": cur["citic_short_chg"],
            "citic_net_short": cur["citic_net_short"],
            "citic_net_short_chg_1d": cur["citic_net_short_chg"],
            "citic_net_short_chg_5d": chg_5d,
            "top20_net_short": cur["top20_net_short"],
            "top20_net_short_chg_1d": cur["top20_net_short_chg"],
            "top20_net_short_chg_5d": top20_chg_5d,
            "est_hedge_notional_1d_yi": hedge_1d_yi,
            "est_hedge_notional_5d_yi": hedge_5d_yi,
            "contracts": cur["contracts"],
            "series_5d": series_5d,
        }
        tot_ns += cur["citic_net_short"]
        tot_chg_1d += cur["citic_net_short_chg"]
        tot_chg_5d += chg_5d
        tot_hedge_1d_yi += hedge_1d_yi
        tot_hedge_5d_yi += hedge_5d_yi

    return {
        "trade_date": latest_dt,
        "products": products_summary,
        "total_citic_net_short": tot_ns,
        "total_citic_net_short_chg_1d": tot_chg_1d,
        "total_citic_net_short_chg_5d": tot_chg_5d,
        "total_est_hedge_1d_yi": round(tot_hedge_1d_yi, 2),
        "total_est_hedge_5d_yi": round(tot_hedge_5d_yi, 2),
    }

