"""Daily Markdown report generator, dashboard JSON/JS exporter, and README snapshot updater."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
from typing import Any

CST = timezone(timedelta(hours=8))

SNAPSHOT_START = "<!-- DAILY_SNAPSHOT_START -->"
SNAPSHOT_END = "<!-- DAILY_SNAPSHOT_END -->"


def _fmt_signed(val: float, digits: int = 2) -> str:
    return f"{val:+.{digits}f}"


def generate_markdown_report(
    summary: dict[str, Any],
    etf_rows: list[dict[str, Any]],
    alerts: list[dict[str, Any]],
    updated_at: str,
) -> str:
    """Build full daily Markdown tracking report including Late-30m & CFFEX Futures factors."""
    td = summary["trade_date"]
    sd = summary["share_data_date"]
    ld = summary.get("late_session_date", "--")
    fut = summary.get("futures") or {}
    fd = fut.get("trade_date", "--")
    crit_cnt = sum(1 for a in alerts if a["level"] == "CRITICAL")
    warn_cnt = sum(1 for a in alerts if a["level"] == "WARNING")

    lines = [
        f"# 国家队 ETF 每日追踪日报（{td}）",
        "",
        f"> 更新时间：{updated_at} (北京时间) ｜ 行情日：`{td}` ｜ 官方份额结算日：`{sd}` ｜ 尾盘样本日：`{ld}` ｜ 中金所期指日：`{fd}`",
        "",
        "## 一、核心全景与双辅助因子总览",
        "",
        "| 指标 | 最新数值 | 补充说明 |",
        "| :--- | ---: | :--- |",
        f"| **监控核心宽基规模** | **{summary['total_aum_yi']:,.2f} 亿元** | 覆盖 {summary['etf_count']} 只重仓宽基，合计 {summary['total_shares_yi']:,.2f} 亿份 |",
        f"| **国家队预计持仓总市值** | **{summary['nt_total_value_yi']:,.2f} 亿元** | 估算区间 `{summary['nt_total_value_range_yi'][0]:,.1f} ~ {summary['nt_total_value_range_yi'][1]:,.1f}` 亿元（占监控池 **{summary['nt_pool_share_pct']:.1f}%**） |",
        f"| **当日全池成交总额** | **{summary['total_amount_1d_yi']:,.2f} 亿元** | 折算20日均量量比 **{summary['pool_vol_ratio_20d']:.2f}x** |",
        f"| **辅助因子①：尾盘30分钟成交** | **{summary['total_late_30m_yi']:,.2f} 亿元** | 占全天成交 **{summary['pool_late_30m_ratio_pct']:.1f}%**（均匀基准 `12.5%`，样本日 `{ld}`） |",
        f"| **辅助因子②：中信期指净空单** | **{fut.get('total_citic_net_short', 0):,} 手** | IH/IF/IC/IM 四品种单日 **{fut.get('total_citic_net_short_chg_1d', 0):+d} 手**（`{fut.get('total_est_hedge_1d_yi', 0):+.1f}亿`）｜ 近5日 **{fut.get('total_citic_net_short_chg_5d', 0):+d} 手** |",
        f"| **单日估算资金净申赎** | **{_fmt_signed(summary['total_flow_1d_yi'])} 亿元** | 剔除期现套利后国家队单日边际 **{_fmt_signed(summary['nt_total_flow_1d_yi'])} 亿元** |",
        f"| **近5日累计资金净申赎** | **{_fmt_signed(summary['total_flow_5d_yi'])} 亿元** | 剔除期现套利后国家队近5日累计 **{_fmt_signed(summary['nt_total_flow_5d_yi'])} 亿元** |",
        f"| **近20日累计资金净申赎** | **{_fmt_signed(summary['total_flow_20d_yi'])} 亿元** | 中期宽基资金净流向参考 |",
        f"| **今日异动预警信号** | **{len(alerts)} 条** | 一级预警 `{crit_cnt}` 条 / 二级预警 `{warn_cnt}` 条 |",
        "",
        "## 二、中金所股指期货（IH / IF / IC / IM）中信席位套保与套利监测",
        "",
        "| 期指品种 | 对应宽基赛道 | 中信多单(增减) | 中信空单(增减) | 中信净空单(手) | 单日净空变动 | 近5日净空变动 | 折合对冲盘(1日/5日) |",
        "| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |",
    ]

    for p_code in ("IH", "IF", "IC", "IM"):
        p = (fut.get("products") or {}).get(p_code)
        if not p:
            continue
        lines.append(
            f"| **{p['product']} {p['name']}** | {' / '.join(p['index_groups'])} | "
            f"{p['citic_long']:,} (`{p['citic_long_chg']:+d}`) | {p['citic_short']:,} (`{p['citic_short_chg']:+d}`) | "
            f"**{p['citic_net_short']:,}** | **{p['citic_net_short_chg_1d']:+d}** | **{p['citic_net_short_chg_5d']:+d}** | "
            f"{p['est_hedge_notional_1d_yi']:+.1f}亿 / {p['est_hedge_notional_5d_yi']:+.1f}亿 |"
        )

    lines.extend(
        [
            "",
            "## 三、异动预警雷达",
            "",
        ]
    )

    if not alerts:
        lines.append("- 今日核心宽基池运行平稳，未触发显著放量、尾盘突击或大额申赎预警阈值。")
    else:
        for a in alerts:
            tag = "🔴 一级预警" if a["level"] == "CRITICAL" else ("🟠 二级预警" if a["level"] == "WARNING" else "🔵 观察信号")
            lines.append(f"- **{tag}｜[{a['category']}] {a['title']}**")
            lines.append(f"  - {a['detail']}")

    lines.extend(
        [
            "",
            "## 四、按宽基指数赛道透视（5日流向与尾盘集中度）",
            "",
            "| 宽基赛道 | 挂钩期指 | 当日成交(亿) | 20日量比 | 尾盘30分占比 | 单日净申赎(亿) | 近5日净申赎(亿) | 提纯后5日国家队(亿) | 国家队预计持仓(亿) |",
            "| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
        ]
    )
    for g in summary["index_groups"]:
        lines.append(
            f"| **{g['index_group']}** | `{g['linked_futures']}` | {g['amount_1d_yi']:,.2f} | {g['vol_ratio_20d']:.2f}x | "
            f"{g['late_30m_ratio_pct']:.1f}% | {_fmt_signed(g['net_flow_1d_yi'])} | **{_fmt_signed(g['net_flow_5d_yi'])}** | "
            f"{_fmt_signed(g['nt_est_flow_5d_yi'])} | {g['nt_est_value_yi']:,.2f} |"
        )

    lines.extend(
        [
            "",
            "## 五、单只 ETF 追踪、双辅助因子与国家队持仓预计明细",
            "",
            "| 代码 | 名称 | 最新价 | 当日涨跌 | 成交额(亿) | 20日量比 | 尾盘30分占比 | 单日净申赎(亿) | 5日净申赎(亿) | 申购纯度 | 国家队预计持仓(亿) | 评分 | 状态 / 纯度判定 |",
            "| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | :--- |",
        ]
    )

    sorted_rows = sorted(etf_rows, key=lambda x: (x["nt_activity_score"], x["amount_1d_yi"]), reverse=True)
    for r in sorted_rows:
        lines.append(
            f"| `{r['code']}` | {r['name']} | {r['price']:.3f} | {_fmt_signed(r['change_1d_pct'])}% | "
            f"{r['amount_1d_yi']:,.2f} | {r['vol_ratio_20d']:.2f}x | **{r['late_30m_ratio_pct']:.1f}%** | "
            f"{_fmt_signed(r['net_flow_1d_yi'])} | **{_fmt_signed(r['net_flow_5d_yi'])}** | {r['nt_purity_pct']:.0f}% | "
            f"**{r['nt_est_value_yi']:,.2f}** | {r['nt_activity_score']} | {r['nt_action_tag']} · {r['nt_purity_tag']} |"
        )

    lines.extend(
        [
            "",
            "---",
            "*方法论说明：ETF 份额取自上交所/深交所官方披露；尾盘30分钟（14:30-15:00）成交占比取自逐分钟成交序列（均匀基准 12.5%）；股指期货持仓取自中金所（CFFEX）每日公布的前20会员持仓排名（重点跟踪中信期货代客席位净空单变动以剥离期现套利申购水分）。所有估算数据仅供量化研究参考，不构成投资建议。*",
            "",
        ]
    )
    return "\n".join(lines)


def build_readme_snapshot_block(
    summary: dict[str, Any],
    etf_rows: list[dict[str, Any]],
    alerts: list[dict[str, Any]],
    updated_at: str,
) -> str:
    """Build compact live snapshot table embedded inside README.md."""
    td = summary["trade_date"]
    fut = summary.get("futures") or {}
    crit_cnt = sum(1 for a in alerts if a["level"] == "CRITICAL")
    warn_cnt = sum(1 for a in alerts if a["level"] == "WARNING")

    top_rows = sorted(etf_rows, key=lambda x: abs(x["net_flow_5d_yi"]), reverse=True)[:10]
    lines = [
        SNAPSHOT_START,
        f"### 最新追踪快照（行情日：`{td}` ｜ 更新于 `{updated_at} CST`）",
        "",
        f"- **国家队预计持仓总规模**：**{summary['nt_total_value_yi']:,.2f} 亿元**（占监控池 {summary['total_aum_yi']:,.2f} 亿元的 **{summary['nt_pool_share_pct']:.1f}%**）",
        f"- **全池成交与资金流向**：当日成交 **{summary['total_amount_1d_yi']:,.2f} 亿元**（量比 `{summary['pool_vol_ratio_20d']:.2f}x`）｜ 单日净申赎 **{_fmt_signed(summary['total_flow_1d_yi'])} 亿元** ｜ 近5日累计 **{_fmt_signed(summary['total_flow_5d_yi'])} 亿元**（提纯后国家队5日预计 **{_fmt_signed(summary['nt_total_flow_5d_yi'])} 亿元**）",
        f"- **双辅助因子**：尾盘30分钟成交 **{summary['total_late_30m_yi']:,.2f} 亿元（占比 `{summary['pool_late_30m_ratio_pct']:.1f}%`）** ｜ 中金所 IH/IF/IC/IM 中信净空单 **{fut.get('total_citic_net_short', 0):,} 手**（单日 `{fut.get('total_citic_net_short_chg_1d', 0):+d}` 手 / 近5日 `{fut.get('total_citic_net_short_chg_5d', 0):+d}` 手）",
        f"- **今日异动预警**：共 **{len(alerts)}** 条信号（一级预警 `{crit_cnt}` 条 / 二级预警 `{warn_cnt}` 条）",
        "",
        "| 代码 | ETF 名称 | 成交(亿) | 量比 | 尾盘30m占比 | 单日净申赎(亿) | 5日净申赎(亿) | 申购纯度 | 国家队预计持仓(亿) | 状态与纯度判定 |",
        "| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |",
    ]
    for r in top_rows:
        lines.append(
            f"| `{r['code']}` | {r['name']} | {r['amount_1d_yi']:,.2f} | {r['vol_ratio_20d']:.2f}x | "
            f"{r['late_30m_ratio_pct']:.1f}% | {_fmt_signed(r['net_flow_1d_yi'])} | "
            f"**{_fmt_signed(r['net_flow_5d_yi'])}** | {r['nt_purity_pct']:.0f}% | {r['nt_est_value_yi']:,.2f} | {r['nt_action_tag']} · {r['nt_purity_tag']} |"
        )
    lines.append("")
    lines.append("*完整 18 只标的交互式图表、中金所四大期指席位拆解与预警详情请查看 GitHub Pages 在线看板或 [`data/reports/latest.md`](data/reports/latest.md)。*")
    lines.append(SNAPSHOT_END)
    return "\n".join(lines)


def write_all_outputs(
    repo_root: Path,
    summary: dict[str, Any],
    etf_rows: list[dict[str, Any]],
    alerts: list[dict[str, Any]],
    pool_meta: dict[str, Any],
    rules: dict[str, Any],
) -> dict[str, Path]:
    """Persist JSON/JS dashboard payloads, daily Markdown reports, and README snapshot."""
    updated_at = datetime.now(CST).strftime("%Y-%m-%d %H:%M:%S")
    td = summary["trade_date"] or datetime.now(CST).strftime("%Y-%m-%d")

    payload = {
        "updated_at": updated_at,
        "meta": pool_meta,
        "rules": rules,
        "summary": summary,
        "alerts": alerts,
        "etfs": etf_rows,
    }

    docs_data_dir = repo_root / "docs" / "data"
    docs_data_dir.mkdir(parents=True, exist_ok=True)
    json_path = docs_data_dir / "latest.json"
    js_path = docs_data_dir / "dashboard_data.js"

    json_str = json.dumps(payload, ensure_ascii=False, indent=2)
    json_path.write_text(json_str + "\n", encoding="utf-8")
    js_path.write_text(
        f"window.__ETF_DASHBOARD_DATA__ = {json_str};\n",
        encoding="utf-8",
    )

    reports_dir = repo_root / "data" / "reports"
    reports_dir.mkdir(parents=True, exist_ok=True)
    md_content = generate_markdown_report(summary, etf_rows, alerts, updated_at)
    latest_md_path = reports_dir / "latest.md"
    dated_md_path = reports_dir / f"{td}.md"
    latest_md_path.write_text(md_content, encoding="utf-8")
    dated_md_path.write_text(md_content, encoding="utf-8")

    readme_path = repo_root / "README.md"
    if readme_path.exists():
        readme_txt = readme_path.read_text(encoding="utf-8")
        if SNAPSHOT_START in readme_txt and SNAPSHOT_END in readme_txt:
            start_idx = readme_txt.index(SNAPSHOT_START)
            end_idx = readme_txt.index(SNAPSHOT_END) + len(SNAPSHOT_END)
            block = build_readme_snapshot_block(summary, etf_rows, alerts, updated_at)
            updated_readme = readme_txt[:start_idx] + block + readme_txt[end_idx:]
            readme_path.write_text(updated_readme, encoding="utf-8")

    return {
        "dashboard_json": json_path,
        "dashboard_js": js_path,
        "latest_md": latest_md_path,
        "dated_md": dated_md_path,
    }
