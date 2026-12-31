"""Multi-dimensional National Team ETF anomaly alert engine & notification dispatchers.

Supported alert dimensions:
1. Volume Surge (巨量爆量预警): single-day turnover >= warning/critical multiple of 20D avg,
   or absolute single-ETF mega turnover.
2. Large Daily Creation/Redemption (单日大额申赎异动): single-day net flow or share % jump/drop.
3. 5-Day Sustained Accumulation/Distribution (5日持续扫货/减仓预警): cumulative 5D net flow
   or >= N consecutive trading days of directional share changes.
4. Intraday Stabilization / Bottom-Fishing (盘中逆势护盘托底信号): intraday dip followed by
   strong rebound + elevated volume + non-negative share flow.
5. Market-Wide National Team Resonance (全市场国家队共振预警): pool-wide daily/5D net flow
   or >= K broad-based ETFs surging simultaneously.

Supported notification channels (configured via environment variables / GitHub Secrets):
- GitHub Issues (`GITHUB_TOKEN` + `GITHUB_REPOSITORY`, automatic deduplication per trading date)
- Feishu / Lark (`FEISHU_WEBHOOK_URL`)
- WeCom / 企业微信 (`WECOM_WEBHOOK_URL`)
- DingTalk / 钉钉 (`DINGTALK_WEBHOOK_URL`)
- Telegram Bot (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`)
- Generic JSON Webhook (`CUSTOM_WEBHOOK_URL`)
"""

from __future__ import annotations

import json
import logging
import os
import urllib.request
from typing import Any

logger = logging.getLogger(__name__)

LEVEL_RANK = {"INFO": 1, "WARNING": 2, "CRITICAL": 3}


