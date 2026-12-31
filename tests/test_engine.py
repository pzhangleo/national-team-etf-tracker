"""Unit tests for National Team ETF analytics, late-30m pulse, CFFEX futures purity filter, and alerts."""

from __future__ import annotations

import unittest

from src.alerts import evaluate_alerts
from src.estimator import analyze_etf, apply_futures_purity_factor, summarize_portfolio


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
        self.shares["2026-12-21"] = self.shares["2026-12-20"] + 8.0

        self.late_info = {
            "latest": {
                "date": "2026-12-21",
                "full_amount_yi": 98.0,
                "late_30m_amount_yi": 36.5,
                "late_15m_amount_yi": 24.0,
                "late_30m_ratio_pct": 37.24,
                "late_15m_ratio_pct": 24.49,
                "late_30m_intensity": 2.98,
                "late_30m_return_pct": 0.45,
            },
            "avg_late_30m_ratio_5d_pct": 26.5,
            "sum_late_30m_5d_yi": 68.0,
            "history": [
                {
                    "date": "2026-12-21",
                    "full_amount_yi": 98.0,
                    "late_30m_amount_yi": 36.5,
                    "late_15m_amount_yi": 24.0,
                    "late_30m_ratio_pct": 37.24,
                    "late_15m_ratio_pct": 24.49,
                    "late_30m_intensity": 2.98,
                    "late_30m_return_pct": 0.45,
                }
            ],
            "intraday": {"is_intraday": False, "elapsed_mins": 240},
        }

    def test_analyze_etf_and_pure_bull_futures(self) -> None:
        row = analyze_etf(
            etf_cfg=self.etf_cfg,
            quote=None,
            bars=self.bars,
            share_series=self.shares,
            inst_info={"report_date": "2026-06-30", "inst_ratio": 0.85, "total_shares_yi": 600.0},
            late_info=self.late_info,
        )
        futures_bull = {
            "trade_date": "2026-12-21",
            "total_citic_net_short": 18000,
            "total_citic_net_short_chg_1d": -1600,
            "total_citic_net_short_chg_5d": -2200,
            "total_est_hedge_1d_yi": -19.2,
            "total_est_hedge_5d_yi": -26.4,
            "products": {
                "IF": {
                    "product": "IF",
                    "name": "沪深300期指",
                    "index_groups": ["沪深300"],
                    "citic_net_short": 18000,
                    "citic_net_short_chg_1d": -950,
                    "citic_net_short_chg_5d": -1200,
                    "est_hedge_notional_1d_yi": -11.4,
                    "est_hedge_notional_5d_yi": -14.4,
                }
            },
        }
        apply_futures_purity_factor([row], futures_bull)
        self.assertEqual(row["nt_purity_pct"], 100.0)
        self.assertEqual(row["nt_purity_tag"], "高纯度单边多头")
        self.assertEqual(row["nt_action_tag"], "尾盘突击护盘")
        self.assertGreaterEqual(row["nt_activity_score"], 80)

    def test_futures_arbitrage_discount_and_alerts(self) -> None:
        row = analyze_etf(
            etf_cfg=self.etf_cfg,
            quote=None,
            bars=self.bars,
            share_series=self.shares,
            late_info=self.late_info,
        )
        raw_nt_1d = row["nt_est_flow_1d_yi"]
        futures_arb = {
            "trade_date": "2026-12-21",
            "total_citic_net_short": 22000,
            "total_citic_net_short_chg_1d": 1800,
            "total_citic_net_short_chg_5d": 2500,
            "total_est_hedge_1d_yi": 21.6,
            "total_est_hedge_5d_yi": 30.0,
            "products": {
                "IF": {
                    "product": "IF",
                    "name": "沪深300期指",
                    "index_groups": ["沪深300"],
                    "citic_net_short": 22000,
                    "citic_net_short_chg_1d": 1800,
                    "citic_net_short_chg_5d": 2500,
                    "est_hedge_notional_1d_yi": 21.6,
                    "est_hedge_notional_5d_yi": 30.0,
                }
            },
        }
        apply_futures_purity_factor([row], futures_arb)
        self.assertLess(row["nt_purity_pct"], 60.0)
        self.assertLess(row["nt_est_flow_1d_yi"], raw_nt_1d)
        self.assertIn(row["nt_purity_tag"], ("期现套利主导", "含套保对冲盘"))

        summary = summarize_portfolio([row], futures_summary=futures_arb)
        rules = {
            "volume_surge": {"warning_ratio_20d": 1.8, "critical_ratio_20d": 2.8, "min_turnover_yi": 8.0, "mega_single_turnover_yi": 80.0},
            "daily_flow": {"warning_net_flow_yi": 8.0, "critical_net_flow_yi": 20.0, "warning_share_change_pct": 2.0, "critical_share_change_pct": 4.5},
            "five_day_trend": {"warning_5d_flow_yi": 25.0, "critical_5d_flow_yi": 60.0, "sustained_inflow_days": 3},
            "intraday_support": {"min_dip_pct": -0.6, "min_rebound_ratio": 0.55, "min_vol_ratio_20d": 1.4},
            "late_session_surge": {"warning_30m_ratio_pct": 24.0, "critical_30m_ratio_pct": 32.0, "warning_15m_ratio_pct": 16.0, "min_late_30m_amount_yi": 3.0},
            "futures_hedging": {"product_net_short_spike_lots": 800, "product_net_short_drop_lots": -800, "total_net_short_shift_lots": 1400},
            "market_resonance": {"pool_daily_flow_warning_yi": 50.0, "pool_daily_flow_critical_yi": 120.0, "pool_5d_flow_critical_yi": 300.0, "simultaneous_surge_count": 4},
        }
        alerts = evaluate_alerts([row], summary, rules)
        categories = {a["category"] for a in alerts}
        self.assertIn("尾盘突击扫货", categories)
        self.assertIn("期现套利水分提示", categories)
        self.assertIn("期指套保加空", categories)


if __name__ == "__main__":
    unittest.main()
