window.__ETF_DASHBOARD_DATA__ = {
  "updated_at": "2026-12-30 17:25:21",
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
    "trade_date": "2026-12-30",
    "share_data_date": "2026-12-29",
    "etf_count": 18,
    "total_aum_yi": 13820.64,
    "total_shares_yi": 5516.89,
    "total_amount_1d_yi": 457.89,
    "pool_vol_ratio_20d": 0.8,
    "total_flow_1d_yi": 15.95,
    "total_flow_5d_yi": 515.79,
    "total_flow_20d_yi": 1797.17,
    "nt_total_value_yi": 8359.36,
    "nt_total_value_range_yi": [
      7356.0,
      9362.6
    ],
    "nt_pool_share_pct": 60.5,
    "nt_total_flow_1d_yi": 4.51,
    "nt_total_flow_5d_yi": 365.13,
    "index_groups": [
      {
        "index_group": "沪深300",
        "etf_count": 4,
        "amount_1d_yi": 81.59,
        "vol_ratio_20d": 0.81,
        "total_aum_yi": 6170.97,
        "nt_est_value_yi": 4524.88,
        "net_flow_1d_yi": -11.58,
        "net_flow_5d_yi": 266.33,
        "net_flow_20d_yi": 802.63,
        "nt_est_flow_5d_yi": 224.11
      },
      {
        "index_group": "科创50",
        "etf_count": 2,
        "amount_1d_yi": 90.29,
        "vol_ratio_20d": 0.62,
        "total_aum_yi": 2452.93,
        "nt_est_value_yi": 1011.61,
        "net_flow_1d_yi": -5.11,
        "net_flow_5d_yi": 80.68,
        "net_flow_20d_yi": 489.09,
        "nt_est_flow_5d_yi": 50.11
      },
      {
        "index_group": "创业板",
        "etf_count": 2,
        "amount_1d_yi": 78.35,
        "vol_ratio_20d": 0.74,
        "total_aum_yi": 1598.32,
        "nt_est_value_yi": 737.01,
        "net_flow_1d_yi": 14.93,
        "net_flow_5d_yi": 113.84,
        "net_flow_20d_yi": 254.65,
        "nt_est_flow_5d_yi": 62.75
      },
      {
        "index_group": "中证500",
        "etf_count": 3,
        "amount_1d_yi": 35.39,
        "vol_ratio_20d": 0.64,
        "total_aum_yi": 1305.97,
        "nt_est_value_yi": 735.01,
        "net_flow_1d_yi": 0.3,
        "net_flow_5d_yi": 17.19,
        "net_flow_20d_yi": 73.43,
        "nt_est_flow_5d_yi": 9.55
      },
      {
        "index_group": "中证1000",
        "etf_count": 4,
        "amount_1d_yi": 87.22,
        "vol_ratio_20d": 0.96,
        "total_aum_yi": 1094.63,
        "nt_est_value_yi": 672.31,
        "net_flow_1d_yi": 17.02,
        "net_flow_5d_yi": 29.97,
        "net_flow_20d_yi": 121.08,
        "nt_est_flow_5d_yi": 15.05
      },
      {
        "index_group": "上证50/180",
        "etf_count": 2,
        "amount_1d_yi": 23.02,
        "vol_ratio_20d": 1.11,
        "total_aum_yi": 939.76,
        "nt_est_value_yi": 614.02,
        "net_flow_1d_yi": 0.39,
        "net_flow_5d_yi": 7.78,
        "net_flow_20d_yi": 56.29,
        "nt_est_flow_5d_yi": 3.56
      },
      {
        "index_group": "中证A500",
        "etf_count": 1,
        "amount_1d_yi": 62.03,
        "vol_ratio_20d": 1.14,
        "total_aum_yi": 258.06,
        "nt_est_value_yi": 64.52,
        "net_flow_1d_yi": 0.0,
        "net_flow_5d_yi": 0.0,
        "net_flow_20d_yi": 0.0,
        "nt_est_flow_5d_yi": 0.0
      }
    ],
    "timeline_20d": [
      {
        "date": "2026-12-03",
        "amount_yi": 427.17,
        "net_flow_yi": 42.1,
        "cum_net_flow_yi": 42.1,
        "aum_yi": 12813.27
      },
      {
        "date": "2026-12-04",
        "amount_yi": 977.33,
        "net_flow_yi": 212.27,
        "cum_net_flow_yi": 254.37,
        "aum_yi": 12781.95
      },
      {
        "date": "2026-12-07",
        "amount_yi": 615.47,
        "net_flow_yi": 78.45,
        "cum_net_flow_yi": 332.82,
        "aum_yi": 12708.15
      },
      {
        "date": "2026-12-08",
        "amount_yi": 533.12,
        "net_flow_yi": 29.44,
        "cum_net_flow_yi": 362.26,
        "aum_yi": 12941.17
      },
      {
        "date": "2026-12-09",
        "amount_yi": 567.93,
        "net_flow_yi": -13.66,
        "cum_net_flow_yi": 348.6,
        "aum_yi": 12885.82
      },
      {
        "date": "2026-12-10",
        "amount_yi": 581.46,
        "net_flow_yi": 36.3,
        "cum_net_flow_yi": 384.9,
        "aum_yi": 13021.94
      },
      {
        "date": "2026-12-11",
        "amount_yi": 640.77,
        "net_flow_yi": 124.07,
        "cum_net_flow_yi": 508.97,
        "aum_yi": 12996.57
      },
      {
        "date": "2026-12-14",
        "amount_yi": 442.43,
        "net_flow_yi": 34.26,
        "cum_net_flow_yi": 543.23,
        "aum_yi": 13021.86
      },
      {
        "date": "2026-12-15",
        "amount_yi": 472.58,
        "net_flow_yi": 63.06,
        "cum_net_flow_yi": 606.29,
        "aum_yi": 13104.59
      },
      {
        "date": "2026-12-16",
        "amount_yi": 569.18,
        "net_flow_yi": 116.41,
        "cum_net_flow_yi": 722.7,
        "aum_yi": 13249.11
      },
      {
        "date": "2026-12-17",
        "amount_yi": 473.99,
        "net_flow_yi": 58.17,
        "cum_net_flow_yi": 780.87,
        "aum_yi": 13295.29
      },
      {
        "date": "2026-12-18",
        "amount_yi": 615.09,
        "net_flow_yi": 132.12,
        "cum_net_flow_yi": 912.99,
        "aum_yi": 13390.82
      },
      {
        "date": "2026-12-21",
        "amount_yi": 453.58,
        "net_flow_yi": 133.75,
        "cum_net_flow_yi": 1046.74,
        "aum_yi": 13555.72
      },
      {
        "date": "2026-12-22",
        "amount_yi": 782.22,
        "net_flow_yi": 255.61,
        "cum_net_flow_yi": 1302.35,
        "aum_yi": 13566.71
      },
      {
        "date": "2026-12-23",
        "amount_yi": 690.14,
        "net_flow_yi": 187.0,
        "cum_net_flow_yi": 1489.35,
        "aum_yi": 13554.51
      },
      {
        "date": "2026-12-24",
        "amount_yi": 559.74,
        "net_flow_yi": 107.25,
        "cum_net_flow_yi": 1596.6,
        "aum_yi": 13723.51
      },
      {
        "date": "2026-12-25",
        "amount_yi": 527.81,
        "net_flow_yi": 127.14,
        "cum_net_flow_yi": 1723.74,
        "aum_yi": 13686.86
      },
      {
        "date": "2026-12-28",
        "amount_yi": 493.57,
        "net_flow_yi": 78.45,
        "cum_net_flow_yi": 1802.19,
        "aum_yi": 13677.98
      },
      {
        "date": "2026-12-29",
        "amount_yi": 395.9,
        "net_flow_yi": 15.95,
        "cum_net_flow_yi": 1818.14,
        "aum_yi": 13748.99
      },
      {
        "date": "2026-12-30",
        "amount_yi": 457.89,
        "net_flow_yi": 0.0,
        "cum_net_flow_yi": 1818.14,
        "aum_yi": 13820.63
      }
    ]
  },
  "alerts": [
    {
      "id": "2026-12-30-POOL-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日资金共振",
      "code": "POOL",
      "name": "国家队核心宽基池",
      "title": "近5日宽基池持续重仓扫货，累计净申赎 +515.8 亿元",
      "detail": "近5个交易日核心宽基池累计资金净变动 +515.79 亿元，预计国家队5日净增减约 +365.13 亿元。",
      "metrics": {
        "pool_flow_5d_yi": 515.79
      }
    },
    {
      "id": "2026-12-30-510310-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日趋势异动",
      "code": "510310",
      "name": "易方达沪深300ETF",
      "title": "易方达沪深300ETF(510310) 5日重磅扫货 +162.3 亿元（5日份额 +12.40%）",
      "detail": "近5日份额净变动 +41.74 亿份，5日涨跌幅 +0.64%，5日累计成交 63.7 亿元，预计国家队5日净变动约 +138.0 亿元。",
      "metrics": {
        "net_flow_5d_yi": 162.34,
        "share_change_5d_pct": 12.4
      }
    },
    {
      "id": "2026-12-30-159915-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日趋势异动",
      "code": "159915",
      "name": "易方达创业板ETF",
      "title": "易方达创业板ETF(159915) 5日重磅扫货 +108.2 亿元（5日份额 +7.66%）",
      "detail": "近5日份额净变动 +48.57 亿份，5日涨跌幅 -1.38%，5日累计成交 430.4 亿元，预计国家队5日净变动约 +61.2 亿元。",
      "metrics": {
        "net_flow_5d_yi": 108.24,
        "share_change_5d_pct": 7.66
      }
    },
    {
      "id": "2026-12-30-588080-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日趋势异动",
      "code": "588080",
      "name": "易方达科创50ETF",
      "title": "易方达科创50ETF(588080) 5日重磅扫货 +86.8 亿元（5日份额 +8.60%）",
      "detail": "近5日份额净变动 +67.41 亿份，5日涨跌幅 -1.97%，5日累计成交 224.2 亿元，预计国家队5日净变动约 +51.6 亿元。",
      "metrics": {
        "net_flow_5d_yi": 86.81,
        "share_change_5d_pct": 8.6
      }
    },
    {
      "id": "2026-12-30-510330-FLOW5D-CRIT",
      "level": "CRITICAL",
      "category": "5日趋势异动",
      "code": "510330",
      "name": "华夏沪深300ETF",
      "title": "华夏沪深300ETF(510330) 5日重磅扫货 +71.8 亿元（5日份额 +7.39%）",
      "detail": "近5日份额净变动 +17.30 亿份，5日涨跌幅 +0.62%，5日累计成交 108.3 亿元，预计国家队5日净变动约 +59.4 亿元。",
      "metrics": {
        "net_flow_5d_yi": 71.79,
        "share_change_5d_pct": 7.39
      }
    },
    {
      "id": "2026-12-30-159845-FLOW1D-CRIT",
      "level": "CRITICAL",
      "category": "单日申赎异动",
      "code": "159845",
      "name": "华夏中证1000ETF",
      "title": "华夏中证1000ETF(159845) 大额净申购 +8.1 亿元（份额 +3.27亿份 / +7.85%）",
      "detail": "份额数据日 2026-12-29：总份额变动 +3.27 亿份至 44.94 亿份，预计国家队当日归因净变动约 +3.57 亿元。",
      "metrics": {
        "net_flow_1d_yi": 8.12,
        "share_change_1d_pct": 7.85
      }
    },
    {
      "id": "2026-12-30-159845-FLOW5D-WARN",
      "level": "WARNING",
      "category": "5日趋势异动",
      "code": "159845",
      "name": "华夏中证1000ETF",
      "title": "华夏中证1000ETF(159845) 5日持续净流入 +37.6 亿元",
      "detail": "近5日份额变动 +15.06 亿份（+50.42%），5日日均成交较20日均量 +15.7%。",
      "metrics": {
        "net_flow_5d_yi": 37.61
      }
    },
    {
      "id": "2026-12-30-510300-FLOW5D-WARN",
      "level": "WARNING",
      "category": "5日趋势异动",
      "code": "510300",
      "name": "华泰柏瑞沪深300ETF",
      "title": "华泰柏瑞沪深300ETF(510300) 5日持续净流入 +32.6 亿元",
      "detail": "近5日份额变动 +8.16 亿份（+1.21%），5日日均成交较20日均量 -25.3%。",
      "metrics": {
        "net_flow_5d_yi": 32.58
      }
    },
    {
      "id": "2026-12-30-512500-FLOW5D-WARN",
      "level": "WARNING",
      "category": "5日趋势异动",
      "code": "512500",
      "name": "华夏中证500ETF",
      "title": "华夏中证500ETF(512500) 5日持续净流入 +32.6 亿元",
      "detail": "近5日份额变动 +8.97 亿份（+29.66%），5日日均成交较20日均量 -45.9%。",
      "metrics": {
        "net_flow_5d_yi": 32.58
      }
    },
    {
      "id": "2026-12-30-512100-FLOW5D-WARN",
      "level": "WARNING",
      "category": "5日趋势异动",
      "code": "512100",
      "name": "南方中证1000ETF",
      "title": "南方中证1000ETF(512100) 5日持续净流出 -25.8 亿元",
      "detail": "近5日份额变动 -10.50 亿份（-3.25%），5日日均成交较20日均量 -39.9%。",
      "metrics": {
        "net_flow_5d_yi": -25.82
      }
    },
    {
      "id": "2026-12-30-159629-VOL-WARN",
      "level": "WARNING",
      "category": "成交放量",
      "code": "159629",
      "name": "富国中证1000ETF",
      "title": "富国中证1000ETF(159629) 显著放量 14.2 亿元（量比 2.14x）",
      "detail": "当日成交 14.21 亿元（20日均额 6.64 亿元），换手率 41.07%。",
      "metrics": {
        "amount_1d_yi": 14.21,
        "vol_ratio_20d": 2.14
      }
    },
    {
      "id": "2026-12-30-159919-VOL-WARN",
      "level": "WARNING",
      "category": "成交放量",
      "code": "159919",
      "name": "嘉实沪深300ETF",
      "title": "嘉实沪深300ETF(159919) 显著放量 14.1 亿元（量比 1.91x）",
      "detail": "当日成交 14.07 亿元（20日均额 7.37 亿元），换手率 1.60%。",
      "metrics": {
        "amount_1d_yi": 14.07,
        "vol_ratio_20d": 1.91
      }
    },
    {
      "id": "2026-12-30-159915-FLOW1D-WARN",
      "level": "WARNING",
      "category": "单日申赎异动",
      "code": "159915",
      "name": "易方达创业板ETF",
      "title": "易方达创业板ETF(159915) 显著净申购 +13.6 亿元（份额 +0.91%）",
      "detail": "单日份额变动 +6.16 亿份，最新预计国家队持仓市值 702.3 亿元（占比约 46.5%）。",
      "metrics": {
        "net_flow_1d_yi": 13.64,
        "share_change_1d_pct": 0.91
      }
    },
    {
      "id": "2026-12-30-510300-FLOW1D-WARN",
      "level": "WARNING",
      "category": "单日申赎异动",
      "code": "510300",
      "name": "华泰柏瑞沪深300ETF",
      "title": "华泰柏瑞沪深300ETF(510300) 显著净赎回 -9.4 亿元（份额 -0.34%）",
      "detail": "单日份额变动 -2.36 亿份，最新预计国家队持仓市值 1994.4 亿元（占比约 72.6%）。",
      "metrics": {
        "net_flow_1d_yi": -9.4,
        "share_change_1d_pct": -0.34
      }
    },
    {
      "id": "2026-12-30-560010-FLOW1D-WARN",
      "level": "WARNING",
      "category": "单日申赎异动",
      "code": "560010",
      "name": "广发中证1000ETF",
      "title": "广发中证1000ETF(560010) 显著净申购 +4.4 亿元（份额 +2.26%）",
      "detail": "单日份额变动 +1.78 亿份，最新预计国家队持仓市值 115.8 亿元（占比约 58.5%）。",
      "metrics": {
        "net_flow_1d_yi": 4.42,
        "share_change_1d_pct": 2.26
      }
    },
    {
      "id": "2026-12-30-159629-FLOW1D-WARN",
      "level": "WARNING",
      "category": "单日申赎异动",
      "code": "159629",
      "name": "富国中证1000ETF",
      "title": "富国中证1000ETF(159629) 显著净申购 +1.3 亿元（份额 +3.81%）",
      "detail": "单日份额变动 +0.51 亿份，最新预计国家队持仓市值 15.5 亿元（占比约 45.0%）。",
      "metrics": {
        "net_flow_1d_yi": 1.28,
        "share_change_1d_pct": 3.81
      }
    },
    {
      "id": "2026-12-30-560010-STREAK-INFO",
      "level": "INFO",
      "category": "连续申赎信号",
      "code": "560010",
      "name": "广发中证1000ETF",
      "title": "广发中证1000ETF(560010) 已连续 3 日连续净申购（5日合计 +13.4 亿元）",
      "detail": "资金呈现连续同向操作特征，当前国家队预计持仓 115.8 亿元。",
      "metrics": {
        "streak": 3,
        "net_flow_5d_yi": 13.41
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 4.032,
      "prev_close": 3.988,
      "change_1d_pct": 1.1,
      "amount_1d_yi": 47.68,
      "volume_wan_lots": 1186.74,
      "turnover_pct": 1.74,
      "avg_amount_5d_yi": 47.6,
      "avg_amount_20d_yi": 63.76,
      "vol_ratio_20d": 0.75,
      "vol_ratio_5d": 0.96,
      "intraday_dip_pct": -0.28,
      "intraday_rebound_ratio": 0.89,
      "change_5d_pct": 0.72,
      "amount_5d_total_yi": 237.98,
      "amount_5d_vs_20d_pct": -25.3,
      "latest_shares_yi": 681.5,
      "total_aum_yi": 2747.82,
      "share_change_1d_yi": -2.36,
      "share_change_1d_pct": -0.34,
      "net_flow_1d_yi": -9.4,
      "share_change_5d_yi": 8.16,
      "share_change_5d_pct": 1.21,
      "net_flow_5d_yi": 32.58,
      "share_change_20d_yi": 120.47,
      "net_flow_20d_yi": 488.46,
      "consecutive_flow_days": -1,
      "baseline_nt_ratio_pct": 78.2,
      "disclosed_inst_ratio_pct": 61.7,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 72.6,
      "nt_est_shares_yi": 494.63,
      "nt_est_value_yi": 1994.37,
      "nt_est_value_range_yi": [
        1755.0,
        2233.7
      ],
      "nt_est_flow_1d_yi": -4.91,
      "nt_est_flow_5d_yi": 26.9,
      "nt_activity_score": 16,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 4.129,
          "amount_yi": 24.55,
          "shares_yi": 557.31,
          "share_delta_yi": 1.07,
          "net_flow_yi": 4.42
        },
        {
          "date": "2026-12-04",
          "close": 4.08,
          "amount_yi": 159.61,
          "shares_yi": 579.34,
          "share_delta_yi": 22.03,
          "net_flow_yi": 89.89
        },
        {
          "date": "2026-12-07",
          "close": 4.063,
          "amount_yi": 97.02,
          "shares_yi": 596.71,
          "share_delta_yi": 17.37,
          "net_flow_yi": 70.57
        },
        {
          "date": "2026-12-08",
          "close": 4.088,
          "amount_yi": 34.99,
          "shares_yi": 594.54,
          "share_delta_yi": -2.18,
          "net_flow_yi": -8.9
        },
        {
          "date": "2026-12-09",
          "close": 4.069,
          "amount_yi": 21.02,
          "shares_yi": 593.46,
          "share_delta_yi": -1.07,
          "net_flow_yi": -4.36
        },
        {
          "date": "2026-12-10",
          "close": 4.093,
          "amount_yi": 33.98,
          "shares_yi": 594.47,
          "share_delta_yi": 1.01,
          "net_flow_yi": 4.13
        },
        {
          "date": "2026-12-11",
          "close": 4.067,
          "amount_yi": 44.52,
          "shares_yi": 597.76,
          "share_delta_yi": 3.28,
          "net_flow_yi": 13.36
        },
        {
          "date": "2026-12-14",
          "close": 4.07,
          "amount_yi": 35.75,
          "shares_yi": 598.11,
          "share_delta_yi": 0.35,
          "net_flow_yi": 1.43
        },
        {
          "date": "2026-12-15",
          "close": 4.065,
          "amount_yi": 36.41,
          "shares_yi": 599.32,
          "share_delta_yi": 1.22,
          "net_flow_yi": 4.94
        },
        {
          "date": "2026-12-16",
          "close": 4.071,
          "amount_yi": 39.17,
          "shares_yi": 600.37,
          "share_delta_yi": 1.04,
          "net_flow_yi": 4.25
        },
        {
          "date": "2026-12-17",
          "close": 4.069,
          "amount_yi": 66.93,
          "shares_yi": 607.22,
          "share_delta_yi": 6.85,
          "net_flow_yi": 27.87
        },
        {
          "date": "2026-12-18",
          "close": 4.078,
          "amount_yi": 147.41,
          "shares_yi": 634.9,
          "share_delta_yi": 27.68,
          "net_flow_yi": 112.9
        },
        {
          "date": "2026-12-21",
          "close": 4.065,
          "amount_yi": 46.2,
          "shares_yi": 642.87,
          "share_delta_yi": 7.97,
          "net_flow_yi": 32.38
        },
        {
          "date": "2026-12-22",
          "close": 4.032,
          "amount_yi": 195.95,
          "shares_yi": 673.34,
          "share_delta_yi": 30.47,
          "net_flow_yi": 122.87
        },
        {
          "date": "2026-12-23",
          "close": 4.003,
          "amount_yi": 58.3,
          "shares_yi": 670.69,
          "share_delta_yi": -2.65,
          "net_flow_yi": -10.59
        },
        {
          "date": "2026-12-24",
          "close": 4.006,
          "amount_yi": 83.34,
          "shares_yi": 678.03,
          "share_delta_yi": 7.34,
          "net_flow_yi": 29.38
        },
        {
          "date": "2026-12-25",
          "close": 3.978,
          "amount_yi": 37.42,
          "shares_yi": 681.47,
          "share_delta_yi": 3.44,
          "net_flow_yi": 13.68
        },
        {
          "date": "2026-12-28",
          "close": 3.971,
          "amount_yi": 28.49,
          "shares_yi": 683.86,
          "share_delta_yi": 2.39,
          "net_flow_yi": 9.51
        },
        {
          "date": "2026-12-29",
          "close": 3.988,
          "amount_yi": 41.05,
          "shares_yi": 681.5,
          "share_delta_yi": -2.36,
          "net_flow_yi": -9.4
        },
        {
          "date": "2026-12-30",
          "close": 4.032,
          "amount_yi": 47.68,
          "shares_yi": 681.5,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 3.917,
      "prev_close": 3.875,
      "change_1d_pct": 1.08,
      "amount_1d_yi": 13.58,
      "volume_wan_lots": 347.89,
      "turnover_pct": 0.92,
      "avg_amount_5d_yi": 12.74,
      "avg_amount_20d_yi": 21.33,
      "vol_ratio_20d": 0.64,
      "vol_ratio_5d": 0.32,
      "intraday_dip_pct": -0.21,
      "intraday_rebound_ratio": 0.85,
      "change_5d_pct": 0.64,
      "amount_5d_total_yi": 63.72,
      "amount_5d_vs_20d_pct": -40.3,
      "latest_shares_yi": 378.32,
      "total_aum_yi": 1481.88,
      "share_change_1d_yi": -0.14,
      "share_change_1d_pct": -0.04,
      "net_flow_1d_yi": -0.56,
      "share_change_5d_yi": 41.74,
      "share_change_5d_pct": 12.4,
      "net_flow_5d_yi": 162.34,
      "share_change_20d_yi": 63.85,
      "net_flow_20d_yi": 250.51,
      "consecutive_flow_days": -1,
      "baseline_nt_ratio_pct": 76.5,
      "disclosed_inst_ratio_pct": 88.4,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 76.5,
      "nt_est_shares_yi": 289.42,
      "nt_est_value_yi": 1133.64,
      "nt_est_value_range_yi": [
        997.6,
        1269.7
      ],
      "nt_est_flow_1d_yi": -0.31,
      "nt_est_flow_5d_yi": 137.99,
      "nt_activity_score": 30,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 4.011,
          "amount_yi": 6.38,
          "shares_yi": 320.15,
          "share_delta_yi": 0.17,
          "net_flow_yi": 0.69
        },
        {
          "date": "2026-12-04",
          "close": 3.974,
          "amount_yi": 75.51,
          "shares_yi": 336.79,
          "share_delta_yi": 16.63,
          "net_flow_yi": 66.1
        },
        {
          "date": "2026-12-07",
          "close": 3.949,
          "amount_yi": 5.33,
          "shares_yi": 337.52,
          "share_delta_yi": 0.74,
          "net_flow_yi": 2.91
        },
        {
          "date": "2026-12-08",
          "close": 3.975,
          "amount_yi": 13.03,
          "shares_yi": 335.95,
          "share_delta_yi": -1.57,
          "net_flow_yi": -6.26
        },
        {
          "date": "2026-12-09",
          "close": 3.954,
          "amount_yi": 4.98,
          "shares_yi": 335.49,
          "share_delta_yi": -0.46,
          "net_flow_yi": -1.81
        },
        {
          "date": "2026-12-10",
          "close": 3.979,
          "amount_yi": 8.13,
          "shares_yi": 335.63,
          "share_delta_yi": 0.13,
          "net_flow_yi": 0.54
        },
        {
          "date": "2026-12-11",
          "close": 3.951,
          "amount_yi": 9.12,
          "shares_yi": 335.7,
          "share_delta_yi": 0.07,
          "net_flow_yi": 0.28
        },
        {
          "date": "2026-12-14",
          "close": 3.958,
          "amount_yi": 7.02,
          "shares_yi": 335.83,
          "share_delta_yi": 0.13,
          "net_flow_yi": 0.53
        },
        {
          "date": "2026-12-15",
          "close": 3.951,
          "amount_yi": 8.0,
          "shares_yi": 335.99,
          "share_delta_yi": 0.16,
          "net_flow_yi": 0.64
        },
        {
          "date": "2026-12-16",
          "close": 3.958,
          "amount_yi": 10.35,
          "shares_yi": 337.13,
          "share_delta_yi": 1.13,
          "net_flow_yi": 4.49
        },
        {
          "date": "2026-12-17",
          "close": 3.952,
          "amount_yi": 8.28,
          "shares_yi": 337.02,
          "share_delta_yi": -0.11,
          "net_flow_yi": -0.43
        },
        {
          "date": "2026-12-18",
          "close": 3.956,
          "amount_yi": 11.03,
          "shares_yi": 336.13,
          "share_delta_yi": -0.89,
          "net_flow_yi": -3.52
        },
        {
          "date": "2026-12-21",
          "close": 3.952,
          "amount_yi": 5.39,
          "shares_yi": 336.97,
          "share_delta_yi": 0.84,
          "net_flow_yi": 3.31
        },
        {
          "date": "2026-12-22",
          "close": 3.92,
          "amount_yi": 10.65,
          "shares_yi": 336.58,
          "share_delta_yi": -0.39,
          "net_flow_yi": -1.52
        },
        {
          "date": "2026-12-23",
          "close": 3.892,
          "amount_yi": 162.67,
          "shares_yi": 374.01,
          "share_delta_yi": 37.43,
          "net_flow_yi": 145.68
        },
        {
          "date": "2026-12-24",
          "close": 3.888,
          "amount_yi": 8.68,
          "shares_yi": 374.64,
          "share_delta_yi": 0.63,
          "net_flow_yi": 2.45
        },
        {
          "date": "2026-12-25",
          "close": 3.869,
          "amount_yi": 10.94,
          "shares_yi": 374.66,
          "share_delta_yi": 0.02,
          "net_flow_yi": 0.07
        },
        {
          "date": "2026-12-28",
          "close": 3.861,
          "amount_yi": 22.81,
          "shares_yi": 378.47,
          "share_delta_yi": 3.81,
          "net_flow_yi": 14.7
        },
        {
          "date": "2026-12-29",
          "close": 3.875,
          "amount_yi": 7.71,
          "shares_yi": 378.32,
          "share_delta_yi": -0.14,
          "net_flow_yi": -0.56
        },
        {
          "date": "2026-12-30",
          "close": 3.917,
          "amount_yi": 13.58,
          "shares_yi": 378.32,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 4.202,
      "prev_close": 4.159,
      "change_1d_pct": 1.03,
      "amount_1d_yi": 6.26,
      "volume_wan_lots": 149.3,
      "turnover_pct": 0.59,
      "avg_amount_5d_yi": 21.66,
      "avg_amount_20d_yi": 8.36,
      "vol_ratio_20d": 0.75,
      "vol_ratio_5d": 0.29,
      "intraday_dip_pct": -0.34,
      "intraday_rebound_ratio": 0.83,
      "change_5d_pct": 0.62,
      "amount_5d_total_yi": 108.31,
      "amount_5d_vs_20d_pct": 159.2,
      "latest_shares_yi": 251.43,
      "total_aum_yi": 1056.49,
      "share_change_1d_yi": -0.56,
      "share_change_1d_pct": -0.22,
      "net_flow_1d_yi": -2.32,
      "share_change_5d_yi": 17.3,
      "share_change_5d_pct": 7.39,
      "net_flow_5d_yi": 71.79,
      "share_change_20d_yi": 16.16,
      "net_flow_20d_yi": 66.9,
      "consecutive_flow_days": -2,
      "baseline_nt_ratio_pct": 79.5,
      "disclosed_inst_ratio_pct": 60.5,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 72.8,
      "nt_est_shares_yi": 182.93,
      "nt_est_value_yi": 768.67,
      "nt_est_value_range_yi": [
        676.4,
        860.9
      ],
      "nt_est_flow_1d_yi": -1.22,
      "nt_est_flow_5d_yi": 59.41,
      "nt_activity_score": 29,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 4.305,
          "amount_yi": 5.01,
          "shares_yi": 234.78,
          "share_delta_yi": -0.38,
          "net_flow_yi": -1.63
        },
        {
          "date": "2026-12-04",
          "close": 4.257,
          "amount_yi": 4.31,
          "shares_yi": 234.43,
          "share_delta_yi": -0.34,
          "net_flow_yi": -1.46
        },
        {
          "date": "2026-12-07",
          "close": 4.236,
          "amount_yi": 3.17,
          "shares_yi": 234.61,
          "share_delta_yi": 0.17,
          "net_flow_yi": 0.72
        },
        {
          "date": "2026-12-08",
          "close": 4.269,
          "amount_yi": 4.2,
          "shares_yi": 234.75,
          "share_delta_yi": 0.14,
          "net_flow_yi": 0.61
        },
        {
          "date": "2026-12-09",
          "close": 4.244,
          "amount_yi": 2.63,
          "shares_yi": 234.56,
          "share_delta_yi": -0.19,
          "net_flow_yi": -0.8
        },
        {
          "date": "2026-12-10",
          "close": 4.275,
          "amount_yi": 3.3,
          "shares_yi": 234.68,
          "share_delta_yi": 0.12,
          "net_flow_yi": 0.5
        },
        {
          "date": "2026-12-11",
          "close": 4.242,
          "amount_yi": 3.88,
          "shares_yi": 234.69,
          "share_delta_yi": 0.01,
          "net_flow_yi": 0.04
        },
        {
          "date": "2026-12-14",
          "close": 4.246,
          "amount_yi": 4.97,
          "shares_yi": 234.79,
          "share_delta_yi": 0.1,
          "net_flow_yi": 0.42
        },
        {
          "date": "2026-12-15",
          "close": 4.242,
          "amount_yi": 2.82,
          "shares_yi": 234.7,
          "share_delta_yi": -0.08,
          "net_flow_yi": -0.34
        },
        {
          "date": "2026-12-16",
          "close": 4.25,
          "amount_yi": 4.81,
          "shares_yi": 234.55,
          "share_delta_yi": -0.15,
          "net_flow_yi": -0.65
        },
        {
          "date": "2026-12-17",
          "close": 4.241,
          "amount_yi": 3.96,
          "shares_yi": 234.44,
          "share_delta_yi": -0.11,
          "net_flow_yi": -0.46
        },
        {
          "date": "2026-12-18",
          "close": 4.244,
          "amount_yi": 4.41,
          "shares_yi": 234.05,
          "share_delta_yi": -0.4,
          "net_flow_yi": -1.68
        },
        {
          "date": "2026-12-21",
          "close": 4.24,
          "amount_yi": 3.02,
          "shares_yi": 234.19,
          "share_delta_yi": 0.14,
          "net_flow_yi": 0.61
        },
        {
          "date": "2026-12-22",
          "close": 4.205,
          "amount_yi": 4.51,
          "shares_yi": 234.13,
          "share_delta_yi": -0.06,
          "net_flow_yi": -0.26
        },
        {
          "date": "2026-12-23",
          "close": 4.176,
          "amount_yi": 4.48,
          "shares_yi": 234.11,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.08
        },
        {
          "date": "2026-12-24",
          "close": 4.174,
          "amount_yi": 5.68,
          "shares_yi": 233.95,
          "share_delta_yi": -0.16,
          "net_flow_yi": -0.68
        },
        {
          "date": "2026-12-25",
          "close": 4.151,
          "amount_yi": 83.58,
          "shares_yi": 252.23,
          "share_delta_yi": 18.28,
          "net_flow_yi": 75.88
        },
        {
          "date": "2026-12-28",
          "close": 4.143,
          "amount_yi": 5.22,
          "shares_yi": 251.98,
          "share_delta_yi": -0.24,
          "net_flow_yi": -1.01
        },
        {
          "date": "2026-12-29",
          "close": 4.159,
          "amount_yi": 7.57,
          "shares_yi": 251.43,
          "share_delta_yi": -0.56,
          "net_flow_yi": -2.32
        },
        {
          "date": "2026-12-30",
          "close": 4.202,
          "amount_yi": 6.26,
          "shares_yi": 251.43,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 4.151,
      "prev_close": 4.112,
      "change_1d_pct": 0.95,
      "amount_1d_yi": 14.07,
      "volume_wan_lots": 340.04,
      "turnover_pct": 1.6,
      "avg_amount_5d_yi": 9.64,
      "avg_amount_20d_yi": 7.37,
      "vol_ratio_20d": 1.91,
      "vol_ratio_5d": 1.57,
      "intraday_dip_pct": -0.27,
      "intraday_rebound_ratio": 0.79,
      "change_5d_pct": -0.74,
      "amount_5d_total_yi": 48.21,
      "amount_5d_vs_20d_pct": 30.8,
      "latest_shares_yi": 213.15,
      "total_aum_yi": 884.78,
      "share_change_1d_yi": 0.17,
      "share_change_1d_pct": 0.08,
      "net_flow_1d_yi": 0.7,
      "share_change_5d_yi": -0.09,
      "share_change_5d_pct": -0.04,
      "net_flow_5d_yi": -0.38,
      "share_change_20d_yi": -0.77,
      "net_flow_20d_yi": -3.24,
      "consecutive_flow_days": 2,
      "baseline_nt_ratio_pct": 71.0,
      "disclosed_inst_ratio_pct": 88.7,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 71.0,
      "nt_est_shares_yi": 151.34,
      "nt_est_value_yi": 628.2,
      "nt_est_value_range_yi": [
        552.8,
        703.6
      ],
      "nt_est_flow_1d_yi": 0.36,
      "nt_est_flow_5d_yi": -0.19,
      "nt_activity_score": 35,
      "nt_action_tag": "放量博弈换手",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 4.313,
          "amount_yi": 7.66,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-04",
          "close": 4.26,
          "amount_yi": 7.54,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-07",
          "close": 4.243,
          "amount_yi": 7.7,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-08",
          "close": 4.27,
          "amount_yi": 6.08,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-09",
          "close": 4.248,
          "amount_yi": 4.57,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-10",
          "close": 4.278,
          "amount_yi": 6.26,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-11",
          "close": 4.244,
          "amount_yi": 7.16,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-14",
          "close": 4.247,
          "amount_yi": 5.9,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-15",
          "close": 4.242,
          "amount_yi": 6.01,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-16",
          "close": 4.25,
          "amount_yi": 7.58,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-17",
          "close": 4.245,
          "amount_yi": 5.67,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-18",
          "close": 4.246,
          "amount_yi": 8.19,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-21",
          "close": 4.247,
          "amount_yi": 6.16,
          "shares_yi": 213.92,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-22",
          "close": 4.209,
          "amount_yi": 7.88,
          "shares_yi": 213.24,
          "share_delta_yi": -0.68,
          "net_flow_yi": -2.86
        },
        {
          "date": "2026-12-23",
          "close": 4.182,
          "amount_yi": 10.59,
          "shares_yi": 213.19,
          "share_delta_yi": -0.05,
          "net_flow_yi": -0.21
        },
        {
          "date": "2026-12-24",
          "close": 4.177,
          "amount_yi": 7.57,
          "shares_yi": 213.05,
          "share_delta_yi": -0.14,
          "net_flow_yi": -0.58
        },
        {
          "date": "2026-12-25",
          "close": 4.158,
          "amount_yi": 9.91,
          "shares_yi": 212.96,
          "share_delta_yi": -0.09,
          "net_flow_yi": -0.37
        },
        {
          "date": "2026-12-28",
          "close": 4.096,
          "amount_yi": 7.3,
          "shares_yi": 212.98,
          "share_delta_yi": 0.02,
          "net_flow_yi": 0.08
        },
        {
          "date": "2026-12-29",
          "close": 4.112,
          "amount_yi": 9.36,
          "shares_yi": 213.15,
          "share_delta_yi": 0.17,
          "net_flow_yi": 0.7
        },
        {
          "date": "2026-12-30",
          "close": 4.151,
          "amount_yi": 14.07,
          "shares_yi": 213.15,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 2.876,
      "prev_close": 2.833,
      "change_1d_pct": 1.52,
      "amount_1d_yi": 22.22,
      "volume_wan_lots": 777.0,
      "turnover_pct": 2.88,
      "avg_amount_5d_yi": 16.2,
      "avg_amount_20d_yi": 20.11,
      "vol_ratio_20d": 1.11,
      "vol_ratio_5d": 1.28,
      "intraday_dip_pct": -0.25,
      "intraday_rebound_ratio": 0.96,
      "change_5d_pct": 1.34,
      "amount_5d_total_yi": 81.02,
      "amount_5d_vs_20d_pct": -19.4,
      "latest_shares_yi": 269.95,
      "total_aum_yi": 776.38,
      "share_change_1d_yi": 0.16,
      "share_change_1d_pct": 0.06,
      "net_flow_1d_yi": 0.46,
      "share_change_5d_yi": 2.87,
      "share_change_5d_pct": 1.07,
      "net_flow_5d_yi": 8.12,
      "share_change_20d_yi": 19.82,
      "net_flow_20d_yi": 56.3,
      "consecutive_flow_days": 2,
      "baseline_nt_ratio_pct": 74.5,
      "disclosed_inst_ratio_pct": 31.8,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 63.9,
      "nt_est_shares_yi": 172.6,
      "nt_est_value_yi": 496.38,
      "nt_est_value_range_yi": [
        436.8,
        556.0
      ],
      "nt_est_flow_1d_yi": 0.21,
      "nt_est_flow_5d_yi": 3.74,
      "nt_activity_score": 12,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 2.895,
          "amount_yi": 16.45,
          "shares_yi": 252.62,
          "share_delta_yi": 2.26,
          "net_flow_yi": 6.54
        },
        {
          "date": "2026-12-04",
          "close": 2.891,
          "amount_yi": 38.82,
          "shares_yi": 248.89,
          "share_delta_yi": -3.73,
          "net_flow_yi": -10.77
        },
        {
          "date": "2026-12-07",
          "close": 2.884,
          "amount_yi": 18.78,
          "shares_yi": 252.13,
          "share_delta_yi": 3.24,
          "net_flow_yi": 9.34
        },
        {
          "date": "2026-12-08",
          "close": 2.887,
          "amount_yi": 24.39,
          "shares_yi": 249.22,
          "share_delta_yi": -2.92,
          "net_flow_yi": -8.42
        },
        {
          "date": "2026-12-09",
          "close": 2.891,
          "amount_yi": 13.01,
          "shares_yi": 248.53,
          "share_delta_yi": -0.68,
          "net_flow_yi": -1.98
        },
        {
          "date": "2026-12-10",
          "close": 2.892,
          "amount_yi": 17.47,
          "shares_yi": 250.49,
          "share_delta_yi": 1.96,
          "net_flow_yi": 5.67
        },
        {
          "date": "2026-12-11",
          "close": 2.87,
          "amount_yi": 21.5,
          "shares_yi": 250.76,
          "share_delta_yi": 0.26,
          "net_flow_yi": 0.75
        },
        {
          "date": "2026-12-14",
          "close": 2.864,
          "amount_yi": 11.5,
          "shares_yi": 250.07,
          "share_delta_yi": -0.68,
          "net_flow_yi": -1.96
        },
        {
          "date": "2026-12-15",
          "close": 2.846,
          "amount_yi": 11.79,
          "shares_yi": 250.06,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.03
        },
        {
          "date": "2026-12-16",
          "close": 2.846,
          "amount_yi": 11.78,
          "shares_yi": 250.07,
          "share_delta_yi": 0.01,
          "net_flow_yi": 0.03
        },
        {
          "date": "2026-12-17",
          "close": 2.841,
          "amount_yi": 11.71,
          "shares_yi": 249.76,
          "share_delta_yi": -0.31,
          "net_flow_yi": -0.89
        },
        {
          "date": "2026-12-18",
          "close": 2.856,
          "amount_yi": 22.69,
          "shares_yi": 251.92,
          "share_delta_yi": 2.16,
          "net_flow_yi": 6.17
        },
        {
          "date": "2026-12-21",
          "close": 2.843,
          "amount_yi": 17.94,
          "shares_yi": 256.34,
          "share_delta_yi": 4.43,
          "net_flow_yi": 12.59
        },
        {
          "date": "2026-12-22",
          "close": 2.84,
          "amount_yi": 58.3,
          "shares_yi": 267.08,
          "share_delta_yi": 10.74,
          "net_flow_yi": 30.49
        },
        {
          "date": "2026-12-23",
          "close": 2.838,
          "amount_yi": 27.82,
          "shares_yi": 268.76,
          "share_delta_yi": 1.68,
          "net_flow_yi": 4.78
        },
        {
          "date": "2026-12-24",
          "close": 2.83,
          "amount_yi": 17.73,
          "shares_yi": 268.32,
          "share_delta_yi": -0.44,
          "net_flow_yi": -1.25
        },
        {
          "date": "2026-12-25",
          "close": 2.826,
          "amount_yi": 14.46,
          "shares_yi": 267.76,
          "share_delta_yi": -0.57,
          "net_flow_yi": -1.6
        },
        {
          "date": "2026-12-28",
          "close": 2.817,
          "amount_yi": 13.19,
          "shares_yi": 269.79,
          "share_delta_yi": 2.03,
          "net_flow_yi": 5.73
        },
        {
          "date": "2026-12-29",
          "close": 2.833,
          "amount_yi": 13.42,
          "shares_yi": 269.95,
          "share_delta_yi": 0.16,
          "net_flow_yi": 0.46
        },
        {
          "date": "2026-12-30",
          "close": 2.876,
          "amount_yi": 22.22,
          "shares_yi": 269.95,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 3.669,
      "prev_close": 3.618,
      "change_1d_pct": 1.41,
      "amount_1d_yi": 0.8,
      "volume_wan_lots": 21.91,
      "turnover_pct": 0.49,
      "avg_amount_5d_yi": 0.6,
      "avg_amount_20d_yi": 0.6,
      "vol_ratio_20d": 1.33,
      "vol_ratio_5d": 1.36,
      "intraday_dip_pct": -0.44,
      "intraday_rebound_ratio": 0.93,
      "change_5d_pct": 0.96,
      "amount_5d_total_yi": 3.0,
      "amount_5d_vs_20d_pct": -0.2,
      "latest_shares_yi": 44.53,
      "total_aum_yi": 163.38,
      "share_change_1d_yi": -0.02,
      "share_change_1d_pct": -0.04,
      "net_flow_1d_yi": -0.07,
      "share_change_5d_yi": -0.09,
      "share_change_5d_pct": -0.21,
      "net_flow_5d_yi": -0.34,
      "share_change_20d_yi": -0.01,
      "net_flow_20d_yi": -0.01,
      "consecutive_flow_days": -1,
      "baseline_nt_ratio_pct": 72.0,
      "disclosed_inst_ratio_pct": 96.6,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 72.0,
      "nt_est_shares_yi": 32.06,
      "nt_est_value_yi": 117.64,
      "nt_est_value_range_yi": [
        103.5,
        131.8
      ],
      "nt_est_flow_1d_yi": -0.04,
      "nt_est_flow_5d_yi": -0.18,
      "nt_activity_score": 33,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 3.706,
          "amount_yi": 0.9,
          "shares_yi": 44.63,
          "share_delta_yi": 0.07,
          "net_flow_yi": 0.26
        },
        {
          "date": "2026-12-04",
          "close": 3.682,
          "amount_yi": 0.8,
          "shares_yi": 44.58,
          "share_delta_yi": -0.05,
          "net_flow_yi": -0.18
        },
        {
          "date": "2026-12-07",
          "close": 3.679,
          "amount_yi": 0.45,
          "shares_yi": 44.61,
          "share_delta_yi": 0.03,
          "net_flow_yi": 0.13
        },
        {
          "date": "2026-12-08",
          "close": 3.703,
          "amount_yi": 0.47,
          "shares_yi": 44.63,
          "share_delta_yi": 0.02,
          "net_flow_yi": 0.06
        },
        {
          "date": "2026-12-09",
          "close": 3.698,
          "amount_yi": 0.69,
          "shares_yi": 44.63,
          "share_delta_yi": 0.01,
          "net_flow_yi": 0.02
        },
        {
          "date": "2026-12-10",
          "close": 3.712,
          "amount_yi": 0.59,
          "shares_yi": 44.68,
          "share_delta_yi": 0.05,
          "net_flow_yi": 0.19
        },
        {
          "date": "2026-12-11",
          "close": 3.688,
          "amount_yi": 1.0,
          "shares_yi": 44.68,
          "share_delta_yi": -0.0,
          "net_flow_yi": -0.02
        },
        {
          "date": "2026-12-14",
          "close": 3.685,
          "amount_yi": 0.67,
          "shares_yi": 44.65,
          "share_delta_yi": -0.03,
          "net_flow_yi": -0.11
        },
        {
          "date": "2026-12-15",
          "close": 3.672,
          "amount_yi": 0.33,
          "shares_yi": 44.67,
          "share_delta_yi": 0.02,
          "net_flow_yi": 0.09
        },
        {
          "date": "2026-12-16",
          "close": 3.668,
          "amount_yi": 0.35,
          "shares_yi": 44.67,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.02
        },
        {
          "date": "2026-12-17",
          "close": 3.666,
          "amount_yi": 0.37,
          "shares_yi": 44.66,
          "share_delta_yi": -0.0,
          "net_flow_yi": -0.02
        },
        {
          "date": "2026-12-18",
          "close": 3.668,
          "amount_yi": 0.88,
          "shares_yi": 44.66,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.02
        },
        {
          "date": "2026-12-21",
          "close": 3.664,
          "amount_yi": 0.52,
          "shares_yi": 44.64,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.07
        },
        {
          "date": "2026-12-22",
          "close": 3.654,
          "amount_yi": 0.51,
          "shares_yi": 44.63,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.04
        },
        {
          "date": "2026-12-23",
          "close": 3.634,
          "amount_yi": 0.75,
          "shares_yi": 44.62,
          "share_delta_yi": -0.01,
          "net_flow_yi": -0.04
        },
        {
          "date": "2026-12-24",
          "close": 3.629,
          "amount_yi": 0.52,
          "shares_yi": 44.6,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.05
        },
        {
          "date": "2026-12-25",
          "close": 3.618,
          "amount_yi": 0.64,
          "shares_yi": 44.56,
          "share_delta_yi": -0.05,
          "net_flow_yi": -0.16
        },
        {
          "date": "2026-12-28",
          "close": 3.612,
          "amount_yi": 0.58,
          "shares_yi": 44.55,
          "share_delta_yi": -0.0,
          "net_flow_yi": -0.02
        },
        {
          "date": "2026-12-29",
          "close": 3.618,
          "amount_yi": 0.46,
          "shares_yi": 44.53,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.07
        },
        {
          "date": "2026-12-30",
          "close": 3.669,
          "amount_yi": 0.8,
          "shares_yi": 44.53,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 6.36,
      "prev_close": 6.36,
      "change_1d_pct": 0.0,
      "amount_1d_yi": 21.73,
      "volume_wan_lots": 342.27,
      "turnover_pct": 2.38,
      "avg_amount_5d_yi": 17.19,
      "avg_amount_20d_yi": 33.57,
      "vol_ratio_20d": 0.65,
      "vol_ratio_5d": 1.16,
      "intraday_dip_pct": -1.21,
      "intraday_rebound_ratio": 0.58,
      "change_5d_pct": -0.81,
      "amount_5d_total_yi": 85.93,
      "amount_5d_vs_20d_pct": -48.8,
      "latest_shares_yi": 143.55,
      "total_aum_yi": 913.0,
      "share_change_1d_yi": 0.09,
      "share_change_1d_pct": 0.06,
      "net_flow_1d_yi": 0.56,
      "share_change_5d_yi": -2.4,
      "share_change_5d_pct": -1.64,
      "net_flow_5d_yi": -15.39,
      "share_change_20d_yi": 1.01,
      "net_flow_20d_yi": 7.06,
      "consecutive_flow_days": 2,
      "baseline_nt_ratio_pct": 66.5,
      "disclosed_inst_ratio_pct": 44.0,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 59.2,
      "nt_est_shares_yi": 85.02,
      "nt_est_value_yi": 540.73,
      "nt_est_value_range_yi": [
        475.8,
        605.6
      ],
      "nt_est_flow_1d_yi": 0.24,
      "nt_est_flow_5d_yi": -10.65,
      "nt_activity_score": 23,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 6.639,
          "amount_yi": 22.0,
          "shares_yi": 139.79,
          "share_delta_yi": -0.46,
          "net_flow_yi": -3.05
        },
        {
          "date": "2026-12-04",
          "close": 6.445,
          "amount_yi": 81.67,
          "shares_yi": 145.56,
          "share_delta_yi": 5.76,
          "net_flow_yi": 37.15
        },
        {
          "date": "2026-12-07",
          "close": 6.383,
          "amount_yi": 40.83,
          "shares_yi": 144.72,
          "share_delta_yi": -0.84,
          "net_flow_yi": -5.36
        },
        {
          "date": "2026-12-08",
          "close": 6.559,
          "amount_yi": 32.39,
          "shares_yi": 145.78,
          "share_delta_yi": 1.06,
          "net_flow_yi": 6.98
        },
        {
          "date": "2026-12-09",
          "close": 6.532,
          "amount_yi": 31.78,
          "shares_yi": 142.9,
          "share_delta_yi": -2.88,
          "net_flow_yi": -18.84
        },
        {
          "date": "2026-12-10",
          "close": 6.6,
          "amount_yi": 39.64,
          "shares_yi": 143.9,
          "share_delta_yi": 1.0,
          "net_flow_yi": 6.63
        },
        {
          "date": "2026-12-11",
          "close": 6.533,
          "amount_yi": 39.38,
          "shares_yi": 146.11,
          "share_delta_yi": 2.21,
          "net_flow_yi": 14.42
        },
        {
          "date": "2026-12-14",
          "close": 6.565,
          "amount_yi": 30.71,
          "shares_yi": 144.07,
          "share_delta_yi": -2.04,
          "net_flow_yi": -13.37
        },
        {
          "date": "2026-12-15",
          "close": 6.6,
          "amount_yi": 30.05,
          "shares_yi": 145.63,
          "share_delta_yi": 1.55,
          "net_flow_yi": 10.24
        },
        {
          "date": "2026-12-16",
          "close": 6.614,
          "amount_yi": 34.91,
          "shares_yi": 147.99,
          "share_delta_yi": 2.37,
          "net_flow_yi": 15.66
        },
        {
          "date": "2026-12-17",
          "close": 6.585,
          "amount_yi": 28.8,
          "shares_yi": 147.47,
          "share_delta_yi": -0.52,
          "net_flow_yi": -3.45
        },
        {
          "date": "2026-12-18",
          "close": 6.517,
          "amount_yi": 38.32,
          "shares_yi": 145.69,
          "share_delta_yi": -1.78,
          "net_flow_yi": -11.6
        },
        {
          "date": "2026-12-21",
          "close": 6.608,
          "amount_yi": 46.5,
          "shares_yi": 151.07,
          "share_delta_yi": 5.38,
          "net_flow_yi": 35.55
        },
        {
          "date": "2026-12-22",
          "close": 6.524,
          "amount_yi": 47.09,
          "shares_yi": 145.95,
          "share_delta_yi": -5.12,
          "net_flow_yi": -33.4
        },
        {
          "date": "2026-12-23",
          "close": 6.412,
          "amount_yi": 29.23,
          "shares_yi": 145.01,
          "share_delta_yi": -0.94,
          "net_flow_yi": -6.05
        },
        {
          "date": "2026-12-24",
          "close": 6.447,
          "amount_yi": 16.41,
          "shares_yi": 143.9,
          "share_delta_yi": -1.1,
          "net_flow_yi": -7.12
        },
        {
          "date": "2026-12-25",
          "close": 6.365,
          "amount_yi": 19.9,
          "shares_yi": 143.23,
          "share_delta_yi": -0.67,
          "net_flow_yi": -4.28
        },
        {
          "date": "2026-12-28",
          "close": 6.355,
          "amount_yi": 12.84,
          "shares_yi": 143.47,
          "share_delta_yi": 0.24,
          "net_flow_yi": 1.5
        },
        {
          "date": "2026-12-29",
          "close": 6.36,
          "amount_yi": 15.05,
          "shares_yi": 143.55,
          "share_delta_yi": 0.09,
          "net_flow_yi": 0.56
        },
        {
          "date": "2026-12-30",
          "close": 6.36,
          "amount_yi": 21.73,
          "shares_yi": 143.55,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 3.602,
      "prev_close": 3.604,
      "change_1d_pct": -0.06,
      "amount_1d_yi": 4.76,
      "volume_wan_lots": 132.49,
      "turnover_pct": 3.38,
      "avg_amount_5d_yi": 4.55,
      "avg_amount_20d_yi": 8.42,
      "vol_ratio_20d": 0.57,
      "vol_ratio_5d": 0.4,
      "intraday_dip_pct": -1.28,
      "intraday_rebound_ratio": 0.59,
      "change_5d_pct": -0.83,
      "amount_5d_total_yi": 22.76,
      "amount_5d_vs_20d_pct": -45.9,
      "latest_shares_yi": 39.21,
      "total_aum_yi": 141.23,
      "share_change_1d_yi": -0.07,
      "share_change_1d_pct": -0.18,
      "net_flow_1d_yi": -0.26,
      "share_change_5d_yi": 8.97,
      "share_change_5d_pct": 29.66,
      "net_flow_5d_yi": 32.58,
      "share_change_20d_yi": 18.09,
      "net_flow_20d_yi": 66.37,
      "consecutive_flow_days": -4,
      "baseline_nt_ratio_pct": 52.0,
      "disclosed_inst_ratio_pct": 58.8,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 52.0,
      "nt_est_shares_yi": 20.39,
      "nt_est_value_yi": 73.44,
      "nt_est_value_range_yi": [
        64.6,
        82.3
      ],
      "nt_est_flow_1d_yi": -0.1,
      "nt_est_flow_5d_yi": 20.2,
      "nt_activity_score": 54,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 3.75,
          "amount_yi": 3.32,
          "shares_yi": 20.6,
          "share_delta_yi": -0.02,
          "net_flow_yi": -0.09
        },
        {
          "date": "2026-12-04",
          "close": 3.647,
          "amount_yi": 5.51,
          "shares_yi": 20.33,
          "share_delta_yi": -0.27,
          "net_flow_yi": -0.99
        },
        {
          "date": "2026-12-07",
          "close": 3.618,
          "amount_yi": 4.02,
          "shares_yi": 20.38,
          "share_delta_yi": 0.05,
          "net_flow_yi": 0.17
        },
        {
          "date": "2026-12-08",
          "close": 3.713,
          "amount_yi": 4.53,
          "shares_yi": 20.52,
          "share_delta_yi": 0.14,
          "net_flow_yi": 0.53
        },
        {
          "date": "2026-12-09",
          "close": 3.703,
          "amount_yi": 4.01,
          "shares_yi": 20.34,
          "share_delta_yi": -0.18,
          "net_flow_yi": -0.68
        },
        {
          "date": "2026-12-10",
          "close": 3.736,
          "amount_yi": 4.96,
          "shares_yi": 20.47,
          "share_delta_yi": 0.14,
          "net_flow_yi": 0.51
        },
        {
          "date": "2026-12-11",
          "close": 3.705,
          "amount_yi": 5.42,
          "shares_yi": 20.84,
          "share_delta_yi": 0.37,
          "net_flow_yi": 1.36
        },
        {
          "date": "2026-12-14",
          "close": 3.717,
          "amount_yi": 5.21,
          "shares_yi": 20.61,
          "share_delta_yi": -0.23,
          "net_flow_yi": -0.86
        },
        {
          "date": "2026-12-15",
          "close": 3.741,
          "amount_yi": 3.79,
          "shares_yi": 20.64,
          "share_delta_yi": 0.03,
          "net_flow_yi": 0.12
        },
        {
          "date": "2026-12-16",
          "close": 3.745,
          "amount_yi": 7.03,
          "shares_yi": 21.4,
          "share_delta_yi": 0.76,
          "net_flow_yi": 2.85
        },
        {
          "date": "2026-12-17",
          "close": 3.727,
          "amount_yi": 9.78,
          "shares_yi": 22.92,
          "share_delta_yi": 1.52,
          "net_flow_yi": 5.67
        },
        {
          "date": "2026-12-18",
          "close": 3.691,
          "amount_yi": 34.12,
          "shares_yi": 30.43,
          "share_delta_yi": 7.51,
          "net_flow_yi": 27.73
        },
        {
          "date": "2026-12-21",
          "close": 3.748,
          "amount_yi": 5.76,
          "shares_yi": 30.98,
          "share_delta_yi": 0.55,
          "net_flow_yi": 2.07
        },
        {
          "date": "2026-12-22",
          "close": 3.702,
          "amount_yi": 6.18,
          "shares_yi": 30.24,
          "share_delta_yi": -0.74,
          "net_flow_yi": -2.75
        },
        {
          "date": "2026-12-23",
          "close": 3.632,
          "amount_yi": 41.18,
          "shares_yi": 39.85,
          "share_delta_yi": 9.61,
          "net_flow_yi": 34.9
        },
        {
          "date": "2026-12-24",
          "close": 3.65,
          "amount_yi": 4.43,
          "shares_yi": 39.51,
          "share_delta_yi": -0.34,
          "net_flow_yi": -1.23
        },
        {
          "date": "2026-12-25",
          "close": 3.597,
          "amount_yi": 5.16,
          "shares_yi": 39.4,
          "share_delta_yi": -0.11,
          "net_flow_yi": -0.4
        },
        {
          "date": "2026-12-28",
          "close": 3.591,
          "amount_yi": 4.75,
          "shares_yi": 39.28,
          "share_delta_yi": -0.12,
          "net_flow_yi": -0.43
        },
        {
          "date": "2026-12-29",
          "close": 3.604,
          "amount_yi": 3.66,
          "shares_yi": 39.21,
          "share_delta_yi": -0.07,
          "net_flow_yi": -0.26
        },
        {
          "date": "2026-12-30",
          "close": 3.602,
          "amount_yi": 4.76,
          "shares_yi": 39.21,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 2.546,
      "prev_close": 2.547,
      "change_1d_pct": -0.04,
      "amount_1d_yi": 8.9,
      "volume_wan_lots": 350.23,
      "turnover_pct": 3.54,
      "avg_amount_5d_yi": 19.4,
      "avg_amount_20d_yi": 13.26,
      "vol_ratio_20d": 0.67,
      "vol_ratio_5d": 0.49,
      "intraday_dip_pct": -1.18,
      "intraday_rebound_ratio": 0.54,
      "change_5d_pct": -2.19,
      "amount_5d_total_yi": 97.02,
      "amount_5d_vs_20d_pct": 46.3,
      "latest_shares_yi": 98.88,
      "total_aum_yi": 251.74,
      "share_change_1d_yi": 0.0,
      "share_change_1d_pct": 0.0,
      "net_flow_1d_yi": 0.0,
      "share_change_5d_yi": 0.0,
      "share_change_5d_pct": 0.0,
      "net_flow_5d_yi": 0.0,
      "share_change_20d_yi": 0.0,
      "net_flow_20d_yi": 0.0,
      "consecutive_flow_days": 0,
      "baseline_nt_ratio_pct": 48.0,
      "disclosed_inst_ratio_pct": 87.4,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 48.0,
      "nt_est_shares_yi": 47.46,
      "nt_est_value_yi": 120.84,
      "nt_est_value_range_yi": [
        106.3,
        135.3
      ],
      "nt_est_flow_1d_yi": 0.0,
      "nt_est_flow_5d_yi": 0.0,
      "nt_activity_score": 18,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 2.692,
          "amount_yi": 1.86,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-04",
          "close": 2.617,
          "amount_yi": 4.91,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-07",
          "close": 2.591,
          "amount_yi": 2.8,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-08",
          "close": 2.663,
          "amount_yi": 2.49,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-09",
          "close": 2.653,
          "amount_yi": 52.09,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-10",
          "close": 2.676,
          "amount_yi": 8.57,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-11",
          "close": 2.653,
          "amount_yi": 3.39,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-14",
          "close": 2.67,
          "amount_yi": 2.23,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-15",
          "close": 2.686,
          "amount_yi": 17.55,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-16",
          "close": 2.683,
          "amount_yi": 26.13,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-17",
          "close": 2.671,
          "amount_yi": 3.39,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-18",
          "close": 2.645,
          "amount_yi": 6.94,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-21",
          "close": 2.683,
          "amount_yi": 4.73,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-22",
          "close": 2.644,
          "amount_yi": 31.59,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-23",
          "close": 2.603,
          "amount_yi": 3.24,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-24",
          "close": 2.616,
          "amount_yi": 3.31,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-25",
          "close": 2.584,
          "amount_yi": 2.54,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-28",
          "close": 2.544,
          "amount_yi": 75.14,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-29",
          "close": 2.547,
          "amount_yi": 7.13,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-30",
          "close": 2.546,
          "amount_yi": 8.9,
          "shares_yi": 98.88,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 2.401,
      "prev_close": 2.421,
      "change_1d_pct": -0.83,
      "amount_1d_yi": 28.92,
      "volume_wan_lots": 1205.23,
      "turnover_pct": 3.85,
      "avg_amount_5d_yi": 24.86,
      "avg_amount_20d_yi": 41.36,
      "vol_ratio_20d": 0.7,
      "vol_ratio_5d": 1.08,
      "intraday_dip_pct": -2.15,
      "intraday_rebound_ratio": 0.48,
      "change_5d_pct": -1.64,
      "amount_5d_total_yi": 124.29,
      "amount_5d_vs_20d_pct": -39.9,
      "latest_shares_yi": 312.99,
      "total_aum_yi": 751.49,
      "share_change_1d_yi": 1.32,
      "share_change_1d_pct": 0.42,
      "net_flow_1d_yi": 3.2,
      "share_change_5d_yi": -10.5,
      "share_change_5d_pct": -3.25,
      "net_flow_5d_yi": -25.82,
      "share_change_20d_yi": -17.08,
      "net_flow_20d_yi": -40.8,
      "consecutive_flow_days": 2,
      "baseline_nt_ratio_pct": 64.0,
      "disclosed_inst_ratio_pct": 57.3,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 63.0,
      "nt_est_shares_yi": 197.19,
      "nt_est_value_yi": 473.46,
      "nt_est_value_range_yi": [
        416.6,
        530.3
      ],
      "nt_est_flow_1d_yi": 1.45,
      "nt_est_flow_5d_yi": -18.85,
      "nt_activity_score": 34,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 2.57,
          "amount_yi": 42.28,
          "shares_yi": 340.41,
          "share_delta_yi": 4.74,
          "net_flow_yi": 12.18
        },
        {
          "date": "2026-12-04",
          "close": 2.466,
          "amount_yi": 65.04,
          "shares_yi": 331.19,
          "share_delta_yi": -9.22,
          "net_flow_yi": -22.74
        },
        {
          "date": "2026-12-07",
          "close": 2.43,
          "amount_yi": 47.62,
          "shares_yi": 331.59,
          "share_delta_yi": 0.4,
          "net_flow_yi": 0.97
        },
        {
          "date": "2026-12-08",
          "close": 2.515,
          "amount_yi": 54.11,
          "shares_yi": 340.61,
          "share_delta_yi": 9.02,
          "net_flow_yi": 22.69
        },
        {
          "date": "2026-12-09",
          "close": 2.491,
          "amount_yi": 53.36,
          "shares_yi": 329.67,
          "share_delta_yi": -10.94,
          "net_flow_yi": -27.25
        },
        {
          "date": "2026-12-10",
          "close": 2.518,
          "amount_yi": 51.47,
          "shares_yi": 330.11,
          "share_delta_yi": 0.44,
          "net_flow_yi": 1.11
        },
        {
          "date": "2026-12-11",
          "close": 2.503,
          "amount_yi": 42.31,
          "shares_yi": 330.23,
          "share_delta_yi": 0.12,
          "net_flow_yi": 0.3
        },
        {
          "date": "2026-12-14",
          "close": 2.516,
          "amount_yi": 30.74,
          "shares_yi": 326.65,
          "share_delta_yi": -3.58,
          "net_flow_yi": -9.01
        },
        {
          "date": "2026-12-15",
          "close": 2.529,
          "amount_yi": 33.74,
          "shares_yi": 326.95,
          "share_delta_yi": 0.3,
          "net_flow_yi": 0.76
        },
        {
          "date": "2026-12-16",
          "close": 2.528,
          "amount_yi": 38.62,
          "shares_yi": 333.37,
          "share_delta_yi": 6.42,
          "net_flow_yi": 16.23
        },
        {
          "date": "2026-12-17",
          "close": 2.531,
          "amount_yi": 30.83,
          "shares_yi": 330.11,
          "share_delta_yi": -3.26,
          "net_flow_yi": -8.25
        },
        {
          "date": "2026-12-18",
          "close": 2.5,
          "amount_yi": 36.99,
          "shares_yi": 325.69,
          "share_delta_yi": -4.42,
          "net_flow_yi": -11.05
        },
        {
          "date": "2026-12-21",
          "close": 2.551,
          "amount_yi": 39.62,
          "shares_yi": 331.13,
          "share_delta_yi": 5.44,
          "net_flow_yi": 13.88
        },
        {
          "date": "2026-12-22",
          "close": 2.499,
          "amount_yi": 41.69,
          "shares_yi": 323.49,
          "share_delta_yi": -7.64,
          "net_flow_yi": -19.09
        },
        {
          "date": "2026-12-23",
          "close": 2.441,
          "amount_yi": 38.55,
          "shares_yi": 317.61,
          "share_delta_yi": -5.88,
          "net_flow_yi": -14.35
        },
        {
          "date": "2026-12-24",
          "close": 2.473,
          "amount_yi": 29.04,
          "shares_yi": 312.27,
          "share_delta_yi": -5.34,
          "net_flow_yi": -13.21
        },
        {
          "date": "2026-12-25",
          "close": 2.422,
          "amount_yi": 24.48,
          "shares_yi": 311.03,
          "share_delta_yi": -1.24,
          "net_flow_yi": -3.0
        },
        {
          "date": "2026-12-28",
          "close": 2.403,
          "amount_yi": 17.47,
          "shares_yi": 311.67,
          "share_delta_yi": 0.64,
          "net_flow_yi": 1.54
        },
        {
          "date": "2026-12-29",
          "close": 2.421,
          "amount_yi": 24.38,
          "shares_yi": 312.99,
          "share_delta_yi": 1.32,
          "net_flow_yi": 3.2
        },
        {
          "date": "2026-12-30",
          "close": 2.401,
          "amount_yi": 28.92,
          "shares_yi": 312.99,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 2.463,
      "prev_close": 2.484,
      "change_1d_pct": -0.85,
      "amount_1d_yi": 22.6,
      "volume_wan_lots": 917.57,
      "turnover_pct": 20.42,
      "avg_amount_5d_yi": 25.26,
      "avg_amount_20d_yi": 21.83,
      "vol_ratio_20d": 1.04,
      "vol_ratio_5d": 0.91,
      "intraday_dip_pct": -2.13,
      "intraday_rebound_ratio": 0.46,
      "change_5d_pct": -1.76,
      "amount_5d_total_yi": 126.29,
      "amount_5d_vs_20d_pct": 15.7,
      "latest_shares_yi": 44.94,
      "total_aum_yi": 110.7,
      "share_change_1d_yi": 3.27,
      "share_change_1d_pct": 7.85,
      "net_flow_1d_yi": 8.12,
      "share_change_5d_yi": 15.06,
      "share_change_5d_pct": 50.42,
      "net_flow_5d_yi": 37.61,
      "share_change_20d_yi": 9.52,
      "net_flow_20d_yi": 23.4,
      "consecutive_flow_days": 5,
      "baseline_nt_ratio_pct": 61.0,
      "disclosed_inst_ratio_pct": 80.6,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 61.0,
      "nt_est_shares_yi": 27.42,
      "nt_est_value_yi": 67.53,
      "nt_est_value_range_yi": [
        59.4,
        75.6
      ],
      "nt_est_flow_1d_yi": 3.57,
      "nt_est_flow_5d_yi": 26.7,
      "nt_activity_score": 58,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 2.637,
          "amount_yi": 17.41,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-04",
          "close": 2.535,
          "amount_yi": 23.44,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-07",
          "close": 2.495,
          "amount_yi": 17.05,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-08",
          "close": 2.58,
          "amount_yi": 19.9,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-09",
          "close": 2.55,
          "amount_yi": 20.74,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-10",
          "close": 2.584,
          "amount_yi": 17.61,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-11",
          "close": 2.568,
          "amount_yi": 19.41,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-14",
          "close": 2.588,
          "amount_yi": 12.32,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-15",
          "close": 2.595,
          "amount_yi": 16.63,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-16",
          "close": 2.592,
          "amount_yi": 22.3,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-17",
          "close": 2.598,
          "amount_yi": 18.13,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-18",
          "close": 2.565,
          "amount_yi": 20.71,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-21",
          "close": 2.621,
          "amount_yi": 27.22,
          "shares_yi": 35.42,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-22",
          "close": 2.565,
          "amount_yi": 28.77,
          "shares_yi": 29.88,
          "share_delta_yi": -5.54,
          "net_flow_yi": -14.21
        },
        {
          "date": "2026-12-23",
          "close": 2.507,
          "amount_yi": 20.61,
          "shares_yi": 32.65,
          "share_delta_yi": 2.77,
          "net_flow_yi": 6.94
        },
        {
          "date": "2026-12-24",
          "close": 2.536,
          "amount_yi": 45.65,
          "shares_yi": 35.9,
          "share_delta_yi": 3.25,
          "net_flow_yi": 8.24
        },
        {
          "date": "2026-12-25",
          "close": 2.485,
          "amount_yi": 16.14,
          "shares_yi": 38.74,
          "share_delta_yi": 2.84,
          "net_flow_yi": 7.06
        },
        {
          "date": "2026-12-28",
          "close": 2.47,
          "amount_yi": 18.41,
          "shares_yi": 41.67,
          "share_delta_yi": 2.93,
          "net_flow_yi": 7.25
        },
        {
          "date": "2026-12-29",
          "close": 2.484,
          "amount_yi": 23.49,
          "shares_yi": 44.94,
          "share_delta_yi": 3.27,
          "net_flow_yi": 8.12
        },
        {
          "date": "2026-12-30",
          "close": 2.463,
          "amount_yi": 22.6,
          "shares_yi": 44.94,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 2.462,
      "prev_close": 2.484,
      "change_1d_pct": -0.89,
      "amount_1d_yi": 21.49,
      "volume_wan_lots": 872.91,
      "turnover_pct": 10.86,
      "avg_amount_5d_yi": 18.36,
      "avg_amount_20d_yi": 21.49,
      "vol_ratio_20d": 1.0,
      "vol_ratio_5d": 1.27,
      "intraday_dip_pct": -2.21,
      "intraday_rebound_ratio": 0.49,
      "change_5d_pct": -1.64,
      "amount_5d_total_yi": 91.82,
      "amount_5d_vs_20d_pct": -14.6,
      "latest_shares_yi": 80.41,
      "total_aum_yi": 197.96,
      "share_change_1d_yi": 1.78,
      "share_change_1d_pct": 2.26,
      "net_flow_1d_yi": 4.42,
      "share_change_5d_yi": 5.44,
      "share_change_5d_pct": 7.26,
      "net_flow_5d_yi": 13.41,
      "share_change_20d_yi": 50.26,
      "net_flow_20d_yi": 129.05,
      "consecutive_flow_days": 3,
      "baseline_nt_ratio_pct": 58.5,
      "disclosed_inst_ratio_pct": 94.5,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 58.5,
      "nt_est_shares_yi": 47.04,
      "nt_est_value_yi": 115.81,
      "nt_est_value_range_yi": [
        101.9,
        129.7
      ],
      "nt_est_flow_1d_yi": 1.86,
      "nt_est_flow_5d_yi": 5.65,
      "nt_activity_score": 57,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 2.636,
          "amount_yi": 10.44,
          "shares_yi": 29.51,
          "share_delta_yi": -0.16,
          "net_flow_yi": -0.42
        },
        {
          "date": "2026-12-04",
          "close": 2.531,
          "amount_yi": 13.28,
          "shares_yi": 28.67,
          "share_delta_yi": -0.84,
          "net_flow_yi": -2.13
        },
        {
          "date": "2026-12-07",
          "close": 2.49,
          "amount_yi": 10.87,
          "shares_yi": 28.99,
          "share_delta_yi": 0.32,
          "net_flow_yi": 0.8
        },
        {
          "date": "2026-12-08",
          "close": 2.579,
          "amount_yi": 16.42,
          "shares_yi": 31.75,
          "share_delta_yi": 2.76,
          "net_flow_yi": 7.12
        },
        {
          "date": "2026-12-09",
          "close": 2.546,
          "amount_yi": 14.09,
          "shares_yi": 30.89,
          "share_delta_yi": -0.86,
          "net_flow_yi": -2.19
        },
        {
          "date": "2026-12-10",
          "close": 2.583,
          "amount_yi": 19.41,
          "shares_yi": 31.73,
          "share_delta_yi": 0.84,
          "net_flow_yi": 2.17
        },
        {
          "date": "2026-12-11",
          "close": 2.564,
          "amount_yi": 69.8,
          "shares_yi": 53.33,
          "share_delta_yi": 21.6,
          "net_flow_yi": 55.38
        },
        {
          "date": "2026-12-14",
          "close": 2.579,
          "amount_yi": 15.25,
          "shares_yi": 52.37,
          "share_delta_yi": -0.96,
          "net_flow_yi": -2.48
        },
        {
          "date": "2026-12-15",
          "close": 2.591,
          "amount_yi": 35.44,
          "shares_yi": 60.61,
          "share_delta_yi": 8.24,
          "net_flow_yi": 21.35
        },
        {
          "date": "2026-12-16",
          "close": 2.59,
          "amount_yi": 56.05,
          "shares_yi": 75.85,
          "share_delta_yi": 15.24,
          "net_flow_yi": 39.47
        },
        {
          "date": "2026-12-17",
          "close": 2.597,
          "amount_yi": 14.63,
          "shares_yi": 76.25,
          "share_delta_yi": 0.4,
          "net_flow_yi": 1.04
        },
        {
          "date": "2026-12-18",
          "close": 2.561,
          "amount_yi": 18.2,
          "shares_yi": 75.63,
          "share_delta_yi": -0.62,
          "net_flow_yi": -1.59
        },
        {
          "date": "2026-12-21",
          "close": 2.615,
          "amount_yi": 18.75,
          "shares_yi": 77.03,
          "share_delta_yi": 1.4,
          "net_flow_yi": 3.66
        },
        {
          "date": "2026-12-22",
          "close": 2.563,
          "amount_yi": 20.7,
          "shares_yi": 74.97,
          "share_delta_yi": -2.06,
          "net_flow_yi": -5.28
        },
        {
          "date": "2026-12-23",
          "close": 2.503,
          "amount_yi": 14.48,
          "shares_yi": 74.31,
          "share_delta_yi": -0.66,
          "net_flow_yi": -1.65
        },
        {
          "date": "2026-12-24",
          "close": 2.533,
          "amount_yi": 14.7,
          "shares_yi": 73.33,
          "share_delta_yi": -0.98,
          "net_flow_yi": -2.48
        },
        {
          "date": "2026-12-25",
          "close": 2.48,
          "amount_yi": 24.21,
          "shares_yi": 77.65,
          "share_delta_yi": 4.32,
          "net_flow_yi": 10.71
        },
        {
          "date": "2026-12-28",
          "close": 2.464,
          "amount_yi": 14.3,
          "shares_yi": 78.63,
          "share_delta_yi": 0.98,
          "net_flow_yi": 2.41
        },
        {
          "date": "2026-12-29",
          "close": 2.484,
          "amount_yi": 17.12,
          "shares_yi": 80.41,
          "share_delta_yi": 1.78,
          "net_flow_yi": 4.42
        },
        {
          "date": "2026-12-30",
          "close": 2.462,
          "amount_yi": 21.49,
          "shares_yi": 80.41,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 2.471,
      "prev_close": 2.491,
      "change_1d_pct": -0.8,
      "amount_1d_yi": 14.21,
      "volume_wan_lots": 573.08,
      "turnover_pct": 41.07,
      "avg_amount_5d_yi": 8.26,
      "avg_amount_20d_yi": 6.64,
      "vol_ratio_20d": 2.14,
      "vol_ratio_5d": 2.06,
      "intraday_dip_pct": -2.01,
      "intraday_rebound_ratio": 0.45,
      "change_5d_pct": -1.94,
      "amount_5d_total_yi": 41.29,
      "amount_5d_vs_20d_pct": 24.4,
      "latest_shares_yi": 13.95,
      "total_aum_yi": 34.48,
      "share_change_1d_yi": 0.51,
      "share_change_1d_pct": 3.81,
      "net_flow_1d_yi": 1.28,
      "share_change_5d_yi": 1.9,
      "share_change_5d_pct": 15.79,
      "net_flow_5d_yi": 4.77,
      "share_change_20d_yi": 3.71,
      "net_flow_20d_yi": 9.43,
      "consecutive_flow_days": 6,
      "baseline_nt_ratio_pct": 45.0,
      "disclosed_inst_ratio_pct": 71.0,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 45.0,
      "nt_est_shares_yi": 6.28,
      "nt_est_value_yi": 15.51,
      "nt_est_value_range_yi": [
        13.7,
        17.4
      ],
      "nt_est_flow_1d_yi": 0.41,
      "nt_est_flow_5d_yi": 1.55,
      "nt_activity_score": 70,
      "nt_action_tag": "放量博弈换手",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 2.642,
          "amount_yi": 3.93,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-04",
          "close": 2.538,
          "amount_yi": 6.86,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-07",
          "close": 2.503,
          "amount_yi": 4.87,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-08",
          "close": 2.589,
          "amount_yi": 5.18,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-09",
          "close": 2.559,
          "amount_yi": 5.55,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-10",
          "close": 2.588,
          "amount_yi": 6.63,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-11",
          "close": 2.576,
          "amount_yi": 8.23,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-14",
          "close": 2.593,
          "amount_yi": 5.43,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-15",
          "close": 2.604,
          "amount_yi": 5.05,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-16",
          "close": 2.596,
          "amount_yi": 7.33,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-17",
          "close": 2.612,
          "amount_yi": 7.11,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-18",
          "close": 2.576,
          "amount_yi": 7.13,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-21",
          "close": 2.63,
          "amount_yi": 9.77,
          "shares_yi": 10.24,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-22",
          "close": 2.577,
          "amount_yi": 10.59,
          "shares_yi": 12.05,
          "share_delta_yi": 1.81,
          "net_flow_yi": 4.66
        },
        {
          "date": "2026-12-23",
          "close": 2.52,
          "amount_yi": 7.39,
          "shares_yi": 12.38,
          "share_delta_yi": 0.33,
          "net_flow_yi": 0.83
        },
        {
          "date": "2026-12-24",
          "close": 2.546,
          "amount_yi": 5.35,
          "shares_yi": 12.76,
          "share_delta_yi": 0.38,
          "net_flow_yi": 0.97
        },
        {
          "date": "2026-12-25",
          "close": 2.494,
          "amount_yi": 6.9,
          "shares_yi": 13.1,
          "share_delta_yi": 0.34,
          "net_flow_yi": 0.85
        },
        {
          "date": "2026-12-28",
          "close": 2.475,
          "amount_yi": 7.46,
          "shares_yi": 13.44,
          "share_delta_yi": 0.34,
          "net_flow_yi": 0.84
        },
        {
          "date": "2026-12-29",
          "close": 2.491,
          "amount_yi": 7.37,
          "shares_yi": 13.95,
          "share_delta_yi": 0.51,
          "net_flow_yi": 1.28
        },
        {
          "date": "2026-12-30",
          "close": 2.471,
          "amount_yi": 14.21,
          "shares_yi": 13.95,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 2.212,
      "prev_close": 2.215,
      "change_1d_pct": -0.14,
      "amount_1d_yi": 73.47,
      "volume_wan_lots": 3327.2,
      "turnover_pct": 4.87,
      "avg_amount_5d_yi": 86.08,
      "avg_amount_20d_yi": 102.33,
      "vol_ratio_20d": 0.72,
      "vol_ratio_5d": 0.83,
      "intraday_dip_pct": -1.22,
      "intraday_rebound_ratio": 0.53,
      "change_5d_pct": -1.38,
      "amount_5d_total_yi": 430.39,
      "amount_5d_vs_20d_pct": -15.9,
      "latest_shares_yi": 682.75,
      "total_aum_yi": 1510.25,
      "share_change_1d_yi": 6.16,
      "share_change_1d_pct": 0.91,
      "net_flow_1d_yi": 13.64,
      "share_change_5d_yi": 48.57,
      "share_change_5d_pct": 7.66,
      "net_flow_5d_yi": 108.24,
      "share_change_20d_yi": 106.63,
      "net_flow_20d_yi": 241.78,
      "consecutive_flow_days": 6,
      "baseline_nt_ratio_pct": 46.5,
      "disclosed_inst_ratio_pct": 63.2,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 46.5,
      "nt_est_shares_yi": 317.48,
      "nt_est_value_yi": 702.27,
      "nt_est_value_range_yi": [
        618.0,
        786.5
      ],
      "nt_est_flow_1d_yi": 4.57,
      "nt_est_flow_5d_yi": 61.16,
      "nt_activity_score": 58,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 2.479,
          "amount_yi": 102.26,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-04",
          "close": 2.37,
          "amount_yi": 190.41,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-07",
          "close": 2.32,
          "amount_yi": 155.2,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-08",
          "close": 2.35,
          "amount_yi": 100.38,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-09",
          "close": 2.32,
          "amount_yi": 82.78,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-10",
          "close": 2.355,
          "amount_yi": 114.49,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-11",
          "close": 2.338,
          "amount_yi": 144.75,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-14",
          "close": 2.34,
          "amount_yi": 77.18,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-15",
          "close": 2.346,
          "amount_yi": 71.71,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-16",
          "close": 2.378,
          "amount_yi": 90.62,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-17",
          "close": 2.383,
          "amount_yi": 73.36,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-18",
          "close": 2.352,
          "amount_yi": 81.95,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-21",
          "close": 2.381,
          "amount_yi": 67.3,
          "shares_yi": 576.12,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-22",
          "close": 2.3,
          "amount_yi": 95.96,
          "shares_yi": 634.18,
          "share_delta_yi": 58.06,
          "net_flow_yi": 133.54
        },
        {
          "date": "2026-12-23",
          "close": 2.243,
          "amount_yi": 85.53,
          "shares_yi": 643.85,
          "share_delta_yi": 9.67,
          "net_flow_yi": 21.69
        },
        {
          "date": "2026-12-24",
          "close": 2.255,
          "amount_yi": 74.48,
          "shares_yi": 656.4,
          "share_delta_yi": 12.55,
          "net_flow_yi": 28.3
        },
        {
          "date": "2026-12-25",
          "close": 2.206,
          "amount_yi": 91.62,
          "shares_yi": 668.12,
          "share_delta_yi": 11.72,
          "net_flow_yi": 25.85
        },
        {
          "date": "2026-12-28",
          "close": 2.214,
          "amount_yi": 121.62,
          "shares_yi": 676.59,
          "share_delta_yi": 8.47,
          "net_flow_yi": 18.76
        },
        {
          "date": "2026-12-29",
          "close": 2.215,
          "amount_yi": 69.2,
          "shares_yi": 682.75,
          "share_delta_yi": 6.16,
          "net_flow_yi": 13.64
        },
        {
          "date": "2026-12-30",
          "close": 2.212,
          "amount_yi": 73.47,
          "shares_yi": 682.75,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 1.147,
      "prev_close": 1.15,
      "change_1d_pct": -0.26,
      "amount_1d_yi": 4.88,
      "volume_wan_lots": 426.23,
      "turnover_pct": 5.55,
      "avg_amount_5d_yi": 4.09,
      "avg_amount_20d_yi": 4.06,
      "vol_ratio_20d": 1.2,
      "vol_ratio_5d": 1.27,
      "intraday_dip_pct": -1.3,
      "intraday_rebound_ratio": 0.5,
      "change_5d_pct": -1.55,
      "amount_5d_total_yi": 20.46,
      "amount_5d_vs_20d_pct": 0.7,
      "latest_shares_yi": 76.78,
      "total_aum_yi": 88.07,
      "share_change_1d_yi": 1.12,
      "share_change_1d_pct": 1.48,
      "net_flow_1d_yi": 1.29,
      "share_change_5d_yi": 4.85,
      "share_change_5d_pct": 6.74,
      "net_flow_5d_yi": 5.6,
      "share_change_20d_yi": 10.93,
      "net_flow_20d_yi": 12.87,
      "consecutive_flow_days": 6,
      "baseline_nt_ratio_pct": 54.0,
      "disclosed_inst_ratio_pct": 17.8,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 39.4,
      "nt_est_shares_yi": 30.29,
      "nt_est_value_yi": 34.74,
      "nt_est_value_range_yi": [
        30.6,
        38.9
      ],
      "nt_est_flow_1d_yi": 0.37,
      "nt_est_flow_5d_yi": 1.59,
      "nt_activity_score": 60,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 1.287,
          "amount_yi": 3.37,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-04",
          "close": 1.231,
          "amount_yi": 6.18,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-07",
          "close": 1.202,
          "amount_yi": 5.04,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-08",
          "close": 1.22,
          "amount_yi": 4.3,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-09",
          "close": 1.205,
          "amount_yi": 3.97,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-10",
          "close": 1.222,
          "amount_yi": 5.36,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-11",
          "close": 1.214,
          "amount_yi": 3.65,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-14",
          "close": 1.214,
          "amount_yi": 3.01,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-15",
          "close": 1.218,
          "amount_yi": 3.54,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-16",
          "close": 1.233,
          "amount_yi": 4.19,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-17",
          "close": 1.237,
          "amount_yi": 3.32,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-18",
          "close": 1.22,
          "amount_yi": 3.95,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-21",
          "close": 1.236,
          "amount_yi": 3.36,
          "shares_yi": 65.85,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-22",
          "close": 1.195,
          "amount_yi": 3.94,
          "shares_yi": 71.93,
          "share_delta_yi": 6.08,
          "net_flow_yi": 7.27
        },
        {
          "date": "2026-12-23",
          "close": 1.165,
          "amount_yi": 3.67,
          "shares_yi": 72.8,
          "share_delta_yi": 0.87,
          "net_flow_yi": 1.01
        },
        {
          "date": "2026-12-24",
          "close": 1.17,
          "amount_yi": 2.64,
          "shares_yi": 73.65,
          "share_delta_yi": 0.85,
          "net_flow_yi": 0.99
        },
        {
          "date": "2026-12-25",
          "close": 1.145,
          "amount_yi": 4.65,
          "shares_yi": 74.72,
          "share_delta_yi": 1.07,
          "net_flow_yi": 1.23
        },
        {
          "date": "2026-12-28",
          "close": 1.147,
          "amount_yi": 3.74,
          "shares_yi": 75.66,
          "share_delta_yi": 0.94,
          "net_flow_yi": 1.08
        },
        {
          "date": "2026-12-29",
          "close": 1.15,
          "amount_yi": 4.55,
          "shares_yi": 76.78,
          "share_delta_yi": 1.12,
          "net_flow_yi": 1.29
        },
        {
          "date": "2026-12-30",
          "close": 1.147,
          "amount_yi": 4.88,
          "shares_yi": 76.78,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 1.29,
      "prev_close": 1.289,
      "change_1d_pct": 0.08,
      "amount_1d_yi": 65.88,
      "volume_wan_lots": 5129.68,
      "turnover_pct": 4.75,
      "avg_amount_5d_yi": 70.8,
      "avg_amount_20d_yi": 89.43,
      "vol_ratio_20d": 0.74,
      "vol_ratio_5d": 0.89,
      "intraday_dip_pct": -1.86,
      "intraday_rebound_ratio": 0.63,
      "change_5d_pct": -2.05,
      "amount_5d_total_yi": 354.02,
      "amount_5d_vs_20d_pct": -20.8,
      "latest_shares_yi": 1078.95,
      "total_aum_yi": 1391.84,
      "share_change_1d_yi": 0.9,
      "share_change_1d_pct": 0.08,
      "net_flow_1d_yi": 1.16,
      "share_change_5d_yi": -4.29,
      "share_change_5d_pct": -0.4,
      "net_flow_5d_yi": -6.13,
      "share_change_20d_yi": 33.78,
      "net_flow_20d_yi": 46.86,
      "consecutive_flow_days": 2,
      "baseline_nt_ratio_pct": 38.0,
      "disclosed_inst_ratio_pct": 28.7,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 34.9,
      "nt_est_shares_yi": 377.03,
      "nt_est_value_yi": 486.37,
      "nt_est_value_range_yi": [
        428.0,
        544.7
      ],
      "nt_est_flow_1d_yi": 0.29,
      "nt_est_flow_5d_yi": -1.54,
      "nt_activity_score": 24,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 1.459,
          "amount_yi": 88.26,
          "shares_yi": 1047.66,
          "share_delta_yi": 12.9,
          "net_flow_yi": 18.82
        },
        {
          "date": "2026-12-04",
          "close": 1.442,
          "amount_yi": 130.34,
          "shares_yi": 1041.84,
          "share_delta_yi": -5.82,
          "net_flow_yi": -8.39
        },
        {
          "date": "2026-12-07",
          "close": 1.401,
          "amount_yi": 105.24,
          "shares_yi": 1039.74,
          "share_delta_yi": -2.1,
          "net_flow_yi": -2.94
        },
        {
          "date": "2026-12-08",
          "close": 1.448,
          "amount_yi": 104.83,
          "shares_yi": 1037.79,
          "share_delta_yi": -1.95,
          "net_flow_yi": -2.82
        },
        {
          "date": "2026-12-09",
          "close": 1.463,
          "amount_yi": 90.38,
          "shares_yi": 1025.34,
          "share_delta_yi": -12.45,
          "net_flow_yi": -18.21
        },
        {
          "date": "2026-12-10",
          "close": 1.47,
          "amount_yi": 142.17,
          "shares_yi": 1035.12,
          "share_delta_yi": 9.78,
          "net_flow_yi": 14.38
        },
        {
          "date": "2026-12-11",
          "close": 1.427,
          "amount_yi": 102.8,
          "shares_yi": 1043.37,
          "share_delta_yi": 8.25,
          "net_flow_yi": 11.77
        },
        {
          "date": "2026-12-14",
          "close": 1.411,
          "amount_yi": 83.8,
          "shares_yi": 1059.21,
          "share_delta_yi": 15.84,
          "net_flow_yi": 22.35
        },
        {
          "date": "2026-12-15",
          "close": 1.42,
          "amount_yi": 74.45,
          "shares_yi": 1057.89,
          "share_delta_yi": -1.32,
          "net_flow_yi": -1.87
        },
        {
          "date": "2026-12-16",
          "close": 1.419,
          "amount_yi": 83.61,
          "shares_yi": 1057.59,
          "share_delta_yi": -0.3,
          "net_flow_yi": -0.43
        },
        {
          "date": "2026-12-17",
          "close": 1.416,
          "amount_yi": 69.45,
          "shares_yi": 1060.32,
          "share_delta_yi": 2.73,
          "net_flow_yi": 3.87
        },
        {
          "date": "2026-12-18",
          "close": 1.416,
          "amount_yi": 68.03,
          "shares_yi": 1059.84,
          "share_delta_yi": -0.48,
          "net_flow_yi": -0.68
        },
        {
          "date": "2026-12-21",
          "close": 1.408,
          "amount_yi": 66.83,
          "shares_yi": 1075.56,
          "share_delta_yi": 15.72,
          "net_flow_yi": 22.13
        },
        {
          "date": "2026-12-22",
          "close": 1.353,
          "amount_yi": 94.66,
          "shares_yi": 1083.24,
          "share_delta_yi": 7.68,
          "net_flow_yi": 10.39
        },
        {
          "date": "2026-12-23",
          "close": 1.317,
          "amount_yi": 80.07,
          "shares_yi": 1078.74,
          "share_delta_yi": -4.5,
          "net_flow_yi": -5.93
        },
        {
          "date": "2026-12-24",
          "close": 1.336,
          "amount_yi": 80.31,
          "shares_yi": 1070.13,
          "share_delta_yi": -8.61,
          "net_flow_yi": -11.5
        },
        {
          "date": "2026-12-25",
          "close": 1.309,
          "amount_yi": 81.82,
          "shares_yi": 1069.77,
          "share_delta_yi": -0.36,
          "net_flow_yi": -0.47
        },
        {
          "date": "2026-12-28",
          "close": 1.282,
          "amount_yi": 61.73,
          "shares_yi": 1078.05,
          "share_delta_yi": 8.28,
          "net_flow_yi": 10.61
        },
        {
          "date": "2026-12-29",
          "close": 1.289,
          "amount_yi": 64.28,
          "shares_yi": 1078.95,
          "share_delta_yi": 0.9,
          "net_flow_yi": 1.16
        },
        {
          "date": "2026-12-30",
          "close": 1.29,
          "amount_yi": 65.88,
          "shares_yi": 1078.95,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 1.246,
      "prev_close": 1.245,
      "change_1d_pct": 0.08,
      "amount_1d_yi": 24.41,
      "volume_wan_lots": 1967.58,
      "turnover_pct": 2.31,
      "avg_amount_5d_yi": 44.84,
      "avg_amount_20d_yi": 55.32,
      "vol_ratio_20d": 0.44,
      "vol_ratio_5d": 0.51,
      "intraday_dip_pct": -1.93,
      "intraday_rebound_ratio": 0.63,
      "change_5d_pct": -1.97,
      "amount_5d_total_yi": 224.22,
      "amount_5d_vs_20d_pct": -18.9,
      "latest_shares_yi": 851.6,
      "total_aum_yi": 1061.09,
      "share_change_1d_yi": -5.04,
      "share_change_1d_pct": -0.59,
      "net_flow_1d_yi": -6.27,
      "share_change_5d_yi": 67.41,
      "share_change_5d_pct": 8.6,
      "net_flow_5d_yi": 86.81,
      "share_change_20d_yi": 325.17,
      "net_flow_20d_yi": 442.23,
      "consecutive_flow_days": -1,
      "baseline_nt_ratio_pct": 49.5,
      "disclosed_inst_ratio_pct": 74.1,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 49.5,
      "nt_est_shares_yi": 421.54,
      "nt_est_value_yi": 525.24,
      "nt_est_value_range_yi": [
        462.2,
        588.3
      ],
      "nt_est_flow_1d_yi": -2.24,
      "nt_est_flow_5d_yi": 51.65,
      "nt_activity_score": 56,
      "nt_action_tag": "稳步净流入",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 1.416,
          "amount_yi": 24.72,
          "shares_yi": 526.58,
          "share_delta_yi": 3.09,
          "net_flow_yi": 4.38
        },
        {
          "date": "2026-12-04",
          "close": 1.395,
          "amount_yi": 111.2,
          "shares_yi": 573.74,
          "share_delta_yi": 47.16,
          "net_flow_yi": 65.79
        },
        {
          "date": "2026-12-07",
          "close": 1.357,
          "amount_yi": 33.47,
          "shares_yi": 574.58,
          "share_delta_yi": 0.84,
          "net_flow_yi": 1.14
        },
        {
          "date": "2026-12-08",
          "close": 1.4,
          "amount_yi": 55.14,
          "shares_yi": 587.33,
          "share_delta_yi": 12.75,
          "net_flow_yi": 17.85
        },
        {
          "date": "2026-12-09",
          "close": 1.411,
          "amount_yi": 108.56,
          "shares_yi": 631.58,
          "share_delta_yi": 44.25,
          "net_flow_yi": 62.44
        },
        {
          "date": "2026-12-10",
          "close": 1.424,
          "amount_yi": 48.79,
          "shares_yi": 631.91,
          "share_delta_yi": 0.33,
          "net_flow_yi": 0.47
        },
        {
          "date": "2026-12-11",
          "close": 1.381,
          "amount_yi": 59.01,
          "shares_yi": 651.05,
          "share_delta_yi": 19.14,
          "net_flow_yi": 26.43
        },
        {
          "date": "2026-12-14",
          "close": 1.364,
          "amount_yi": 61.87,
          "shares_yi": 678.41,
          "share_delta_yi": 27.36,
          "net_flow_yi": 37.32
        },
        {
          "date": "2026-12-15",
          "close": 1.374,
          "amount_yi": 60.61,
          "shares_yi": 698.18,
          "share_delta_yi": 19.77,
          "net_flow_yi": 27.16
        },
        {
          "date": "2026-12-16",
          "close": 1.372,
          "amount_yi": 69.63,
          "shares_yi": 723.35,
          "share_delta_yi": 25.17,
          "net_flow_yi": 34.53
        },
        {
          "date": "2026-12-17",
          "close": 1.372,
          "amount_yi": 65.15,
          "shares_yi": 747.56,
          "share_delta_yi": 24.21,
          "net_flow_yi": 33.22
        },
        {
          "date": "2026-12-18",
          "close": 1.371,
          "amount_yi": 46.04,
          "shares_yi": 758.84,
          "share_delta_yi": 11.28,
          "net_flow_yi": 15.46
        },
        {
          "date": "2026-12-21",
          "close": 1.362,
          "amount_yi": 23.79,
          "shares_yi": 764.45,
          "share_delta_yi": 5.61,
          "net_flow_yi": 7.64
        },
        {
          "date": "2026-12-22",
          "close": 1.307,
          "amount_yi": 62.24,
          "shares_yi": 784.19,
          "share_delta_yi": 19.74,
          "net_flow_yi": 25.8
        },
        {
          "date": "2026-12-23",
          "close": 1.271,
          "amount_yi": 39.6,
          "shares_yi": 792.11,
          "share_delta_yi": 7.92,
          "net_flow_yi": 10.07
        },
        {
          "date": "2026-12-24",
          "close": 1.291,
          "amount_yi": 108.64,
          "shares_yi": 850.22,
          "share_delta_yi": 58.11,
          "net_flow_yi": 75.02
        },
        {
          "date": "2026-12-25",
          "close": 1.264,
          "amount_yi": 40.08,
          "shares_yi": 851.87,
          "share_delta_yi": 1.65,
          "net_flow_yi": 2.09
        },
        {
          "date": "2026-12-28",
          "close": 1.236,
          "amount_yi": 24.44,
          "shares_yi": 856.64,
          "share_delta_yi": 4.77,
          "net_flow_yi": 5.9
        },
        {
          "date": "2026-12-29",
          "close": 1.245,
          "amount_yi": 26.65,
          "shares_yi": 851.6,
          "share_delta_yi": -5.04,
          "net_flow_yi": -6.27
        },
        {
          "date": "2026-12-30",
          "close": 1.246,
          "amount_yi": 24.41,
          "shares_yi": 851.6,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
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
      "trade_date": "2026-12-30",
      "share_data_date": "2026-12-29",
      "has_today_official_shares": false,
      "price": 1.016,
      "prev_close": 1.006,
      "change_1d_pct": 0.99,
      "amount_1d_yi": 62.03,
      "volume_wan_lots": 6130.84,
      "turnover_pct": 24.14,
      "avg_amount_5d_yi": 54.84,
      "avg_amount_20d_yi": 54.43,
      "vol_ratio_20d": 1.14,
      "vol_ratio_5d": 1.13,
      "intraday_dip_pct": -0.3,
      "intraday_rebound_ratio": 0.81,
      "change_5d_pct": 0.3,
      "amount_5d_total_yi": 274.18,
      "amount_5d_vs_20d_pct": 0.7,
      "latest_shares_yi": 254.0,
      "total_aum_yi": 258.06,
      "share_change_1d_yi": 0.0,
      "share_change_1d_pct": 0.0,
      "net_flow_1d_yi": 0.0,
      "share_change_5d_yi": 0.0,
      "share_change_5d_pct": 0.0,
      "net_flow_5d_yi": 0.0,
      "share_change_20d_yi": 0.0,
      "net_flow_20d_yi": 0.0,
      "consecutive_flow_days": 0,
      "baseline_nt_ratio_pct": 25.0,
      "disclosed_inst_ratio_pct": 72.9,
      "disclosed_inst_date": "2026-06-30",
      "nt_est_ratio_pct": 25.0,
      "nt_est_shares_yi": 63.5,
      "nt_est_value_yi": 64.52,
      "nt_est_value_range_yi": [
        56.8,
        72.3
      ],
      "nt_est_flow_1d_yi": 0.0,
      "nt_est_flow_5d_yi": 0.0,
      "nt_activity_score": 9,
      "nt_action_tag": "底仓锁仓观望",
      "chart_20d": [
        {
          "date": "2026-12-03",
          "close": 1.048,
          "amount_yi": 46.37,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-04",
          "close": 1.03,
          "amount_yi": 51.9,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-07",
          "close": 1.025,
          "amount_yi": 56.01,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-08",
          "close": 1.038,
          "amount_yi": 50.29,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-09",
          "close": 1.032,
          "amount_yi": 53.72,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-10",
          "close": 1.039,
          "amount_yi": 52.63,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-11",
          "close": 1.03,
          "amount_yi": 55.44,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-14",
          "close": 1.034,
          "amount_yi": 48.87,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-15",
          "close": 1.033,
          "amount_yi": 54.66,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-16",
          "close": 1.035,
          "amount_yi": 54.72,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-17",
          "close": 1.034,
          "amount_yi": 53.12,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-18",
          "close": 1.032,
          "amount_yi": 58.1,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-21",
          "close": 1.034,
          "amount_yi": 60.72,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-22",
          "close": 1.023,
          "amount_yi": 61.01,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-23",
          "close": 1.013,
          "amount_yi": 61.98,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-24",
          "close": 1.013,
          "amount_yi": 51.26,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-25",
          "close": 1.007,
          "amount_yi": 53.36,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-28",
          "close": 1.004,
          "amount_yi": 54.08,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-29",
          "close": 1.006,
          "amount_yi": 53.45,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        },
        {
          "date": "2026-12-30",
          "close": 1.016,
          "amount_yi": 62.03,
          "shares_yi": 254.0,
          "share_delta_yi": 0.0,
          "net_flow_yi": 0.0
        }
      ]
    }
  ]
};
