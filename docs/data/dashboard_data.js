window.__ETF_DASHBOARD_DATA__ = {
  "updated_at": "2027-01-02 15:07:36",
  "meta": {
    "version": "2026.12",
    "baseline_report_period": "2025年报 / 2026中报校准",
    "description": "国家队（中央汇金投资、中央汇金资管、汇金单一资管计划、国新投资、中国诚通）重点参与及观察的核心宽基 ETF 池。可自由增删标的。",
    "sources": [
      "公募基金定期报告（前十名持有人及机构持有比例）",
      "上交所 / 深交所每日官方 ETF 份额披露",
      "腾讯财经 / 新浪财经日线行情与成交明细"
    ]
  },
  "rules": {
    "volume_surge": {
      "warning_ratio_20d": 1.8,
      "critical_ratio_20d": 2.8,
      "min_turnover_yi": 8.0,
      "mega_single_turnover_yi": 80.0
    },
    "daily_flow": {
      "warning_net_flow_yi": 8.0,
      "critical_net_flow_yi": 20.0,
      "warning_share_change_pct": 2.0,
      "critical_share_change_pct": 4.5
    },
    "five_day_trend": {
      "warning_5d_flow_yi": 25.0,
      "critical_5d_flow_yi": 60.0,
      "sustained_inflow_days": 3
    },
    "intraday_support": {
      "min_dip_pct": -0.6,
      "min_rebound_ratio": 0.55,
      "min_vol_ratio_20d": 1.4
    },
    "late_session_surge": {
      "warning_30m_ratio_pct": 24.0,
      "critical_30m_ratio_pct": 32.0,
      "warning_15m_ratio_pct": 16.0,
      "min_late_30m_amount_yi": 3.0
    },
    "futures_hedging": {
      "product_net_short_spike_lots": 800,
      "product_net_short_drop_lots": -800,
      "total_net_short_shift_lots": 1400,
      "arb_warning_offset_pct": 28.0
    },
    "market_resonance": {
      "pool_daily_flow_warning_yi": 50.0,
      "pool_daily_flow_critical_yi": 120.0,
      "pool_5d_flow_critical_yi": 300.0,
      "simultaneous_surge_count": 4
    },
    "notification": {
      "create_github_issue_on": [
        "CRITICAL",
        "WARNING"
      ],
      "webhook_min_level": "WARNING"
    }
  },
  "summary": {
    "trade_date": "2026-12-31",
    "is_intraday": false,
    "share_data_date": "2026-12-31",
    "late_session_date": "2026-12-31",
    "futures_data_date": "2026-12-31",
    "etf_count": 18,
    "total_aum_yi": 14252.09,
    "total_shares_yi": 5595.02,
    "total_amount_1d_yi": 703.0,
    "pool_vol_ratio_20d": 1.25,
    "total_late_30m_yi": 195.9,
    "pool_late_30m_ratio_pct": 27.87,
    "total_flow_1d_yi": 237.72,
    "total_flow_5d_yi": 514.2,
    "total_flow_20d_yi": 2030.78,
    "nt_total_value_yi": 8636.12,
    "nt_total_value_range_yi": [
      7599.7,
      9672.6
    ],
    "nt_pool_share_pct": 60.6,
    "nt_total_flow_1d_yi": 179.17,
    "nt_total_flow_5d_yi": 378.97,
    "futures": {
      "trade_date": "2026-12-31",
      "products": {
        "IH": {
          "product": "IH",
          "name": "上证50期指",
          "index_groups": [
            "上证50/180"
          ],
          "lot_value_yi": 0.0086,
          "date": "2026-12-31",
          "citic_long": 15072,
          "citic_long_chg": -605,
          "citic_short": 20003,
          "citic_short_chg": -1621,
          "citic_net_short": 4931,
          "citic_net_short_chg_1d": -1016,
          "citic_net_short_chg_5d": -2266,
          "top20_net_short": 11574,
          "top20_net_short_chg_1d": -843,
          "top20_net_short_chg_5d": -920,
          "est_hedge_notional_1d_yi": -8.74,
          "est_hedge_notional_5d_yi": -19.49,
          "contracts": [
            {
              "contract": "IH2701",
              "citic_long": 4662,
              "citic_long_chg": -422,
              "citic_short": 3959,
              "citic_short_chg": -750,
              "citic_net_short": -703,
              "citic_net_short_chg": -328
            },
            {
              "contract": "IH2703",
              "citic_long": 8846,
              "citic_long_chg": -99,
              "citic_short": 12502,
              "citic_short_chg": -744,
              "citic_net_short": 3656,
              "citic_net_short_chg": -645
            },
            {
              "contract": "IH2706",
              "citic_long": 1564,
              "citic_long_chg": -84,
              "citic_short": 3542,
              "citic_short_chg": -127,
              "citic_net_short": 1978,
              "citic_net_short_chg": -43
            }
          ],
          "series_5d": [
            {
              "date": "2026-12-25",
              "citic_net_short": 7508,
              "citic_net_short_chg": 311
            },
            {
              "date": "2026-12-28",
              "citic_net_short": 7156,
              "citic_net_short_chg": -352
            },
            {
              "date": "2026-12-29",
              "citic_net_short": 6978,
              "citic_net_short_chg": -178
            },
            {
              "date": "2026-12-30",
              "citic_net_short": 5947,
              "citic_net_short_chg": -1031
            },
            {
              "date": "2026-12-31",
              "citic_net_short": 4931,
              "citic_net_short_chg": -1016
            }
          ]
        },
        "IF": {
          "product": "IF",
          "name": "沪深300期指",
          "index_groups": [
            "沪深300",
            "中证A500"
          ],
          "lot_value_yi": 0.012,
          "date": "2026-12-31",
          "citic_long": 39953,
          "citic_long_chg": -758,
          "citic_short": 57457,
          "citic_short_chg": -1365,
          "citic_net_short": 17504,
          "citic_net_short_chg_1d": -607,
          "citic_net_short_chg_5d": -2283,
          "top20_net_short": 19403,
          "top20_net_short_chg_1d": -79,
          "top20_net_short_chg_5d": -253,
          "est_hedge_notional_1d_yi": -7.28,
          "est_hedge_notional_5d_yi": -27.4,
          "contracts": [
            {
              "contract": "IF2701",
              "citic_long": 12291,
              "citic_long_chg": -360,
              "citic_short": 9674,
              "citic_short_chg": -227,
              "citic_net_short": -2617,
              "citic_net_short_chg": 133
            },
            {
              "contract": "IF2702",
              "citic_long": 2053,
              "citic_long_chg": 666,
              "citic_short": 1262,
              "citic_short_chg": -9,
              "citic_net_short": -791,
              "citic_net_short_chg": -675
            },
            {
              "contract": "IF2703",
              "citic_long": 19485,
              "citic_long_chg": -1305,
              "citic_short": 29237,
              "citic_short_chg": -1194,
              "citic_net_short": 9752,
              "citic_net_short_chg": 111
            },
            {
              "contract": "IF2706",
              "citic_long": 6124,
              "citic_long_chg": 241,
              "citic_short": 17284,
              "citic_short_chg": 65,
              "citic_net_short": 11160,
              "citic_net_short_chg": -176
            }
          ],
          "series_5d": [
            {
              "date": "2026-12-25",
              "citic_net_short": 19977,
              "citic_net_short_chg": -41
            },
            {
              "date": "2026-12-28",
              "citic_net_short": 18985,
              "citic_net_short_chg": -992
            },
            {
              "date": "2026-12-29",
              "citic_net_short": 18489,
              "citic_net_short_chg": -496
            },
            {
              "date": "2026-12-30",
              "citic_net_short": 18111,
              "citic_net_short_chg": -147
            },
            {
              "date": "2026-12-31",
              "citic_net_short": 17504,
              "citic_net_short_chg": -607
            }
          ]
        },
        "IC": {
          "product": "IC",
          "name": "中证500期指",
          "index_groups": [
            "中证500"
          ],
          "lot_value_yi": 0.0116,
          "date": "2026-12-31",
          "citic_long": 43969,
          "citic_long_chg": -4099,
          "citic_short": 61235,
          "citic_short_chg": -2649,
          "citic_net_short": 17266,
          "citic_net_short_chg_1d": 1450,
          "citic_net_short_chg_5d": -391,
          "top20_net_short": 17453,
          "top20_net_short_chg_1d": 2708,
          "top20_net_short_chg_5d": 5004,
          "est_hedge_notional_1d_yi": 16.82,
          "est_hedge_notional_5d_yi": -4.54,
          "contracts": [
            {
              "contract": "IC2701",
              "citic_long": 11356,
              "citic_long_chg": -2016,
              "citic_short": 14290,
              "citic_short_chg": -1888,
              "citic_net_short": 2934,
              "citic_net_short_chg": 128
            },
            {
              "contract": "IC2703",
              "citic_long": 24885,
              "citic_long_chg": -1227,
              "citic_short": 32361,
              "citic_short_chg": -270,
              "citic_net_short": 7476,
              "citic_net_short_chg": 957
            },
            {
              "contract": "IC2706",
              "citic_long": 7728,
              "citic_long_chg": -856,
              "citic_short": 14584,
              "citic_short_chg": -491,
              "citic_net_short": 6856,
              "citic_net_short_chg": 365
            }
          ],
          "series_5d": [
            {
              "date": "2026-12-25",
              "citic_net_short": 17002,
              "citic_net_short_chg": -655
            },
            {
              "date": "2026-12-28",
              "citic_net_short": 15962,
              "citic_net_short_chg": -1040
            },
            {
              "date": "2026-12-29",
              "citic_net_short": 15833,
              "citic_net_short_chg": -129
            },
            {
              "date": "2026-12-30",
              "citic_net_short": 15816,
              "citic_net_short_chg": -17
            },
            {
              "date": "2026-12-31",
              "citic_net_short": 17266,
              "citic_net_short_chg": 1450
            }
          ]
        },
        "IM": {
          "product": "IM",
          "name": "中证1000期指",
          "index_groups": [
            "中证1000"
          ],
          "lot_value_yi": 0.0122,
          "date": "2026-12-31",
          "citic_long": 80136,
          "citic_long_chg": -6435,
          "citic_short": 109989,
          "citic_short_chg": -6823,
          "citic_net_short": 29853,
          "citic_net_short_chg_1d": -388,
          "citic_net_short_chg_5d": 220,
          "top20_net_short": 41209,
          "top20_net_short_chg_1d": 3591,
          "top20_net_short_chg_5d": 4195,
          "est_hedge_notional_1d_yi": -4.73,
          "est_hedge_notional_5d_yi": 2.68,
          "contracts": [
            {
              "contract": "IM2701",
              "citic_long": 17604,
              "citic_long_chg": -2012,
              "citic_short": 26863,
              "citic_short_chg": -2208,
              "citic_net_short": 9259,
              "citic_net_short_chg": -196
            },
            {
              "contract": "IM2702",
              "citic_long": 1939,
              "citic_long_chg": 342,
              "citic_short": 2343,
              "citic_short_chg": 222,
              "citic_net_short": 404,
              "citic_net_short_chg": -120
            },
            {
              "contract": "IM2703",
              "citic_long": 48400,
              "citic_long_chg": -4387,
              "citic_short": 55674,
              "citic_short_chg": -4791,
              "citic_net_short": 7274,
              "citic_net_short_chg": -404
            },
            {
              "contract": "IM2706",
              "citic_long": 12193,
              "citic_long_chg": -378,
              "citic_short": 25109,
              "citic_short_chg": -46,
              "citic_net_short": 12916,
              "citic_net_short_chg": 332
            }
          ],
          "series_5d": [
            {
              "date": "2026-12-25",
              "citic_net_short": 30438,
              "citic_net_short_chg": 1329
            },
            {
              "date": "2026-12-28",
              "citic_net_short": 29879,
              "citic_net_short_chg": -559
            },
            {
              "date": "2026-12-29",
              "citic_net_short": 30108,
              "citic_net_short_chg": 229
            },
            {
              "date": "2026-12-30",
              "citic_net_short": 29717,
              "citic_net_short_chg": -391
            },
            {
              "date": "2026-12-31",
              "citic_net_short": 29853,
              "citic_net_short_chg": -388
            }
          ]
        }
      },
      "total_citic_net_short": 69554,
      "total_citic_net_short_chg_1d": -561,
      "total_citic_net_short_chg_5d": -4720,
      "total_est_hedge_1d_yi": -3.93,
      "total_est_hedge_5d_yi": -48.75
    },
    "index_groups": [
      {
        "index_group": "沪深300",
        "linked_futures": "IF",
        "etf_count": 4,
        "amount_1d_yi": 274.14,
        "vol_ratio_20d": 2.72,
        "late_30m_amount_yi": 140.55,
        "late_30m_ratio_pct": 51.3,
        "total_aum_yi": 6391.62,
        "nt_est_value_yi": 4693.48,
        "net_flow_1d_yi": 163.23,
        "net_flow_5d_yi": 268.22,
        "net_flow_20d_yi": 965.15,
        "nt_est_flow_5d_yi": 241.41
      },
      {
        "index_group": "科创50",
        "linked_futures": "IM",
        "etf_count": 2,
        "amount_1d_yi": 98.33,
        "vol_ratio_20d": 0.7,
        "late_30m_amount_yi": 12.39,
        "late_30m_ratio_pct": 12.6,
        "total_aum_yi": 2481.57,
        "nt_est_value_yi": 1023.17,
        "net_flow_1d_yi": -14.96,
        "net_flow_5d_yi": 1.06,
        "net_flow_20d_yi": 473.52,
        "nt_est_flow_5d_yi": -0.19
      },
      {
        "index_group": "创业板",
        "linked_futures": "IM",
        "etf_count": 2,
        "amount_1d_yi": 84.22,
        "vol_ratio_20d": 0.82,
        "late_30m_amount_yi": 9.03,
        "late_30m_ratio_pct": 10.7,
        "total_aum_yi": 1643.95,
        "nt_est_value_yi": 758.16,
        "net_flow_1d_yi": 22.84,
        "net_flow_5d_yi": 113.98,
        "net_flow_20d_yi": 277.49,
        "nt_est_flow_5d_yi": 63.02
      },
      {
        "index_group": "中证500",
        "linked_futures": "IC",
        "etf_count": 3,
        "amount_1d_yi": 54.4,
        "vol_ratio_20d": 0.99,
        "late_30m_amount_yi": 10.73,
        "late_30m_ratio_pct": 19.7,
        "total_aum_yi": 1344.19,
        "nt_est_value_yi": 757.38,
        "net_flow_1d_yi": 10.19,
        "net_flow_5d_yi": 7.88,
        "net_flow_20d_yi": 104.72,
        "nt_est_flow_5d_yi": 3.37
      },
      {
        "index_group": "中证1000",
        "linked_futures": "IM",
        "etf_count": 4,
        "amount_1d_yi": 96.9,
        "vol_ratio_20d": 1.09,
        "late_30m_amount_yi": 8.26,
        "late_30m_ratio_pct": 8.5,
        "total_aum_yi": 1159.9,
        "nt_est_value_yi": 710.12,
        "net_flow_1d_yi": 38.99,
        "net_flow_5d_yi": 95.3,
        "net_flow_20d_yi": 137.7,
        "nt_est_flow_5d_yi": 61.89
      },
      {
        "index_group": "上证50/180",
        "linked_futures": "IH",
        "etf_count": 2,
        "amount_1d_yi": 25.66,
        "vol_ratio_20d": 1.23,
        "late_30m_amount_yi": 11.39,
        "late_30m_ratio_pct": 44.4,
        "total_aum_yi": 954.98,
        "nt_est_value_yi": 624.84,
        "net_flow_1d_yi": 3.1,
        "net_flow_5d_yi": 13.43,
        "net_flow_20d_yi": 57.87,
        "nt_est_flow_5d_yi": 6.68
      },
      {
        "index_group": "中证A500",
        "linked_futures": "IF",
        "etf_count": 1,
        "amount_1d_yi": 69.35,
        "vol_ratio_20d": 1.27,
        "late_30m_amount_yi": 3.55,
        "late_30m_ratio_pct": 5.1,
        "total_aum_yi": 275.88,
        "nt_est_value_yi": 68.97,
        "net_flow_1d_yi": 14.33,
        "net_flow_5d_yi": 14.33,
        "net_flow_20d_yi": 14.33,
        "nt_est_flow_5d_yi": 2.79
      }
    ],
    "timeline_20d": [
      {
        "date": "2026-12-04",
        "amount_yi": 977.33,
        "net_flow_yi": 212.27,
        "cum_net_flow_yi": 212.27,
        "aum_yi": 12781.95
      },
      {
        "date": "2026-12-07",
        "amount_yi": 615.47,
        "net_flow_yi": 78.45,
        "cum_net_flow_yi": 290.72,
        "aum_yi": 12708.15
      },
      {
        "date": "2026-12-08",
        "amount_yi": 533.12,
        "net_flow_yi": 29.44,
        "cum_net_flow_yi": 320.16,
        "aum_yi": 12941.17
      },
      {
        "date": "2026-12-09",
        "amount_yi": 567.93,
        "net_flow_yi": -13.66,
        "cum_net_flow_yi": 306.5,
        "aum_yi": 12885.82
      },
      {
        "date": "2026-12-10",
        "amount_yi": 581.46,
        "net_flow_yi": 36.3,
        "cum_net_flow_yi": 342.8,
        "aum_yi": 13021.94
      },
      {
        "date": "2026-12-11",
        "amount_yi": 640.77,
        "net_flow_yi": 124.07,
        "cum_net_flow_yi": 466.87,
        "aum_yi": 12996.57
      },
      {
        "date": "2026-12-14",
        "amount_yi": 442.43,
        "net_flow_yi": 34.26,
        "cum_net_flow_yi": 501.13,
        "aum_yi": 13021.86
      },
      {
        "date": "2026-12-15",
        "amount_yi": 472.58,
        "net_flow_yi": 63.06,
        "cum_net_flow_yi": 564.19,
        "aum_yi": 13104.59
      },
      {
        "date": "2026-12-16",
        "amount_yi": 569.18,
        "net_flow_yi": 116.41,
        "cum_net_flow_yi": 680.6,
        "aum_yi": 13249.11
      },
      {
        "date": "2026-12-17",
        "amount_yi": 473.99,
        "net_flow_yi": 58.17,
        "cum_net_flow_yi": 738.77,
        "aum_yi": 13295.29
      },
      {
        "date": "2026-12-18",
        "amount_yi": 615.09,
        "net_flow_yi": 132.12,
        "cum_net_flow_yi": 870.89,
        "aum_yi": 13390.82
      },
      {
        "date": "2026-12-21",
        "amount_yi": 453.58,
        "net_flow_yi": 133.75,
        "cum_net_flow_yi": 1004.64,
        "aum_yi": 13555.72
      },
      {
        "date": "2026-12-22",
        "amount_yi": 782.22,
        "net_flow_yi": 255.61,
        "cum_net_flow_yi": 1260.25,
        "aum_yi": 13566.71
      },
      {
        "date": "2026-12-23",
        "amount_yi": 690.14,
        "net_flow_yi": 187.0,
        "cum_net_flow_yi": 1447.25,
        "aum_yi": 13554.51
      },
      {
        "date": "2026-12-24",
        "amount_yi": 559.74,
        "net_flow_yi": 107.25,
        "cum_net_flow_yi": 1554.5,
        "aum_yi": 13723.51
      },
      {
        "date": "2026-12-25",
        "amount_yi": 527.81,
        "net_flow_yi": 127.14,
        "cum_net_flow_yi": 1681.64,
        "aum_yi": 13686.86
      },
      {
        "date": "2026-12-28",
        "amount_yi": 493.57,
        "net_flow_yi": 78.45,
        "cum_net_flow_yi": 1760.09,
        "aum_yi": 13677.98
      },
      {
        "date": "2026-12-29",
        "amount_yi": 395.9,
        "net_flow_yi": 15.95,
        "cum_net_flow_yi": 1776.04,
        "aum_yi": 13748.99
      },
      {
        "date": "2026-12-30",
        "amount_yi": 457.77,
        "net_flow_yi": 96.15,
        "cum_net_flow_yi": 1872.19,
        "aum_yi": 13916.73
      },
      {
        "date": "2026-12-31",
        "amount_yi": 703.0,
        "net_flow_yi": 158.59,
        "cum_net_flow_yi": 2030.78,
        "aum_yi": 14252.08
      }
    ]
  },
  "alerts": [
    {
      "id": "2026-12-31-POOL-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日资金共振",
      "code": "POOL",
      "name": "国家队核心宽基池",
      "title": "近5日宽基池持续重仓扫货，累计净申赎 +514.2 亿元",
      "detail": "近5个交易日核心宽基池累计资金净变动 +514.20 亿元，预计国家队5日净增减约 +378.97 亿元。",
      "metrics": {
        "pool_flow_5d_yi": 514.2
      }
    },
    {
      "id": "2026-12-31-POOL-FLOW1D-CRIT",
      "level": "CRITICAL",
      "category": "全市场共振",
      "code": "POOL",
      "name": "国家队核心宽基池",
      "title": "核心宽基池单日大规模净申购流入 +237.7 亿元",
      "detail": "监控池 18 只 ETF 单日合计净申赎 +237.72 亿元，预计国家队单日边际净变动约 +179.17 亿元。",
      "metrics": {
        "pool_flow_1d_yi": 237.72,
        "pool_vol_ratio_20d": 1.25
      }
    },
    {
      "id": "2026-12-31-510300-VOL-CRIT",
      "level": "CRITICAL",
      "category": "成交爆量",
      "code": "510300",
      "name": "华泰柏瑞沪深300ETF",
      "title": "华泰柏瑞沪深300ETF(510300) 巨量成交 206.3 亿元（20日量比 3.22x）",
      "detail": "当日成交额 206.29 亿元，较20日均额（63.98亿）放大 3.22 倍，换手率 7.08%，当日涨跌幅 +0.87%。",
      "metrics": {
        "amount_1d_yi": 206.29,
        "vol_ratio_20d": 3.22
      }
    },
    {
      "id": "2026-12-31-510300-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日趋势异动",
      "code": "510300",
      "name": "华泰柏瑞沪深300ETF",
      "title": "华泰柏瑞沪深300ETF(510300) 5日重磅扫货 +164.2 亿元（5日份额 +5.97%）",
      "detail": "近5日份额净变动 +40.47 亿份，5日涨跌幅 +1.52%，5日累计成交 360.8 亿元，预计国家队5日净变动约 +147.8 亿元。",
      "metrics": {
        "net_flow_5d_yi": 164.24,
        "share_change_5d_pct": 5.97
      }
    },
    {
      "id": "2026-12-31-510300-FLOW1D-CRIT",
      "level": "CRITICAL",
      "category": "单日申赎异动",
      "code": "510300",
      "name": "华泰柏瑞沪深300ETF",
      "title": "华泰柏瑞沪深300ETF(510300) 大额净申购 +146.8 亿元（份额 +36.09亿份 / +5.29%）",
      "detail": "份额数据日 2026-12-31：总份额变动 +36.09 亿份至 718.50 亿份，预计国家队当日归因净变动约 +132.10 亿元。",
      "metrics": {
        "net_flow_1d_yi": 146.78,
        "share_change_1d_pct": 5.29
      }
    },
    {
      "id": "2026-12-31-159915-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日趋势异动",
      "code": "159915",
      "name": "易方达创业板ETF",
      "title": "易方达创业板ETF(159915) 5日重磅扫货 +109.1 亿元（5日份额 +7.62%）",
      "detail": "近5日份额净变动 +49.08 亿份，5日涨跌幅 -0.53%，5日累计成交 435.9 亿元，预计国家队5日净变动约 +61.6 亿元。",
      "metrics": {
        "net_flow_5d_yi": 109.07,
        "share_change_5d_pct": 7.62
      }
    },
    {
      "id": "2026-12-31-510330-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日趋势异动",
      "code": "510330",
      "name": "华夏沪深300ETF",
      "title": "华夏沪深300ETF(510330) 5日重磅扫货 +70.2 亿元（5日份额 +7.23%）",
      "detail": "近5日份额净变动 +16.92 亿份，5日涨跌幅 +1.49%，5日累计成交 115.2 亿元，预计国家队5日净变动约 +63.2 亿元。",
      "metrics": {
        "net_flow_5d_yi": 70.19,
        "share_change_5d_pct": 7.23
      }
    },
    {
      "id": "2026-12-31-510310-LATE30-CRIT",
      "level": "CRITICAL",
      "category": "尾盘剧烈放量",
      "code": "510310",
      "name": "易方达沪深300ETF",
      "title": "易方达沪深300ETF(510310) 尾盘30分钟成交占比达 68.3%（18.24亿元 / 强度 5.46x）",
      "detail": "样本日 2026-12-31：14:30-15:00 成交 18.24 亿元，最后15分钟占比 43.9%，尾盘涨跌 -0.15%，近5日尾盘均值 24.8%。",
      "metrics": {
        "late_30m_ratio_pct": 68.29,
        "late_30m_amount_yi": 18.24
      }
    },
    {
      "id": "2026-12-31-510330-LATE30-CRIT",
      "level": "CRITICAL",
      "category": "尾盘剧烈放量",
      "code": "510330",
      "name": "华夏沪深300ETF",
      "title": "华夏沪深300ETF(510330) 尾盘30分钟成交占比达 61.2%（7.73亿元 / 强度 4.90x）",
      "detail": "样本日 2026-12-31：14:30-15:00 成交 7.73 亿元，最后15分钟占比 38.9%，尾盘涨跌 -0.09%，近5日尾盘均值 39.7%。",
      "metrics": {
        "late_30m_ratio_pct": 61.21,
        "late_30m_amount_yi": 7.73
      }
    },
    {
      "id": "2026-12-31-510300-LATE30-CRIT",
      "level": "CRITICAL",
      "category": "尾盘突击扫货",
      "code": "510300",
      "name": "华泰柏瑞沪深300ETF",
      "title": "华泰柏瑞沪深300ETF(510300) 尾盘30分钟成交占比达 48.9%（100.77亿元 / 强度 3.91x）",
      "detail": "样本日 2026-12-31：14:30-15:00 成交 100.77 亿元，最后15分钟占比 40.3%，尾盘涨跌 -0.02%，近5日尾盘均值 27.6%。",
      "metrics": {
        "late_30m_ratio_pct": 48.85,
        "late_30m_amount_yi": 100.77
      }
    },
    {
      "id": "2026-12-31-159919-LATE30-CRIT",
      "level": "CRITICAL",
      "category": "尾盘突击扫货",
      "code": "159919",
      "name": "嘉实沪深300ETF",
      "title": "嘉实沪深300ETF(159919) 尾盘30分钟成交占比达 48.5%（13.81亿元 / 强度 3.88x）",
      "detail": "样本日 2026-12-31：14:30-15:00 成交 13.81 亿元，最后15分钟占比 32.7%，尾盘涨跌 -0.07%，近5日尾盘均值 24.8%。",
      "metrics": {
        "late_30m_ratio_pct": 48.46,
        "late_30m_amount_yi": 13.81
      }
    },
    {
      "id": "2026-12-31-510050-LATE30-CRIT",
      "level": "CRITICAL",
      "category": "尾盘突击扫货",
      "code": "510050",
      "name": "华夏上证50ETF",
      "title": "华夏上证50ETF(510050) 尾盘30分钟成交占比达 45.1%（11.25亿元 / 强度 3.61x）",
      "detail": "样本日 2026-12-31：14:30-15:00 成交 11.25 亿元，最后15分钟占比 40.3%，尾盘涨跌 -0.07%，近5日尾盘均值 25.4%。",
      "metrics": {
        "late_30m_ratio_pct": 45.1,
        "late_30m_amount_yi": 11.25
      }
    },
    {
      "id": "2026-12-31-159919-VOL-CRIT",
      "level": "CRITICAL",
      "category": "成交爆量",
      "code": "159919",
      "name": "嘉实沪深300ETF",
      "title": "嘉实沪深300ETF(159919) 巨量成交 28.5 亿元（20日量比 3.72x）",
      "detail": "当日成交额 28.51 亿元，较20日均额（7.66亿）放大 3.72 倍，换手率 3.18%，当日涨跌幅 +0.92%。",
      "metrics": {
        "amount_1d_yi": 28.51,
        "vol_ratio_20d": 3.72
      }
    },
    {
      "id": "2026-12-31-159915-FLOW1D-CRIT",
      "level": "CRITICAL",
      "category": "单日申赎异动",
      "code": "159915",
      "name": "易方达创业板ETF",
      "title": "易方达创业板ETF(159915) 大额净申购 +22.5 亿元（份额 +10.18亿份 / +1.49%）",
      "detail": "份额数据日 2026-12-30：总份额变动 +10.18 亿份至 692.93 亿份，预计国家队当日归因净变动约 +8.14 亿元。",
      "metrics": {
        "net_flow_1d_yi": 22.52,
        "share_change_1d_pct": 1.49
      }
    },
    {
      "id": "2026-12-31-159845-FLOW1D-CRIT",
      "level": "CRITICAL",
      "category": "单日申赎异动",
      "code": "159845",
      "name": "华夏中证1000ETF",
      "title": "华夏中证1000ETF(159845) 大额净申购 +14.8 亿元（份额 +6.03亿份 / +13.42%）",
      "detail": "份额数据日 2026-12-30：总份额变动 +6.03 亿份至 50.97 亿份，预计国家队当日归因净变动约 +7.04 亿元。",
      "metrics": {
        "net_flow_1d_yi": 14.85,
        "share_change_1d_pct": 13.42
      }
    },
    {
      "id": "2026-12-31-159338-FLOW1D-CRIT",
      "level": "CRITICAL",
      "category": "单日申赎异动",
      "code": "159338",
      "name": "国泰中证A500ETF",
      "title": "国泰中证A500ETF(159338) 大额净申购 +14.3 亿元（份额 +14.10亿份 / +5.55%）",
      "detail": "份额数据日 2026-12-30：总份额变动 +14.10 亿份至 268.10 亿份，预计国家队当日归因净变动约 +2.79 亿元。",
      "metrics": {
        "net_flow_1d_yi": 14.33,
        "share_change_1d_pct": 5.55
      }
    },
    {
      "id": "2026-12-31-159629-FLOW1D-CRIT",
      "level": "CRITICAL",
      "category": "单日申赎异动",
      "code": "159629",
      "name": "富国中证1000ETF",
      "title": "富国中证1000ETF(159629) 大额净申购 +13.4 亿元（份额 +5.42亿份 / +38.85%）",
      "detail": "份额数据日 2026-12-30：总份额变动 +5.42 亿份至 19.37 亿份，预计国家队当日归因净变动约 +8.24 亿元。",
      "metrics": {
        "net_flow_1d_yi": 13.39,
        "share_change_1d_pct": 38.85
      }
    },
    {
      "id": "2026-12-31-512500-FLOW1D-CRIT",
      "level": "CRITICAL",
      "category": "单日申赎异动",
      "code": "512500",
      "name": "华夏中证500ETF",
      "title": "华夏中证500ETF(512500) 大额净申购 +6.8 亿元（份额 +1.86亿份 / +4.74%）",
      "detail": "份额数据日 2026-12-31：总份额变动 +1.86 亿份至 41.01 亿份，预计国家队当日归因净变动约 +2.52 亿元。",
      "metrics": {
        "net_flow_1d_yi": 6.82,
        "share_change_1d_pct": 4.74
      }
    },
    {
      "id": "2026-12-31-FUT-IC-SPIKE",
      "level": "WARNING",
      "category": "期指套保加空",
      "code": "IC",
      "name": "中证500期指",
      "title": "中证500期指(IC) 中信席位净空单增加 +1450 手（折合对冲 +16.8 亿元）",
      "detail": "注意甄别 中证500 ETF 申购中的期现套利对冲盘占比。",
      "metrics": {
        "citic_net_short_chg_1d": 1450
      }
    },
    {
      "id": "2026-12-31-159845-FLOW5D-WARN",
      "level": "WARNING",
      "category": "5日趋势异动",
      "code": "159845",
      "name": "华夏中证1000ETF",
      "title": "华夏中证1000ETF(159845) 5日持续净流入 +45.5 亿元",
      "detail": "近5日份额变动 +18.32 亿份（+56.12%），5日日均成交较20日均量 +1.2%。",
      "metrics": {
        "net_flow_5d_yi": 45.52
      }
    },
    {
      "id": "2026-12-31-512500-LATE30-WARN",
      "level": "WARNING",
      "category": "尾盘脉冲异动",
      "code": "512500",
      "name": "华夏中证500ETF",
      "title": "华夏中证500ETF(512500) 尾盘30分钟放量占比 26.8%（最后15分钟 15.5%）",
      "detail": "样本日 2026-12-31 尾盘30分钟成交 3.48 亿元（常态均匀基准 12.5%），尾盘价格变动 -0.19%。",
      "metrics": {
        "late_30m_ratio_pct": 26.75,
        "late_15m_ratio_pct": 15.53
      }
    },
    {
      "id": "2026-12-31-159919-FLOW1D-WARN",
      "level": "WARNING",
      "category": "单日申赎异动",
      "code": "159919",
      "name": "嘉实沪深300ETF",
      "title": "嘉实沪深300ETF(159919) 显著净申购 +17.4 亿元（份额 +1.97%）",
      "detail": "单日份额变动 +4.19 亿份，最新预计国家队持仓市值 646.4 亿元（占比约 71.0%）。",
      "metrics": {
        "net_flow_1d_yi": 17.41,
        "share_change_1d_pct": 1.97
      }
    },
    {
      "id": "2026-12-31-159629-VOL-WARN",
      "level": "WARNING",
      "category": "成交放量",
      "code": "159629",
      "name": "富国中证1000ETF",
      "title": "富国中证1000ETF(159629) 显著放量 15.6 亿元（量比 2.19x）",
      "detail": "当日成交 15.61 亿元（20日均额 7.12 亿元），换手率 37.48%。",
      "metrics": {
        "amount_1d_yi": 15.61,
        "vol_ratio_20d": 2.19
      }
    },
    {
      "id": "2026-12-31-588000-FLOW1D-WARN",
      "level": "WARNING",
      "category": "单日申赎异动",
      "code": "588000",
      "name": "华夏科创50ETF",
      "title": "华夏科创50ETF(588000) 显著净赎回 -9.6 亿元（份额 -0.67%）",
      "detail": "单日份额变动 -7.29 亿份，最新预计国家队持仓市值 492.1 亿元（占比约 34.9%）。",
      "metrics": {
        "net_flow_1d_yi": -9.56,
        "share_change_1d_pct": -0.67
      }
    },
    {
      "id": "2026-12-31-512100-FLOW1D-WARN",
      "level": "WARNING",
      "category": "单日申赎异动",
      "code": "512100",
      "name": "南方中证1000ETF",
      "title": "南方中证1000ETF(512100) 显著净申购 +8.1 亿元（份额 +1.05%）",
      "detail": "单日份额变动 +3.30 亿份，最新预计国家队持仓市值 488.5 亿元（占比约 63.0%）。",
      "metrics": {
        "net_flow_1d_yi": 8.09,
        "share_change_1d_pct": 1.05
      }
    },
    {
      "id": "2026-12-31-FUT-IH-DROP",
      "level": "INFO",
      "category": "期指空单回补",
      "code": "IH",
      "name": "上证50期指",
      "title": "上证50期指(IH) 中信席位净空单大幅回落 -1016 手（现净空 4,931 手）",
      "detail": "对应赛道（上证50/180）空头套保压力减轻（单日折合 -8.7 亿元，近5日累计 -2266 手）。",
      "metrics": {
        "citic_net_short_chg_1d": -1016
      }
    },
    {
      "id": "2026-12-31-159629-STREAK-INFO",
      "level": "INFO",
      "category": "连续申赎信号",
      "code": "159629",
      "name": "富国中证1000ETF",
      "title": "富国中证1000ETF(159629) 已连续 7 日连续净申购（5日合计 +17.3 亿元）",
      "detail": "资金呈现连续同向操作特征，当前国家队预计持仓 22.0 亿元。",
      "metrics": {
        "streak": 7,
        "net_flow_5d_yi": 17.33
      }
    },
    {
      "id": "2026-12-31-560010-STREAK-INFO",
      "level": "INFO",
      "category": "连续申赎信号",
      "code": "560010",
      "name": "广发中证1000ETF",
      "title": "广发中证1000ETF(560010) 已连续 5 日连续净申购（5日合计 +23.0 亿元）",
      "detail": "资金呈现连续同向操作特征，当前国家队预计持仓 121.4 亿元。",
      "metrics": {
        "streak": 5,
        "net_flow_5d_yi": 22.96
      }
    },
    {
      "id": "2026-12-31-510050-STREAK-INFO",
      "level": "INFO",
      "category": "连续申赎信号",
      "code": "510050",
      "name": "华夏上证50ETF",
      "title": "华夏上证50ETF(510050) 已连续 4 日连续净申购（5日合计 +13.8 亿元）",
      "detail": "资金呈现连续同向操作特征，当前国家队预计持仓 506.2 亿元。",
      "metrics": {
        "streak": 4,
        "net_flow_5d_yi": 13.75
      }
    },
    {
      "id": "2026-12-31-159919-STREAK-INFO",
      "level": "INFO",
      "category": "连续申赎信号",
      "code": "159919",
      "name": "嘉实沪深300ETF",
      "title": "嘉实沪深300ETF(159919) 已连续 3 日连续净申购（5日合计 +17.2 亿元）",
      "detail": "资金呈现连续同向操作特征，当前国家队预计持仓 646.4 亿元。",
      "metrics": {
        "streak": 3,
        "net_flow_5d_yi": 17.24
      }
    }
  ],
  "etfs": [
    {
      "code": "510300",
      "name": "华泰柏瑞沪深300ETF",
      "exchange": "sh",
      "index_group": "沪深300",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "国家队头号压舱石，汇金投资+汇金资管历史合计持仓占比约78%~83%",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 4.067,
      "prev_close": 4.032,
      "change_1d_pct": 0.87,
      "amount_1d_yi": 206.29,
      "volume_wan_lots": 5084.14,
      "turnover_pct": 7.08,
      "avg_amount_5d_yi": 72.16,
      "avg_amount_20d_yi": 63.98,
      "vol_ratio_20d": 3.22,
      "vol_ratio_5d": 4.34,
      "intraday_dip_pct": -0.25,
      "intraday_rebound_ratio": 0.87,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 100.77,
      "late_15m_amount_yi": 83.21,
      "late_30m_ratio_pct": 48.85,
      "late_15m_ratio_pct": 40.34,
      "late_30m_intensity": 3.91,
      "late_30m_return_pct": -0.02,
      "avg_late_30m_ratio_5d_pct": 27.65,
      "sum_late_30m_5d_yi": 135.63,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 37.44,
          "late_30m_amount_yi": 7.14,
          "late_15m_amount_yi": 4.66,
          "late_30m_ratio_pct": 19.08,
          "late_15m_ratio_pct": 12.44,
          "late_30m_intensity": 1.53,
          "late_30m_return_pct": -0.25
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 28.5,
          "late_30m_amount_yi": 5.56,
          "late_15m_amount_yi": 3.87,
          "late_30m_ratio_pct": 19.51,
          "late_15m_ratio_pct": 13.57,
          "late_30m_intensity": 1.56,
          "late_30m_return_pct": -0.15
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 41.07,
          "late_30m_amount_yi": 12.85,
          "late_15m_amount_yi": 10.56,
          "late_30m_ratio_pct": 31.28,
          "late_15m_ratio_pct": 25.71,
          "late_30m_intensity": 2.5,
          "late_30m_return_pct": -0.13
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 47.68,
          "late_30m_amount_yi": 9.31,
          "late_15m_amount_yi": 6.34,
          "late_30m_ratio_pct": 19.54,
          "late_15m_ratio_pct": 13.3,
          "late_30m_intensity": 1.56,
          "late_30m_return_pct": -0.07
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 206.29,
          "late_30m_amount_yi": 100.77,
          "late_15m_amount_yi": 83.21,
          "late_30m_ratio_pct": 48.85,
          "late_15m_ratio_pct": 40.34,
          "late_30m_intensity": 3.91,
          "late_30m_return_pct": -0.02
        }
      ],
      "change_5d_pct": 1.52,
      "amount_5d_total_yi": 360.81,
      "amount_5d_vs_20d_pct": 12.8,
      "latest_shares_yi": 718.5,
      "total_aum_yi": 2922.15,
      "share_change_1d_yi": 36.09,
      "share_change_1d_pct": 5.29,
      "net_flow_1d_yi": 146.78,
      "share_change_5d_yi": 40.47,
      "share_change_5d_pct": 5.97,
      "net_flow_5d_yi": 164.24,
      "share_change_20d_yi": 161.19,
      "net_flow_20d_yi": 654.36,
      "consecutive_flow_days": 2,
      "baseline_nt_ratio_pct": 78.2,
      "disclosed_inst_ratio_pct": 61.7,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 72.9,
      "nt_est_shares_yi": 523.57,
      "nt_est_value_yi": 2129.35,
      "nt_est_value_range_yi": [
        1873.8,
        2384.9
      ],
      "nt_est_flow_1d_yi": 132.1,
      "nt_est_flow_5d_yi": 147.82,
      "linked_futures": "IF",
      "futures_citic_ns_chg_1d": -607,
      "futures_citic_ns_chg_5d": -2283,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 91,
      "nt_action_tag": "尾盘突击护盘",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 4.08,
          "amount_yi": 159.61,
          "shares_yi": 579.34,
          "share_delta_yi": 22.03,
          "net_flow_yi": 89.89,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 4.063,
          "amount_yi": 97.02,
          "shares_yi": 596.71,
          "share_delta_yi": 17.37,
          "net_flow_yi": 70.57,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 4.088,
          "amount_yi": 34.99,
          "shares_yi": 594.54,
          "share_delta_yi": -2.18,
          "net_flow_yi": -8.9,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 4.069,
          "amount_yi": 21.02,
          "shares_yi": 593.46,
          "share_delta_yi": -1.07,
          "net_flow_yi": -4.36,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 4.093,
          "amount_yi": 33.98,
          "shares_yi": 594.47,
          "share_delta_yi": 1.01,
          "net_flow_yi": 4.13,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 4.067,
          "amount_yi": 44.52,
          "shares_yi": 597.76,
          "share_delta_yi": 3.28,
          "net_flow_yi": 13.36,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 4.07,
          "amount_yi": 35.75,
          "shares_yi": 598.11,
          "share_delta_yi": 0.35,
          "net_flow_yi": 1.43,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 4.065,
          "amount_yi": 36.41,
          "shares_yi": 599.32,
          "share_delta_yi": 1.22,
          "net_flow_yi": 4.94,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 4.071,
          "amount_yi": 39.17,
          "shares_yi": 600.37,
          "share_delta_yi": 1.04,
          "net_flow_yi": 4.25,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 4.069,
          "amount_yi": 66.93,
          "shares_yi": 607.22,
          "share_delta_yi": 6.85,
          "net_flow_yi": 27.87,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 4.078,
          "amount_yi": 147.41,
          "shares_yi": 634.9,
          "share_delta_yi": 27.68,
          "net_flow_yi": 112.9,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 4.065,
          "amount_yi": 46.2,
          "shares_yi": 642.87,
          "share_delta_yi": 7.97,
          "net_flow_yi": 32.38,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 4.032,
          "amount_yi": 195.95,
          "shares_yi": 673.34,
          "share_delta_yi": 30.47,
          "net_flow_yi": 122.87,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 4.003,
          "amount_yi": 58.3,
          "shares_yi": 670.69,
          "share_delta_yi": -2.65,
          "net_flow_yi": -10.59,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 4.006,
          "amount_yi": 83.34,
          "shares_yi": 678.03,
          "share_delta_yi": 7.34,
          "net_flow_yi": 29.38,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 3.978,
          "amount_yi": 37.42,
          "shares_yi": 681.47,
          "share_delta_yi": 3.44,
          "net_flow_yi": 13.68,
          "late_30m_ratio_pct": 19.08,
          "late_30m_amount_yi": 7.14
        },
        {
          "date": "2026-12-28",
          "close": 3.971,
          "amount_yi": 28.49,
          "shares_yi": 683.86,
          "share_delta_yi": 2.39,
          "net_flow_yi": 9.51,
          "late_30m_ratio_pct": 19.51,
          "late_30m_amount_yi": 5.56
        },
        {
          "date": "2026-12-29",
          "close": 3.988,
          "amount_yi": 41.05,
          "shares_yi": 681.5,
          "share_delta_yi": -2.36,
          "net_flow_yi": -9.4,
          "late_30m_ratio_pct": 31.28,
          "late_30m_amount_yi": 12.85
        },
        {
          "date": "2026-12-30",
          "close": 4.032,
          "amount_yi": 47.56,
          "shares_yi": 682.41,
          "share_delta_yi": 0.91,
          "net_flow_yi": 3.67,
          "late_30m_ratio_pct": 19.54,
          "late_30m_amount_yi": 9.31
        },
        {
          "date": "2026-12-31",
          "close": 4.067,
          "amount_yi": 206.29,
          "shares_yi": 718.5,
          "share_delta_yi": 36.09,
          "net_flow_yi": 146.78,
          "late_30m_ratio_pct": 48.85,
          "late_30m_amount_yi": 100.77
        }
      ]
    },
    {
      "code": "510310",
      "name": "易方达沪深300ETF",
      "exchange": "sh",
      "index_group": "沪深300",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "汇金前二大重仓宽基，承担大盘蓝筹主力稳市职能",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 3.949,
      "prev_close": 3.917,
      "change_1d_pct": 0.82,
      "amount_1d_yi": 26.71,
      "volume_wan_lots": 677.27,
      "turnover_pct": 1.79,
      "avg_amount_5d_yi": 16.34,
      "avg_amount_20d_yi": 20.48,
      "vol_ratio_20d": 1.3,
      "vol_ratio_5d": 2.1,
      "intraday_dip_pct": -0.23,
      "intraday_rebound_ratio": 0.79,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 18.24,
      "late_15m_amount_yi": 11.73,
      "late_30m_ratio_pct": 68.29,
      "late_15m_ratio_pct": 43.92,
      "late_30m_intensity": 5.46,
      "late_30m_return_pct": -0.15,
      "avg_late_30m_ratio_5d_pct": 24.77,
      "sum_late_30m_5d_yi": 24.18,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 10.94,
          "late_30m_amount_yi": 1.74,
          "late_15m_amount_yi": 0.88,
          "late_30m_ratio_pct": 15.92,
          "late_15m_ratio_pct": 8.02,
          "late_30m_intensity": 1.27,
          "late_30m_return_pct": -0.18
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 22.83,
          "late_30m_amount_yi": 0.93,
          "late_15m_amount_yi": 0.6,
          "late_30m_ratio_pct": 4.08,
          "late_15m_ratio_pct": 2.61,
          "late_30m_intensity": 0.33,
          "late_30m_return_pct": -0.13
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 7.72,
          "late_30m_amount_yi": 2.05,
          "late_15m_amount_yi": 1.55,
          "late_30m_ratio_pct": 26.53,
          "late_15m_ratio_pct": 20.09,
          "late_30m_intensity": 2.12,
          "late_30m_return_pct": -0.13
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 13.58,
          "late_30m_amount_yi": 1.22,
          "late_15m_amount_yi": 0.64,
          "late_30m_ratio_pct": 9.01,
          "late_15m_ratio_pct": 4.7,
          "late_30m_intensity": 0.72,
          "late_30m_return_pct": -0.1
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 26.71,
          "late_30m_amount_yi": 18.24,
          "late_15m_amount_yi": 11.73,
          "late_30m_ratio_pct": 68.29,
          "late_15m_ratio_pct": 43.92,
          "late_30m_intensity": 5.46,
          "late_30m_return_pct": -0.15
        }
      ],
      "change_5d_pct": 1.57,
      "amount_5d_total_yi": 81.72,
      "amount_5d_vs_20d_pct": -20.2,
      "latest_shares_yi": 378.92,
      "total_aum_yi": 1496.34,
      "share_change_1d_yi": 0.41,
      "share_change_1d_pct": 0.11,
      "net_flow_1d_yi": 1.63,
      "share_change_5d_yi": 4.27,
      "share_change_5d_pct": 1.14,
      "net_flow_5d_yi": 16.55,
      "share_change_20d_yi": 58.76,
      "net_flow_20d_yi": 229.94,
      "consecutive_flow_days": 2,
      "baseline_nt_ratio_pct": 76.5,
      "disclosed_inst_ratio_pct": 88.4,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 76.5,
      "nt_est_shares_yi": 289.87,
      "nt_est_value_yi": 1144.7,
      "nt_est_value_range_yi": [
        1007.3,
        1282.1
      ],
      "nt_est_flow_1d_yi": 0.9,
      "nt_est_flow_5d_yi": 14.9,
      "linked_futures": "IF",
      "futures_citic_ns_chg_1d": -607,
      "futures_citic_ns_chg_5d": -2283,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 48,
      "nt_action_tag": "尾盘突击护盘",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 3.974,
          "amount_yi": 75.51,
          "shares_yi": 336.79,
          "share_delta_yi": 16.63,
          "net_flow_yi": 66.1,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 3.949,
          "amount_yi": 5.33,
          "shares_yi": 337.52,
          "share_delta_yi": 0.74,
          "net_flow_yi": 2.91,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 3.975,
          "amount_yi": 13.03,
          "shares_yi": 335.95,
          "share_delta_yi": -1.57,
          "net_flow_yi": -6.26,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 3.954,
          "amount_yi": 4.98,
          "shares_yi": 335.49,
          "share_delta_yi": -0.46,
          "net_flow_yi": -1.81,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 3.979,
          "amount_yi": 8.13,
          "shares_yi": 335.63,
          "share_delta_yi": 0.13,
          "net_flow_yi": 0.54,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 3.951,
          "amount_yi": 9.12,
          "shares_yi": 335.7,
          "share_delta_yi": 0.07,
          "net_flow_yi": 0.28,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 3.958,
          "amount_yi": 7.02,
          "shares_yi": 335.83,
          "share_delta_yi": 0.13,
          "net_flow_yi": 0.53,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 3.951,
          "amount_yi": 8.0,
          "shares_yi": 335.99,
          "share_delta_yi": 0.16,
          "net_flow_yi": 0.64,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 3.958,
          "amount_yi": 10.35,
          "shares_yi": 337.13,
          "share_delta_yi": 1.13,
          "net_flow_yi": 4.49,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 3.952,
          "amount_yi": 8.28,
          "shares_yi": 337.02,
          "share_delta_yi": -0.11,
          "net_flow_yi": -0.43,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 3.956,
          "amount_yi": 11.03,
          "shares_yi": 336.13,
          "share_delta_yi": -0.89,
          "net_flow_yi": -3.52,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 3.952,
          "amount_yi": 5.39,
          "shares_yi": 336.97,
          "share_delta_yi": 0.84,
          "net_flow_yi": 3.31,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 3.92,
          "amount_yi": 10.65,
          "shares_yi": 336.58,
          "share_delta_yi": -0.39,
          "net_flow_yi": -1.52,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 3.892,
          "amount_yi": 162.67,
          "shares_yi": 374.01,
          "share_delta_yi": 37.43,
          "net_flow_yi": 145.68,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 3.888,
          "amount_yi": 8.68,
          "shares_yi": 374.64,
          "share_delta_yi": 0.63,
          "net_flow_yi": 2.45,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 3.869,
          "amount_yi": 10.94,
          "shares_yi": 374.66,
          "share_delta_yi": 0.02,
          "net_flow_yi": 0.07,
          "late_30m_ratio_pct": 15.92,
          "late_30m_amount_yi": 1.74
        },
        {
          "date": "2026-12-28",
          "close": 3.861,
          "amount_yi": 22.81,
          "shares_yi": 378.47,
          "share_delta_yi": 3.81,
          "net_flow_yi": 14.7,
          "late_30m_ratio_pct": 4.08,
          "late_30m_amount_yi": 0.93
        },
        {
          "date": "2026-12-29",
          "close": 3.875,
          "amount_yi": 7.71,
          "shares_yi": 378.32,
          "share_delta_yi": -0.14,
          "net_flow_yi": -0.56,
          "late_30m_ratio_pct": 26.53,
          "late_30m_amount_yi": 2.05
        },
        {
          "date": "2026-12-30",
          "close": 3.917,
          "amount_yi": 13.55,
          "shares_yi": 378.5,
          "share_delta_yi": 0.18,
          "net_flow_yi": 0.71,
          "late_30m_ratio_pct": 9.01,
          "late_30m_amount_yi": 1.22
        },
        {
          "date": "2026-12-31",
          "close": 3.949,
          "amount_yi": 26.71,
          "shares_yi": 378.92,
          "share_delta_yi": 0.41,
          "net_flow_yi": 1.63,
          "late_30m_ratio_pct": 68.29,
          "late_30m_amount_yi": 18.24
        }
      ]
    },
    {
      "code": "510330",
      "name": "华夏沪深300ETF",
      "exchange": "sh",
      "index_group": "沪深300",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "汇金系高占比持有品种，机构持仓集中度极高",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 4.236,
      "prev_close": 4.202,
      "change_1d_pct": 0.81,
      "amount_1d_yi": 12.63,
      "volume_wan_lots": 298.66,
      "turnover_pct": 1.19,
      "avg_amount_5d_yi": 23.05,
      "avg_amount_20d_yi": 8.39,
      "vol_ratio_20d": 1.51,
      "vol_ratio_5d": 0.58,
      "intraday_dip_pct": -0.21,
      "intraday_rebound_ratio": 0.75,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 7.73,
      "late_15m_amount_yi": 4.91,
      "late_30m_ratio_pct": 61.21,
      "late_15m_ratio_pct": 38.85,
      "late_30m_intensity": 4.9,
      "late_30m_return_pct": -0.09,
      "avg_late_30m_ratio_5d_pct": 39.72,
      "sum_late_30m_5d_yi": 77.85,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 83.54,
          "late_30m_amount_yi": 66.21,
          "late_15m_amount_yi": 33.33,
          "late_30m_ratio_pct": 79.25,
          "late_15m_ratio_pct": 39.9,
          "late_30m_intensity": 6.34,
          "late_30m_return_pct": -0.31
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 5.22,
          "late_30m_amount_yi": 0.21,
          "late_15m_amount_yi": 0.12,
          "late_30m_ratio_pct": 4.0,
          "late_15m_ratio_pct": 2.25,
          "late_30m_intensity": 0.32,
          "late_30m_return_pct": -0.14
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 7.57,
          "late_30m_amount_yi": 1.78,
          "late_15m_amount_yi": 0.87,
          "late_30m_ratio_pct": 23.53,
          "late_15m_ratio_pct": 11.52,
          "late_30m_intensity": 1.88,
          "late_30m_return_pct": -0.12
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 6.26,
          "late_30m_amount_yi": 1.92,
          "late_15m_amount_yi": 0.93,
          "late_30m_ratio_pct": 30.62,
          "late_15m_ratio_pct": 14.9,
          "late_30m_intensity": 2.45,
          "late_30m_return_pct": -0.12
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 12.63,
          "late_30m_amount_yi": 7.73,
          "late_15m_amount_yi": 4.91,
          "late_30m_ratio_pct": 61.21,
          "late_15m_ratio_pct": 38.85,
          "late_30m_intensity": 4.9,
          "late_30m_return_pct": -0.09
        }
      ],
      "change_5d_pct": 1.49,
      "amount_5d_total_yi": 115.24,
      "amount_5d_vs_20d_pct": 174.8,
      "latest_shares_yi": 250.87,
      "total_aum_yi": 1062.68,
      "share_change_1d_yi": -0.61,
      "share_change_1d_pct": -0.24,
      "net_flow_1d_yi": -2.59,
      "share_change_5d_yi": 16.92,
      "share_change_5d_pct": 7.23,
      "net_flow_5d_yi": 70.19,
      "share_change_20d_yi": 16.09,
      "net_flow_20d_yi": 66.68,
      "consecutive_flow_days": -1,
      "baseline_nt_ratio_pct": 79.5,
      "disclosed_inst_ratio_pct": 60.5,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 72.7,
      "nt_est_shares_yi": 182.49,
      "nt_est_value_yi": 773.01,
      "nt_est_value_range_yi": [
        680.2,
        865.8
      ],
      "nt_est_flow_1d_yi": -2.28,
      "nt_est_flow_5d_yi": 63.17,
      "linked_futures": "IF",
      "futures_citic_ns_chg_1d": -607,
      "futures_citic_ns_chg_5d": -2283,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 65,
      "nt_action_tag": "尾盘突击护盘",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 4.257,
          "amount_yi": 4.31,
          "shares_yi": 234.43,
          "share_delta_yi": -0.34,
          "net_flow_yi": -1.46,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 4.236,
          "amount_yi": 3.17,
          "shares_yi": 234.61,
          "share_delta_yi": 0.17,
          "net_flow_yi": 0.72,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 4.269,
          "amount_yi": 4.2,
          "shares_yi": 234.75,
          "share_delta_yi": 0.14,
          "net_flow_yi": 0.61,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 4.244,
          "amount_yi": 2.63,
          "shares_yi": 234.56,
          "share_delta_yi": -0.19,
          "net_flow_yi": -0.8,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 4.275,
          "amount_yi": 3.3,
          "shares_yi": 234.68,
          "share_delta_yi": 0.12,
          "net_flow_yi": 0.5,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 4.242,
          "amount_yi": 3.88,
          "shares_yi": 234.69,
          "share_delta_yi": 0.01,
          "net_flow_yi": 0.04,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 4.246,
          "amount_yi": 4.97,
          "shares_yi": 234.79,
          "share_delta_yi": 0.1,
          "net_flow_yi": 0.42,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 4.242,
          "amount_yi": 2.82,
          "shares_yi": 234.7,
          "share_delta_yi": -0.08,
          "net_flow_yi": -0.34,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 4.25,
          "amount_yi": 4.81,
          "shares_yi": 234.55,
          "share_delta_yi": -0.15,
          "net_flow_yi": -0.65,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 4.241,
          "amount_yi": 3.96,
          "shares_yi": 234.44,
          "share_delta_yi": -0.11,
          "net_flow_yi": -0.46,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 4.244,
          "amount_yi": 4.41,
          "shares_yi": 234.05,
          "share_delta_yi": -0.4,
          "net_flow_yi": -1.68,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 4.24,
          "amount_yi": 3.02,
          "shares_yi": 234.19,
          "share_delta_yi": 0.14,
          "net_flow_yi": 0.61,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 4.205,
          "amount_yi": 4.51,
          "shares_yi": 234.13,
          "share_delta_yi": -0.06,
          "net_flow_yi": -0.26,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 4.176,
          "amount_yi": 4.48,
          "shares_yi": 234.11,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.08,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 4.174,
          "amount_yi": 5.68,
          "shares_yi": 233.95,
          "share_delta_yi": -0.16,
          "net_flow_yi": -0.68,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 4.151,
          "amount_yi": 83.58,
          "shares_yi": 252.23,
          "share_delta_yi": 18.28,
          "net_flow_yi": 75.88,
          "late_30m_ratio_pct": 79.25,
          "late_30m_amount_yi": 66.21
        },
        {
          "date": "2026-12-28",
          "close": 4.143,
          "amount_yi": 5.22,
          "shares_yi": 251.98,
          "share_delta_yi": -0.24,
          "net_flow_yi": -1.01,
          "late_30m_ratio_pct": 4.0,
          "late_30m_amount_yi": 0.21
        },
        {
          "date": "2026-12-29",
          "close": 4.159,
          "amount_yi": 7.57,
          "shares_yi": 251.43,
          "share_delta_yi": -0.56,
          "net_flow_yi": -2.32,
          "late_30m_ratio_pct": 23.53,
          "late_30m_amount_yi": 1.78
        },
        {
          "date": "2026-12-30",
          "close": 4.202,
          "amount_yi": 6.24,
          "shares_yi": 251.48,
          "share_delta_yi": 0.05,
          "net_flow_yi": 0.23,
          "late_30m_ratio_pct": 30.62,
          "late_30m_amount_yi": 1.92
        },
        {
          "date": "2026-12-31",
          "close": 4.236,
          "amount_yi": 12.63,
          "shares_yi": 250.87,
          "share_delta_yi": -0.61,
          "net_flow_yi": -2.59,
          "late_30m_ratio_pct": 61.21,
          "late_30m_amount_yi": 7.73
        }
      ]
    },
    {
      "code": "159919",
      "name": "嘉实沪深300ETF",
      "exchange": "sz",
      "index_group": "沪深300",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "深市沪深300核心载体，汇金系长期重仓超70%",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-30",
      "has_today_official_shares": false,
      "price": 4.189,
      "prev_close": 4.151,
      "change_1d_pct": 0.92,
      "amount_1d_yi": 28.51,
      "volume_wan_lots": 681.62,
      "turnover_pct": 3.18,
      "avg_amount_5d_yi": 13.82,
      "avg_amount_20d_yi": 7.66,
      "vol_ratio_20d": 3.72,
      "vol_ratio_5d": 2.96,
      "intraday_dip_pct": -0.12,
      "intraday_rebound_ratio": 0.8,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 13.81,
      "late_15m_amount_yi": 9.32,
      "late_30m_ratio_pct": 48.46,
      "late_15m_ratio_pct": 32.71,
      "late_30m_intensity": 3.88,
      "late_30m_return_pct": -0.07,
      "avg_late_30m_ratio_5d_pct": 24.83,
      "sum_late_30m_5d_yi": 21.1,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 9.91,
          "late_30m_amount_yi": 1.97,
          "late_15m_amount_yi": 0.46,
          "late_30m_ratio_pct": 19.88,
          "late_15m_ratio_pct": 4.6,
          "late_30m_intensity": 1.59,
          "late_30m_return_pct": -0.07
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 7.3,
          "late_30m_amount_yi": 1.06,
          "late_15m_amount_yi": 0.48,
          "late_30m_ratio_pct": 14.56,
          "late_15m_ratio_pct": 6.61,
          "late_30m_intensity": 1.17,
          "late_30m_return_pct": -0.1
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 9.37,
          "late_30m_amount_yi": 3.08,
          "late_15m_amount_yi": 2.54,
          "late_30m_ratio_pct": 32.88,
          "late_15m_ratio_pct": 27.13,
          "late_30m_intensity": 2.63,
          "late_30m_return_pct": -0.1
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 14.07,
          "late_30m_amount_yi": 1.18,
          "late_15m_amount_yi": 0.46,
          "late_30m_ratio_pct": 8.38,
          "late_15m_ratio_pct": 3.26,
          "late_30m_intensity": 0.67,
          "late_30m_return_pct": -0.22
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 28.51,
          "late_30m_amount_yi": 13.81,
          "late_15m_amount_yi": 9.32,
          "late_30m_ratio_pct": 48.46,
          "late_15m_ratio_pct": 32.71,
          "late_30m_intensity": 3.88,
          "late_30m_return_pct": -0.07
        }
      ],
      "change_5d_pct": 0.29,
      "amount_5d_total_yi": 69.12,
      "amount_5d_vs_20d_pct": 80.6,
      "latest_shares_yi": 217.34,
      "total_aum_yi": 910.45,
      "share_change_1d_yi": 4.19,
      "share_change_1d_pct": 1.97,
      "net_flow_1d_yi": 17.41,
      "share_change_5d_yi": 4.15,
      "share_change_5d_pct": 1.95,
      "net_flow_5d_yi": 17.24,
      "share_change_20d_yi": 3.42,
      "net_flow_20d_yi": 14.17,
      "consecutive_flow_days": 3,
      "baseline_nt_ratio_pct": 71.0,
      "disclosed_inst_ratio_pct": 88.7,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 71.0,
      "nt_est_shares_yi": 154.31,
      "nt_est_value_yi": 646.42,
      "nt_est_value_range_yi": [
        568.8,
        724.0
      ],
      "nt_est_flow_1d_yi": 15.67,
      "nt_est_flow_5d_yi": 15.52,
      "linked_futures": "IF",
      "futures_citic_ns_chg_1d": -607,
      "futures_citic_ns_chg_5d": -2283,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 85,
      "nt_action_tag": "尾盘突击护盘",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 4.26,
          "amount_yi": 7.54,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 4.243,
          "amount_yi": 7.7,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 4.27,
          "amount_yi": 6.08,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 4.248,
          "amount_yi": 4.57,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 4.278,
          "amount_yi": 6.26,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 4.244,
          "amount_yi": 7.16,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 4.247,
          "amount_yi": 5.9,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 4.242,
          "amount_yi": 6.01,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 4.25,
          "amount_yi": 7.58,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 4.245,
          "amount_yi": 5.67,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 4.246,
          "amount_yi": 8.19,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 4.247,
          "amount_yi": 6.16,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 4.209,
          "amount_yi": 7.88,
          "shares_yi": 213.24,
          "share_delta_yi": -0.68,
          "net_flow_yi": -2.86,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 4.182,
          "amount_yi": 10.59,
          "shares_yi": 213.19,
          "share_delta_yi": -0.05,
          "net_flow_yi": -0.21,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 4.177,
          "amount_yi": 7.57,
          "shares_yi": 213.05,
          "share_delta_yi": -0.14,
          "net_flow_yi": -0.58,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 4.158,
          "amount_yi": 9.91,
          "shares_yi": 212.96,
          "share_delta_yi": -0.09,
          "net_flow_yi": -0.37,
          "late_30m_ratio_pct": 19.88,
          "late_30m_amount_yi": 1.97
        },
        {
          "date": "2026-12-28",
          "close": 4.096,
          "amount_yi": 7.3,
          "shares_yi": 212.98,
          "share_delta_yi": 0.02,
          "net_flow_yi": 0.08,
          "late_30m_ratio_pct": 14.56,
          "late_30m_amount_yi": 1.06
        },
        {
          "date": "2026-12-29",
          "close": 4.112,
          "amount_yi": 9.36,
          "shares_yi": 213.15,
          "share_delta_yi": 0.17,
          "net_flow_yi": 0.7,
          "late_30m_ratio_pct": 32.88,
          "late_30m_amount_yi": 3.08
        },
        {
          "date": "2026-12-30",
          "close": 4.151,
          "amount_yi": 14.04,
          "shares_yi": 217.34,
          "share_delta_yi": 4.19,
          "net_flow_yi": 17.41,
          "late_30m_ratio_pct": 8.38,
          "late_30m_amount_yi": 1.18
        },
        {
          "date": "2026-12-31",
          "close": 4.189,
          "amount_yi": 28.51,
          "shares_yi": 217.34,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 48.46,
          "late_30m_amount_yi": 13.81
        }
      ]
    },
    {
      "code": "510050",
      "name": "华夏上证50ETF",
      "exchange": "sh",
      "index_group": "上证50/180",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "金融与超大盘权重护盘核心工具，汇金前五大重仓",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 2.893,
      "prev_close": 2.876,
      "change_1d_pct": 0.59,
      "amount_1d_yi": 24.95,
      "volume_wan_lots": 865.07,
      "turnover_pct": 3.17,
      "avg_amount_5d_yi": 17.64,
      "avg_amount_20d_yi": 20.25,
      "vol_ratio_20d": 1.23,
      "vol_ratio_5d": 1.54,
      "intraday_dip_pct": -0.52,
      "intraday_rebound_ratio": 0.84,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 11.25,
      "late_15m_amount_yi": 10.04,
      "late_30m_ratio_pct": 45.1,
      "late_15m_ratio_pct": 40.26,
      "late_30m_intensity": 3.61,
      "late_30m_return_pct": -0.07,
      "avg_late_30m_ratio_5d_pct": 25.44,
      "sum_late_30m_5d_yi": 24.18,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 14.48,
          "late_30m_amount_yi": 3.72,
          "late_15m_amount_yi": 1.14,
          "late_30m_ratio_pct": 25.67,
          "late_15m_ratio_pct": 7.86,
          "late_30m_intensity": 2.05,
          "late_30m_return_pct": -0.21
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 13.2,
          "late_30m_amount_yi": 2.69,
          "late_15m_amount_yi": 1.39,
          "late_30m_ratio_pct": 20.36,
          "late_15m_ratio_pct": 10.54,
          "late_30m_intensity": 1.63,
          "late_30m_return_pct": -0.28
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 13.44,
          "late_30m_amount_yi": 2.29,
          "late_15m_amount_yi": 1.41,
          "late_30m_ratio_pct": 17.02,
          "late_15m_ratio_pct": 10.5,
          "late_30m_intensity": 1.36,
          "late_30m_return_pct": -0.11
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 22.22,
          "late_30m_amount_yi": 4.23,
          "late_15m_amount_yi": 3.17,
          "late_30m_ratio_pct": 19.03,
          "late_15m_ratio_pct": 14.28,
          "late_30m_intensity": 1.52,
          "late_30m_return_pct": 0.03
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 24.95,
          "late_30m_amount_yi": 11.25,
          "late_15m_amount_yi": 10.04,
          "late_30m_ratio_pct": 45.1,
          "late_15m_ratio_pct": 40.26,
          "late_30m_intensity": 3.61,
          "late_30m_return_pct": -0.07
        }
      ],
      "change_5d_pct": 2.23,
      "amount_5d_total_yi": 88.18,
      "amount_5d_vs_20d_pct": -12.9,
      "latest_shares_yi": 273.13,
      "total_aum_yi": 790.16,
      "share_change_1d_yi": 1.07,
      "share_change_1d_pct": 0.39,
      "net_flow_1d_yi": 3.1,
      "share_change_5d_yi": 4.81,
      "share_change_5d_pct": 1.79,
      "net_flow_5d_yi": 13.75,
      "share_change_20d_yi": 20.51,
      "net_flow_20d_yi": 58.27,
      "consecutive_flow_days": 4,
      "baseline_nt_ratio_pct": 74.5,
      "disclosed_inst_ratio_pct": 31.8,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 64.1,
      "nt_est_shares_yi": 174.96,
      "nt_est_value_yi": 506.17,
      "nt_est_value_range_yi": [
        445.4,
        566.9
      ],
      "nt_est_flow_1d_yi": 2.74,
      "nt_est_flow_5d_yi": 6.85,
      "linked_futures": "IH",
      "futures_citic_ns_chg_1d": -1016,
      "futures_citic_ns_chg_5d": -2266,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 62,
      "nt_action_tag": "尾盘突击护盘",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 2.891,
          "amount_yi": 38.82,
          "shares_yi": 248.89,
          "share_delta_yi": -3.73,
          "net_flow_yi": -10.77,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 2.884,
          "amount_yi": 18.78,
          "shares_yi": 252.13,
          "share_delta_yi": 3.24,
          "net_flow_yi": 9.34,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 2.887,
          "amount_yi": 24.39,
          "shares_yi": 249.22,
          "share_delta_yi": -2.92,
          "net_flow_yi": -8.42,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 2.891,
          "amount_yi": 13.01,
          "shares_yi": 248.53,
          "share_delta_yi": -0.68,
          "net_flow_yi": -1.98,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 2.892,
          "amount_yi": 17.47,
          "shares_yi": 250.49,
          "share_delta_yi": 1.96,
          "net_flow_yi": 5.67,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 2.87,
          "amount_yi": 21.5,
          "shares_yi": 250.76,
          "share_delta_yi": 0.26,
          "net_flow_yi": 0.75,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 2.864,
          "amount_yi": 11.5,
          "shares_yi": 250.07,
          "share_delta_yi": -0.68,
          "net_flow_yi": -1.96,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 2.846,
          "amount_yi": 11.79,
          "shares_yi": 250.06,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.03,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 2.846,
          "amount_yi": 11.78,
          "shares_yi": 250.07,
          "share_delta_yi": 0.01,
          "net_flow_yi": 0.03,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 2.841,
          "amount_yi": 11.71,
          "shares_yi": 249.76,
          "share_delta_yi": -0.31,
          "net_flow_yi": -0.89,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 2.856,
          "amount_yi": 22.69,
          "shares_yi": 251.92,
          "share_delta_yi": 2.16,
          "net_flow_yi": 6.17,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 2.843,
          "amount_yi": 17.94,
          "shares_yi": 256.34,
          "share_delta_yi": 4.43,
          "net_flow_yi": 12.59,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 2.84,
          "amount_yi": 58.3,
          "shares_yi": 267.08,
          "share_delta_yi": 10.74,
          "net_flow_yi": 30.49,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 2.838,
          "amount_yi": 27.82,
          "shares_yi": 268.76,
          "share_delta_yi": 1.68,
          "net_flow_yi": 4.78,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 2.83,
          "amount_yi": 17.73,
          "shares_yi": 268.32,
          "share_delta_yi": -0.44,
          "net_flow_yi": -1.25,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 2.826,
          "amount_yi": 14.46,
          "shares_yi": 267.76,
          "share_delta_yi": -0.57,
          "net_flow_yi": -1.6,
          "late_30m_ratio_pct": 25.67,
          "late_30m_amount_yi": 3.72
        },
        {
          "date": "2026-12-28",
          "close": 2.817,
          "amount_yi": 13.19,
          "shares_yi": 269.79,
          "share_delta_yi": 2.03,
          "net_flow_yi": 5.73,
          "late_30m_ratio_pct": 20.36,
          "late_30m_amount_yi": 2.69
        },
        {
          "date": "2026-12-29",
          "close": 2.833,
          "amount_yi": 13.42,
          "shares_yi": 269.95,
          "share_delta_yi": 0.16,
          "net_flow_yi": 0.46,
          "late_30m_ratio_pct": 17.02,
          "late_30m_amount_yi": 2.29
        },
        {
          "date": "2026-12-30",
          "close": 2.876,
          "amount_yi": 22.16,
          "shares_yi": 272.06,
          "share_delta_yi": 2.11,
          "net_flow_yi": 6.06,
          "late_30m_ratio_pct": 19.03,
          "late_30m_amount_yi": 4.23
        },
        {
          "date": "2026-12-31",
          "close": 2.893,
          "amount_yi": 24.95,
          "shares_yi": 273.13,
          "share_delta_yi": 1.07,
          "net_flow_yi": 3.1,
          "late_30m_ratio_pct": 45.1,
          "late_30m_amount_yi": 11.25
        }
      ]
    },
    {
      "code": "510180",
      "name": "华安上证180ETF",
      "exchange": "sh",
      "index_group": "上证50/180",
      "tier": "core_holding",
      "holder_entities": [
        "中央汇金投资"
      ],
      "note": "汇金投资传统底仓宽基品种，筹码高度锁定",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 3.703,
      "prev_close": 3.669,
      "change_1d_pct": 0.93,
      "amount_1d_yi": 0.71,
      "volume_wan_lots": 19.18,
      "turnover_pct": 0.43,
      "avg_amount_5d_yi": 0.64,
      "avg_amount_20d_yi": 0.61,
      "vol_ratio_20d": 1.16,
      "vol_ratio_5d": 1.18,
      "intraday_dip_pct": -0.25,
      "intraday_rebound_ratio": 0.83,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 0.14,
      "late_15m_amount_yi": 0.06,
      "late_30m_ratio_pct": 20.38,
      "late_15m_ratio_pct": 8.11,
      "late_30m_intensity": 1.63,
      "late_30m_return_pct": -0.03,
      "avg_late_30m_ratio_5d_pct": 18.24,
      "sum_late_30m_5d_yi": 0.58,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 0.64,
          "late_30m_amount_yi": 0.11,
          "late_15m_amount_yi": 0.04,
          "late_30m_ratio_pct": 17.56,
          "late_15m_ratio_pct": 6.06,
          "late_30m_intensity": 1.4,
          "late_30m_return_pct": -0.11
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 0.58,
          "late_30m_amount_yi": 0.17,
          "late_15m_amount_yi": 0.05,
          "late_30m_ratio_pct": 30.2,
          "late_15m_ratio_pct": 7.97,
          "late_30m_intensity": 2.42,
          "late_30m_return_pct": -0.06
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 0.46,
          "late_30m_amount_yi": 0.04,
          "late_15m_amount_yi": 0.02,
          "late_30m_ratio_pct": 7.99,
          "late_15m_ratio_pct": 5.29,
          "late_30m_intensity": 0.64,
          "late_30m_return_pct": -0.17
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 0.8,
          "late_30m_amount_yi": 0.12,
          "late_15m_amount_yi": 0.06,
          "late_30m_ratio_pct": 15.09,
          "late_15m_ratio_pct": 7.18,
          "late_30m_intensity": 1.21,
          "late_30m_return_pct": -0.08
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 0.71,
          "late_30m_amount_yi": 0.14,
          "late_15m_amount_yi": 0.06,
          "late_30m_ratio_pct": 20.38,
          "late_15m_ratio_pct": 8.11,
          "late_30m_intensity": 1.63,
          "late_30m_return_pct": -0.03
        }
      ],
      "change_5d_pct": 2.04,
      "amount_5d_total_yi": 3.19,
      "amount_5d_vs_20d_pct": 3.9,
      "latest_shares_yi": 44.51,
      "total_aum_yi": 164.82,
      "share_change_1d_yi": 0.0,
      "share_change_1d_pct": 0.0,
      "net_flow_1d_yi": 0.0,
      "share_change_5d_yi": -0.09,
      "share_change_5d_pct": -0.2,
      "net_flow_5d_yi": -0.32,
      "share_change_20d_yi": -0.12,
      "net_flow_20d_yi": -0.4,
      "consecutive_flow_days": 0,
      "baseline_nt_ratio_pct": 72.0,
      "disclosed_inst_ratio_pct": 96.6,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 72.0,
      "nt_est_shares_yi": 32.05,
      "nt_est_value_yi": 118.67,
      "nt_est_value_range_yi": [
        104.4,
        132.9
      ],
      "nt_est_flow_1d_yi": 0.0,
      "nt_est_flow_5d_yi": -0.17,
      "linked_futures": "IH",
      "futures_citic_ns_chg_1d": -1016,
      "futures_citic_ns_chg_5d": -2266,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "常态低套利噪音",
      "nt_activity_score": 13,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 3.682,
          "amount_yi": 0.8,
          "shares_yi": 44.58,
          "share_delta_yi": -0.05,
          "net_flow_yi": -0.18,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 3.679,
          "amount_yi": 0.45,
          "shares_yi": 44.61,
          "share_delta_yi": 0.03,
          "net_flow_yi": 0.13,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 3.703,
          "amount_yi": 0.47,
          "shares_yi": 44.63,
          "share_delta_yi": 0.02,
          "net_flow_yi": 0.06,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 3.698,
          "amount_yi": 0.69,
          "shares_yi": 44.63,
          "share_delta_yi": 0.01,
          "net_flow_yi": 0.02,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 3.712,
          "amount_yi": 0.59,
          "shares_yi": 44.68,
          "share_delta_yi": 0.05,
          "net_flow_yi": 0.19,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 3.688,
          "amount_yi": 1.0,
          "shares_yi": 44.68,
          "share_delta_yi": -0.0,
          "net_flow_yi": -0.02,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 3.685,
          "amount_yi": 0.67,
          "shares_yi": 44.65,
          "share_delta_yi": -0.03,
          "net_flow_yi": -0.11,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 3.672,
          "amount_yi": 0.33,
          "shares_yi": 44.67,
          "share_delta_yi": 0.02,
          "net_flow_yi": 0.09,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 3.668,
          "amount_yi": 0.35,
          "shares_yi": 44.67,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.02,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 3.666,
          "amount_yi": 0.37,
          "shares_yi": 44.66,
          "share_delta_yi": -0.0,
          "net_flow_yi": -0.02,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 3.668,
          "amount_yi": 0.88,
          "shares_yi": 44.66,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.02,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 3.664,
          "amount_yi": 0.52,
          "shares_yi": 44.64,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.07,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 3.654,
          "amount_yi": 0.51,
          "shares_yi": 44.63,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.04,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 3.634,
          "amount_yi": 0.75,
          "shares_yi": 44.62,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.04,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 3.629,
          "amount_yi": 0.52,
          "shares_yi": 44.6,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.05,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 3.618,
          "amount_yi": 0.64,
          "shares_yi": 44.56,
          "share_delta_yi": -0.05,
          "net_flow_yi": -0.16,
          "late_30m_ratio_pct": 17.56,
          "late_30m_amount_yi": 0.11
        },
        {
          "date": "2026-12-28",
          "close": 3.612,
          "amount_yi": 0.58,
          "shares_yi": 44.55,
          "share_delta_yi": -0.0,
          "net_flow_yi": -0.02,
          "late_30m_ratio_pct": 30.2,
          "late_30m_amount_yi": 0.17
        },
        {
          "date": "2026-12-29",
          "close": 3.618,
          "amount_yi": 0.46,
          "shares_yi": 44.53,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.07,
          "late_30m_ratio_pct": 7.99,
          "late_30m_amount_yi": 0.04
        },
        {
          "date": "2026-12-30",
          "close": 3.669,
          "amount_yi": 0.8,
          "shares_yi": 44.51,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.07,
          "late_30m_ratio_pct": 15.09,
          "late_30m_amount_yi": 0.12
        },
        {
          "date": "2026-12-31",
          "close": 3.703,
          "amount_yi": 0.71,
          "shares_yi": 44.51,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 20.38,
          "late_30m_amount_yi": 0.14
        }
      ]
    },
    {
      "code": "510500",
      "name": "南方中证500ETF",
      "exchange": "sh",
      "index_group": "中证500",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "中盘蓝筹核心代表，汇金投资与汇金资管双重仓",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 6.491,
      "prev_close": 6.36,
      "change_1d_pct": 2.06,
      "amount_1d_yi": 34.46,
      "volume_wan_lots": 534.12,
      "turnover_pct": 3.69,
      "avg_amount_5d_yi": 20.8,
      "avg_amount_20d_yi": 32.96,
      "vol_ratio_20d": 1.05,
      "vol_ratio_5d": 2.01,
      "intraday_dip_pct": -0.25,
      "intraday_rebound_ratio": 0.86,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 6.57,
      "late_15m_amount_yi": 5.28,
      "late_30m_ratio_pct": 19.07,
      "late_15m_ratio_pct": 15.32,
      "late_30m_intensity": 1.53,
      "late_30m_return_pct": -0.17,
      "avg_late_30m_ratio_5d_pct": 14.79,
      "sum_late_30m_5d_yi": 16.1,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 19.88,
          "late_30m_amount_yi": 2.69,
          "late_15m_amount_yi": 1.73,
          "late_30m_ratio_pct": 13.51,
          "late_15m_ratio_pct": 8.71,
          "late_30m_intensity": 1.08,
          "late_30m_return_pct": -0.11
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 12.84,
          "late_30m_amount_yi": 2.38,
          "late_15m_amount_yi": 1.84,
          "late_30m_ratio_pct": 18.54,
          "late_15m_ratio_pct": 14.33,
          "late_30m_intensity": 1.48,
          "late_30m_return_pct": 0.06
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 15.03,
          "late_30m_amount_yi": 1.12,
          "late_15m_amount_yi": 0.84,
          "late_30m_ratio_pct": 7.46,
          "late_15m_ratio_pct": 5.6,
          "late_30m_intensity": 0.6,
          "late_30m_return_pct": 0.13
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 21.73,
          "late_30m_amount_yi": 3.34,
          "late_15m_amount_yi": 2.08,
          "late_30m_ratio_pct": 15.37,
          "late_15m_ratio_pct": 9.56,
          "late_30m_intensity": 1.23,
          "late_30m_return_pct": -0.08
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 34.46,
          "late_30m_amount_yi": 6.57,
          "late_15m_amount_yi": 5.28,
          "late_30m_ratio_pct": 19.07,
          "late_15m_ratio_pct": 15.32,
          "late_30m_intensity": 1.53,
          "late_30m_return_pct": -0.17
        }
      ],
      "change_5d_pct": 0.68,
      "amount_5d_total_yi": 103.98,
      "amount_5d_vs_20d_pct": -36.9,
      "latest_shares_yi": 144.83,
      "total_aum_yi": 940.09,
      "share_change_1d_yi": 1.09,
      "share_change_1d_pct": 0.76,
      "net_flow_1d_yi": 7.06,
      "share_change_5d_yi": 0.93,
      "share_change_5d_pct": 0.64,
      "net_flow_5d_yi": 6.04,
      "share_change_20d_yi": 5.04,
      "net_flow_20d_yi": 33.48,
      "consecutive_flow_days": 4,
      "baseline_nt_ratio_pct": 66.5,
      "disclosed_inst_ratio_pct": 44.0,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 59.3,
      "nt_est_shares_yi": 85.87,
      "nt_est_value_yi": 557.38,
      "nt_est_value_range_yi": [
        490.5,
        624.3
      ],
      "nt_est_flow_1d_yi": 1.74,
      "nt_est_flow_5d_yi": 2.58,
      "linked_futures": "IC",
      "futures_citic_ns_chg_1d": 1450,
      "futures_citic_ns_chg_5d": -391,
      "arb_offset_ratio_pct": 65.0,
      "nt_purity_pct": 35.0,
      "nt_purity_tag": "期现套利主导",
      "nt_activity_score": 18,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 6.445,
          "amount_yi": 81.67,
          "shares_yi": 145.56,
          "share_delta_yi": 5.76,
          "net_flow_yi": 37.15,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 6.383,
          "amount_yi": 40.83,
          "shares_yi": 144.72,
          "share_delta_yi": -0.84,
          "net_flow_yi": -5.36,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 6.559,
          "amount_yi": 32.39,
          "shares_yi": 145.78,
          "share_delta_yi": 1.06,
          "net_flow_yi": 6.98,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 6.532,
          "amount_yi": 31.78,
          "shares_yi": 142.9,
          "share_delta_yi": -2.88,
          "net_flow_yi": -18.84,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 6.6,
          "amount_yi": 39.64,
          "shares_yi": 143.9,
          "share_delta_yi": 1.0,
          "net_flow_yi": 6.63,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 6.533,
          "amount_yi": 39.38,
          "shares_yi": 146.11,
          "share_delta_yi": 2.21,
          "net_flow_yi": 14.42,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 6.565,
          "amount_yi": 30.71,
          "shares_yi": 144.07,
          "share_delta_yi": -2.04,
          "net_flow_yi": -13.37,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 6.6,
          "amount_yi": 30.05,
          "shares_yi": 145.63,
          "share_delta_yi": 1.55,
          "net_flow_yi": 10.24,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 6.614,
          "amount_yi": 34.91,
          "shares_yi": 147.99,
          "share_delta_yi": 2.37,
          "net_flow_yi": 15.66,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 6.585,
          "amount_yi": 28.8,
          "shares_yi": 147.47,
          "share_delta_yi": -0.52,
          "net_flow_yi": -3.45,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 6.517,
          "amount_yi": 38.32,
          "shares_yi": 145.69,
          "share_delta_yi": -1.78,
          "net_flow_yi": -11.6,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 6.608,
          "amount_yi": 46.5,
          "shares_yi": 151.07,
          "share_delta_yi": 5.38,
          "net_flow_yi": 35.55,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 6.524,
          "amount_yi": 47.09,
          "shares_yi": 145.95,
          "share_delta_yi": -5.12,
          "net_flow_yi": -33.4,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 6.412,
          "amount_yi": 29.23,
          "shares_yi": 145.01,
          "share_delta_yi": -0.94,
          "net_flow_yi": -6.05,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 6.447,
          "amount_yi": 16.41,
          "shares_yi": 143.9,
          "share_delta_yi": -1.1,
          "net_flow_yi": -7.12,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 6.365,
          "amount_yi": 19.9,
          "shares_yi": 143.23,
          "share_delta_yi": -0.67,
          "net_flow_yi": -4.28,
          "late_30m_ratio_pct": 13.51,
          "late_30m_amount_yi": 2.69
        },
        {
          "date": "2026-12-28",
          "close": 6.355,
          "amount_yi": 12.84,
          "shares_yi": 143.47,
          "share_delta_yi": 0.24,
          "net_flow_yi": 1.5,
          "late_30m_ratio_pct": 18.54,
          "late_30m_amount_yi": 2.38
        },
        {
          "date": "2026-12-29",
          "close": 6.36,
          "amount_yi": 15.05,
          "shares_yi": 143.55,
          "share_delta_yi": 0.09,
          "net_flow_yi": 0.56,
          "late_30m_ratio_pct": 7.46,
          "late_30m_amount_yi": 1.12
        },
        {
          "date": "2026-12-30",
          "close": 6.36,
          "amount_yi": 21.73,
          "shares_yi": 143.74,
          "share_delta_yi": 0.19,
          "net_flow_yi": 1.2,
          "late_30m_ratio_pct": 15.37,
          "late_30m_amount_yi": 3.34
        },
        {
          "date": "2026-12-31",
          "close": 6.491,
          "amount_yi": 34.46,
          "shares_yi": 144.83,
          "share_delta_yi": 1.09,
          "net_flow_yi": 7.06,
          "late_30m_ratio_pct": 19.07,
          "late_30m_amount_yi": 6.57
        }
      ]
    },
    {
      "code": "512500",
      "name": "华夏中证500ETF",
      "exchange": "sh",
      "index_group": "中证500",
      "tier": "core_holding",
      "holder_entities": [
        "中央汇金资管",
        "华夏-汇金单一资管计划"
      ],
      "note": "汇金资管及单一资管计划重点增持中盘品种",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 3.677,
      "prev_close": 3.602,
      "change_1d_pct": 2.08,
      "amount_1d_yi": 13.02,
      "volume_wan_lots": 355.7,
      "turnover_pct": 8.67,
      "avg_amount_5d_yi": 6.27,
      "avg_amount_20d_yi": 8.38,
      "vol_ratio_20d": 1.55,
      "vol_ratio_5d": 2.86,
      "intraday_dip_pct": -0.39,
      "intraday_rebound_ratio": 0.87,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 3.48,
      "late_15m_amount_yi": 2.02,
      "late_30m_ratio_pct": 26.75,
      "late_15m_ratio_pct": 15.53,
      "late_30m_intensity": 2.14,
      "late_30m_return_pct": -0.19,
      "avg_late_30m_ratio_5d_pct": 16.14,
      "sum_late_30m_5d_yi": 6.05,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 5.16,
          "late_30m_amount_yi": 1.31,
          "late_15m_amount_yi": 1.23,
          "late_30m_ratio_pct": 25.38,
          "late_15m_ratio_pct": 23.88,
          "late_30m_intensity": 2.03,
          "late_30m_return_pct": -0.28
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 4.75,
          "late_30m_amount_yi": 0.57,
          "late_15m_amount_yi": 0.48,
          "late_30m_ratio_pct": 11.95,
          "late_15m_ratio_pct": 10.17,
          "late_30m_intensity": 0.96,
          "late_30m_return_pct": -0.08
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 3.66,
          "late_30m_amount_yi": 0.3,
          "late_15m_amount_yi": 0.21,
          "late_30m_ratio_pct": 8.34,
          "late_15m_ratio_pct": 5.69,
          "late_30m_intensity": 0.67,
          "late_30m_return_pct": 0.25
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 4.76,
          "late_30m_amount_yi": 0.39,
          "late_15m_amount_yi": 0.2,
          "late_30m_ratio_pct": 8.29,
          "late_15m_ratio_pct": 4.22,
          "late_30m_intensity": 0.66,
          "late_30m_return_pct": -0.06
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 13.02,
          "late_30m_amount_yi": 3.48,
          "late_15m_amount_yi": 2.02,
          "late_30m_ratio_pct": 26.75,
          "late_15m_ratio_pct": 15.53,
          "late_30m_intensity": 2.14,
          "late_30m_return_pct": -0.19
        }
      ],
      "change_5d_pct": 0.74,
      "amount_5d_total_yi": 31.35,
      "amount_5d_vs_20d_pct": -25.2,
      "latest_shares_yi": 41.01,
      "total_aum_yi": 150.79,
      "share_change_1d_yi": 1.86,
      "share_change_1d_pct": 4.74,
      "net_flow_1d_yi": 6.82,
      "share_change_5d_yi": 1.5,
      "share_change_5d_pct": 3.79,
      "net_flow_5d_yi": 5.53,
      "share_change_20d_yi": 20.41,
      "net_flow_20d_yi": 74.93,
      "consecutive_flow_days": 1,
      "baseline_nt_ratio_pct": 52.0,
      "disclosed_inst_ratio_pct": 58.8,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 52.0,
      "nt_est_shares_yi": 21.32,
      "nt_est_value_yi": 78.41,
      "nt_est_value_range_yi": [
        69.0,
        87.8
      ],
      "nt_est_flow_1d_yi": 2.52,
      "nt_est_flow_5d_yi": 2.07,
      "linked_futures": "IC",
      "futures_citic_ns_chg_1d": 1450,
      "futures_citic_ns_chg_5d": -391,
      "arb_offset_ratio_pct": 65.0,
      "nt_purity_pct": 35.0,
      "nt_purity_tag": "期现套利主导",
      "nt_activity_score": 53,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 3.647,
          "amount_yi": 5.51,
          "shares_yi": 20.33,
          "share_delta_yi": -0.27,
          "net_flow_yi": -0.99,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 3.618,
          "amount_yi": 4.02,
          "shares_yi": 20.38,
          "share_delta_yi": 0.05,
          "net_flow_yi": 0.17,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 3.713,
          "amount_yi": 4.53,
          "shares_yi": 20.52,
          "share_delta_yi": 0.14,
          "net_flow_yi": 0.53,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 3.703,
          "amount_yi": 4.01,
          "shares_yi": 20.34,
          "share_delta_yi": -0.18,
          "net_flow_yi": -0.68,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 3.736,
          "amount_yi": 4.96,
          "shares_yi": 20.47,
          "share_delta_yi": 0.14,
          "net_flow_yi": 0.51,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 3.705,
          "amount_yi": 5.42,
          "shares_yi": 20.84,
          "share_delta_yi": 0.37,
          "net_flow_yi": 1.36,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 3.717,
          "amount_yi": 5.21,
          "shares_yi": 20.61,
          "share_delta_yi": -0.23,
          "net_flow_yi": -0.86,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 3.741,
          "amount_yi": 3.79,
          "shares_yi": 20.64,
          "share_delta_yi": 0.03,
          "net_flow_yi": 0.12,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 3.745,
          "amount_yi": 7.03,
          "shares_yi": 21.4,
          "share_delta_yi": 0.76,
          "net_flow_yi": 2.85,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 3.727,
          "amount_yi": 9.78,
          "shares_yi": 22.92,
          "share_delta_yi": 1.52,
          "net_flow_yi": 5.67,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 3.691,
          "amount_yi": 34.12,
          "shares_yi": 30.43,
          "share_delta_yi": 7.51,
          "net_flow_yi": 27.73,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 3.748,
          "amount_yi": 5.76,
          "shares_yi": 30.98,
          "share_delta_yi": 0.55,
          "net_flow_yi": 2.07,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 3.702,
          "amount_yi": 6.18,
          "shares_yi": 30.24,
          "share_delta_yi": -0.74,
          "net_flow_yi": -2.75,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 3.632,
          "amount_yi": 41.18,
          "shares_yi": 39.85,
          "share_delta_yi": 9.61,
          "net_flow_yi": 34.9,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 3.65,
          "amount_yi": 4.43,
          "shares_yi": 39.51,
          "share_delta_yi": -0.34,
          "net_flow_yi": -1.23,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 3.597,
          "amount_yi": 5.16,
          "shares_yi": 39.4,
          "share_delta_yi": -0.11,
          "net_flow_yi": -0.4,
          "late_30m_ratio_pct": 25.38,
          "late_30m_amount_yi": 1.31
        },
        {
          "date": "2026-12-28",
          "close": 3.591,
          "amount_yi": 4.75,
          "shares_yi": 39.28,
          "share_delta_yi": -0.12,
          "net_flow_yi": -0.43,
          "late_30m_ratio_pct": 11.95,
          "late_30m_amount_yi": 0.57
        },
        {
          "date": "2026-12-29",
          "close": 3.604,
          "amount_yi": 3.66,
          "shares_yi": 39.21,
          "share_delta_yi": -0.07,
          "net_flow_yi": -0.26,
          "late_30m_ratio_pct": 8.34,
          "late_30m_amount_yi": 0.3
        },
        {
          "date": "2026-12-30",
          "close": 3.602,
          "amount_yi": 4.76,
          "shares_yi": 39.15,
          "share_delta_yi": -0.06,
          "net_flow_yi": -0.2,
          "late_30m_ratio_pct": 8.29,
          "late_30m_amount_yi": 0.39
        },
        {
          "date": "2026-12-31",
          "close": 3.677,
          "amount_yi": 13.02,
          "shares_yi": 41.01,
          "share_delta_yi": 1.86,
          "net_flow_yi": 6.82,
          "late_30m_ratio_pct": 26.75,
          "late_30m_amount_yi": 3.48
        }
      ]
    },
    {
      "code": "159922",
      "name": "嘉实中证500ETF",
      "exchange": "sz",
      "index_group": "中证500",
      "tier": "core_holding",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "深市中证500代表，配合沪市500ETF联动护盘",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-30",
      "has_today_official_shares": false,
      "price": 2.6,
      "prev_close": 2.546,
      "change_1d_pct": 2.12,
      "amount_1d_yi": 6.92,
      "volume_wan_lots": 267.86,
      "turnover_pct": 2.74,
      "avg_amount_5d_yi": 20.13,
      "avg_amount_20d_yi": 13.45,
      "vol_ratio_20d": 0.51,
      "vol_ratio_5d": 0.36,
      "intraday_dip_pct": -0.43,
      "intraday_rebound_ratio": 0.88,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 0.68,
      "late_15m_amount_yi": 0.47,
      "late_30m_ratio_pct": 9.89,
      "late_15m_ratio_pct": 6.82,
      "late_30m_intensity": 0.79,
      "late_30m_return_pct": -0.15,
      "avg_late_30m_ratio_5d_pct": 20.83,
      "sum_late_30m_5d_yi": 36.05,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 2.53,
          "late_30m_amount_yi": 0.53,
          "late_15m_amount_yi": 0.3,
          "late_30m_ratio_pct": 20.77,
          "late_15m_ratio_pct": 11.93,
          "late_30m_intensity": 1.66,
          "late_30m_return_pct": -0.04
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 75.25,
          "late_30m_amount_yi": 32.46,
          "late_15m_amount_yi": 13.18,
          "late_30m_ratio_pct": 43.14,
          "late_15m_ratio_pct": 17.52,
          "late_30m_intensity": 3.45,
          "late_30m_return_pct": -0.04
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 7.12,
          "late_30m_amount_yi": 1.28,
          "late_15m_amount_yi": 0.38,
          "late_30m_ratio_pct": 17.95,
          "late_15m_ratio_pct": 5.36,
          "late_30m_intensity": 1.44,
          "late_30m_return_pct": 0.12
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 8.9,
          "late_30m_amount_yi": 1.1,
          "late_15m_amount_yi": 0.35,
          "late_30m_ratio_pct": 12.4,
          "late_15m_ratio_pct": 3.95,
          "late_30m_intensity": 0.99,
          "late_30m_return_pct": -0.16
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 6.92,
          "late_30m_amount_yi": 0.68,
          "late_15m_amount_yi": 0.47,
          "late_30m_ratio_pct": 9.89,
          "late_15m_ratio_pct": 6.82,
          "late_30m_intensity": 0.79,
          "late_30m_return_pct": -0.15
        }
      ],
      "change_5d_pct": -0.61,
      "amount_5d_total_yi": 100.63,
      "amount_5d_vs_20d_pct": 49.7,
      "latest_shares_yi": 97.43,
      "total_aum_yi": 253.31,
      "share_change_1d_yi": -1.45,
      "share_change_1d_pct": -1.47,
      "net_flow_1d_yi": -3.69,
      "share_change_5d_yi": -1.45,
      "share_change_5d_pct": -1.47,
      "net_flow_5d_yi": -3.69,
      "share_change_20d_yi": -1.45,
      "net_flow_20d_yi": -3.69,
      "consecutive_flow_days": -1,
      "baseline_nt_ratio_pct": 48.0,
      "disclosed_inst_ratio_pct": 87.4,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 48.0,
      "nt_est_shares_yi": 46.76,
      "nt_est_value_yi": 121.59,
      "nt_est_value_range_yi": [
        107.0,
        136.2
      ],
      "nt_est_flow_1d_yi": -1.28,
      "nt_est_flow_5d_yi": -1.28,
      "linked_futures": "IC",
      "futures_citic_ns_chg_1d": 1450,
      "futures_citic_ns_chg_5d": -391,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "常态低套利噪音",
      "nt_activity_score": 32,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 2.617,
          "amount_yi": 4.91,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 2.591,
          "amount_yi": 2.8,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 2.663,
          "amount_yi": 2.49,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 2.653,
          "amount_yi": 52.09,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 2.676,
          "amount_yi": 8.57,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 2.653,
          "amount_yi": 3.39,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 2.67,
          "amount_yi": 2.23,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 2.686,
          "amount_yi": 17.55,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 2.683,
          "amount_yi": 26.13,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 2.671,
          "amount_yi": 3.39,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 2.645,
          "amount_yi": 6.94,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 2.683,
          "amount_yi": 4.73,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 2.644,
          "amount_yi": 31.59,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 2.603,
          "amount_yi": 3.24,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 2.616,
          "amount_yi": 3.31,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 2.584,
          "amount_yi": 2.54,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 20.77,
          "late_30m_amount_yi": 0.53
        },
        {
          "date": "2026-12-28",
          "close": 2.544,
          "amount_yi": 75.14,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 43.14,
          "late_30m_amount_yi": 32.46
        },
        {
          "date": "2026-12-29",
          "close": 2.547,
          "amount_yi": 7.13,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 17.95,
          "late_30m_amount_yi": 1.28
        },
        {
          "date": "2026-12-30",
          "close": 2.546,
          "amount_yi": 8.9,
          "shares_yi": 97.43,
          "share_delta_yi": -1.45,
          "net_flow_yi": -3.69,
          "late_30m_ratio_pct": 12.4,
          "late_30m_amount_yi": 1.1
        },
        {
          "date": "2026-12-31",
          "close": 2.6,
          "amount_yi": 6.92,
          "shares_yi": 97.43,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 9.89,
          "late_30m_amount_yi": 0.68
        }
      ]
    },
    {
      "code": "512100",
      "name": "南方中证1000ETF",
      "exchange": "sh",
      "index_group": "中证1000",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "中小盘流动性核心锚点，市场情绪走弱时常现午后放量",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 2.452,
      "prev_close": 2.401,
      "change_1d_pct": 2.12,
      "amount_1d_yi": 32.15,
      "volume_wan_lots": 1318.83,
      "turnover_pct": 4.17,
      "avg_amount_5d_yi": 25.49,
      "avg_amount_20d_yi": 38.57,
      "vol_ratio_20d": 0.83,
      "vol_ratio_5d": 1.29,
      "intraday_dip_pct": -0.25,
      "intraday_rebound_ratio": 0.83,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 3.77,
      "late_15m_amount_yi": 2.22,
      "late_30m_ratio_pct": 11.71,
      "late_15m_ratio_pct": 6.92,
      "late_30m_intensity": 0.94,
      "late_30m_return_pct": -0.24,
      "avg_late_30m_ratio_5d_pct": 12.97,
      "sum_late_30m_5d_yi": 16.14,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 24.41,
          "late_30m_amount_yi": 3.42,
          "late_15m_amount_yi": 2.29,
          "late_30m_ratio_pct": 14.01,
          "late_15m_ratio_pct": 9.37,
          "late_30m_intensity": 1.12,
          "late_30m_return_pct": -0.16
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 17.46,
          "late_30m_amount_yi": 2.78,
          "late_15m_amount_yi": 1.72,
          "late_30m_ratio_pct": 15.9,
          "late_15m_ratio_pct": 9.88,
          "late_30m_intensity": 1.27,
          "late_30m_return_pct": -0.12
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 24.37,
          "late_30m_amount_yi": 2.92,
          "late_15m_amount_yi": 1.52,
          "late_30m_ratio_pct": 11.97,
          "late_15m_ratio_pct": 6.25,
          "late_30m_intensity": 0.96,
          "late_30m_return_pct": 0.04
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 28.92,
          "late_30m_amount_yi": 3.25,
          "late_15m_amount_yi": 1.48,
          "late_30m_ratio_pct": 11.24,
          "late_15m_ratio_pct": 5.11,
          "late_30m_intensity": 0.9,
          "late_30m_return_pct": -0.29
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 32.15,
          "late_30m_amount_yi": 3.77,
          "late_15m_amount_yi": 2.22,
          "late_30m_ratio_pct": 11.71,
          "late_15m_ratio_pct": 6.92,
          "late_30m_intensity": 0.94,
          "late_30m_return_pct": -0.24
        }
      ],
      "change_5d_pct": -0.85,
      "amount_5d_total_yi": 127.47,
      "amount_5d_vs_20d_pct": -33.9,
      "latest_shares_yi": 316.15,
      "total_aum_yi": 775.21,
      "share_change_1d_yi": 3.3,
      "share_change_1d_pct": 1.05,
      "net_flow_1d_yi": 8.09,
      "share_change_5d_yi": 3.88,
      "share_change_5d_pct": 1.24,
      "net_flow_5d_yi": 9.49,
      "share_change_20d_yi": -24.26,
      "net_flow_20d_yi": -59.52,
      "consecutive_flow_days": 1,
      "baseline_nt_ratio_pct": 64.0,
      "disclosed_inst_ratio_pct": 57.3,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 63.0,
      "nt_est_shares_yi": 199.22,
      "nt_est_value_yi": 488.48,
      "nt_est_value_range_yi": [
        429.9,
        547.1
      ],
      "nt_est_flow_1d_yi": 3.96,
      "nt_est_flow_5d_yi": 4.31,
      "linked_futures": "IM",
      "futures_citic_ns_chg_1d": -388,
      "futures_citic_ns_chg_5d": 220,
      "arb_offset_ratio_pct": 1.1,
      "nt_purity_pct": 98.9,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 28,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 2.466,
          "amount_yi": 65.04,
          "shares_yi": 331.19,
          "share_delta_yi": -9.22,
          "net_flow_yi": -22.74,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 2.43,
          "amount_yi": 47.62,
          "shares_yi": 331.59,
          "share_delta_yi": 0.4,
          "net_flow_yi": 0.97,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 2.515,
          "amount_yi": 54.11,
          "shares_yi": 340.61,
          "share_delta_yi": 9.02,
          "net_flow_yi": 22.69,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 2.491,
          "amount_yi": 53.36,
          "shares_yi": 329.67,
          "share_delta_yi": -10.94,
          "net_flow_yi": -27.25,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 2.518,
          "amount_yi": 51.47,
          "shares_yi": 330.11,
          "share_delta_yi": 0.44,
          "net_flow_yi": 1.11,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 2.503,
          "amount_yi": 42.31,
          "shares_yi": 330.23,
          "share_delta_yi": 0.12,
          "net_flow_yi": 0.3,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 2.516,
          "amount_yi": 30.74,
          "shares_yi": 326.65,
          "share_delta_yi": -3.58,
          "net_flow_yi": -9.01,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 2.529,
          "amount_yi": 33.74,
          "shares_yi": 326.95,
          "share_delta_yi": 0.3,
          "net_flow_yi": 0.76,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 2.528,
          "amount_yi": 38.62,
          "shares_yi": 333.37,
          "share_delta_yi": 6.42,
          "net_flow_yi": 16.23,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 2.531,
          "amount_yi": 30.83,
          "shares_yi": 330.11,
          "share_delta_yi": -3.26,
          "net_flow_yi": -8.25,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 2.5,
          "amount_yi": 36.99,
          "shares_yi": 325.69,
          "share_delta_yi": -4.42,
          "net_flow_yi": -11.05,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 2.551,
          "amount_yi": 39.62,
          "shares_yi": 331.13,
          "share_delta_yi": 5.44,
          "net_flow_yi": 13.88,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 2.499,
          "amount_yi": 41.69,
          "shares_yi": 323.49,
          "share_delta_yi": -7.64,
          "net_flow_yi": -19.09,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 2.441,
          "amount_yi": 38.55,
          "shares_yi": 317.61,
          "share_delta_yi": -5.88,
          "net_flow_yi": -14.35,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 2.473,
          "amount_yi": 29.04,
          "shares_yi": 312.27,
          "share_delta_yi": -5.34,
          "net_flow_yi": -13.21,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 2.422,
          "amount_yi": 24.48,
          "shares_yi": 311.03,
          "share_delta_yi": -1.24,
          "net_flow_yi": -3.0,
          "late_30m_ratio_pct": 14.01,
          "late_30m_amount_yi": 3.42
        },
        {
          "date": "2026-12-28",
          "close": 2.403,
          "amount_yi": 17.47,
          "shares_yi": 311.67,
          "share_delta_yi": 0.64,
          "net_flow_yi": 1.54,
          "late_30m_ratio_pct": 15.9,
          "late_30m_amount_yi": 2.78
        },
        {
          "date": "2026-12-29",
          "close": 2.421,
          "amount_yi": 24.38,
          "shares_yi": 312.99,
          "share_delta_yi": 1.32,
          "net_flow_yi": 3.2,
          "late_30m_ratio_pct": 11.97,
          "late_30m_amount_yi": 2.92
        },
        {
          "date": "2026-12-30",
          "close": 2.401,
          "amount_yi": 28.99,
          "shares_yi": 312.85,
          "share_delta_yi": -0.14,
          "net_flow_yi": -0.34,
          "late_30m_ratio_pct": 11.24,
          "late_30m_amount_yi": 3.25
        },
        {
          "date": "2026-12-31",
          "close": 2.452,
          "amount_yi": 32.15,
          "shares_yi": 316.15,
          "share_delta_yi": 3.3,
          "net_flow_yi": 8.09,
          "late_30m_ratio_pct": 11.71,
          "late_30m_amount_yi": 3.77
        }
      ]
    },
    {
      "code": "159845",
      "name": "华夏中证1000ETF",
      "exchange": "sz",
      "index_group": "中证1000",
      "tier": "core_holding",
      "holder_entities": [
        "中央汇金资管"
      ],
      "note": "汇金资管增持中小盘三大主力工具之一",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-30",
      "has_today_official_shares": false,
      "price": 2.517,
      "prev_close": 2.463,
      "change_1d_pct": 2.19,
      "amount_1d_yi": 27.78,
      "volume_wan_lots": 1110.53,
      "turnover_pct": 23.19,
      "avg_amount_5d_yi": 21.69,
      "avg_amount_20d_yi": 21.43,
      "vol_ratio_20d": 1.3,
      "vol_ratio_5d": 1.1,
      "intraday_dip_pct": -0.12,
      "intraday_rebound_ratio": 0.85,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 1.96,
      "late_15m_amount_yi": 0.9,
      "late_30m_ratio_pct": 7.06,
      "late_15m_ratio_pct": 3.24,
      "late_30m_intensity": 0.56,
      "late_30m_return_pct": -0.16,
      "avg_late_30m_ratio_5d_pct": 7.58,
      "sum_late_30m_5d_yi": 8.04,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 16.09,
          "late_30m_amount_yi": 1.15,
          "late_15m_amount_yi": 0.67,
          "late_30m_ratio_pct": 7.14,
          "late_15m_ratio_pct": 4.16,
          "late_30m_intensity": 0.57,
          "late_30m_return_pct": -0.16
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 18.39,
          "late_30m_amount_yi": 2.08,
          "late_15m_amount_yi": 0.79,
          "late_30m_ratio_pct": 11.29,
          "late_15m_ratio_pct": 4.32,
          "late_30m_intensity": 0.9,
          "late_30m_return_pct": 0.08
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 23.51,
          "late_30m_amount_yi": 1.09,
          "late_15m_amount_yi": 0.52,
          "late_30m_ratio_pct": 4.63,
          "late_15m_ratio_pct": 2.22,
          "late_30m_intensity": 0.37,
          "late_30m_return_pct": 0.04
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 22.6,
          "late_30m_amount_yi": 1.76,
          "late_15m_amount_yi": 0.83,
          "late_30m_ratio_pct": 7.78,
          "late_15m_ratio_pct": 3.68,
          "late_30m_intensity": 0.62,
          "late_30m_return_pct": -0.32
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 27.78,
          "late_30m_amount_yi": 1.96,
          "late_15m_amount_yi": 0.9,
          "late_30m_ratio_pct": 7.06,
          "late_15m_ratio_pct": 3.24,
          "late_30m_intensity": 0.56,
          "late_30m_return_pct": -0.16
        }
      ],
      "change_5d_pct": -0.75,
      "amount_5d_total_yi": 108.46,
      "amount_5d_vs_20d_pct": 1.2,
      "latest_shares_yi": 50.97,
      "total_aum_yi": 128.3,
      "share_change_1d_yi": 6.03,
      "share_change_1d_pct": 13.42,
      "net_flow_1d_yi": 14.85,
      "share_change_5d_yi": 18.32,
      "share_change_5d_pct": 56.12,
      "net_flow_5d_yi": 45.52,
      "share_change_20d_yi": 15.55,
      "net_flow_20d_yi": 38.25,
      "consecutive_flow_days": 6,
      "baseline_nt_ratio_pct": 61.0,
      "disclosed_inst_ratio_pct": 80.6,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 61.0,
      "nt_est_shares_yi": 31.09,
      "nt_est_value_yi": 78.26,
      "nt_est_value_range_yi": [
        68.9,
        87.7
      ],
      "nt_est_flow_1d_yi": 7.04,
      "nt_est_flow_5d_yi": 32.32,
      "linked_futures": "IM",
      "futures_citic_ns_chg_1d": -388,
      "futures_citic_ns_chg_5d": 220,
      "arb_offset_ratio_pct": 2.8,
      "nt_purity_pct": 97.2,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 51,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 2.535,
          "amount_yi": 23.44,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 2.495,
          "amount_yi": 17.05,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 2.58,
          "amount_yi": 19.9,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 2.55,
          "amount_yi": 20.74,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 2.584,
          "amount_yi": 17.61,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 2.568,
          "amount_yi": 19.41,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 2.588,
          "amount_yi": 12.32,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 2.595,
          "amount_yi": 16.63,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 2.592,
          "amount_yi": 22.3,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 2.598,
          "amount_yi": 18.13,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 2.565,
          "amount_yi": 20.71,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 2.621,
          "amount_yi": 27.22,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 2.565,
          "amount_yi": 28.77,
          "shares_yi": 29.88,
          "share_delta_yi": -5.54,
          "net_flow_yi": -14.21,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 2.507,
          "amount_yi": 20.61,
          "shares_yi": 32.65,
          "share_delta_yi": 2.77,
          "net_flow_yi": 6.94,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 2.536,
          "amount_yi": 45.65,
          "shares_yi": 35.9,
          "share_delta_yi": 3.25,
          "net_flow_yi": 8.24,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 2.485,
          "amount_yi": 16.14,
          "shares_yi": 38.74,
          "share_delta_yi": 2.84,
          "net_flow_yi": 7.06,
          "late_30m_ratio_pct": 7.14,
          "late_30m_amount_yi": 1.15
        },
        {
          "date": "2026-12-28",
          "close": 2.47,
          "amount_yi": 18.41,
          "shares_yi": 41.67,
          "share_delta_yi": 2.93,
          "net_flow_yi": 7.25,
          "late_30m_ratio_pct": 11.29,
          "late_30m_amount_yi": 2.08
        },
        {
          "date": "2026-12-29",
          "close": 2.484,
          "amount_yi": 23.49,
          "shares_yi": 44.94,
          "share_delta_yi": 3.27,
          "net_flow_yi": 8.12,
          "late_30m_ratio_pct": 4.63,
          "late_30m_amount_yi": 1.09
        },
        {
          "date": "2026-12-30",
          "close": 2.463,
          "amount_yi": 22.64,
          "shares_yi": 50.97,
          "share_delta_yi": 6.03,
          "net_flow_yi": 14.85,
          "late_30m_ratio_pct": 7.78,
          "late_30m_amount_yi": 1.76
        },
        {
          "date": "2026-12-31",
          "close": 2.517,
          "amount_yi": 27.78,
          "shares_yi": 50.97,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 7.06,
          "late_30m_amount_yi": 1.96
        }
      ]
    },
    {
      "code": "560010",
      "name": "广发中证1000ETF",
      "exchange": "sh",
      "index_group": "中证1000",
      "tier": "core_holding",
      "holder_entities": [
        "中央汇金资管"
      ],
      "note": "沪市中证1000第二梯队主力，近期申赎弹性显著",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 2.512,
      "prev_close": 2.462,
      "change_1d_pct": 2.03,
      "amount_1d_yi": 21.36,
      "volume_wan_lots": 854.59,
      "turnover_pct": 10.35,
      "avg_amount_5d_yi": 19.7,
      "avg_amount_20d_yi": 21.98,
      "vol_ratio_20d": 0.97,
      "vol_ratio_5d": 1.16,
      "intraday_dip_pct": -0.45,
      "intraday_rebound_ratio": 0.85,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 1.42,
      "late_15m_amount_yi": 0.63,
      "late_30m_ratio_pct": 6.67,
      "late_15m_ratio_pct": 2.93,
      "late_30m_intensity": 0.53,
      "late_30m_return_pct": -0.2,
      "avg_late_30m_ratio_5d_pct": 7.02,
      "sum_late_30m_5d_yi": 6.87,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 24.12,
          "late_30m_amount_yi": 1.48,
          "late_15m_amount_yi": 1.03,
          "late_30m_ratio_pct": 6.13,
          "late_15m_ratio_pct": 4.29,
          "late_30m_intensity": 0.49,
          "late_30m_return_pct": -0.28
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 14.3,
          "late_30m_amount_yi": 1.04,
          "late_15m_amount_yi": 0.53,
          "late_30m_ratio_pct": 7.25,
          "late_15m_ratio_pct": 3.68,
          "late_30m_intensity": 0.58,
          "late_30m_return_pct": -0.08
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 17.11,
          "late_30m_amount_yi": 1.19,
          "late_15m_amount_yi": 0.58,
          "late_30m_ratio_pct": 6.95,
          "late_15m_ratio_pct": 3.4,
          "late_30m_intensity": 0.56,
          "late_30m_return_pct": 0.16
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 21.49,
          "late_30m_amount_yi": 1.74,
          "late_15m_amount_yi": 0.44,
          "late_30m_ratio_pct": 8.11,
          "late_15m_ratio_pct": 2.06,
          "late_30m_intensity": 0.65,
          "late_30m_return_pct": -0.16
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 21.36,
          "late_30m_amount_yi": 1.42,
          "late_15m_amount_yi": 0.63,
          "late_30m_ratio_pct": 6.67,
          "late_15m_ratio_pct": 2.93,
          "late_30m_intensity": 0.53,
          "late_30m_return_pct": -0.2
        }
      ],
      "change_5d_pct": -0.83,
      "amount_5d_total_yi": 98.52,
      "amount_5d_vs_20d_pct": -10.4,
      "latest_shares_yi": 82.59,
      "total_aum_yi": 207.46,
      "share_change_1d_yi": 1.06,
      "share_change_1d_pct": 1.3,
      "net_flow_1d_yi": 2.66,
      "share_change_5d_yi": 9.26,
      "share_change_5d_pct": 12.63,
      "net_flow_5d_yi": 22.96,
      "share_change_20d_yi": 53.08,
      "net_flow_20d_yi": 136.15,
      "consecutive_flow_days": 5,
      "baseline_nt_ratio_pct": 58.5,
      "disclosed_inst_ratio_pct": 94.5,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 58.5,
      "nt_est_shares_yi": 48.31,
      "nt_est_value_yi": 121.36,
      "nt_est_value_range_yi": [
        106.8,
        135.9
      ],
      "nt_est_flow_1d_yi": 1.12,
      "nt_est_flow_5d_yi": 15.73,
      "linked_futures": "IM",
      "futures_citic_ns_chg_1d": -388,
      "futures_citic_ns_chg_5d": 220,
      "arb_offset_ratio_pct": 2.8,
      "nt_purity_pct": 97.2,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 56,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 2.531,
          "amount_yi": 13.28,
          "shares_yi": 28.67,
          "share_delta_yi": -0.84,
          "net_flow_yi": -2.13,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 2.49,
          "amount_yi": 10.87,
          "shares_yi": 28.99,
          "share_delta_yi": 0.32,
          "net_flow_yi": 0.8,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 2.579,
          "amount_yi": 16.42,
          "shares_yi": 31.75,
          "share_delta_yi": 2.76,
          "net_flow_yi": 7.12,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 2.546,
          "amount_yi": 14.09,
          "shares_yi": 30.89,
          "share_delta_yi": -0.86,
          "net_flow_yi": -2.19,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 2.583,
          "amount_yi": 19.41,
          "shares_yi": 31.73,
          "share_delta_yi": 0.84,
          "net_flow_yi": 2.17,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 2.564,
          "amount_yi": 69.8,
          "shares_yi": 53.33,
          "share_delta_yi": 21.6,
          "net_flow_yi": 55.38,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 2.579,
          "amount_yi": 15.25,
          "shares_yi": 52.37,
          "share_delta_yi": -0.96,
          "net_flow_yi": -2.48,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 2.591,
          "amount_yi": 35.44,
          "shares_yi": 60.61,
          "share_delta_yi": 8.24,
          "net_flow_yi": 21.35,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 2.59,
          "amount_yi": 56.05,
          "shares_yi": 75.85,
          "share_delta_yi": 15.24,
          "net_flow_yi": 39.47,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 2.597,
          "amount_yi": 14.63,
          "shares_yi": 76.25,
          "share_delta_yi": 0.4,
          "net_flow_yi": 1.04,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 2.561,
          "amount_yi": 18.2,
          "shares_yi": 75.63,
          "share_delta_yi": -0.62,
          "net_flow_yi": -1.59,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 2.615,
          "amount_yi": 18.75,
          "shares_yi": 77.03,
          "share_delta_yi": 1.4,
          "net_flow_yi": 3.66,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 2.563,
          "amount_yi": 20.7,
          "shares_yi": 74.97,
          "share_delta_yi": -2.06,
          "net_flow_yi": -5.28,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 2.503,
          "amount_yi": 14.48,
          "shares_yi": 74.31,
          "share_delta_yi": -0.66,
          "net_flow_yi": -1.65,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 2.533,
          "amount_yi": 14.7,
          "shares_yi": 73.33,
          "share_delta_yi": -0.98,
          "net_flow_yi": -2.48,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 2.48,
          "amount_yi": 24.21,
          "shares_yi": 77.65,
          "share_delta_yi": 4.32,
          "net_flow_yi": 10.71,
          "late_30m_ratio_pct": 6.13,
          "late_30m_amount_yi": 1.48
        },
        {
          "date": "2026-12-28",
          "close": 2.464,
          "amount_yi": 14.3,
          "shares_yi": 78.63,
          "share_delta_yi": 0.98,
          "net_flow_yi": 2.41,
          "late_30m_ratio_pct": 7.25,
          "late_30m_amount_yi": 1.04
        },
        {
          "date": "2026-12-29",
          "close": 2.484,
          "amount_yi": 17.12,
          "shares_yi": 80.41,
          "share_delta_yi": 1.78,
          "net_flow_yi": 4.42,
          "late_30m_ratio_pct": 6.95,
          "late_30m_amount_yi": 1.19
        },
        {
          "date": "2026-12-30",
          "close": 2.462,
          "amount_yi": 21.53,
          "shares_yi": 81.53,
          "share_delta_yi": 1.12,
          "net_flow_yi": 2.76,
          "late_30m_ratio_pct": 8.11,
          "late_30m_amount_yi": 1.74
        },
        {
          "date": "2026-12-31",
          "close": 2.512,
          "amount_yi": 21.36,
          "shares_yi": 82.59,
          "share_delta_yi": 1.06,
          "net_flow_yi": 2.66,
          "late_30m_ratio_pct": 6.67,
          "late_30m_amount_yi": 1.42
        }
      ]
    },
    {
      "code": "159629",
      "name": "富国中证1000ETF",
      "exchange": "sz",
      "index_group": "中证1000",
      "tier": "core_holding",
      "holder_entities": [
        "中央汇金资管"
      ],
      "note": "深市中证1000配套持仓品种",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-30",
      "has_today_official_shares": false,
      "price": 2.526,
      "prev_close": 2.471,
      "change_1d_pct": 2.23,
      "amount_1d_yi": 15.61,
      "volume_wan_lots": 621.19,
      "turnover_pct": 37.48,
      "avg_amount_5d_yi": 10.31,
      "avg_amount_20d_yi": 7.12,
      "vol_ratio_20d": 2.19,
      "vol_ratio_5d": 1.89,
      "intraday_dip_pct": -0.45,
      "intraday_rebound_ratio": 0.87,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 1.11,
      "late_15m_amount_yi": 0.53,
      "late_30m_ratio_pct": 7.08,
      "late_15m_ratio_pct": 3.42,
      "late_30m_intensity": 0.57,
      "late_30m_return_pct": -0.24,
      "avg_late_30m_ratio_5d_pct": 8.39,
      "sum_late_30m_5d_yi": 4.45,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 6.87,
          "late_30m_amount_yi": 0.75,
          "late_15m_amount_yi": 0.53,
          "late_30m_ratio_pct": 10.9,
          "late_15m_ratio_pct": 7.78,
          "late_30m_intensity": 0.87,
          "late_30m_return_pct": -0.16
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 7.47,
          "late_30m_amount_yi": 0.45,
          "late_15m_amount_yi": 0.16,
          "late_30m_ratio_pct": 5.98,
          "late_15m_ratio_pct": 2.16,
          "late_30m_intensity": 0.48,
          "late_30m_return_pct": -0.16
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 7.37,
          "late_30m_amount_yi": 0.45,
          "late_15m_amount_yi": 0.22,
          "late_30m_ratio_pct": 6.05,
          "late_15m_ratio_pct": 2.96,
          "late_30m_intensity": 0.48,
          "late_30m_return_pct": -0.04
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 14.21,
          "late_30m_amount_yi": 1.69,
          "late_15m_amount_yi": 0.72,
          "late_30m_ratio_pct": 11.92,
          "late_15m_ratio_pct": 5.07,
          "late_30m_intensity": 0.95,
          "late_30m_return_pct": -0.36
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 15.61,
          "late_30m_amount_yi": 1.11,
          "late_15m_amount_yi": 0.53,
          "late_30m_ratio_pct": 7.08,
          "late_15m_ratio_pct": 3.42,
          "late_30m_intensity": 0.57,
          "late_30m_return_pct": -0.24
        }
      ],
      "change_5d_pct": -0.79,
      "amount_5d_total_yi": 51.53,
      "amount_5d_vs_20d_pct": 44.8,
      "latest_shares_yi": 19.37,
      "total_aum_yi": 48.93,
      "share_change_1d_yi": 5.42,
      "share_change_1d_pct": 38.85,
      "net_flow_1d_yi": 13.39,
      "share_change_5d_yi": 6.99,
      "share_change_5d_pct": 56.48,
      "net_flow_5d_yi": 17.33,
      "share_change_20d_yi": 9.13,
      "net_flow_20d_yi": 22.82,
      "consecutive_flow_days": 7,
      "baseline_nt_ratio_pct": 45.0,
      "disclosed_inst_ratio_pct": 71.0,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 45.0,
      "nt_est_shares_yi": 8.72,
      "nt_est_value_yi": 22.02,
      "nt_est_value_range_yi": [
        19.4,
        24.7
      ],
      "nt_est_flow_1d_yi": 8.24,
      "nt_est_flow_5d_yi": 9.53,
      "linked_futures": "IM",
      "futures_citic_ns_chg_1d": -388,
      "futures_citic_ns_chg_5d": 220,
      "arb_offset_ratio_pct": 2.8,
      "nt_purity_pct": 97.2,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 78,
      "nt_action_tag": "疑似护盘增持",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 2.538,
          "amount_yi": 6.86,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 2.503,
          "amount_yi": 4.87,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 2.589,
          "amount_yi": 5.18,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 2.559,
          "amount_yi": 5.55,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 2.588,
          "amount_yi": 6.63,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 2.576,
          "amount_yi": 8.23,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 2.593,
          "amount_yi": 5.43,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 2.604,
          "amount_yi": 5.05,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 2.596,
          "amount_yi": 7.33,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 2.612,
          "amount_yi": 7.11,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 2.576,
          "amount_yi": 7.13,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 2.63,
          "amount_yi": 9.77,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 2.577,
          "amount_yi": 10.59,
          "shares_yi": 12.05,
          "share_delta_yi": 1.81,
          "net_flow_yi": 4.66,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 2.52,
          "amount_yi": 7.39,
          "shares_yi": 12.38,
          "share_delta_yi": 0.33,
          "net_flow_yi": 0.83,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 2.546,
          "amount_yi": 5.35,
          "shares_yi": 12.76,
          "share_delta_yi": 0.38,
          "net_flow_yi": 0.97,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 2.494,
          "amount_yi": 6.9,
          "shares_yi": 13.1,
          "share_delta_yi": 0.34,
          "net_flow_yi": 0.85,
          "late_30m_ratio_pct": 10.9,
          "late_30m_amount_yi": 0.75
        },
        {
          "date": "2026-12-28",
          "close": 2.475,
          "amount_yi": 7.46,
          "shares_yi": 13.44,
          "share_delta_yi": 0.34,
          "net_flow_yi": 0.84,
          "late_30m_ratio_pct": 5.98,
          "late_30m_amount_yi": 0.45
        },
        {
          "date": "2026-12-29",
          "close": 2.491,
          "amount_yi": 7.37,
          "shares_yi": 13.95,
          "share_delta_yi": 0.51,
          "net_flow_yi": 1.28,
          "late_30m_ratio_pct": 6.05,
          "late_30m_amount_yi": 0.45
        },
        {
          "date": "2026-12-30",
          "close": 2.471,
          "amount_yi": 14.19,
          "shares_yi": 19.37,
          "share_delta_yi": 5.42,
          "net_flow_yi": 13.39,
          "late_30m_ratio_pct": 11.92,
          "late_30m_amount_yi": 1.69
        },
        {
          "date": "2026-12-31",
          "close": 2.526,
          "amount_yi": 15.61,
          "shares_yi": 19.37,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 7.08,
          "late_30m_amount_yi": 1.11
        }
      ]
    },
    {
      "code": "159915",
      "name": "易方达创业板ETF",
      "exchange": "sz",
      "index_group": "创业板",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "双创成长头号风向标，尾盘脉冲放量频度居前",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-30",
      "has_today_official_shares": false,
      "price": 2.243,
      "prev_close": 2.212,
      "change_1d_pct": 1.4,
      "amount_1d_yi": 79.95,
      "volume_wan_lots": 3593.16,
      "turnover_pct": 5.23,
      "avg_amount_5d_yi": 87.18,
      "avg_amount_20d_yi": 98.22,
      "vol_ratio_20d": 0.81,
      "vol_ratio_5d": 0.93,
      "intraday_dip_pct": -0.45,
      "intraday_rebound_ratio": 0.89,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 8.75,
      "late_15m_amount_yi": 4.63,
      "late_30m_ratio_pct": 10.95,
      "late_15m_ratio_pct": 5.79,
      "late_30m_intensity": 0.88,
      "late_30m_return_pct": 0.04,
      "avg_late_30m_ratio_5d_pct": 13.04,
      "sum_late_30m_5d_yi": 63.18,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 91.45,
          "late_30m_amount_yi": 10.2,
          "late_15m_amount_yi": 6.07,
          "late_30m_ratio_pct": 11.16,
          "late_15m_ratio_pct": 6.64,
          "late_30m_intensity": 0.89,
          "late_30m_return_pct": -0.36
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 121.95,
          "late_30m_amount_yi": 32.5,
          "late_15m_amount_yi": 18.39,
          "late_30m_ratio_pct": 26.65,
          "late_15m_ratio_pct": 15.08,
          "late_30m_intensity": 2.13,
          "late_30m_return_pct": 0.23
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 69.21,
          "late_30m_amount_yi": 5.55,
          "late_15m_amount_yi": 3.4,
          "late_30m_ratio_pct": 8.01,
          "late_15m_ratio_pct": 4.91,
          "late_30m_intensity": 0.64,
          "late_30m_return_pct": 0.0
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 73.47,
          "late_30m_amount_yi": 6.18,
          "late_15m_amount_yi": 3.22,
          "late_30m_ratio_pct": 8.41,
          "late_15m_ratio_pct": 4.38,
          "late_30m_intensity": 0.67,
          "late_30m_return_pct": -0.14
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 79.95,
          "late_30m_amount_yi": 8.75,
          "late_15m_amount_yi": 4.63,
          "late_30m_ratio_pct": 10.95,
          "late_15m_ratio_pct": 5.79,
          "late_30m_intensity": 0.88,
          "late_30m_return_pct": 0.04
        }
      ],
      "change_5d_pct": -0.53,
      "amount_5d_total_yi": 435.9,
      "amount_5d_vs_20d_pct": -11.2,
      "latest_shares_yi": 692.93,
      "total_aum_yi": 1554.25,
      "share_change_1d_yi": 10.18,
      "share_change_1d_pct": 1.49,
      "net_flow_1d_yi": 22.52,
      "share_change_5d_yi": 49.08,
      "share_change_5d_pct": 7.62,
      "net_flow_5d_yi": 109.07,
      "share_change_20d_yi": 116.81,
      "net_flow_20d_yi": 264.3,
      "consecutive_flow_days": 7,
      "baseline_nt_ratio_pct": 46.5,
      "disclosed_inst_ratio_pct": 63.2,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 46.5,
      "nt_est_shares_yi": 322.21,
      "nt_est_value_yi": 722.73,
      "nt_est_value_range_yi": [
        636.0,
        809.5
      ],
      "nt_est_flow_1d_yi": 8.14,
      "nt_est_flow_5d_yi": 61.62,
      "linked_futures": "IM",
      "futures_citic_ns_chg_1d": -388,
      "futures_citic_ns_chg_5d": 220,
      "arb_offset_ratio_pct": 0.9,
      "nt_purity_pct": 99.1,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 57,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 2.37,
          "amount_yi": 190.41,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 2.32,
          "amount_yi": 155.2,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 2.35,
          "amount_yi": 100.38,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 2.32,
          "amount_yi": 82.78,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 2.355,
          "amount_yi": 114.49,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 2.338,
          "amount_yi": 144.75,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 2.34,
          "amount_yi": 77.18,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 2.346,
          "amount_yi": 71.71,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 2.378,
          "amount_yi": 90.62,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 2.383,
          "amount_yi": 73.36,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 2.352,
          "amount_yi": 81.95,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 2.381,
          "amount_yi": 67.3,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 2.3,
          "amount_yi": 95.96,
          "shares_yi": 634.18,
          "share_delta_yi": 58.06,
          "net_flow_yi": 133.54,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 2.243,
          "amount_yi": 85.53,
          "shares_yi": 643.85,
          "share_delta_yi": 9.67,
          "net_flow_yi": 21.69,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 2.255,
          "amount_yi": 74.48,
          "shares_yi": 656.4,
          "share_delta_yi": 12.55,
          "net_flow_yi": 28.3,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 2.206,
          "amount_yi": 91.62,
          "shares_yi": 668.12,
          "share_delta_yi": 11.72,
          "net_flow_yi": 25.85,
          "late_30m_ratio_pct": 11.16,
          "late_30m_amount_yi": 10.2
        },
        {
          "date": "2026-12-28",
          "close": 2.214,
          "amount_yi": 121.62,
          "shares_yi": 676.59,
          "share_delta_yi": 8.47,
          "net_flow_yi": 18.76,
          "late_30m_ratio_pct": 26.65,
          "late_30m_amount_yi": 32.5
        },
        {
          "date": "2026-12-29",
          "close": 2.215,
          "amount_yi": 69.2,
          "shares_yi": 682.75,
          "share_delta_yi": 6.16,
          "net_flow_yi": 13.64,
          "late_30m_ratio_pct": 8.01,
          "late_30m_amount_yi": 5.55
        },
        {
          "date": "2026-12-30",
          "close": 2.212,
          "amount_yi": 73.51,
          "shares_yi": 692.93,
          "share_delta_yi": 10.18,
          "net_flow_yi": 22.52,
          "late_30m_ratio_pct": 8.41,
          "late_30m_amount_yi": 6.18
        },
        {
          "date": "2026-12-31",
          "close": 2.243,
          "amount_yi": 79.95,
          "shares_yi": 692.93,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 10.95,
          "late_30m_amount_yi": 8.75
        }
      ]
    },
    {
      "code": "159977",
      "name": "天弘创业板ETF",
      "exchange": "sz",
      "index_group": "创业板",
      "tier": "core_holding",
      "holder_entities": [
        "中央汇金投资"
      ],
      "note": "汇金投资直接持有并逆势加仓的创业板品种",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-30",
      "has_today_official_shares": false,
      "price": 1.164,
      "prev_close": 1.147,
      "change_1d_pct": 1.48,
      "amount_1d_yi": 4.27,
      "volume_wan_lots": 370.38,
      "turnover_pct": 4.8,
      "avg_amount_5d_yi": 4.42,
      "avg_amount_20d_yi": 4.07,
      "vol_ratio_20d": 1.05,
      "vol_ratio_5d": 1.04,
      "intraday_dip_pct": -0.52,
      "intraday_rebound_ratio": 0.88,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 0.28,
      "late_15m_amount_yi": 0.16,
      "late_30m_ratio_pct": 6.55,
      "late_15m_ratio_pct": 3.65,
      "late_30m_intensity": 0.52,
      "late_30m_return_pct": 0.09,
      "avg_late_30m_ratio_5d_pct": 10.52,
      "sum_late_30m_5d_yi": 2.33,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 4.64,
          "late_30m_amount_yi": 0.57,
          "late_15m_amount_yi": 0.31,
          "late_30m_ratio_pct": 12.28,
          "late_15m_ratio_pct": 6.72,
          "late_30m_intensity": 0.98,
          "late_30m_return_pct": -0.43
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 3.74,
          "late_30m_amount_yi": 0.35,
          "late_15m_amount_yi": 0.18,
          "late_30m_ratio_pct": 9.25,
          "late_15m_ratio_pct": 4.77,
          "late_30m_intensity": 0.74,
          "late_30m_return_pct": 0.17
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 4.55,
          "late_30m_amount_yi": 0.85,
          "late_15m_amount_yi": 0.15,
          "late_30m_ratio_pct": 18.7,
          "late_15m_ratio_pct": 3.3,
          "late_30m_intensity": 1.5,
          "late_30m_return_pct": 0.09
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 4.88,
          "late_30m_amount_yi": 0.28,
          "late_15m_amount_yi": 0.09,
          "late_30m_ratio_pct": 5.83,
          "late_15m_ratio_pct": 1.78,
          "late_30m_intensity": 0.47,
          "late_30m_return_pct": -0.09
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 4.27,
          "late_30m_amount_yi": 0.28,
          "late_15m_amount_yi": 0.16,
          "late_30m_ratio_pct": 6.55,
          "late_15m_ratio_pct": 3.65,
          "late_30m_intensity": 0.52,
          "late_30m_return_pct": 0.09
        }
      ],
      "change_5d_pct": -0.51,
      "amount_5d_total_yi": 22.1,
      "amount_5d_vs_20d_pct": 8.7,
      "latest_shares_yi": 77.06,
      "total_aum_yi": 89.7,
      "share_change_1d_yi": 0.28,
      "share_change_1d_pct": 0.36,
      "net_flow_1d_yi": 0.32,
      "share_change_5d_yi": 4.26,
      "share_change_5d_pct": 5.85,
      "net_flow_5d_yi": 4.91,
      "share_change_20d_yi": 11.21,
      "net_flow_20d_yi": 13.19,
      "consecutive_flow_days": 7,
      "baseline_nt_ratio_pct": 54.0,
      "disclosed_inst_ratio_pct": 17.8,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 39.5,
      "nt_est_shares_yi": 30.44,
      "nt_est_value_yi": 35.43,
      "nt_est_value_range_yi": [
        31.2,
        39.7
      ],
      "nt_est_flow_1d_yi": 0.09,
      "nt_est_flow_5d_yi": 1.4,
      "linked_futures": "IM",
      "futures_citic_ns_chg_1d": -388,
      "futures_citic_ns_chg_5d": 220,
      "arb_offset_ratio_pct": 0.4,
      "nt_purity_pct": 99.6,
      "nt_purity_tag": "常态低套利噪音",
      "nt_activity_score": 33,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 1.231,
          "amount_yi": 6.18,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 1.202,
          "amount_yi": 5.04,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 1.22,
          "amount_yi": 4.3,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 1.205,
          "amount_yi": 3.97,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 1.222,
          "amount_yi": 5.36,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 1.214,
          "amount_yi": 3.65,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 1.214,
          "amount_yi": 3.01,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 1.218,
          "amount_yi": 3.54,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 1.233,
          "amount_yi": 4.19,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 1.237,
          "amount_yi": 3.32,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 1.22,
          "amount_yi": 3.95,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 1.236,
          "amount_yi": 3.36,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 1.195,
          "amount_yi": 3.94,
          "shares_yi": 71.93,
          "share_delta_yi": 6.08,
          "net_flow_yi": 7.27,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 1.165,
          "amount_yi": 3.67,
          "shares_yi": 72.8,
          "share_delta_yi": 0.87,
          "net_flow_yi": 1.01,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 1.17,
          "amount_yi": 2.64,
          "shares_yi": 73.65,
          "share_delta_yi": 0.85,
          "net_flow_yi": 0.99,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 1.145,
          "amount_yi": 4.65,
          "shares_yi": 74.72,
          "share_delta_yi": 1.07,
          "net_flow_yi": 1.23,
          "late_30m_ratio_pct": 12.28,
          "late_30m_amount_yi": 0.57
        },
        {
          "date": "2026-12-28",
          "close": 1.147,
          "amount_yi": 3.74,
          "shares_yi": 75.66,
          "share_delta_yi": 0.94,
          "net_flow_yi": 1.08,
          "late_30m_ratio_pct": 9.25,
          "late_30m_amount_yi": 0.35
        },
        {
          "date": "2026-12-29",
          "close": 1.15,
          "amount_yi": 4.55,
          "shares_yi": 76.78,
          "share_delta_yi": 1.12,
          "net_flow_yi": 1.29,
          "late_30m_ratio_pct": 18.7,
          "late_30m_amount_yi": 0.85
        },
        {
          "date": "2026-12-30",
          "close": 1.147,
          "amount_yi": 4.89,
          "shares_yi": 77.06,
          "share_delta_yi": 0.28,
          "net_flow_yi": 0.32,
          "late_30m_ratio_pct": 5.83,
          "late_30m_amount_yi": 0.28
        },
        {
          "date": "2026-12-31",
          "close": 1.164,
          "amount_yi": 4.27,
          "shares_yi": 77.06,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 6.55,
          "late_30m_amount_yi": 0.28
        }
      ]
    },
    {
      "code": "588000",
      "name": "华夏科创50ETF",
      "exchange": "sh",
      "index_group": "科创50",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金资管",
        "国新投资"
      ],
      "note": "硬科技流动性最大载体，近期增量资金流入核心品种",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 1.311,
      "prev_close": 1.29,
      "change_1d_pct": 1.63,
      "amount_1d_yi": 68.33,
      "volume_wan_lots": 5259.26,
      "turnover_pct": 4.89,
      "avg_amount_5d_yi": 68.42,
      "avg_amount_20d_yi": 86.95,
      "vol_ratio_20d": 0.79,
      "vol_ratio_5d": 0.96,
      "intraday_dip_pct": -0.7,
      "intraday_rebound_ratio": 0.86,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 9.26,
      "late_15m_amount_yi": 6.04,
      "late_30m_ratio_pct": 13.55,
      "late_15m_ratio_pct": 8.85,
      "late_30m_intensity": 1.08,
      "late_30m_return_pct": -0.08,
      "avg_late_30m_ratio_5d_pct": 12.91,
      "sum_late_30m_5d_yi": 45.15,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 81.61,
          "late_30m_amount_yi": 15.75,
          "late_15m_amount_yi": 5.89,
          "late_30m_ratio_pct": 19.3,
          "late_15m_ratio_pct": 7.21,
          "late_30m_intensity": 1.54,
          "late_30m_return_pct": -0.46
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 61.65,
          "late_30m_amount_yi": 8.81,
          "late_15m_amount_yi": 4.42,
          "late_30m_ratio_pct": 14.29,
          "late_15m_ratio_pct": 7.16,
          "late_30m_intensity": 1.14,
          "late_30m_return_pct": -0.31
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 64.31,
          "late_30m_amount_yi": 6.05,
          "late_15m_amount_yi": 3.78,
          "late_30m_ratio_pct": 9.41,
          "late_15m_ratio_pct": 5.88,
          "late_30m_intensity": 0.75,
          "late_30m_return_pct": 0.08
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 65.88,
          "late_30m_amount_yi": 5.28,
          "late_15m_amount_yi": 2.82,
          "late_30m_ratio_pct": 8.02,
          "late_15m_ratio_pct": 4.28,
          "late_30m_intensity": 0.64,
          "late_30m_return_pct": -0.08
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 68.33,
          "late_30m_amount_yi": 9.26,
          "late_15m_amount_yi": 6.04,
          "late_30m_ratio_pct": 13.55,
          "late_15m_ratio_pct": 8.85,
          "late_30m_intensity": 1.08,
          "late_30m_return_pct": -0.08
        }
      ],
      "change_5d_pct": -1.87,
      "amount_5d_total_yi": 342.08,
      "amount_5d_vs_20d_pct": -21.3,
      "latest_shares_yi": 1074.48,
      "total_aum_yi": 1408.64,
      "share_change_1d_yi": -7.29,
      "share_change_1d_pct": -0.67,
      "net_flow_1d_yi": -9.56,
      "share_change_5d_yi": 4.35,
      "share_change_5d_pct": 0.41,
      "net_flow_5d_yi": 5.38,
      "share_change_20d_yi": 26.82,
      "net_flow_20d_yi": 37.5,
      "consecutive_flow_days": -1,
      "baseline_nt_ratio_pct": 38.0,
      "disclosed_inst_ratio_pct": 28.7,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 34.9,
      "nt_est_shares_yi": 375.34,
      "nt_est_value_yi": 492.07,
      "nt_est_value_range_yi": [
        433.0,
        551.1
      ],
      "nt_est_flow_1d_yi": -2.4,
      "nt_est_flow_5d_yi": 1.35,
      "linked_futures": "IM",
      "futures_citic_ns_chg_1d": -388,
      "futures_citic_ns_chg_5d": 220,
      "arb_offset_ratio_pct": 0.4,
      "nt_purity_pct": 99.6,
      "nt_purity_tag": "套利平仓赎回",
      "nt_activity_score": 29,
      "nt_action_tag": "疑似减仓流出",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 1.442,
          "amount_yi": 130.34,
          "shares_yi": 1041.84,
          "share_delta_yi": -5.82,
          "net_flow_yi": -8.39,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 1.401,
          "amount_yi": 105.24,
          "shares_yi": 1039.74,
          "share_delta_yi": -2.1,
          "net_flow_yi": -2.94,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 1.448,
          "amount_yi": 104.83,
          "shares_yi": 1037.79,
          "share_delta_yi": -1.95,
          "net_flow_yi": -2.82,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 1.463,
          "amount_yi": 90.38,
          "shares_yi": 1025.34,
          "share_delta_yi": -12.45,
          "net_flow_yi": -18.21,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 1.47,
          "amount_yi": 142.17,
          "shares_yi": 1035.12,
          "share_delta_yi": 9.78,
          "net_flow_yi": 14.38,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 1.427,
          "amount_yi": 102.8,
          "shares_yi": 1043.37,
          "share_delta_yi": 8.25,
          "net_flow_yi": 11.77,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 1.411,
          "amount_yi": 83.8,
          "shares_yi": 1059.21,
          "share_delta_yi": 15.84,
          "net_flow_yi": 22.35,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 1.42,
          "amount_yi": 74.45,
          "shares_yi": 1057.89,
          "share_delta_yi": -1.32,
          "net_flow_yi": -1.87,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 1.419,
          "amount_yi": 83.61,
          "shares_yi": 1057.59,
          "share_delta_yi": -0.3,
          "net_flow_yi": -0.43,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 1.416,
          "amount_yi": 69.45,
          "shares_yi": 1060.32,
          "share_delta_yi": 2.73,
          "net_flow_yi": 3.87,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 1.416,
          "amount_yi": 68.03,
          "shares_yi": 1059.84,
          "share_delta_yi": -0.48,
          "net_flow_yi": -0.68,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 1.408,
          "amount_yi": 66.83,
          "shares_yi": 1075.56,
          "share_delta_yi": 15.72,
          "net_flow_yi": 22.13,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 1.353,
          "amount_yi": 94.66,
          "shares_yi": 1083.24,
          "share_delta_yi": 7.68,
          "net_flow_yi": 10.39,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 1.317,
          "amount_yi": 80.07,
          "shares_yi": 1078.74,
          "share_delta_yi": -4.5,
          "net_flow_yi": -5.93,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 1.336,
          "amount_yi": 80.31,
          "shares_yi": 1070.13,
          "share_delta_yi": -8.61,
          "net_flow_yi": -11.5,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 1.309,
          "amount_yi": 81.82,
          "shares_yi": 1069.77,
          "share_delta_yi": -0.36,
          "net_flow_yi": -0.47,
          "late_30m_ratio_pct": 19.3,
          "late_30m_amount_yi": 15.75
        },
        {
          "date": "2026-12-28",
          "close": 1.282,
          "amount_yi": 61.73,
          "shares_yi": 1078.05,
          "share_delta_yi": 8.28,
          "net_flow_yi": 10.61,
          "late_30m_ratio_pct": 14.29,
          "late_30m_amount_yi": 8.81
        },
        {
          "date": "2026-12-29",
          "close": 1.289,
          "amount_yi": 64.28,
          "shares_yi": 1078.95,
          "share_delta_yi": 0.9,
          "net_flow_yi": 1.16,
          "late_30m_ratio_pct": 9.41,
          "late_30m_amount_yi": 6.05
        },
        {
          "date": "2026-12-30",
          "close": 1.29,
          "amount_yi": 65.92,
          "shares_yi": 1081.77,
          "share_delta_yi": 2.82,
          "net_flow_yi": 3.64,
          "late_30m_ratio_pct": 8.02,
          "late_30m_amount_yi": 5.28
        },
        {
          "date": "2026-12-31",
          "close": 1.311,
          "amount_yi": 68.33,
          "shares_yi": 1074.48,
          "share_delta_yi": -7.29,
          "net_flow_yi": -9.56,
          "late_30m_ratio_pct": 13.55,
          "late_30m_amount_yi": 9.26
        }
      ]
    },
    {
      "code": "588080",
      "name": "易方达科创50ETF",
      "exchange": "sh",
      "index_group": "科创50",
      "tier": "core_flagship",
      "holder_entities": [
        "中央汇金投资",
        "中央汇金资管"
      ],
      "note": "汇金系科创板核心持仓品种，近期获百亿级净申购",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-31",
      "has_today_official_shares": true,
      "price": 1.267,
      "prev_close": 1.246,
      "change_1d_pct": 1.69,
      "amount_1d_yi": 30.0,
      "volume_wan_lots": 2392.05,
      "turnover_pct": 2.82,
      "avg_amount_5d_yi": 29.12,
      "avg_amount_20d_yi": 54.7,
      "vol_ratio_20d": 0.55,
      "vol_ratio_5d": 0.67,
      "intraday_dip_pct": -0.8,
      "intraday_rebound_ratio": 0.89,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 3.13,
      "late_15m_amount_yi": 1.35,
      "late_30m_ratio_pct": 10.42,
      "late_15m_ratio_pct": 4.49,
      "late_30m_intensity": 0.83,
      "late_30m_return_pct": 0.08,
      "avg_late_30m_ratio_5d_pct": 11.24,
      "sum_late_30m_5d_yi": 17.06,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 39.97,
          "late_30m_amount_yi": 6.46,
          "late_15m_amount_yi": 2.29,
          "late_30m_ratio_pct": 16.17,
          "late_15m_ratio_pct": 5.73,
          "late_30m_intensity": 1.29,
          "late_30m_return_pct": -0.39
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 24.44,
          "late_30m_amount_yi": 2.68,
          "late_15m_amount_yi": 1.42,
          "late_30m_ratio_pct": 10.97,
          "late_15m_ratio_pct": 5.79,
          "late_30m_intensity": 0.88,
          "late_30m_return_pct": -0.56
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 26.7,
          "late_30m_amount_yi": 2.92,
          "late_15m_amount_yi": 1.69,
          "late_30m_ratio_pct": 10.95,
          "late_15m_ratio_pct": 6.32,
          "late_30m_intensity": 0.88,
          "late_30m_return_pct": 0.08
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 24.41,
          "late_30m_amount_yi": 1.87,
          "late_15m_amount_yi": 0.82,
          "late_30m_ratio_pct": 7.67,
          "late_15m_ratio_pct": 3.34,
          "late_30m_intensity": 0.61,
          "late_30m_return_pct": -0.08
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 30.0,
          "late_30m_amount_yi": 3.13,
          "late_15m_amount_yi": 1.35,
          "late_30m_ratio_pct": 10.42,
          "late_15m_ratio_pct": 4.49,
          "late_30m_intensity": 0.83,
          "late_30m_return_pct": 0.08
        }
      ],
      "change_5d_pct": -1.86,
      "amount_5d_total_yi": 145.58,
      "amount_5d_vs_20d_pct": -46.8,
      "latest_shares_yi": 846.83,
      "total_aum_yi": 1072.93,
      "share_change_1d_yi": -4.26,
      "share_change_1d_pct": -0.5,
      "net_flow_1d_yi": -5.4,
      "share_change_5d_yi": -3.39,
      "share_change_5d_pct": -0.4,
      "net_flow_5d_yi": -4.32,
      "share_change_20d_yi": 320.25,
      "net_flow_20d_yi": 436.02,
      "consecutive_flow_days": -3,
      "baseline_nt_ratio_pct": 49.5,
      "disclosed_inst_ratio_pct": 74.1,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 49.5,
      "nt_est_shares_yi": 419.18,
      "nt_est_value_yi": 531.1,
      "nt_est_value_range_yi": [
        467.4,
        594.8
      ],
      "nt_est_flow_1d_yi": -1.92,
      "nt_est_flow_5d_yi": -1.54,
      "linked_futures": "IM",
      "futures_citic_ns_chg_1d": -388,
      "futures_citic_ns_chg_5d": 220,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "套利平仓赎回",
      "nt_activity_score": 28,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 1.395,
          "amount_yi": 111.2,
          "shares_yi": 573.74,
          "share_delta_yi": 47.16,
          "net_flow_yi": 65.79,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 1.357,
          "amount_yi": 33.47,
          "shares_yi": 574.58,
          "share_delta_yi": 0.84,
          "net_flow_yi": 1.14,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 1.4,
          "amount_yi": 55.14,
          "shares_yi": 587.33,
          "share_delta_yi": 12.75,
          "net_flow_yi": 17.85,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 1.411,
          "amount_yi": 108.56,
          "shares_yi": 631.58,
          "share_delta_yi": 44.25,
          "net_flow_yi": 62.44,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 1.424,
          "amount_yi": 48.79,
          "shares_yi": 631.91,
          "share_delta_yi": 0.33,
          "net_flow_yi": 0.47,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 1.381,
          "amount_yi": 59.01,
          "shares_yi": 651.05,
          "share_delta_yi": 19.14,
          "net_flow_yi": 26.43,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 1.364,
          "amount_yi": 61.87,
          "shares_yi": 678.41,
          "share_delta_yi": 27.36,
          "net_flow_yi": 37.32,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 1.374,
          "amount_yi": 60.61,
          "shares_yi": 698.18,
          "share_delta_yi": 19.77,
          "net_flow_yi": 27.16,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 1.372,
          "amount_yi": 69.63,
          "shares_yi": 723.35,
          "share_delta_yi": 25.17,
          "net_flow_yi": 34.53,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 1.372,
          "amount_yi": 65.15,
          "shares_yi": 747.56,
          "share_delta_yi": 24.21,
          "net_flow_yi": 33.22,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 1.371,
          "amount_yi": 46.04,
          "shares_yi": 758.84,
          "share_delta_yi": 11.28,
          "net_flow_yi": 15.46,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 1.362,
          "amount_yi": 23.79,
          "shares_yi": 764.45,
          "share_delta_yi": 5.61,
          "net_flow_yi": 7.64,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 1.307,
          "amount_yi": 62.24,
          "shares_yi": 784.19,
          "share_delta_yi": 19.74,
          "net_flow_yi": 25.8,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 1.271,
          "amount_yi": 39.6,
          "shares_yi": 792.11,
          "share_delta_yi": 7.92,
          "net_flow_yi": 10.07,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 1.291,
          "amount_yi": 108.64,
          "shares_yi": 850.22,
          "share_delta_yi": 58.11,
          "net_flow_yi": 75.02,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 1.264,
          "amount_yi": 40.08,
          "shares_yi": 851.87,
          "share_delta_yi": 1.65,
          "net_flow_yi": 2.09,
          "late_30m_ratio_pct": 16.17,
          "late_30m_amount_yi": 6.46
        },
        {
          "date": "2026-12-28",
          "close": 1.236,
          "amount_yi": 24.44,
          "shares_yi": 856.64,
          "share_delta_yi": 4.77,
          "net_flow_yi": 5.9,
          "late_30m_ratio_pct": 10.97,
          "late_30m_amount_yi": 2.68
        },
        {
          "date": "2026-12-29",
          "close": 1.245,
          "amount_yi": 26.65,
          "shares_yi": 851.6,
          "share_delta_yi": -5.04,
          "net_flow_yi": -6.27,
          "late_30m_ratio_pct": 10.95,
          "late_30m_amount_yi": 2.92
        },
        {
          "date": "2026-12-30",
          "close": 1.246,
          "amount_yi": 24.41,
          "shares_yi": 851.09,
          "share_delta_yi": -0.51,
          "net_flow_yi": -0.64,
          "late_30m_ratio_pct": 7.67,
          "late_30m_amount_yi": 1.87
        },
        {
          "date": "2026-12-31",
          "close": 1.267,
          "amount_yi": 30.0,
          "shares_yi": 846.83,
          "share_delta_yi": -4.26,
          "net_flow_yi": -5.4,
          "late_30m_ratio_pct": 10.42,
          "late_30m_amount_yi": 3.13
        }
      ]
    },
    {
      "code": "159338",
      "name": "国泰中证A500ETF",
      "exchange": "sz",
      "index_group": "中证A500",
      "tier": "watch_new_broad",
      "holder_entities": [
        "险资/长线机构观察",
        "稳市资金潜在扩展池"
      ],
      "note": "新一代核心宽基龙头，作为国家队配置扩展方向观察哨",
      "trade_date": "2026-12-31",
      "is_intraday": false,
      "intraday_last_hhmm": "1500",
      "share_data_date": "2026-12-30",
      "has_today_official_shares": false,
      "price": 1.029,
      "prev_close": 1.016,
      "change_1d_pct": 1.28,
      "amount_1d_yi": 69.35,
      "volume_wan_lots": 6790.66,
      "turnover_pct": 26.15,
      "avg_amount_5d_yi": 58.44,
      "avg_amount_20d_yi": 54.68,
      "vol_ratio_20d": 1.27,
      "vol_ratio_5d": 1.27,
      "intraday_dip_pct": -0.3,
      "intraday_rebound_ratio": 0.89,
      "late_session_date": "2026-12-31",
      "late_30m_amount_yi": 3.55,
      "late_15m_amount_yi": 1.82,
      "late_30m_ratio_pct": 5.12,
      "late_15m_ratio_pct": 2.62,
      "late_30m_intensity": 0.41,
      "late_30m_return_pct": 0.1,
      "avg_late_30m_ratio_5d_pct": 6.76,
      "sum_late_30m_5d_yi": 19.77,
      "late_history_5d": [
        {
          "date": "2026-12-25",
          "full_amount_yi": 53.3,
          "late_30m_amount_yi": 2.71,
          "late_15m_amount_yi": 0.89,
          "late_30m_ratio_pct": 5.08,
          "late_15m_ratio_pct": 1.67,
          "late_30m_intensity": 0.41,
          "late_30m_return_pct": -0.1
        },
        {
          "date": "2026-12-28",
          "full_amount_yi": 54.04,
          "late_30m_amount_yi": 3.46,
          "late_15m_amount_yi": 0.65,
          "late_30m_ratio_pct": 6.4,
          "late_15m_ratio_pct": 1.21,
          "late_30m_intensity": 0.51,
          "late_30m_return_pct": -0.1
        },
        {
          "date": "2026-12-29",
          "full_amount_yi": 53.46,
          "late_30m_amount_yi": 3.91,
          "late_15m_amount_yi": 0.81,
          "late_30m_ratio_pct": 7.32,
          "late_15m_ratio_pct": 1.51,
          "late_30m_intensity": 0.59,
          "late_30m_return_pct": -0.2
        },
        {
          "date": "2026-12-30",
          "full_amount_yi": 62.03,
          "late_30m_amount_yi": 6.14,
          "late_15m_amount_yi": 3.3,
          "late_30m_ratio_pct": 9.89,
          "late_15m_ratio_pct": 5.33,
          "late_30m_intensity": 0.79,
          "late_30m_return_pct": -0.2
        },
        {
          "date": "2026-12-31",
          "full_amount_yi": 69.35,
          "late_30m_amount_yi": 3.55,
          "late_15m_amount_yi": 1.82,
          "late_30m_ratio_pct": 5.12,
          "late_15m_ratio_pct": 2.62,
          "late_30m_intensity": 0.41,
          "late_30m_return_pct": 0.1
        }
      ],
      "change_5d_pct": 1.58,
      "amount_5d_total_yi": 292.19,
      "amount_5d_vs_20d_pct": 6.9,
      "latest_shares_yi": 268.1,
      "total_aum_yi": 275.88,
      "share_change_1d_yi": 14.1,
      "share_change_1d_pct": 5.55,
      "net_flow_1d_yi": 14.33,
      "share_change_5d_yi": 14.1,
      "share_change_5d_pct": 5.55,
      "net_flow_5d_yi": 14.33,
      "share_change_20d_yi": 14.1,
      "net_flow_20d_yi": 14.33,
      "consecutive_flow_days": 1,
      "baseline_nt_ratio_pct": 25.0,
      "disclosed_inst_ratio_pct": 72.9,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 25.0,
      "nt_est_shares_yi": 67.03,
      "nt_est_value_yi": 68.97,
      "nt_est_value_range_yi": [
        60.7,
        77.2
      ],
      "nt_est_flow_1d_yi": 2.79,
      "nt_est_flow_5d_yi": 2.79,
      "linked_futures": "IF",
      "futures_citic_ns_chg_1d": -607,
      "futures_citic_ns_chg_5d": -2283,
      "arb_offset_ratio_pct": 0.0,
      "nt_purity_pct": 100.0,
      "nt_purity_tag": "高纯度单边多头",
      "nt_activity_score": 47,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-04",
          "close": 1.03,
          "amount_yi": 51.9,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-07",
          "close": 1.025,
          "amount_yi": 56.01,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-08",
          "close": 1.038,
          "amount_yi": 50.29,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-09",
          "close": 1.032,
          "amount_yi": 53.72,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-10",
          "close": 1.039,
          "amount_yi": 52.63,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-11",
          "close": 1.03,
          "amount_yi": 55.44,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-14",
          "close": 1.034,
          "amount_yi": 48.87,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-15",
          "close": 1.033,
          "amount_yi": 54.66,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-16",
          "close": 1.035,
          "amount_yi": 54.72,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-17",
          "close": 1.034,
          "amount_yi": 53.12,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-18",
          "close": 1.032,
          "amount_yi": 58.1,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-21",
          "close": 1.034,
          "amount_yi": 60.72,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-22",
          "close": 1.023,
          "amount_yi": 61.01,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-23",
          "close": 1.013,
          "amount_yi": 61.98,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-24",
          "close": 1.013,
          "amount_yi": 51.26,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": null,
          "late_30m_amount_yi": null
        },
        {
          "date": "2026-12-25",
          "close": 1.007,
          "amount_yi": 53.36,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 5.08,
          "late_30m_amount_yi": 2.71
        },
        {
          "date": "2026-12-28",
          "close": 1.004,
          "amount_yi": 54.08,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 6.4,
          "late_30m_amount_yi": 3.46
        },
        {
          "date": "2026-12-29",
          "close": 1.006,
          "amount_yi": 53.45,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 7.32,
          "late_30m_amount_yi": 3.91
        },
        {
          "date": "2026-12-30",
          "close": 1.016,
          "amount_yi": 61.95,
          "shares_yi": 268.1,
          "share_delta_yi": 14.1,
          "net_flow_yi": 14.33,
          "late_30m_ratio_pct": 9.89,
          "late_30m_amount_yi": 6.14
        },
        {
          "date": "2026-12-31",
          "close": 1.029,
          "amount_yi": 69.35,
          "shares_yi": 268.1,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0,
          "late_30m_ratio_pct": 5.12,
          "late_30m_amount_yi": 3.55
        }
      ]
    }
  ]
};
