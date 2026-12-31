"""Command-line interface for National Team ETF Daily Tracker (with Late-30m & CFFEX Futures factors)."""

from __future__ import annotations

import argparse
import json
import logging
from pathlib import Path
import sys
from typing import Any

from .alerts import dispatch_notifications, evaluate_alerts
from .estimator import analyze_etf, apply_futures_purity_factor, summarize_portfolio
from .fetcher import (
    fetch_all_klines,
    fetch_all_late_sessions,
    fetch_batch_quotes,
    sync_cffex_futures,
    sync_share_history,
)
from .reporter import write_all_outputs


def _repo_root() -> Path:
    return Path(__file__).resolve().parent.parent


def load_json(path: Path) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def cmd_track(args: argparse.Namespace) -> int:
    root = _repo_root()
    pool_cfg = load_json(Path(args.config) if args.config else root / "config" / "etf_pool.json")
    rules_cfg = load_json(Path(args.rules) if args.rules else root / "config" / "alert_rules.json")
    history_path = Path(args.history) if args.history else root / "data" / "history" / "shares_history.json"
    futures_path = root / "data" / "history" / "futures_history.json"

    etfs = pool_cfg.get("etfs", [])
    if not etfs:
        print("Error: No ETFs configured in etf_pool.json", file=sys.stderr)
        return 1

    logging.info("Fetching real-time/EOD quotes for %d National Team ETFs...", len(etfs))
    quotes = fetch_batch_quotes(etfs)

    logging.info("Fetching 35-day unadjusted daily K-lines...")
    klines = fetch_all_klines(etfs, days=35)

    logging.info("Fetching 5-day 1-minute series for Factor 1 (14:30-15:00 late-session pulse)...")
    late_sessions = fetch_all_late_sessions(etfs)

    logging.info("Syncing SSE/SZSE official ETF share history...")
    history_store = sync_share_history(etfs, klines, quotes, history_path=history_path, backfill_days=23)
    shares_db = history_store.get("shares", {})
    inst_db = history_store.get("inst_structure", {})

    sample_bars = klines.get("510300") or next((v for v in klines.values() if v), [])
    recent_dates = [b["date"] for b in sample_bars[-10:]]
    logging.info("Syncing CFFEX IH/IF/IC/IM institutional member positions for Factor 2...")
    futures_summary = sync_cffex_futures(recent_dates, futures_history_path=futures_path, lookback_days=7)

    etf_rows: list[dict[str, Any]] = []
    for e in etfs:
        code = e["code"]
        bars = klines.get(code, [])
        quote = quotes.get(code)
        if not bars and not quote:
            logging.warning("Skipping %s (%s): no market data returned", code, e["name"])
            continue
        row = analyze_etf(
            etf_cfg=e,
            quote=quote,
            bars=bars,
            share_series=shares_db.get(code, {}),
            inst_info=inst_db.get(code),
            late_info=late_sessions.get(code),
        )
        etf_rows.append(row)

    if not etf_rows:
        print("Error: Failed to analyze any ETFs.", file=sys.stderr)
        return 2

    # Apply Factor 2: CFFEX Futures Hedging / Spot-Futures Arbitrage Purity Filter
    apply_futures_purity_factor(etf_rows, futures_summary)

    summary = summarize_portfolio(etf_rows, futures_summary=futures_summary)
    alerts = evaluate_alerts(etf_rows, summary, rules_cfg)

    outputs = write_all_outputs(
        repo_root=root,
        summary=summary,
        etf_rows=etf_rows,
        alerts=alerts,
        pool_meta=pool_cfg.get("meta", {}),
        rules=rules_cfg,
    )

    if args.json:
        print(json.dumps({"summary": summary, "alerts": alerts}, ensure_ascii=False, indent=2))
    else:
        _print_terminal_summary(summary, etf_rows, alerts, outputs)

    if args.notify or args.github_issue:
        notif_res = dispatch_notifications(
            summary=summary,
            alerts=alerts,
            rules=rules_cfg,
            enable_github_issue=bool(args.github_issue),
        )
        logging.info("Notification dispatch results: %s", notif_res)

    return 0


