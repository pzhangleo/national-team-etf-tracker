"""Core 5-day analytics & National Team (Central Huijin / China Reform) holding estimation engine."""

from __future__ import annotations

from typing import Any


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
) -> dict[str, Any]:
    """Compute volume, 5-day changes, share flows, and National Team estimated holdings for one ETF."""
    code = etf_cfg["code"]
    # Merge latest quote into daily bar history if quote is newer or updates last bar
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

    # 5-day and 20-day price & volume metrics
    bars_5d = merged_bars[-5:]
    bars_20d = merged_bars[-20:]
    prior_20d = merged_bars[-21:-1] if len(merged_bars) >= 6 else merged_bars[:-1] or merged_bars

    ref_5d_bar = merged_bars[-6] if len(merged_bars) >= 6 else merged_bars[0]
    change_5d_pct = _safe_pct(price - float(ref_5d_bar["close"]), float(ref_5d_bar["close"]))

    amount_5d_total_yi = sum(float(b["amount_yi"]) for b in bars_5d)
    avg_amount_5d_yi = amount_5d_total_yi / max(len(bars_5d), 1)
    avg_amount_20d_yi = sum(float(b["amount_yi"]) for b in prior_20d) / max(len(prior_20d), 1)

    vol_ratio_20d = amount_1d_yi / max(avg_amount_20d_yi, 0.01)
    prior_5d = merged_bars[-6:-1] if len(merged_bars) >= 3 else prior_20d
    avg_prior_5d = sum(float(b["amount_yi"]) for b in prior_5d) / max(len(prior_5d), 1)
    vol_ratio_5d = amount_1d_yi / max(avg_prior_5d, 0.01)
    amount_5d_vs_20d_pct = _safe_pct(avg_amount_5d_yi - avg_amount_20d_yi, avg_amount_20d_yi)

    # Intraday support / bottom-fishing pattern metrics
    intraday_dip_pct = _safe_pct(low_px - prev_close, prev_close)
    bar_range = high_px - low_px
    intraday_rebound_ratio = ((price - low_px) / bar_range) if bar_range > 1e-4 else 0.5

    # Align share series with bar dates (forward-fill gaps if needed)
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
            # Find latest share entry <= dt
            earlier = [d for d in sorted_sh_dates if d <= dt]
            if earlier:
                last_known = share_series[earlier[-1]]
        bar_shares.append(float(last_known))

    # Note: If today's official exchange post-settlement share isn't published yet (e.g., before 21:00 CST),
    # SSE's latest official share is T-1 vs T-2. Detect whether latest two bars share identical forward-filled
    # shares because T-day exchange file hasn't arrived yet; if so, report share delta on the latest settled
    # official share pair while clearly tagging `share_data_date`.
    has_today_official = trade_date in share_series and (
        len(sorted_sh_dates) < 2 or share_series[sorted_sh_dates[-1]] != share_series.get(trade_date, -1) or latest_official_share_date == trade_date
    )

    # Build aligned daily share delta series across available settled share points + bars
    price_by_date = {b["date"]: float(b["close"]) for b in merged_bars}
    amt_by_date = {b["date"]: float(b["amount_yi"]) for b in merged_bars}

    # Filter share dates to recent trading window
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

    # Daily flow points for last 20 share observations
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

    # 5D share & net flow (using up to last 5 share deltas, or 5-trading-day endpoint difference)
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

    # Consecutive inflow / outflow streak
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
    # National Team (Central Huijin + Huijin Asset Mgmt + China Reform) Model
    # -------------------------------------------------------------------------
    base_ratio = float(etf_cfg.get("baseline_nt_ratio", 0.5))
    inst_ratio = float(inst_info["inst_ratio"]) if (inst_info and inst_info.get("inst_ratio")) else None

    # Calibrate baseline ratio with latest semi-annual institutional holding cap if available
    if inst_ratio is not None and inst_ratio > 0:
        # Note: post-report massive ETF share expansion (e.g., H2 2026 stabilization buying)
        # lifts institutional ratio back toward historical Huijin weight when current shares >> report shares
        rpt_shares = float(inst_info.get("total_shares_yi") or latest_shares_yi)
        if latest_shares_yi > rpt_shares * 1.25 and rpt_shares > 0:
            # Estimate report-date NT shares + high attribution on post-report expansion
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

    # Marginal attribution factor for 1D & 5D net flows
    is_active_surge_1d = vol_ratio_20d >= 1.5 and abs(net_flow_1d_yi) >= 3.0
    alpha_1d = min(0.86, calibrated_ratio + 0.12) if is_active_surge_1d else (calibrated_ratio * 0.72)
    alpha_5d = min(0.85, calibrated_ratio + 0.10) if abs(net_flow_5d_yi) >= 15.0 else (calibrated_ratio * 0.72)

    nt_est_shares_yi = latest_shares_yi * calibrated_ratio
    nt_est_value_yi = nt_est_shares_yi * price
    nt_value_low_yi = nt_est_value_yi * 0.88
    nt_value_high_yi = min(total_aum_yi * 0.95, nt_est_value_yi * 1.12)

    nt_est_flow_1d_yi = net_flow_1d_yi * alpha_1d
    nt_est_flow_5d_yi = net_flow_5d_yi * alpha_5d

    # National Team Activity / Participation Score (0 - 100)
    vol_score = min(35.0, max(0.0, (vol_ratio_20d - 0.8) * 22.0))
    flow_intensity = (abs(net_flow_1d_yi) / max(total_aum_yi, 10.0)) * 100.0
    flow_5d_intensity = (abs(net_flow_5d_yi) / max(total_aum_yi, 10.0)) * 100.0
    flow_score = min(35.0, flow_intensity * 9.0 + flow_5d_intensity * 2.5 + (6.0 if abs(net_flow_1d_yi) >= 10.0 else 0.0))

    support_score = 0.0
    if intraday_dip_pct <= -0.4 and intraday_rebound_ratio >= 0.50:
        support_score += min(20.0, abs(intraday_dip_pct) * 8.0 + intraday_rebound_ratio * 12.0)
    elif change_1d_pct < 0 and net_flow_1d_yi > 3.0:
        support_score += 12.0

    tier_bonus = 10.0 if etf_cfg.get("tier") == "core_flagship" else (6.0 if etf_cfg.get("tier") == "core_holding" else 3.0)
    activity_score = int(round(min(100.0, vol_score + flow_score + support_score + (tier_bonus if vol_ratio_20d >= 1.15 or abs(net_flow_1d_yi) >= 2.0 else 2.0))))

    if (net_flow_1d_yi >= 8.0 or (vol_ratio_20d >= 1.8 and net_flow_5d_yi >= 20.0)) and activity_score >= 62:
        action_tag = "疑似护盘增持"
    elif net_flow_5d_yi >= 15.0 or net_flow_1d_yi >= 3.0:
        action_tag = "稳步净流入"
    elif net_flow_1d_yi <= -8.0 or net_flow_5d_yi <= -25.0:
        action_tag = "疑似减仓流出"
    elif vol_ratio_20d >= 1.7:
        action_tag = "放量博弈换手"
    else:
        action_tag = "底仓锁仓观望"

    # Build 20-day chart series combining bars & daily share deltas
    flow_by_date = {f["date"]: f for f in daily_flows}
    chart_20d: list[dict[str, Any]] = []
    for b, sh_val in zip(bars_20d, bar_shares[-len(bars_20d):]):
        dt = b["date"]
        fl = flow_by_date.get(dt)
        chart_20d.append(
            {
                "date": dt,
                "close": round(float(b["close"]), 4),
                "amount_yi": round(float(b["amount_yi"]), 2),
                "shares_yi": round(fl["shares_yi"] if fl else sh_val, 2),
                "share_delta_yi": round(fl["share_delta_yi"] if fl else 0.0, 2),
                "net_flow_yi": round(fl["net_flow_yi"] if fl else 0.0, 2),
            }
        )

    return {
        "code": code,
        "name": etf_cfg["name"],
        "exchange": etf_cfg["exchange"],
        "index_group": etf_cfg["index_group"],
        "tier": etf_cfg.get("tier", "core_holding"),
        "holder_entities": etf_cfg.get("holder_entities", []),
        "note": etf_cfg.get("note", ""),
        "trade_date": trade_date,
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
        # 5-Day & 20-Day Changes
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
        # National Team Holding Estimation
        "baseline_nt_ratio_pct": round(base_ratio * 100.0, 1),
        "disclosed_inst_ratio_pct": round(inst_ratio * 100.0, 1) if inst_ratio is not None else None,
        "disclosed_inst_date": inst_info.get("report_date") if inst_info else None,
        "nt_est_ratio_pct": round(calibrated_ratio * 100.0, 1),
        "nt_est_shares_yi": round(nt_est_shares_yi, 2),
        "nt_est_value_yi": round(nt_est_value_yi, 2),
        "nt_est_value_range_yi": [round(nt_value_low_yi, 1), round(nt_value_high_yi, 1)],
        "nt_est_flow_1d_yi": round(nt_est_flow_1d_yi, 2),
        "nt_est_flow_5d_yi": round(nt_est_flow_5d_yi, 2),
        "nt_activity_score": activity_score,
        "nt_action_tag": action_tag,
        "chart_20d": chart_20d,
    }