def evaluate_alerts(
    etf_rows: list[dict[str, Any]],
    summary: dict[str, Any],
    rules: dict[str, Any],
) -> list[dict[str, Any]]:
    """Run all 5 anomaly detectors across individual ETFs and the aggregate pool."""
    alerts: list[dict[str, Any]] = []
    vol_cfg = rules.get("volume_surge", {})
    flow_cfg = rules.get("daily_flow", {})
    five_cfg = rules.get("five_day_trend", {})
    sup_cfg = rules.get("intraday_support", {})
    res_cfg = rules.get("market_resonance", {})

    trade_date = summary.get("trade_date", "")

    # 1. Market-Wide Resonance Alerts
    pool_flow_1d = summary.get("total_flow_1d_yi", 0.0)
    pool_flow_5d = summary.get("total_flow_5d_yi", 0.0)
    surging_etfs = [
        r for r in etf_rows
        if r["vol_ratio_20d"] >= float(vol_cfg.get("warning_ratio_20d", 1.8))
        and r["amount_1d_yi"] >= float(vol_cfg.get("min_turnover_yi", 8.0))
    ]

    if abs(pool_flow_1d) >= float(res_cfg.get("pool_daily_flow_critical_yi", 120.0)):
        direction = "大规模净申购流入" if pool_flow_1d > 0 else "大规模净赎回流出"
        alerts.append(
            {
                "id": f"{trade_date}-POOL-FLOW1D-CRIT",
                "level": "CRITICAL",
                "category": "全市场共振",
                "code": "POOL",
                "name": "国家队核心宽基池",
                "title": f"核心宽基池单日{direction} {pool_flow_1d:+.1f} 亿元",
                "detail": (
                    f"监控池 {summary['etf_count']} 只 ETF 单日合计净申赎 {pool_flow_1d:+.2f} 亿元，"
                    f"预计国家队单日边际净变动约 {summary['nt_total_flow_1d_yi']:+.2f} 亿元。"
                ),
                "metrics": {"pool_flow_1d_yi": pool_flow_1d, "pool_vol_ratio_20d": summary["pool_vol_ratio_20d"]},
            }
        )
    elif abs(pool_flow_1d) >= float(res_cfg.get("pool_daily_flow_warning_yi", 50.0)):
        direction = "显著净流入" if pool_flow_1d > 0 else "显著净流出"
        alerts.append(
            {
                "id": f"{trade_date}-POOL-FLOW1D-WARN",
                "level": "WARNING",
                "category": "全市场共振",
                "code": "POOL",
                "name": "国家队核心宽基池",
                "title": f"核心宽基池单日{direction} {pool_flow_1d:+.1f} 亿元",
                "detail": (
                    f"单日合计净申赎 {pool_flow_1d:+.2f} 亿元，全池成交额 {summary['total_amount_1d_yi']:.1f} 亿元"
                    f"（20日量比 {summary['pool_vol_ratio_20d']:.2f}x）。"
                ),
                "metrics": {"pool_flow_1d_yi": pool_flow_1d},
            }
        )

    if abs(pool_flow_5d) >= float(res_cfg.get("pool_5d_flow_critical_yi", 300.0)):
        direction = "持续重仓扫货" if pool_flow_5d > 0 else "持续大额减仓"
        alerts.append(
            {
                "id": f"{trade_date}-POOL-FLOW5D-CRIT",
                "level": "CRITICAL",
                "category": "5日资金共振",
                "code": "POOL",
                "name": "国家队核心宽基池",
                "title": f"近5日宽基池{direction}，累计净申赎 {pool_flow_5d:+.1f} 亿元",
                "detail": (
                    f"近5个交易日核心宽基池累计资金净变动 {pool_flow_5d:+.2f} 亿元，"
                    f"预计国家队5日净增减约 {summary['nt_total_flow_5d_yi']:+.2f} 亿元。"
                ),
                "metrics": {"pool_flow_5d_yi": pool_flow_5d},
            }
        )

    if len(surging_etfs) >= int(res_cfg.get("simultaneous_surge_count", 4)):
        names = "、".join(f"{r['name']}({r['vol_ratio_20d']:.1f}x)" for r in surging_etfs[:5])
        alerts.append(
            {
                "id": f"{trade_date}-POOL-SURGE",
                "level": "CRITICAL",
                "category": "多标的放量共振",
                "code": "POOL",
                "name": "多只核心宽基同步爆量",
                "title": f"{len(surging_etfs)} 只核心宽基同步显著放量，疑似稳市资金集体行动",
                "detail": f"放量标的包括：{names}。",
                "metrics": {"surging_count": len(surging_etfs)},
            }
        )

    # 2. Per-ETF Multi-Dimensional Checks
    for r in etf_rows:
        code = r["code"]
        name = r["name"]
        amt = r["amount_1d_yi"]
        vr20 = r["vol_ratio_20d"]
        f1d = r["net_flow_1d_yi"]
        f5d = r["net_flow_5d_yi"]
        sh_pct_1d = r["share_change_1d_pct"]
        streak = r["consecutive_flow_days"]

        # (A) Volume Surge
        min_amt = float(vol_cfg.get("min_turnover_yi", 8.0))
        if amt >= min_amt and (
            vr20 >= float(vol_cfg.get("critical_ratio_20d", 2.8))
            or amt >= float(vol_cfg.get("mega_single_turnover_yi", 80.0))
        ):
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-VOL-CRIT",
                    "level": "CRITICAL",
                    "category": "成交爆量",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) 巨量成交 {amt:.1f} 亿元（20日量比 {vr20:.2f}x）",
                    "detail": (
                        f"当日成交额 {amt:.2f} 亿元，较20日均额（{r['avg_amount_20d_yi']:.2f}亿）放大 {vr20:.2f} 倍，"
                        f"换手率 {r['turnover_pct']:.2f}%，当日涨跌幅 {r['change_1d_pct']:+.2f}%。"
                    ),
                    "metrics": {"amount_1d_yi": amt, "vol_ratio_20d": vr20},
                }
            )
        elif amt >= min_amt and vr20 >= float(vol_cfg.get("warning_ratio_20d", 1.8)):
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-VOL-WARN",
                    "level": "WARNING",
                    "category": "成交放量",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) 显著放量 {amt:.1f} 亿元（量比 {vr20:.2f}x）",
                    "detail": (
                        f"当日成交 {amt:.2f} 亿元（20日均额 {r['avg_amount_20d_yi']:.2f} 亿元），"
                        f"换手率 {r['turnover_pct']:.2f}%。"
                    ),
                    "metrics": {"amount_1d_yi": amt, "vol_ratio_20d": vr20},
                }
            )

        # (B) Daily Net Share Creation / Redemption
        if abs(f1d) >= float(flow_cfg.get("critical_net_flow_yi", 20.0)) or abs(sh_pct_1d) >= float(
            flow_cfg.get("critical_share_change_pct", 4.5)
        ):
            act = "大额净申购" if f1d > 0 else "大额净赎回"
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-FLOW1D-CRIT",
                    "level": "CRITICAL",
                    "category": "单日申赎异动",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) {act} {f1d:+.1f} 亿元（份额 {r['share_change_1d_yi']:+.2f}亿份 / {sh_pct_1d:+.2f}%）",
                    "detail": (
                        f"份额数据日 {r['share_data_date']}：总份额变动 {r['share_change_1d_yi']:+.2f} 亿份至 "
                        f"{r['latest_shares_yi']:.2f} 亿份，预计国家队当日归因净变动约 {r['nt_est_flow_1d_yi']:+.2f} 亿元。"
                    ),
                    "metrics": {"net_flow_1d_yi": f1d, "share_change_1d_pct": sh_pct_1d},
                }
            )
        elif abs(f1d) >= float(flow_cfg.get("warning_net_flow_yi", 8.0)) or abs(sh_pct_1d) >= float(
            flow_cfg.get("warning_share_change_pct", 2.0)
        ):
            act = "显著净申购" if f1d > 0 else "显著净赎回"
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-FLOW1D-WARN",
                    "level": "WARNING",
                    "category": "单日申赎异动",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) {act} {f1d:+.1f} 亿元（份额 {sh_pct_1d:+.2f}%）",
                    "detail": (
                        f"单日份额变动 {r['share_change_1d_yi']:+.2f} 亿份，最新预计国家队持仓市值 "
                        f"{r['nt_est_value_yi']:.1f} 亿元（占比约 {r['nt_est_ratio_pct']:.1f}%）。"
                    ),
                    "metrics": {"net_flow_1d_yi": f1d, "share_change_1d_pct": sh_pct_1d},
                }
            )

        # (C) 5-Day Accumulation / Distribution Trend
        if abs(f5d) >= float(five_cfg.get("critical_5d_flow_yi", 60.0)):
            act = "5日重磅扫货" if f5d > 0 else "5日大幅流出"
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-FLOW5D-CRIT",
                    "level": "CRITICAL",
                    "category": "5日趋势异动",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) {act} {f5d:+.1f} 亿元（5日份额 {r['share_change_5d_pct']:+.2f}%）",
                    "detail": (
                        f"近5日份额净变动 {r['share_change_5d_yi']:+.2f} 亿份，5日涨跌幅 {r['change_5d_pct']:+.2f}%，"
                        f"5日累计成交 {r['amount_5d_total_yi']:.1f} 亿元，预计国家队5日净变动约 {r['nt_est_flow_5d_yi']:+.1f} 亿元。"
                    ),
                    "metrics": {"net_flow_5d_yi": f5d, "share_change_5d_pct": r["share_change_5d_pct"]},
                }
            )
        elif abs(f5d) >= float(five_cfg.get("warning_5d_flow_yi", 25.0)):
            act = "5日持续净流入" if f5d > 0 else "5日持续净流出"
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-FLOW5D-WARN",
                    "level": "WARNING",
                    "category": "5日趋势异动",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) {act} {f5d:+.1f} 亿元",
                    "detail": (
                        f"近5日份额变动 {r['share_change_5d_yi']:+.2f} 亿份（{r['share_change_5d_pct']:+.2f}%），"
                        f"5日日均成交较20日均量 {r['amount_5d_vs_20d_pct']:+.1f}%。"
                    ),
                    "metrics": {"net_flow_5d_yi": f5d},
                }
            )
        elif abs(streak) >= int(five_cfg.get("sustained_inflow_days", 3)) and abs(f5d) >= 8.0:
            dir_txt = "连续净申购" if streak > 0 else "连续净赎回"
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-STREAK-INFO",
                    "level": "INFO",
                    "category": "连续申赎信号",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) 已连续 {abs(streak)} 日{dir_txt}（5日合计 {f5d:+.1f} 亿元）",
                    "detail": f"资金呈现连续同向操作特征，当前国家队预计持仓 {r['nt_est_value_yi']:.1f} 亿元。",
                    "metrics": {"streak": streak, "net_flow_5d_yi": f5d},
                }
            )

        # (D) Intraday Bottom-Fishing / Stabilization Signal
        if (
            r["intraday_dip_pct"] <= float(sup_cfg.get("min_dip_pct", -0.6))
            and r["intraday_rebound_ratio"] >= float(sup_cfg.get("min_rebound_ratio", 0.55))
            and vr20 >= float(sup_cfg.get("min_vol_ratio_20d", 1.4))
            and amt >= 5.0
        ):
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-SUPPORT",
                    "level": "WARNING",
                    "category": "盘中逆势托底",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) 盘中下探 {r['intraday_dip_pct']:.2f}% 后放量拉回（量比 {vr20:.2f}x）",
                    "detail": (
                        f"日内回升系数 {r['intraday_rebound_ratio']:.2f}，收盘 {r['change_1d_pct']:+.2f}%，"
                        f"呈现典型宽基稳市托底形态。"
                    ),
                    "metrics": {
                        "intraday_dip_pct": r["intraday_dip_pct"],
                        "rebound_ratio": r["intraday_rebound_ratio"],
                    },
                }
            )

        # (E) Factor 1: Late-Session 30-Minute (14:30-15:00) Raid / Pulse Signal
        late_cfg = rules.get("late_session_surge", {})
        l30_ratio = float(r.get("late_30m_ratio_pct") or 0.0)
        l15_ratio = float(r.get("late_15m_ratio_pct") or 0.0)
        l30_amt = float(r.get("late_30m_amount_yi") or 0.0)
        l30_ret = float(r.get("late_30m_return_pct") or 0.0)
        min_l_amt = float(late_cfg.get("min_late_30m_amount_yi", 3.0))

        if l30_amt >= min_l_amt and l30_ratio >= float(late_cfg.get("critical_30m_ratio_pct", 32.0)):
            act_lbl = "尾盘突击扫货" if l30_ret >= -0.08 else "尾盘剧烈放量"
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-LATE30-CRIT",
                    "level": "CRITICAL",
                    "category": act_lbl,
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) 尾盘30分钟成交占比达 {l30_ratio:.1f}%（{l30_amt:.2f}亿元 / 强度 {r.get('late_30m_intensity', 0):.2f}x）",
                    "detail": (
                        f"样本日 {r.get('late_session_date', trade_date)}：14:30-15:00 成交 {l30_amt:.2f} 亿元，"
                        f"最后15分钟占比 {l15_ratio:.1f}%，尾盘涨跌 {l30_ret:+.2f}%，近5日尾盘均值 {r.get('avg_late_30m_ratio_5d_pct', 0):.1f}%。"
                    ),
                    "metrics": {"late_30m_ratio_pct": l30_ratio, "late_30m_amount_yi": l30_amt},
                }
            )
        elif l30_amt >= min_l_amt and (
            l30_ratio >= float(late_cfg.get("warning_30m_ratio_pct", 24.0))
            or l15_ratio >= float(late_cfg.get("warning_15m_ratio_pct", 16.0))
        ):
            alerts.append(
                {
                    "id": f"{trade_date}-{code}-LATE30-WARN",
                    "level": "WARNING",
                    "category": "尾盘脉冲异动",
                    "code": code,
                    "name": name,
                    "title": f"{name}({code}) 尾盘30分钟放量占比 {l30_ratio:.1f}%（最后15分钟 {l15_ratio:.1f}%）",
                    "detail": (
                        f"样本日 {r.get('late_session_date', trade_date)} 尾盘30分钟成交 {l30_amt:.2f} 亿元"
                        f"（常态均匀基准 12.5%），尾盘价格变动 {l30_ret:+.2f}%。"
                    ),
                    "metrics": {"late_30m_ratio_pct": l30_ratio, "late_15m_ratio_pct": l15_ratio},
                }
            )

    # 3. Factor 2: CFFEX Index Futures Hedging & Purity Resonance Signals
    fut_cfg = rules.get("futures_hedging", {})
    fut_summary = summary.get("futures") or {}
    fut_products = fut_summary.get("products") or {}
    tot_ns_chg_1d = int(fut_summary.get("total_citic_net_short_chg_1d") or 0)
    shift_thresh = int(fut_cfg.get("total_net_short_shift_lots", 1400))

    if tot_ns_chg_1d <= -shift_thresh and (pool_flow_1d > 0 or pool_flow_5d > 30.0):
        alerts.append(
            {
                "id": f"{trade_date}-FUT-BULL-RESONANCE",
                "level": "WARNING",
                "category": "期现多头共振",
                "code": "POOL",
                "name": "中金所四大期指 × 核心宽基池",
                "title": f"中信期指四品种净空单单日大减 {tot_ns_chg_1d:+d} 手，宽基申购呈高纯度单边多头特征",
                "detail": (
                    f"期指结算日 {fut_summary.get('trade_date', '')}：IH/IF/IC/IM 中信席位净空单合计 {fut_summary.get('total_citic_net_short', 0):,} 手"
                    f"（单日 {tot_ns_chg_1d:+d} 手，折合空头对冲盘减少约 {abs(fut_summary.get('total_est_hedge_1d_yi', 0)):.1f} 亿元），排除大规模期现套利水分。"
                ),
                "metrics": {"total_citic_net_short_chg_1d": tot_ns_chg_1d},
            }
        )
    elif tot_ns_chg_1d >= shift_thresh and pool_flow_1d >= 20.0:
        alerts.append(
            {
                "id": f"{trade_date}-FUT-ARB-WARN",
                "level": "WARNING",
                "category": "期现套利水分提示",
                "code": "POOL",
                "name": "中金所四大期指 × 核心宽基池",
                "title": f"中信期指四品种净空单同步激增 {tot_ns_chg_1d:+d} 手，部分 ETF 净申购含套保/套利对冲盘",
                "detail": (
                    f"单日新增净空单折合约 {fut_summary.get('total_est_hedge_1d_yi', 0):+.1f} 亿元对冲市值，"
                    f"模型已自动按赛道折减国家队纯多头归因系数。"
                ),
                "metrics": {"total_citic_net_short_chg_1d": tot_ns_chg_1d},
            }
        )

    prod_spike = int(fut_cfg.get("product_net_short_spike_lots", 800))
    prod_drop = int(fut_cfg.get("product_net_short_drop_lots", -800))
    for p_code, p_data in fut_products.items():
        ns_1d = int(p_data.get("citic_net_short_chg_1d") or 0)
        if ns_1d <= prod_drop:
            alerts.append(
                {
                    "id": f"{trade_date}-FUT-{p_code}-DROP",
                    "level": "INFO",
                    "category": "期指空单回补",
                    "code": p_code,
                    "name": p_data["name"],
                    "title": f"{p_data['name']}({p_code}) 中信席位净空单大幅回落 {ns_1d:+d} 手（现净空 {p_data['citic_net_short']:,} 手）",
                    "detail": (
                        f"对应赛道（{'/'.join(p_data['index_groups'])}）空头套保压力减轻"
                        f"（单日折合 {p_data['est_hedge_notional_1d_yi']:+.1f} 亿元，近5日累计 {p_data['citic_net_short_chg_5d']:+d} 手）。"
                    ),
                    "metrics": {"citic_net_short_chg_1d": ns_1d},
                }
            )
        elif ns_1d >= prod_spike:
            alerts.append(
                {
                    "id": f"{trade_date}-FUT-{p_code}-SPIKE",
                    "level": "WARNING",
                    "category": "期指套保加空",
                    "code": p_code,
                    "name": p_data["name"],
                    "title": f"{p_data['name']}({p_code}) 中信席位净空单增加 {ns_1d:+d} 手（折合对冲 {p_data['est_hedge_notional_1d_yi']:+.1f} 亿元）",
                    "detail": f"注意甄别 {'/'.join(p_data['index_groups'])} ETF 申购中的期现套利对冲盘占比。",
                    "metrics": {"citic_net_short_chg_1d": ns_1d},
                }
            )

    alerts.sort(key=lambda a: (LEVEL_RANK.get(a["level"], 0), abs(next(iter(a["metrics"].values()), 0))), reverse=True)
    return alerts


