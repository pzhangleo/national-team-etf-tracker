"""Core 5-day analytics & National Team holding estimation engine with dual auxiliary factors:
1. Late-Session 30-Minute (14:30-15:00) & 15-Minute Volume Concentration Factor
2. CFFEX Index Futures (IH / IF / IC / IM) CITIC Seat Hedging & Arbitrage Purity Filter
"""

from __future__ import annotations

from typing import Any


INDEX_TO_FUTURES: dict[str, tuple[str, float]] = {
    "上证50/180": ("IH", 1.0),
    "沪深300": ("IF", 1.0),
    "中证A500": ("IF", 0.7),
    "中证500": ("IC", 1.0),
    "中证1000": ("IM", 1.0),
    "创业板": ("IM", 0.35),
    "科创50": ("IM", 0.35),
}


def _safe_pct(num: float, den: float) -> float:
    if abs(den) < 1e-9:
        return 0.0
    return (num / den) * 100.0


def analyze_etf(
    etf_cfg: dict[str, Any],
    quote: dict[str, Any] | None,
    bars: list[dict[str, Any]],
    share_series: dict[str, float],
    inst_info: dict[str, Any] | None = None,
    late_info: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Compute volume, 5-day changes, late-30m pulse, share flows, and National Team holdings."""
    code = etf_cfg["code"]
    merged_bars = [dict(b) for b in bars]
    if quote and quote.get("price", 0) > 0:
        q_date = quote.get("trade_date") or (merged_bars[-1]["date"] if merged_bars else "")
        q_bar = {
            "date": q_date,
            "open": quote["open"] or quote["price"],
            "close": quote["price"],
            "high": quote["high"] or quote["price"],
            "low": quote["low"] or quote["price"],
            "vol_lots": quote["volume_wan_lots"] * 10000.0,
            "amount_yi": quote["amount_yi"],
        }
        if merged_bars and merged_bars[-1]["date"] == q_date:
            merged_bars[-1] = q_bar
        elif q_date:
            merged_bars.append(q_bar)

    if not merged_bars:
        raise ValueError(f"No market data bars available for {code}")

    latest_bar = merged_bars[-1]
    prev_bar = merged_bars[-2] if len(merged_bars) >= 2 else latest_bar
    trade_date = latest_bar["date"]
    price = float(latest_bar["close"])
    prev_close = float(quote["prev_close"]) if (quote and quote.get("prev_close")) else float(prev_bar["close"])
    high_px = float(latest_bar["high"])
    low_px = float(latest_bar["low"])
    open_px = float(latest_bar["open"])
    vwap = float(quote["vwap"]) if (quote and quote.get("vwap")) else ((open_px + price + high_px + low_px) / 4.0)

    change_1d_pct = float(quote["change_pct"]) if (quote and "change_pct" in quote) else _safe_pct(price - prev_close, prev_close)
    amount_1d_yi = float(latest_bar["amount_yi"])
    volume_wan_lots = round(float(latest_bar["vol_lots"]) / 10000.0, 2)
    turnover_pct = float(quote["turnover_pct"]) if (quote and quote.get("turnover_pct")) else 0.0

    # Intraday live session pacing (if run during 09:30-14:55 CST)
    intraday_meta = (late_info or {}).get("intraday") or {}
    is_intraday = bool(intraday_meta.get("is_intraday")) and intraday_meta.get("date") == trade_date
    elapsed_mins = int(intraday_meta.get("elapsed_mins") or 240) if is_intraday else 240
    pace_multiplier = (240.0 / max(elapsed_mins, 15)) if is_intraday else 1.0

    # 5-day and 20-day price & volume metrics
    bars_5d = merged_bars[-5:]
    bars_20d = merged_bars[-20:]
    prior_20d = merged_bars[-21:-1] if len(merged_bars) >= 6 else merged_bars[:-1] or merged_bars

    ref_5d_bar = merged_bars[-6] if len(merged_bars) >= 6 else merged_bars[0]
    change_5d_pct = _safe_pct(price - float(ref_5d_bar["close"]), float(ref_5d_bar["close"]))

    amount_5d_total_yi = sum(float(b["amount_yi"]) for b in bars_5d)
    avg_amount_5d_yi = amount_5d_total_yi / max(len(bars_5d), 1)
    avg_amount_20d_yi = sum(float(b["amount_yi"]) for b in prior_20d) / max(len(prior_20d), 1)

    effective_1d_amt_for_ratio = amount_1d_yi * pace_multiplier
    vol_ratio_20d = effective_1d_amt_for_ratio / max(avg_amount_20d_yi, 0.01)
    prior_5d = merged_bars[-6:-1] if len(merged_bars) >= 3 else prior_20d
    avg_prior_5d = sum(float(b["amount_yi"]) for b in prior_5d) / max(len(prior_5d), 1)
    vol_ratio_5d = effective_1d_amt_for_ratio / max(avg_prior_5d, 0.01)
    amount_5d_vs_20d_pct = _safe_pct(avg_amount_5d_yi - avg_amount_20d_yi, avg_amount_20d_yi)

    # Intraday support / bottom-fishing pattern metrics
    intraday_dip_pct = _safe_pct(low_px - prev_close, prev_close)
    bar_range = high_px - low_px
    intraday_rebound_ratio = ((price - low_px) / bar_range) if bar_range > 1e-4 else 0.5

    # Factor 1: Late-Session 30-Minute (14:30-15:00) Metrics
    late_latest = (late_info or {}).get("latest") or {}
    late_session_date = str(late_latest.get("date") or "")
    late_30m_amount_yi = float(late_latest.get("late_30m_amount_yi") or 0.0)
    late_15m_amount_yi = float(late_latest.get("late_15m_amount_yi") or 0.0)
    late_30m_ratio_pct = float(late_latest.get("late_30m_ratio_pct") or 0.0)
    late_15m_ratio_pct = float(late_latest.get("late_15m_ratio_pct") or 0.0)
    late_30m_intensity = float(late_latest.get("late_30m_intensity") or (late_30m_ratio_pct / 12.5 if late_30m_ratio_pct else 0.0))
    late_30m_return_pct = float(late_latest.get("late_30m_return_pct") or 0.0)
    avg_late_30m_ratio_5d_pct = float((late_info or {}).get("avg_late_30m_ratio_5d_pct") or late_30m_ratio_pct or 12.5)
    sum_late_30m_5d_yi = float((late_info or {}).get("sum_late_30m_5d_yi") or late_30m_amount_yi)
    late_history = (late_info or {}).get("history") or []

    # Align share series with bar dates
    sorted_sh_dates = sorted(share_series.keys())
    latest_official_share_date = sorted_sh_dates[-1] if sorted_sh_dates else ""

    bar_shares: list[float] = []
    last_known = (
        share_series[sorted_sh_dates[0]]
        if sorted_sh_dates
        else (quote.get("implied_shares_yi", 0.0) if quote else 0.0)
    )
    for b in merged_bars:
        dt = b["date"]
        if dt in share_series and share_series[dt] > 0:
            last_known = share_series[dt]
        else:
            earlier = [d for d in sorted_sh_dates if d <= dt]
            if earlier:
                last_known = share_series[earlier[-1]]
        bar_shares.append(float(last_known))

    has_today_official = trade_date in share_series and latest_official_share_date == trade_date

    price_by_date = {b["date"]: float(b["close"]) for b in merged_bars}
    amt_by_date = {b["date"]: float(b["amount_yi"]) for b in merged_bars}

    sh_points = [(d, share_series[d]) for d in sorted_sh_dates if share_series[d] > 0]
    if not sh_points and last_known > 0:
        sh_points = [(trade_date, last_known)]

    latest_shares_yi = sh_points[-1][1]
    share_data_date = sh_points[-1][0]

    # 1D share & net flow
    if len(sh_points) >= 2:
        prev_shares_yi = sh_points[-2][1]
        share_change_1d_yi = latest_shares_yi - prev_shares_yi
        ref_px_1d = price_by_date.get(share_data_date, vwap)
    else:
        prev_shares_yi = latest_shares_yi
        share_change_1d_yi = 0.0
        ref_px_1d = vwap

    share_change_1d_pct = _safe_pct(share_change_1d_yi, prev_shares_yi)
    net_flow_1d_yi = share_change_1d_yi * ref_px_1d

    daily_flows: list[dict[str, Any]] = []
    for idx in range(1, len(sh_points)):
        d_curr, s_curr = sh_points[idx]
        _, s_prev = sh_points[idx - 1]
        ds = s_curr - s_prev
        px = price_by_date.get(d_curr, price)
        daily_flows.append(
            {
                "date": d_curr,
                "shares_yi": round(s_curr, 2),
                "share_delta_yi": round(ds, 2),
                "net_flow_yi": round(ds * px, 2),
                "close": round(px, 4),
                "amount_yi": round(amt_by_date.get(d_curr, 0.0), 2),
            }
        )

    # 5D share & net flow
    if len(sh_points) >= 6:
        shares_5d_ago = sh_points[-6][1]
        share_change_5d_yi = latest_shares_yi - shares_5d_ago
        net_flow_5d_yi = sum(item["net_flow_yi"] for item in daily_flows[-5:])
    elif len(sh_points) >= 2:
        shares_5d_ago = sh_points[0][1]
        share_change_5d_yi = latest_shares_yi - shares_5d_ago
        net_flow_5d_yi = sum(item["net_flow_yi"] for item in daily_flows)
    else:
        shares_5d_ago = latest_shares_yi
        share_change_5d_yi = 0.0
        net_flow_5d_yi = 0.0
    share_change_5d_pct = _safe_pct(share_change_5d_yi, shares_5d_ago)

    # 20D share & net flow
    if len(sh_points) >= 21:
        shares_20d_ago = sh_points[-21][1]
        share_change_20d_yi = latest_shares_yi - shares_20d_ago
        net_flow_20d_yi = sum(item["net_flow_yi"] for item in daily_flows[-20:])
    elif len(sh_points) >= 2:
        shares_20d_ago = sh_points[0][1]
        share_change_20d_yi = latest_shares_yi - shares_20d_ago
        net_flow_20d_yi = sum(item["net_flow_yi"] for item in daily_flows)
    else:
        share_change_20d_yi = 0.0
        net_flow_20d_yi = 0.0

    streak = 0
    for item in reversed(daily_flows):
        df = item["share_delta_yi"]
        if abs(df) < 1e-3:
            break
        if streak == 0:
            streak = 1 if df > 0 else -1
        elif (streak > 0 and df > 0) or (streak < 0 and df < 0):
            streak += 1 if streak > 0 else -1
        else:
            break

    if not turnover_pct and latest_shares_yi > 0 and price > 0:
        turnover_pct = (amount_1d_yi / (latest_shares_yi * price)) * 100.0

    total_aum_yi = latest_shares_yi * price

    # -------------------------------------------------------------------------
    # National Team Baseline Calibration + Late-Session 30m Boost
    # -------------------------------------------------------------------------
    base_ratio = float(etf_cfg.get("baseline_nt_ratio", 0.5))
    inst_ratio = float(inst_info["inst_ratio"]) if (inst_info and inst_info.get("inst_ratio")) else None

    if inst_ratio is not None and inst_ratio > 0:
        rpt_shares = float(inst_info.get("total_shares_yi") or latest_shares_yi)
        if latest_shares_yi > rpt_shares * 1.25 and rpt_shares > 0:
            rpt_nt_ratio = min(base_ratio, inst_ratio * 0.94)
            rpt_nt_shares = rpt_shares * rpt_nt_ratio
            expansion_shares = latest_shares_yi - rpt_shares
            est_nt_shares = rpt_nt_shares + expansion_shares * min(0.82, base_ratio)
            calibrated_ratio = min(0.88, max(0.15, est_nt_shares / latest_shares_yi))
        else:
            calibrated_ratio = min(base_ratio, inst_ratio * 0.95)
            calibrated_ratio = 0.65 * calibrated_ratio + 0.35 * base_ratio
    else:
        calibrated_ratio = base_ratio

    has_late_raid = late_30m_ratio_pct >= 24.0 and late_30m_amount_yi >= 2.5 and late_30m_return_pct >= -0.10
    is_active_surge_1d = (vol_ratio_20d >= 1.5 and abs(net_flow_1d_yi) >= 3.0) or has_late_raid
    late_alpha_boost = 0.06 if has_late_raid else 0.0
    alpha_1d = min(0.88, calibrated_ratio + 0.12 + late_alpha_boost) if is_active_surge_1d else (calibrated_ratio * 0.72)
    alpha_5d = min(0.86, calibrated_ratio + 0.10 + (0.04 if avg_late_30m_ratio_5d_pct >= 22.0 else 0.0)) if abs(net_flow_5d_yi) >= 15.0 else (calibrated_ratio * 0.72)

    nt_est_shares_yi = latest_shares_yi * calibrated_ratio
    nt_est_value_yi = nt_est_shares_yi * price
    nt_value_low_yi = nt_est_value_yi * 0.88
    nt_value_high_yi = min(total_aum_yi * 0.95, nt_est_value_yi * 1.12)

    nt_est_flow_1d_yi = net_flow_1d_yi * alpha_1d
    nt_est_flow_5d_yi = net_flow_5d_yi * alpha_5d

    # Activity Score (0 - 100): Volume(0-25) + Flow(0-30) + Support(0-15) + Late-30m Pulse(0-20) + Tier(0-10)
    vol_score = min(25.0, max(0.0, (vol_ratio_20d - 0.8) * 18.0))
    flow_intensity = (abs(net_flow_1d_yi) / max(total_aum_yi, 10.0)) * 100.0
    flow_5d_intensity = (abs(net_flow_5d_yi) / max(total_aum_yi, 10.0)) * 100.0
    flow_score = min(30.0, flow_intensity * 8.0 + flow_5d_intensity * 2.2 + (5.0 if abs(net_flow_1d_yi) >= 10.0 else 0.0))

    support_score = 0.0
    if intraday_dip_pct <= -0.4 and intraday_rebound_ratio >= 0.50:
        support_score += min(15.0, abs(intraday_dip_pct) * 6.5 + intraday_rebound_ratio * 9.0)
    elif change_1d_pct < 0 and net_flow_1d_yi > 3.0:
        support_score += 10.0

    # Late-session 30m pulse score (0 - 20): baseline uniform ratio is 12.5%, natural market avg ~16%
    late_score = 0.0
    if late_30m_ratio_pct > 16.0 and late_30m_amount_yi >= 1.0:
        late_score = min(16.0, (late_30m_ratio_pct - 16.0) * 0.85)
        if late_15m_ratio_pct >= 15.0:
            late_score = min(20.0, late_score + 4.0)
        if late_30m_return_pct < -0.25:
            late_score *= 0.5  # Discount late sell-offs vs late support buying

    tier_bonus = 10.0 if etf_cfg.get("tier") == "core_flagship" else (6.0 if etf_cfg.get("tier") == "core_holding" else 3.0)
    active_gate = vol_ratio_20d >= 1.15 or abs(net_flow_1d_yi) >= 2.0 or late_30m_ratio_pct >= 22.0
    activity_score = int(round(min(100.0, vol_score + flow_score + support_score + late_score + (tier_bonus if active_gate else 2.0))))

    action_tag = _classify_action_tag(net_flow_1d_yi, net_flow_5d_yi, vol_ratio_20d, late_30m_ratio_pct, late_30m_amount_yi, activity_score)

    late_by_date = {d["date"]: d for d in late_history}
    flow_by_date = {f["date"]: f for f in daily_flows}
    chart_20d: list[dict[str, Any]] = []
    for b, sh_val in zip(bars_20d, bar_shares[-len(bars_20d):]):
        dt = b["date"]
        fl = flow_by_date.get(dt)
        lt = late_by_date.get(dt)
        chart_20d.append(
            {
                "date": dt,
                "close": round(float(b["close"]), 4),
                "amount_yi": round(float(b["amount_yi"]), 2),
                "shares_yi": round(fl["shares_yi"] if fl else sh_val, 2),
                "share_delta_yi": round(fl["share_delta_yi"] if fl else 0.0, 2),
                "net_flow_yi": round(fl["net_flow_yi"] if fl else 0.0, 2),
                "late_30m_ratio_pct": round(lt["late_30m_ratio_pct"], 2) if lt else None,
                "late_30m_amount_yi": round(lt["late_30m_amount_yi"], 2) if lt else None,
            }
        )

    fut_code, _ = INDEX_TO_FUTURES.get(etf_cfg["index_group"], ("IM", 0.35))

    return {
        "code": code,
        "name": etf_cfg["name"],
        "exchange": etf_cfg["exchange"],
        "index_group": etf_cfg["index_group"],
        "tier": etf_cfg.get("tier", "core_holding"),
        "holder_entities": etf_cfg.get("holder_entities", []),
        "note": etf_cfg.get("note", ""),
        "trade_date": trade_date,
        "is_intraday": is_intraday,
        "intraday_last_hhmm": intraday_meta.get("last_hhmm", "1500") if is_intraday else "1500",
        "share_data_date": share_data_date,
        "has_today_official_shares": bool(has_today_official),
        # Price & Volume
        "price": round(price, 4),
        "prev_close": round(prev_close, 4),
        "change_1d_pct": round(change_1d_pct, 2),
        "amount_1d_yi": round(amount_1d_yi, 2),
        "volume_wan_lots": volume_wan_lots,
        "turnover_pct": round(turnover_pct, 2),
        "avg_amount_5d_yi": round(avg_amount_5d_yi, 2),
        "avg_amount_20d_yi": round(avg_amount_20d_yi, 2),
        "vol_ratio_20d": round(vol_ratio_20d, 2),
        "vol_ratio_5d": round(vol_ratio_5d, 2),
        "intraday_dip_pct": round(intraday_dip_pct, 2),
        "intraday_rebound_ratio": round(intraday_rebound_ratio, 2),
        # Factor 1: Late-Session 30-Minute (14:30-15:00) Pulse
        "late_session_date": late_session_date,
        "late_30m_amount_yi": round(late_30m_amount_yi, 2),
        "late_15m_amount_yi": round(late_15m_amount_yi, 2),
        "late_30m_ratio_pct": round(late_30m_ratio_pct, 2),
        "late_15m_ratio_pct": round(late_15m_ratio_pct, 2),
        "late_30m_intensity": round(late_30m_intensity, 2),
        "late_30m_return_pct": round(late_30m_return_pct, 2),
        "avg_late_30m_ratio_5d_pct": round(avg_late_30m_ratio_5d_pct, 2),
        "sum_late_30m_5d_yi": round(sum_late_30m_5d_yi, 2),
        "late_history_5d": late_history,
        # 5-Day & 20-Day Share & Money Flows
        "change_5d_pct": round(change_5d_pct, 2),
        "amount_5d_total_yi": round(amount_5d_total_yi, 2),
        "amount_5d_vs_20d_pct": round(amount_5d_vs_20d_pct, 1),
        "latest_shares_yi": round(latest_shares_yi, 2),
        "total_aum_yi": round(total_aum_yi, 2),
        "share_change_1d_yi": round(share_change_1d_yi, 2),
        "share_change_1d_pct": round(share_change_1d_pct, 2),
        "net_flow_1d_yi": round(net_flow_1d_yi, 2),
        "share_change_5d_yi": round(share_change_5d_yi, 2),
        "share_change_5d_pct": round(share_change_5d_pct, 2),
        "net_flow_5d_yi": round(net_flow_5d_yi, 2),
        "share_change_20d_yi": round(share_change_20d_yi, 2),
        "net_flow_20d_yi": round(net_flow_20d_yi, 2),
        "consecutive_flow_days": streak,
        # National Team Holding Estimation & Factor 2 Defaults (refined in apply_futures_purity_factor)
        "baseline_nt_ratio_pct": round(base_ratio * 100.0, 1),
        "disclosed_inst_ratio_pct": round(inst_ratio * 100.0, 1) if inst_ratio is not None else None,
        "disclosed_inst_date": inst_info.get("report_date") if inst_info else None,
        "nt_est_ratio_pct": round(calibrated_ratio * 100.0, 1),
        "nt_est_shares_yi": round(nt_est_shares_yi, 2),
        "nt_est_value_yi": round(nt_est_value_yi, 2),
        "nt_est_value_range_yi": [round(nt_value_low_yi, 1), round(nt_value_high_yi, 1)],
        "nt_est_flow_1d_yi": round(nt_est_flow_1d_yi, 2),
        "nt_est_flow_5d_yi": round(nt_est_flow_5d_yi, 2),
        "linked_futures": fut_code,
        "futures_citic_ns_chg_1d": 0,
        "futures_citic_ns_chg_5d": 0,
        "arb_offset_ratio_pct": 0.0,
        "nt_purity_pct": 100.0,
        "nt_purity_tag": "高纯度单边多头" if net_flow_5d_yi > 5.0 else "常态锁仓",
        "nt_activity_score": activity_score,
        "nt_action_tag": action_tag,
        "chart_20d": chart_20d,
    }


def _classify_action_tag(
    net_flow_1d_yi: float,
    net_flow_5d_yi: float,
    vol_ratio_20d: float,
    late_30m_ratio_pct: float,
    late_30m_amount_yi: float,
    activity_score: int,
) -> str:
    if late_30m_ratio_pct >= 28.0 and late_30m_amount_yi >= 4.0 and (net_flow_1d_yi >= 2.0 or net_flow_5d_yi >= 10.0):
        return "尾盘突击护盘"
    if (net_flow_1d_yi >= 8.0 or (vol_ratio_20d >= 1.8 and net_flow_5d_yi >= 20.0)) and activity_score >= 60:
        return "疑似护盘增持"
    if net_flow_5d_yi >= 15.0 or net_flow_1d_yi >= 3.0:
        return "稳步净流入"
    if net_flow_1d_yi <= -8.0 or net_flow_5d_yi <= -25.0:
        return "疑似减仓流出"
    if vol_ratio_20d >= 1.7 or (late_30m_ratio_pct >= 26.0 and late_30m_amount_yi >= 3.0):
        return "放量博弈换手"
    return "底仓锁仓观望"


def apply_futures_purity_factor(
    etf_rows: list[dict[str, Any]],
    futures_summary: dict[str, Any] | None,
) -> None:
    """Factor 2: Strip out spot-futures arbitrage water using CFFEX IH/IF/IC/IM CITIC net short shifts.

    Mutates `etf_rows` in-place to populate `arb_offset_ratio_pct`, `nt_purity_pct`, `nt_purity_tag`,
    and refine `nt_est_flow_1d_yi`, `nt_est_flow_5d_yi`, and `nt_activity_score`.
    """
    if not futures_summary or not futures_summary.get("products"):
        return

    products = futures_summary["products"]

    # Aggregate 1D & 5D positive ETF inflows per futures contract bucket
    bucket_flow_1d: dict[str, float] = {}
    bucket_flow_5d: dict[str, float] = {}
    for r in etf_rows:
        f_code, sens = INDEX_TO_FUTURES.get(r["index_group"], ("IM", 0.35))
        if sens >= 0.7:
            bucket_flow_1d[f_code] = bucket_flow_1d.get(f_code, 0.0) + r["net_flow_1d_yi"]
            bucket_flow_5d[f_code] = bucket_flow_5d.get(f_code, 0.0) + r["net_flow_5d_yi"]

    for r in etf_rows:
        f_code, sens = INDEX_TO_FUTURES.get(r["index_group"], ("IM", 0.35))
        p_info = products.get(f_code)
        if not p_info:
            continue

        ns_chg_1d = int(p_info.get("citic_net_short_chg_1d") or 0)
        ns_chg_5d = int(p_info.get("citic_net_short_chg_5d") or 0)
        hedge_1d_yi = float(p_info.get("est_hedge_notional_1d_yi") or 0.0) * sens
        hedge_5d_yi = float(p_info.get("est_hedge_notional_5d_yi") or 0.0) * sens

        r["futures_citic_ns_chg_1d"] = ns_chg_1d
        r["futures_citic_ns_chg_5d"] = ns_chg_5d

        grp_f1d = max(abs(bucket_flow_1d.get(f_code, 0.0)), abs(r["net_flow_1d_yi"]), 5.0)
        grp_f5d = max(abs(bucket_flow_5d.get(f_code, 0.0)), abs(r["net_flow_5d_yi"]), 15.0)

        # Evaluate 1D arbitrage offset when ETF has net creation AND futures net shorts expanded
        arb_1d = 0.0
        if r["net_flow_1d_yi"] > 1.0 and hedge_1d_yi > 0:
            arb_1d = min(0.65, hedge_1d_yi / grp_f1d)

        # Evaluate 5D arbitrage offset when ETF has 5D net creation AND 5D futures net shorts expanded
        arb_5d = 0.0
        if r["net_flow_5d_yi"] > 3.0 and hedge_5d_yi > 0:
            arb_5d = min(0.65, hedge_5d_yi / grp_f5d)

        # Primary displayed arbitrage offset reflects active inflow window (5D weighted with 1D)
        eff_arb = max(arb_1d * 0.6 + arb_5d * 0.4, arb_5d if abs(r["net_flow_5d_yi"]) >= 10.0 else arb_1d)
        purity_pct = round((1.0 - eff_arb) * 100.0, 1)

        # Adjust National Team marginal flow estimates
        if arb_1d > 0.05 and r["nt_est_flow_1d_yi"] > 0:
            r["nt_est_flow_1d_yi"] = round(r["nt_est_flow_1d_yi"] * (1.0 - 0.65 * arb_1d), 2)
        elif r["net_flow_1d_yi"] > 3.0 and ns_chg_1d <= 0:
            # Unhedged pure bull inflow: boost attribution slightly (capped at 90% of total flow)
            r["nt_est_flow_1d_yi"] = round(min(r["net_flow_1d_yi"] * 0.90, r["nt_est_flow_1d_yi"] * 1.08), 2)

        if arb_5d > 0.05 and r["nt_est_flow_5d_yi"] > 0:
            r["nt_est_flow_5d_yi"] = round(r["nt_est_flow_5d_yi"] * (1.0 - 0.65 * arb_5d), 2)
        elif r["net_flow_5d_yi"] > 10.0 and ns_chg_5d <= 0:
            r["nt_est_flow_5d_yi"] = round(min(r["net_flow_5d_yi"] * 0.90, r["nt_est_flow_5d_yi"] * 1.08), 2)

        # Purity tag & score adjustment
        if (r["net_flow_1d_yi"] >= 3.0 or r["net_flow_5d_yi"] >= 12.0) and eff_arb < 0.12 and (ns_chg_1d <= 0 or ns_chg_5d <= 0):
            purity_tag = "高纯度单边多头"
            r["nt_activity_score"] = min(100, r["nt_activity_score"] + 6)
        elif eff_arb >= 0.42:
            purity_tag = "期现套利主导"
            r["nt_activity_score"] = max(5, r["nt_activity_score"] - 10)
        elif eff_arb >= 0.18:
            purity_tag = "含套保对冲盘"
            r["nt_activity_score"] = max(5, r["nt_activity_score"] - 5)
        elif (r["net_flow_1d_yi"] <= -3.0 or r["net_flow_5d_yi"] <= -12.0) and ns_chg_1d <= -300:
            purity_tag = "套利平仓赎回"
        else:
            purity_tag = "常态低套利噪音"

        r["arb_offset_ratio_pct"] = round(eff_arb * 100.0, 1)
        r["nt_purity_pct"] = purity_pct
        r["nt_purity_tag"] = purity_tag
        r["nt_action_tag"] = _classify_action_tag(
            r["net_flow_1d_yi"],
            r["net_flow_5d_yi"],
            r["vol_ratio_20d"],
            r["late_30m_ratio_pct"],
            r["late_30m_amount_yi"],
            r["nt_activity_score"],
        )


def summarize_portfolio(
    etf_rows: list[dict[str, Any]],
    futures_summary: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Aggregate pool-wide metrics, late-session totals, CFFEX futures summary, and index-group breakdowns."""
    trade_date = max((r["trade_date"] for r in etf_rows), default="")
    share_date = max((r["share_data_date"] for r in etf_rows), default="")
    late_date = max((r.get("late_session_date", "") for r in etf_rows), default="")
    is_intraday = any(r.get("is_intraday") for r in etf_rows)

    total_aum_yi = sum(r["total_aum_yi"] for r in etf_rows)
    total_shares_yi = sum(r["latest_shares_yi"] for r in etf_rows)
    total_amount_1d_yi = sum(r["amount_1d_yi"] for r in etf_rows)
    total_avg_20d_yi = sum(r["avg_amount_20d_yi"] for r in etf_rows)
    # Weighted volume ratio (uses time-normalized per-ETF vol_ratio_20d when intraday)
    weighted_proj_amt = sum(r["vol_ratio_20d"] * r["avg_amount_20d_yi"] for r in etf_rows)
    pool_vol_ratio_20d = weighted_proj_amt / max(total_avg_20d_yi, 0.01)

    # Pool-wide late-session 30m concentration (on latest completed session)
    total_late_30m_yi = sum(r.get("late_30m_amount_yi", 0.0) for r in etf_rows)
    total_late_full_yi = sum(
        (r["late_history_5d"][-1]["full_amount_yi"] if r.get("late_history_5d") else r["amount_1d_yi"])
        for r in etf_rows
    )
    pool_late_30m_ratio_pct = _safe_pct(total_late_30m_yi, total_late_full_yi)

    total_flow_1d_yi = sum(r["net_flow_1d_yi"] for r in etf_rows)
    total_flow_5d_yi = sum(r["net_flow_5d_yi"] for r in etf_rows)
    total_flow_20d_yi = sum(r["net_flow_20d_yi"] for r in etf_rows)

    nt_total_value_yi = sum(r["nt_est_value_yi"] for r in etf_rows)
    nt_total_low_yi = sum(r["nt_est_value_range_yi"][0] for r in etf_rows)
    nt_total_high_yi = sum(r["nt_est_value_range_yi"][1] for r in etf_rows)
    nt_total_flow_1d_yi = sum(r["nt_est_flow_1d_yi"] for r in etf_rows)
    nt_total_flow_5d_yi = sum(r["nt_est_flow_5d_yi"] for r in etf_rows)

    groups: dict[str, dict[str, Any]] = {}
    for r in etf_rows:
        grp = r["index_group"]
        g = groups.setdefault(
            grp,
            {
                "index_group": grp,
                "linked_futures": r.get("linked_futures", ""),
                "etf_count": 0,
                "amount_1d_yi": 0.0,
                "proj_amount_yi": 0.0,
                "avg_amount_20d_yi": 0.0,
                "late_30m_amount_yi": 0.0,
                "late_full_amount_yi": 0.0,
                "total_aum_yi": 0.0,
                "nt_est_value_yi": 0.0,
                "net_flow_1d_yi": 0.0,
                "net_flow_5d_yi": 0.0,
                "net_flow_20d_yi": 0.0,
                "nt_est_flow_5d_yi": 0.0,
            },
        )
        g["etf_count"] += 1
        g["amount_1d_yi"] += r["amount_1d_yi"]
        g["proj_amount_yi"] += r["vol_ratio_20d"] * r["avg_amount_20d_yi"]
        g["avg_amount_20d_yi"] += r["avg_amount_20d_yi"]
        g["late_30m_amount_yi"] += r.get("late_30m_amount_yi", 0.0)
        g["late_full_amount_yi"] += (
            r["late_history_5d"][-1]["full_amount_yi"] if r.get("late_history_5d") else r["amount_1d_yi"]
        )
        g["total_aum_yi"] += r["total_aum_yi"]
        g["nt_est_value_yi"] += r["nt_est_value_yi"]
        g["net_flow_1d_yi"] += r["net_flow_1d_yi"]
        g["net_flow_5d_yi"] += r["net_flow_5d_yi"]
        g["net_flow_20d_yi"] += r["net_flow_20d_yi"]
        g["nt_est_flow_5d_yi"] += r["nt_est_flow_5d_yi"]

    group_list = []
    for g in groups.values():
        vr = g["proj_amount_yi"] / max(g["avg_amount_20d_yi"], 0.01)
        l_ratio = _safe_pct(g["late_30m_amount_yi"], g["late_full_amount_yi"])
        group_list.append(
            {
                "index_group": g["index_group"],
                "linked_futures": g["linked_futures"],
                "etf_count": g["etf_count"],
                "amount_1d_yi": round(g["amount_1d_yi"], 2),
                "vol_ratio_20d": round(vr, 2),
                "late_30m_amount_yi": round(g["late_30m_amount_yi"], 2),
                "late_30m_ratio_pct": round(l_ratio, 1),
                "total_aum_yi": round(g["total_aum_yi"], 2),
                "nt_est_value_yi": round(g["nt_est_value_yi"], 2),
                "net_flow_1d_yi": round(g["net_flow_1d_yi"], 2),
                "net_flow_5d_yi": round(g["net_flow_5d_yi"], 2),
                "net_flow_20d_yi": round(g["net_flow_20d_yi"], 2),
                "nt_est_flow_5d_yi": round(g["nt_est_flow_5d_yi"], 2),
            }
        )
    group_list.sort(key=lambda x: x["nt_est_value_yi"], reverse=True)

    timeline_map: dict[str, dict[str, float]] = {}
    for r in etf_rows:
        for pt in r["chart_20d"]:
            dt = pt["date"]
            slot = timeline_map.setdefault(
                dt,
                {"amount_yi": 0.0, "net_flow_yi": 0.0, "aum_yi": 0.0},
            )
            slot["amount_yi"] += pt["amount_yi"]
            slot["net_flow_yi"] += pt["net_flow_yi"]
            slot["aum_yi"] += pt["shares_yi"] * pt["close"]

    timeline_20d = []
    cum_flow = 0.0
    for dt in sorted(timeline_map.keys())[-20:]:
        slot = timeline_map[dt]
        cum_flow += slot["net_flow_yi"]
        timeline_20d.append(
            {
                "date": dt,
                "amount_yi": round(slot["amount_yi"], 2),
                "net_flow_yi": round(slot["net_flow_yi"], 2),
                "cum_net_flow_yi": round(cum_flow, 2),
                "aum_yi": round(slot["aum_yi"], 2),
            }
        )

    fut_out = futures_summary or {
        "trade_date": "",
        "products": {},
        "total_citic_net_short": 0,
        "total_citic_net_short_chg_1d": 0,
        "total_citic_net_short_chg_5d": 0,
        "total_est_hedge_1d_yi": 0.0,
        "total_est_hedge_5d_yi": 0.0,
    }

    return {
        "trade_date": trade_date,
        "is_intraday": is_intraday,
        "share_data_date": share_date,
        "late_session_date": late_date,
        "futures_data_date": fut_out.get("trade_date", ""),
        "etf_count": len(etf_rows),
        "total_aum_yi": round(total_aum_yi, 2),
        "total_shares_yi": round(total_shares_yi, 2),
        "total_amount_1d_yi": round(total_amount_1d_yi, 2),
        "pool_vol_ratio_20d": round(pool_vol_ratio_20d, 2),
        "total_late_30m_yi": round(total_late_30m_yi, 2),
        "pool_late_30m_ratio_pct": round(pool_late_30m_ratio_pct, 2),
        "total_flow_1d_yi": round(total_flow_1d_yi, 2),
        "total_flow_5d_yi": round(total_flow_5d_yi, 2),
        "total_flow_20d_yi": round(total_flow_20d_yi, 2),
        "nt_total_value_yi": round(nt_total_value_yi, 2),
        "nt_total_value_range_yi": [round(nt_total_low_yi, 1), round(nt_total_high_yi, 1)],
        "nt_pool_share_pct": round(_safe_pct(nt_total_value_yi, total_aum_yi), 1),
        "nt_total_flow_1d_yi": round(nt_total_flow_1d_yi, 2),
        "nt_total_flow_5d_yi": round(nt_total_flow_5d_yi, 2),
        "futures": fut_out,
        "index_groups": group_list,
        "timeline_20d": timeline_20d,
    }
