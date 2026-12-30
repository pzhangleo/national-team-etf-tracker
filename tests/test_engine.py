"""Unit tests for National Team ETF analytics, 5-day flow engine, and alert detectors."""

from __future__ import annotations

import unittest

from src.alerts import evaluate_alerts
from src.estimator import analyze_etf, summarize_portfolio


class TestEstimatorAndAlerts(unittest.TestCase):
    def setUp(self) -> None:
        self.etf_cfg = {
            "code": "510300",
            "name": "华泰柏瑞沪深300ETF",
            "exchange": "sh",
            "index_group": "沪深300",
            "tier": "core_flagship",
            "baseline_nt_ratio": 0.78,
            "holder_entities": ["中央汇金投资", "中央汇金资管"],
            "note": "测试样本",
        }
        self.bars = []
        for idx in range(1, 22):
            dt = f"2026-12-{idx:02d}"
            self.bars.append(
                {
                    "date": dt,
                    "open": 4.00,
                    "close": 4.00 + idx * 0.01,
                    "high": 4.05 + idx * 0.01,
                    "low": 3.96 + idx * 0.01,
                    "vol_lots": 8_000_000.0,
                    "amount_yi": 32.0,
                }
            )
        # Surge on last bar with intraday dip & strong rebound
        self.bars[-1].update(
            {
                "open": 4.18,
                "low": 4.12,
                "high": 4.24,
                "close": 4.23,
                "vol_lots": 24_000_000.0,
                "amount_yi": 98.0,
            }
        )
        self.shares = {
            f"2026-12-{idx:02d}": 650.0 + idx * 1.5 for idx in range(1, 21)
        }
        # Big creation on latest day (+8.0 亿份 -> ~+33.8 亿元)
        self.shares["2026-12-21"] = self.shares["2026-12-20"] + 8.0

    def test_analyze_etf_metrics_and_nt_holdings(self) -> None:
        row = analyze_etf(
            etf_cfg=self.etf_cfg,
            quote=None,
            bars=self.bars,
            share_series=self.shares,
            inst_info={"report_date": "2026-06-30", "inst_ratio": 0.85, "total_shares_yi": 600.0},
        )
        self.assertEqual(row["code"], "510300")
        self.assertGreater(row["vol_ratio_20d"], 2.8)
        self.assertAlmostEqual(row["share_change_1d_yi"], 8.0, places=2)
        self.assertGreater(row["net_flow_1d_yi"], 30.0)
        self.assertGreater(row["net_flow_5d_yi"], 50.0)
        self.assertGreater(row["nt_est_value_yi"], 2000.0)
        self.assertGreaterEqual(row["nt_activity_score"], 70)
        self.assertEqual(row["nt_action_tag"], "疑似护盘增持")

    def test_alert_triggers(self) -> None:
        row = analyze_etf(
            etf_cfg=self.etf_cfg,
            quote=None,
            bars=self.bars,
            share_series=self.shares,
        )
        summary = summarize_portfolio([row])
        rules = {
            "volume_surge": {"warning_ratio_20d": 1.8, "critical_ratio_20d": 2.8, "min_turnover_yi": 8.0, "mega_single_turnover_yi": 80.0},
            "daily_flow": {"warning_net_flow_yi": 8.0, "critical_net_flow_yi": 20.0, "warning_share_change_pct": 2.0, "critical_share_change_pct": 4.5},
            "five_day_trend": {"warning_5d_flow_yi": 25.0, "critical_5d_flow_yi": 60.0, "sustained_inflow_days": 3},
            "intraday_support": {"min_dip_pct": -0.6, "min_rebound_ratio": 0.55, "min_vol_ratio_20d": 1.4},
            "market_resonance": {"pool_daily_flow_warning_yi": 50.0, "pool_daily_flow_critical_yi": 120.0, "pool_5d_flow_critical_yi": 300.0, "simultaneous_surge_count": 4},
        }
        alerts = evaluate_alerts([row], summary, rules)
        categories = {a["category"] for a in alerts}
        self.assertIn("成交爆量", categories)
        self.assertIn("单日申赎异动", categories)
        self.assertIn("盘中逆势托底", categories)


if __name__ == "__main__":
    unittest.main()