def _post_json(url: str, payload: dict[str, Any], headers: dict[str, str] | None = None) -> tuple[int, str]:
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    hdrs = {"Content-Type": "application/json; charset=utf-8", "User-Agent": "national-team-etf-tracker/1.0"}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, data=body, headers=hdrs, method="POST")
    with urllib.request.urlopen(req, timeout=10.0) as resp:
        return resp.status, resp.read().decode("utf-8", errors="ignore")


def format_alert_markdown(summary: dict[str, Any], alerts: list[dict[str, Any]]) -> str:
    """Render concise Markdown summary suitable for GitHub Issues & IM webhooks."""
    td = summary.get("trade_date", "")
    crit_cnt = sum(1 for a in alerts if a["level"] == "CRITICAL")
    warn_cnt = sum(1 for a in alerts if a["level"] == "WARNING")
    fut = summary.get("futures") or {}
    lines = [
        f"## 国家队 ETF 异动预警日报 ({td})",
        "",
        f"- **监控标的规模**：{summary['total_aum_yi']:,.1f} 亿元（预计国家队持仓 **{summary['nt_total_value_yi']:,.1f} 亿元**，占比约 {summary['nt_pool_share_pct']:.1f}%）",
        f"- **全池成交与尾盘因子**：当日成交 {summary['total_amount_1d_yi']:,.1f} 亿元（20日量比 **{summary['pool_vol_ratio_20d']:.2f}x**）｜ 最新完整日尾盘30分钟成交 **{summary.get('total_late_30m_yi', 0):,.1f} 亿元（占比 {summary.get('pool_late_30m_ratio_pct', 0):.1f}%）**",
        f"- **全池估算净申赎**：单日 **{summary['total_flow_1d_yi']:+.1f} 亿元** ｜ 近5日 **{summary['total_flow_5d_yi']:+.1f} 亿元**（剔除套利后国家队5日预计 **{summary['nt_total_flow_5d_yi']:+.1f} 亿元**）",
        f"- **中金所期指辅助因子**：IH/IF/IC/IM 中信席位净空单合计 **{fut.get('total_citic_net_short', 0):,} 手**（单日 **{fut.get('total_citic_net_short_chg_1d', 0):+d} 手** ｜ 近5日 **{fut.get('total_citic_net_short_chg_5d', 0):+d} 手**）",
        f"- **触发预警统计**：一级预警（CRITICAL）**{crit_cnt}** 条 ｜ 二级预警（WARNING）**{warn_cnt}** 条",
        "",
        "### 核心异动信号明细",
        "",
    ]
    for a in alerts[:15]:
        badge = "[一级预警]" if a["level"] == "CRITICAL" else ("[二级预警]" if a["level"] == "WARNING" else "[观察信号]")
        lines.append(f"- **{badge} [{a['category']}] {a['title']}**")
        lines.append(f"  - {a['detail']}")
    lines.append("")
    lines.append("> 注：份额取自沪深交易所官方披露，期指持仓取自中金所官方前20会员排名，国家队持仓与申购纯度为量化高频估算，不构成投资建议。")
    return "\n".join(lines)


