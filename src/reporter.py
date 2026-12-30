"""Daily Markdown report generator, dashboard JSON/JS exporter, and README snapshot updater."""

from __future__ import annotations

from datetime import datetime, timezone, timedelta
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
    """Build full daily Markdown tracking report."""
    td = summary["trade_date"]
    sd = summary["share_data_date"]
    crit_cnt = sum(1 for a in alerts if a["level"] == "CRITICAL")
    warn_cnt = sum(1 for a in alerts if a["level"] == "WARNING")

    lines = [
        f"# 国家队 ETF 每日追踪日报（{td}）",
        "",
        f"> 更新时间：{updated_at} (北京时间) ｜ 行情交易日：`{td}` ｜ 最新官方份额结算日：`{sd}`",
        "",
        "## 一、核心全景指标",
        "",
        "| 指标 | 最新数值 | 补充说明 |",
        "| :--- | ---: | :--- |",
        f"| **监控核心宽基规模** | **{summary['total_aum_yi']:,.2f} 亿元** | 覆盖 {summary['etf_count']} 只重仓宽基，合计 {summary['total_shares_yi']:,.2f} 亿份 |",
        f"| **国家队预计持仓总市值** | **{summary['nt_total_value_yi']:,.2f} 亿元** | 估算区间 `{summary['nt_total_value_range_yi'][0]:,.1f} ~ {summary['nt_total_value_range_yi'][1]:,.1f}` 亿元（占监控池 **{summary['nt_pool_share_pct']:.1f}%**） |",
        f"| **当日全池成交总额** | **{summary['total_amount_1d_yi']:,.2f} 亿元** | 较20日均量量比 **{summary['pool_vol_ratio_20d']:.2f}x** |",
        f"| **单日估算资金净申赎** | **{_fmt_signed(summary['total_flow_1d_yi'])} 亿元** | 预计国家队单日边际净变动 **{_fmt_signed(summary['nt_total_flow_1d_yi'])} 亿元** |",
        f"| **近5日累计资金净申赎** | **{_fmt_signed(summary['total_flow_5d_yi'])} 亿元** | 预计国家队近5日累计净变动 **{_fmt_signed(summary['nt_total_flow_5d_yi'])} 亿元** |",
        f"| **近20日累计资金净申赎** | **{_fmt_signed(summary['total_flow_20d_yi'])} 亿元** | 中期宽基资金净流向参考 |",
        f"| **今日异动预警信号** | **{len(alerts)} 条** | 一级预警 `{crit_cnt}` 条 / 二级预警 `{warn_cnt}` 条 |",
        "",
        "## 二、异动预警雷达",
        "",
    ]

    if not alerts:
        lines.append("- 今日核心宽基池运行平稳，未触发显著放量或大额申赎预警阈值。")
    else:
        for a in alerts:
            tag = "🔴 一级预警" if a["level"] == "CRITICAL" else ("🟠 二级预警" if a["level"] == "WARNING" else "🔵 观察信号")
            lines.append(f"- **{tag}｜[{a['category']}] {a['title']}**")
            lines.append(f"  - {a['detail']}")

    lines.extend(
        [
            "",
            "## 三、按宽基指数赛道透视（5日资金方向）",
            "",
            "| 宽基赛道 | 标的数 | 当日成交(亿) | 20日量比 | 单日净申赎(亿) | 近5日净申赎(亿) | 近20日净申赎(亿) | 国家队预计持仓(亿) |",
            "| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: |",
        ]
    )
    for g in summary["index_groups"]:
        lines.append(
            f"| **{g['index_group']}** | {g['etf_count']} | {g['amount_1d_yi']:,.2f} | {g['vol_ratio_20d']:.2f}x | "
            f"{_fmt_signed(g['net_flow_1d_yi'])} | **{_fmt_signed(g['net_flow_5d_yi'])}** | "
            f"{_fmt_signed(g['net_flow_20d_yi'])} | {g['nt_est_value_yi']:,.2f} |"
        )

    lines.extend(
        [
            "",
            "## 四、单只 ETF 追踪与国家队持仓预计明细",
            "",
            "| 代码 | 名称 | 最新价 | 当日涨跌 | 成交额(亿) | 20日量比 | 5日涨跌 | 单日净申赎(亿) | 5日净申赎(亿) | 最新份额(亿份) | 国家队预计持仓(亿) | 预计占比 | 参与度评分 | 状态判定 |",
            "| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | :--- |",
        ]
    )

    sorted_rows = sorted(etf_rows, key=lambda x: (x["nt_activity_score"], x["amount_1d_yi"]), reverse=True)
    for r in sorted_rows:
        lines.append(
            f"| `{r['code']}` | {r['name']} | {r['price']:.3f} | {_fmt_signed(r['change_1d_pct'])}% | "
            f"{r['amount_1d_yi']:,.2f} | {r['vol_ratio_20d']:.2f}x | {_fmt_signed(r['change_5d_pct'])}% | "
            f"{_fmt_signed(r['net_flow_1d_yi'])} | **{_fmt_signed(r['net_flow_5d_yi'])}** | "
            f"{r['latest_shares_yi']:,.2f} | **{r['nt_est_value_yi']:,.2f}** | {r['nt_est_ratio_pct']:.1f}% | "
            f"{r['nt_activity_score']} | {r['nt_action_tag']} |"
        )

    lines.extend(
        [
            "",
            "---",
            "*方法论说明：ETF 每日总份额取自上交所、深交所官方披露，日度资金净申赎 = 份额变动 × 当日成交均价/收盘价。国家队（中央汇金投资、中央汇金资管、汇金资管计划、国新投资等）确切持仓每半年随基金年报/半年报披露一次；本工具以最新定期报告披露比例与机构持有占比为基准锚点，结合异常放量与申赎边际归因模型进行日度高频跟踪估算，仅供量化研究参考，不构成投资建议。*",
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
    crit_cnt = sum(1 for a in alerts if a["level"] == "CRITICAL")
    warn_cnt = sum(1 for a in alerts if a["level"] == "WARNING")

    top_rows = sorted(etf_rows, key=lambda x: abs(x["net_flow_5d_yi"]), reverse=True)[:10]
    lines = [
        SNAPSHOT_START,
        f"### 最新追踪快照（交易日：`{td}` ｜ 更新于 `{updated_at} CST`）",
        "",
        f"- **国家队预计持仓总规模**：**{summary['nt_total_value_yi']:,.2f} 亿元**（占监控池 {summary['total_aum_yi']:,.2f} 亿元的 **{summary['nt_pool_share_pct']:.1f}%**）",
        f"- **全池成交与资金流向**：当日成交 **{summary['total_amount_1d_yi']:,.2f} 亿元**（量比 `{summary['pool_vol_ratio_20d']:.2f}x`）｜ 单日净申赎 **{_fmt_signed(summary['total_flow_1d_yi'])} 亿元** ｜ 近5日累计 **{_fmt_signed(summary['total_flow_5d_yi'])} 亿元**",
        f"- **今日异动预警**：共 **{len(alerts)}** 条信号（一级预警 `{crit_cnt}` 条 / 二级预警 `{warn_cnt}` 条）",
        "",
        "| 代码 | ETF 名称 | 当日成交(亿) | 20日量比 | 5日涨跌 | 单日净申赎(亿) | 5日净申赎(亿) | 国家队预计持仓(亿) | 状态信号 |",
        "| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |",
    ]
    for r in top_rows:
        lines.append(
            f"| `{r['code']}` | {r['name']} | {r['amount_1d_yi']:,.2f} | {r['vol_ratio_20d']:.2f}x | "
            f"{_fmt_signed(r['change_5d_pct'])}% | {_fmt_signed(r['net_flow_1d_yi'])} | "
            f"**{_fmt_signed(r['net_flow_5d_yi'])}** | {r['nt_est_value_yi']:,.2f} | {r['nt_action_tag']} |"
        )
    lines.append("")
    lines.append("*完整 18 只标的交互式图表、持仓区间拆解与预警详情请查看 GitHub Pages 在线看板或 [`data/reports/latest.md`](data/reports/latest.md)。*")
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

    # 1. Dashboard JSON + local file:// compatible JS bundle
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

    # 2. Markdown Reports (latest.md + dated archive)
    reports_dir = repo_root / "data" / "reports"
    reports_dir.mkdir(parents=True, exist_ok=True)
    md_content = generate_markdown_report(summary, etf_rows, alerts, updated_at)
    latest_md_path = reports_dir / "latest.md"
    dated_md_path = reports_dir / f"{td}.md"
    latest_md_path.write_text(md_content, encoding="utf-8")
    dated_md_path.write_text(md_content, encoding="utf-8")

    # 3. Update README.md live snapshot block if markers exist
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