def _print_terminal_summary(
    summary: dict[str, Any],
    etf_rows: list[dict[str, Any]],
    alerts: list[dict[str, Any]],
    outputs: dict[str, Path],
) -> None:
    td = summary["trade_date"]
    sd = summary["share_data_date"]
    ld = summary.get("late_session_date", "")
    fut = summary.get("futures") or {}
    session_tag = "盘中实时" if summary.get("is_intraday") else "收盘"
    print("=" * 112)
    print(
        f" 国家队 ETF 每日追踪快报 | 行情日: {td} ({session_tag}) | 官方份额日: {sd} | 尾盘样本日: {ld} | 期指日: {fut.get('trade_date', '--')}"
    )
    print("=" * 112)
    print(
        f" 监控总规模: {summary['total_aum_yi']:,.2f} 亿元   "
        f"国家队预计持仓: {summary['nt_total_value_yi']:,.2f} 亿元 "
        f"(区间 {summary['nt_total_value_range_yi'][0]:,.0f}~{summary['nt_total_value_range_yi'][1]:,.0f} 亿 / 占比 {summary['nt_pool_share_pct']:.1f}%)"
    )
    print(
        f" 当日总成交: {summary['total_amount_1d_yi']:,.2f} 亿元 (折算20日量比 {summary['pool_vol_ratio_20d']:.2f}x)   "
        f"尾盘30分成交: {summary['total_late_30m_yi']:,.2f} 亿元 (占比 {summary['pool_late_30m_ratio_pct']:.1f}%)"
    )
    print(
        f" 单日净申赎: {summary['total_flow_1d_yi']:+.2f} 亿 (提纯国家队 {summary['nt_total_flow_1d_yi']:+.2f} 亿)   "
        f"近5日净申赎: {summary['total_flow_5d_yi']:+.2f} 亿 (提纯国家队 {summary['nt_total_flow_5d_yi']:+.2f} 亿)"
    )
    print(
        f" 中信期指净空单(IH/IF/IC/IM): {fut.get('total_citic_net_short', 0):,} 手   "
        f"单日变动: {fut.get('total_citic_net_short_chg_1d', 0):+d} 手 ({fut.get('total_est_hedge_1d_yi', 0):+.1f}亿)   "
        f"近5日变动: {fut.get('total_citic_net_short_chg_5d', 0):+d} 手 ({fut.get('total_est_hedge_5d_yi', 0):+.1f}亿)"
    )
    print("-" * 112)
    print(f" 触发预警信号 ({len(alerts)} 条):")
    if not alerts:
        print("   [平稳] 未触发异常放量或大额申赎阈值")
    else:
        for a in alerts[:9]:
            print(f"   [{a['level']:<8}] [{a['category']}] {a['title']}")
    print("-" * 112)
    header = (
        f" {'代码':<6} {'名称':<13} {'最新价':>7} {'当日%':>7} {'成交(亿)':>8} {'量比':>6} "
        f"{'尾盘30m':>7} {'1日流向':>8} {'5日流向':>9} {'纯度':>6} {'国家队预计(亿)':>12} {'状态 / 纯度判定'}"
    )
    print(header)
    print("-" * 112)
    for r in sorted(etf_rows, key=lambda x: (x["nt_activity_score"], x["amount_1d_yi"]), reverse=True):
        print(
            f" {r['code']:<6} {r['name']:<12} {r['price']:>7.3f} {r['change_1d_pct']:>+6.2f}% "
            f"{r['amount_1d_yi']:>8.2f} {r['vol_ratio_20d']:>5.2f}x "
            f"{r['late_30m_ratio_pct']:>6.1f}% {r['net_flow_1d_yi']:>+7.2f}亿 {r['net_flow_5d_yi']:>+8.2f}亿 "
            f"{r['nt_purity_pct']:>5.0f}% {r['nt_est_value_yi']:>11.2f}亿  {r['nt_action_tag']} · {r['nt_purity_tag']}"
        )
    print("=" * 112)
    print(f" 已生成日报: {outputs['latest_md']}")
    print(f" 看板数据包: {outputs['dashboard_json']}")


def cmd_list_pool(args: argparse.Namespace) -> int:
    root = _repo_root()
    pool_cfg = load_json(Path(args.config) if args.config else root / "config" / "etf_pool.json")
    etfs = pool_cfg.get("etfs", [])
    print(f"当前配置国家队监控 ETF 共 {len(etfs)} 只：")
    for e in etfs:
        holders = " / ".join(e.get("holder_entities", []))
        print(
            f"  - {e['code']} ({e['exchange'].upper()}) {e['name']:<15} "
            f"[{e['index_group']:<7}] 基准汇金系占比: {e['baseline_nt_ratio']*100:4.1f}% | {holders}"
        )
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="nt-etf-tracker",
        description="国家队 ETF 每日追踪、尾盘30分脉冲、期指套利剥离、持仓预计与异动预警工具",
    )
    parser.add_argument("-v", "--verbose", action="store_true", help="输出详细调试日志")
    sub = parser.add_subparsers(dest="command")

    p_track = sub.add_parser("track", help="抓取最新行情、分钟线、官方份额与期指持仓，更新估算与看板")
    p_track.add_argument("--config", help="自定义 ETF 池配置 JSON 路径")
    p_track.add_argument("--rules", help="自定义预警规则 JSON 路径")
    p_track.add_argument("--history", help="历史份额存储 JSON 路径")
    p_track.add_argument("--notify", action="store_true", help="向已配置的 Webhook 渠道发送异动通知")
    p_track.add_argument("--github-issue", action="store_true", help="触发阈值时自动创建/更新当日 GitHub Issue 预警")
    p_track.add_argument("--json", action="store_true", help="以纯 JSON 格式向标准输出打印摘要结果")

    p_list = sub.add_parser("list-pool", help="查看当前监控的国家队核心宽基 ETF 列表")
    p_list.add_argument("--config", help="自定义 ETF 池配置 JSON 路径")

    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    logging.basicConfig(
        level=logging.DEBUG if getattr(args, "verbose", False) else logging.INFO,
        format="%(asctime)s [%(levelname)s] %(message)s",
        datefmt="%H:%M:%S",
    )
    if args.command in (None, "track"):
        if args.command is None:
            args = parser.parse_args(["track"])
        return cmd_track(args)
    if args.command == "list-pool":
        return cmd_list_pool(args)
    parser.print_help()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