def dispatch_notifications(
    summary: dict[str, Any],
    alerts: list[dict[str, Any]],
    rules: dict[str, Any],
    enable_github_issue: bool = False,
) -> dict[str, str]:
    """Send triggered alerts to configured channels (GitHub Issue & IM Webhooks)."""
    results: dict[str, str] = {}
    notif_cfg = rules.get("notification", {})
    min_level = notif_cfg.get("webhook_min_level", "WARNING")
    min_rank = LEVEL_RANK.get(min_level, 2)

    qualifying = [a for a in alerts if LEVEL_RANK.get(a["level"], 0) >= min_rank]
    if not qualifying:
        return {"status": "no_qualifying_alerts"}

    md_text = format_alert_markdown(summary, qualifying)
    td = summary.get("trade_date", "")

    # 1. Feishu / Lark
    feishu_url = os.environ.get("FEISHU_WEBHOOK_URL", "").strip()
    if feishu_url:
        try:
            code, _ = _post_json(
                feishu_url,
                {
                    "msg_type": "interactive",
                    "card": {
                        "header": {
                            "title": {"tag": "plain_text", "content": f"国家队 ETF 异动预警 ({td})"},
                            "template": "red" if any(a["level"] == "CRITICAL" for a in qualifying) else "orange",
                        },
                        "elements": [{"tag": "markdown", "content": md_text}],
                    },
                },
            )
            results["feishu"] = f"sent ({code})"
        except Exception as exc:
            results["feishu"] = f"error: {exc}"

    # 2. WeCom (企业微信)
    wecom_url = os.environ.get("WECOM_WEBHOOK_URL", "").strip()
    if wecom_url:
        try:
            code, _ = _post_json(wecom_url, {"msgtype": "markdown", "markdown": {"content": md_text[:3800]}})
            results["wecom"] = f"sent ({code})"
        except Exception as exc:
            results["wecom"] = f"error: {exc}"

    # 3. DingTalk (钉钉)
    ding_url = os.environ.get("DINGTALK_WEBHOOK_URL", "").strip()
    if ding_url:
        try:
            code, _ = _post_json(
                ding_url,
                {"msgtype": "markdown", "markdown": {"title": f"国家队ETF预警 {td}", "text": md_text}},
            )
            results["dingtalk"] = f"sent ({code})"
        except Exception as exc:
            results["dingtalk"] = f"error: {exc}"

    # 4. Telegram Bot
    tg_token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    tg_chat = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if tg_token and tg_chat:
        try:
            tg_url = f"https://api.telegram.org/bot{tg_token}/sendMessage"
            plain_lines = [
                f"国家队 ETF 异动预警 ({td})",
                f"预计国家队总持仓: {summary['nt_total_value_yi']:,.1f} 亿元",
                f"当日净申赎: {summary['total_flow_1d_yi']:+.1f} 亿 | 近5日: {summary['total_flow_5d_yi']:+.1f} 亿",
                "",
            ] + [f"[{a['level']}] {a['title']}" for a in qualifying[:10]]
            code, _ = _post_json(tg_url, {"chat_id": tg_chat, "text": "\n".join(plain_lines)})
            results["telegram"] = f"sent ({code})"
        except Exception as exc:
            results["telegram"] = f"error: {exc}"

    # 5. Generic Custom Webhook
    custom_url = os.environ.get("CUSTOM_WEBHOOK_URL", "").strip()
    if custom_url:
        try:
            code, _ = _post_json(custom_url, {"trade_date": td, "summary": summary, "alerts": qualifying})
            results["custom_webhook"] = f"sent ({code})"
        except Exception as exc:
            results["custom_webhook"] = f"error: {exc}"

    # 6. GitHub Issue Auto-Alert (when running inside GitHub Actions or `--github-issue` enabled)
    gh_token = os.environ.get("GITHUB_TOKEN", "").strip()
    gh_repo = os.environ.get("GITHUB_REPOSITORY", "").strip()
    issue_levels = set(notif_cfg.get("create_github_issue_on", ["CRITICAL", "WARNING"]))
    has_issue_level = any(a["level"] in issue_levels for a in qualifying)

    if enable_github_issue and gh_token and gh_repo and has_issue_level:
        issue_title = f"[ETF异动预警] {td} 国家队核心宽基监测信号（5日净申赎 {summary['total_flow_5d_yi']:+.1f}亿）"
        headers = {
            "Authorization": f"Bearer {gh_token}",
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "national-team-etf-tracker",
        }
        try:
            # Check open issues to avoid duplicate creation on the same trading date
            list_url = f"https://api.github.com/repos/{gh_repo}/issues?state=open&per_page=15"
            req = urllib.request.Request(list_url, headers=headers)
            existing_num = None
            with urllib.request.urlopen(req, timeout=10.0) as resp:
                open_issues = json.loads(resp.read().decode("utf-8"))
                for iss in open_issues:
                    if f"[ETF异动预警] {td}" in str(iss.get("title", "")):
                        existing_num = iss["number"]
                        break

            if existing_num:
                patch_url = f"https://api.github.com/repos/{gh_repo}/issues/{existing_num}"
                body = json.dumps({"title": issue_title, "body": md_text}, ensure_ascii=False).encode("utf-8")
                preq = urllib.request.Request(
                    patch_url,
                    data=body,
                    headers={**headers, "Content-Type": "application/json"},
                    method="PATCH",
                )
                with urllib.request.urlopen(preq, timeout=10.0) as resp:
                    results["github_issue"] = f"updated #{existing_num} ({resp.status})"
            else:
                create_url = f"https://api.github.com/repos/{gh_repo}/issues"
                code, out = _post_json(
                    create_url,
                    {"title": issue_title, "body": md_text, "labels": ["etf-alert"]},
                    headers=headers,
                )
                num = json.loads(out).get("number")
                results["github_issue"] = f"created #{num} ({code})"
        except Exception as exc:
            # Retry without label in case label doesn't exist yet
            try:
                create_url = f"https://api.github.com/repos/{gh_repo}/issues"
                code, out = _post_json(
                    create_url,
                    {"title": issue_title, "body": md_text},
                    headers=headers,
                )
                num = json.loads(out).get("number")
                results["github_issue"] = f"created #{num} ({code})"
            except Exception as exc2:
                logger.warning("GitHub issue alert failed: %s / %s", exc, exc2)
                results["github_issue"] = f"error: {exc2}"

    return results