def summarize_portfolio(etf_rows: list[dict[str, Any]]) -> dict[str, Any]:
    """Aggregate pool-wide metrics and index-group breakdowns."""
    trade_date = max((r["trade_date"] for r in etf_rows), default="")
    share_date = max((r["share_data_date"] for r in etf_rows), default="")

    total_aum_yi = sum(r["total_aum_yi"] for r in etf_rows)
    total_shares_yi = sum(r["latest_shares_yi"] for r in etf_rows)
    total_amount_1d_yi = sum(r["amount_1d_yi"] for r in etf_rows)
    total_avg_20d_yi = sum(r["avg_amount_20d_yi"] for r in etf_rows)
    pool_vol_ratio_20d = total_amount_1d_yi / max(total_avg_20d_yi, 0.01)

    total_flow_1d_yi = sum(r["net_flow_1d_yi"] for r in etf_rows)
    total_flow_5d_yi = sum(r["net_flow_5d_yi"] for r in etf_rows)
    total_flow_20d_yi = sum(r["net_flow_20d_yi"] for r in etf_rows)

    nt_total_value_yi = sum(r["nt_est_value_yi"] for r in etf_rows)
    nt_total_low_yi = sum(r["nt_est_value_range_yi"][0] for r in etf_rows)
    nt_total_high_yi = sum(r["nt_est_value_range_yi"][1] for r in etf_rows)
    nt_total_flow_1d_yi = sum(r["nt_est_flow_1d_yi"] for r in etf_rows)
    nt_total_flow_5d_yi = sum(r["nt_est_flow_5d_yi"] for r in etf_rows)

    # Group by broad index
    groups: dict[str, dict[str, Any]] = {}
    for r in etf_rows:
        grp = r["index_group"]
        g = groups.setdefault(
            grp,
            {
                "index_group": grp,
                "etf_count": 0,
                "amount_1d_yi": 0.0,
                "avg_amount_20d_yi": 0.0,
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
        g["avg_amount_20d_yi"] += r["avg_amount_20d_yi"]
        g["total_aum_yi"] += r["total_aum_yi"]
        g["nt_est_value_yi"] += r["nt_est_value_yi"]
        g["net_flow_1d_yi"] += r["net_flow_1d_yi"]
        g["net_flow_5d_yi"] += r["net_flow_5d_yi"]
        g["net_flow_20d_yi"] += r["net_flow_20d_yi"]
        g["nt_est_flow_5d_yi"] += r["nt_est_flow_5d_yi"]

    group_list = []
    for g in groups.values():
        vr = g["amount_1d_yi"] / max(g["avg_amount_20d_yi"], 0.01)
        group_list.append(
            {
                "index_group": g["index_group"],
                "etf_count": g["etf_count"],
                "amount_1d_yi": round(g["amount_1d_yi"], 2),
                "vol_ratio_20d": round(vr, 2),
                "total_aum_yi": round(g["total_aum_yi"], 2),
                "nt_est_value_yi": round(g["nt_est_value_yi"], 2),
                "net_flow_1d_yi": round(g["net_flow_1d_yi"], 2),
                "net_flow_5d_yi": round(g["net_flow_5d_yi"], 2),
                "net_flow_20d_yi": round(g["net_flow_20d_yi"], 2),
                "nt_est_flow_5d_yi": round(g["nt_est_flow_5d_yi"], 2),
            }
        )
    group_list.sort(key=lambda x: x["nt_est_value_yi"], reverse=True)

    # Aggregate 20-day daily market flow timeline across all ETFs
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

    return {
        "trade_date": trade_date,
        "share_data_date": share_date,
        "etf_count": len(etf_rows),
        "total_aum_yi": round(total_aum_yi, 2),
        "total_shares_yi": round(total_shares_yi, 2),
        "total_amount_1d_yi": round(total_amount_1d_yi, 2),
        "pool_vol_ratio_20d": round(pool_vol_ratio_20d, 2),
        "total_flow_1d_yi": round(total_flow_1d_yi, 2),
        "total_flow_5d_yi": round(total_flow_5d_yi, 2),
        "total_flow_20d_yi": round(total_flow_20d_yi, 2),
        "nt_total_value_yi": round(nt_total_value_yi, 2),
        "nt_total_value_range_yi": [round(nt_total_low_yi, 1), round(nt_total_high_yi, 1)],
        "nt_pool_share_pct": round(_safe_pct(nt_total_value_yi, total_aum_yi), 1),
        "nt_total_flow_1d_yi": round(nt_total_flow_1d_yi, 2),
        "nt_total_flow_5d_yi": round(nt_total_flow_5d_yi, 2),
        "index_groups": group_list,
        "timeline_20d": timeline_20d,
    }
