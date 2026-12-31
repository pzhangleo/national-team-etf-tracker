(() => {
  "use strict";

  const state = {
    data: null,
    sortKey: "nt_activity_score",
    sortDir: "desc",
    search: "",
    indexFilter: "ALL",
    tagFilter: "ALL",
    alertLevel: "ALL",
    selectedCode: null,
  };

  const fmtNum = (n, digits = 2) =>
    Number(n || 0).toLocaleString("zh-CN", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });

  const fmtSigned = (n, digits = 2) => {
    const val = Number(n || 0);
    const sign = val > 0 ? "+" : "";
    return `${sign}${fmtNum(val, digits)}`;
  };

  const fmtIntSigned = (n) => {
    const val = Math.round(Number(n || 0));
    return `${val > 0 ? "+" : ""}${val.toLocaleString("zh-CN")}`;
  };

  const clsSigned = (n) => {
    const val = Number(n || 0);
    if (val > 0.0001) return "up";
    if (val < -0.0001) return "down";
    return "";
  };

  const tagClass = (tag) => {
    if (tag.includes("护盘") || tag.includes("流入")) return "tag-status tag-buy";
    if (tag.includes("流出") || tag.includes("减仓")) return "tag-status tag-sell";
    if (tag.includes("放量")) return "tag-status tag-active";
    return "tag-status tag-neutral";
  };

  async function loadDashboardData() {
    if (window.__ETF_DASHBOARD_DATA__) {
      return window.__ETF_DASHBOARD_DATA__;
    }
    const resp = await fetch("./data/latest.json", { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return resp.json();
  }

  function renderKPIs(summary, alerts, updatedAt) {
    const sessionBadge = summary.is_intraday ? " (盘中)" : "";
    document.getElementById("meta-trade-date").textContent = `${summary.trade_date || "--"}${sessionBadge}`;
    document.getElementById("meta-share-date").textContent = summary.share_data_date || "--";
    document.getElementById("meta-late-date").textContent = summary.late_session_date || "--";
    document.getElementById("meta-futures-date").textContent = summary.futures_data_date || "--";
    document.getElementById("meta-updated-at").textContent = `${updatedAt || "--"} CST`;

    document.getElementById("kpi-nt-val").textContent = `${fmtNum(summary.nt_total_value_yi, 1)} 亿`;
    document.getElementById("kpi-nt-sub").textContent =
      `区间 ${fmtNum(summary.nt_total_value_range_yi[0], 0)}~${fmtNum(summary.nt_total_value_range_yi[1], 0)} 亿 (占池 ${summary.nt_pool_share_pct}%)`;

    document.getElementById("kpi-amt-1d").textContent = `${fmtNum(summary.total_amount_1d_yi, 1)} 亿`;
    document.getElementById("kpi-amt-sub").textContent =
      `折算 20 日量比 ${fmtNum(summary.pool_vol_ratio_20d, 2)}x ｜ 覆盖 ${summary.etf_count} 只`;

    const lRatio = Number(summary.pool_late_30m_ratio_pct || 0);
    const elLate = document.getElementById("kpi-late-ratio");
    elLate.textContent = `${fmtNum(lRatio, 1)}%`;
    elLate.className = `kpi-value ${lRatio >= 24 ? "up" : ""}`;
    document.getElementById("kpi-late-sub").textContent =
      `尾盘成交 ${fmtNum(summary.total_late_30m_yi, 1)} 亿 (均匀基准 12.5%)`;

    const elF1 = document.getElementById("kpi-flow-1d");
    elF1.textContent = `${fmtSigned(summary.total_flow_1d_yi, 1)} 亿`;
    elF1.className = `kpi-value ${clsSigned(summary.total_flow_1d_yi)}`;
    document.getElementById("kpi-flow-1d-sub").textContent =
      `提纯后国家队单日 ${fmtSigned(summary.nt_total_flow_1d_yi, 1)} 亿`;

    const elF5 = document.getElementById("kpi-flow-5d");
    elF5.textContent = `${fmtSigned(summary.total_flow_5d_yi, 1)} 亿`;
    elF5.className = `kpi-value ${clsSigned(summary.total_flow_5d_yi)}`;
    document.getElementById("kpi-flow-5d-sub").textContent =
      `提纯国家队5日 ${fmtSigned(summary.nt_total_flow_5d_yi, 1)} 亿 ｜ 20日 ${fmtSigned(summary.total_flow_20d_yi, 0)} 亿`;

    const fut = summary.futures || {};
    const nsChg1d = Number(fut.total_citic_net_short_chg_1d || 0);
    const elFut = document.getElementById("kpi-fut-chg");
    elFut.textContent = `${fmtIntSigned(nsChg1d)} 手`;
    // Net short drop (<0) is bullish / pure directional support (Red in CN), net short spike (>0) is hedging/short pressure (Green)
    elFut.className = `kpi-value ${nsChg1d < 0 ? "up" : nsChg1d > 0 ? "down" : ""}`;
    document.getElementById("kpi-fut-sub").textContent =
      `总净空 ${Number(fut.total_citic_net_short || 0).toLocaleString("zh-CN")} 手 ｜ 5日 ${fmtIntSigned(fut.total_citic_net_short_chg_5d)} 手`;

    const critCnt = alerts.filter((a) => a.level === "CRITICAL").length;
    const warnCnt = alerts.filter((a) => a.level === "WARNING").length;
    document.getElementById("alert-total-badge").textContent =
      `（共 ${alerts.length} 条：一级 ${critCnt} / 二级 ${warnCnt}）`;
  }

  function renderFuturesPanel(futures) {
    const wrap = document.getElementById("futures-cards");
    const products = (futures && futures.products) || {};
    const order = ["IH", "IF", "IC", "IM"];
    const cards = order
      .map((code) => products[code])
      .filter(Boolean)
      .map((p) => {
        // Net short drop (<0) = bullish cover (up/red); net short spike (>0) = short hedge added (down/green)
        const chg1Cls = p.citic_net_short_chg_1d < 0 ? "up" : p.citic_net_short_chg_1d > 0 ? "down" : "";
        const chg5Cls = p.citic_net_short_chg_5d < 0 ? "up" : p.citic_net_short_chg_5d > 0 ? "down" : "";
        const signalTxt =
          p.citic_net_short_chg_1d <= -300
            ? "空单明显回补（利好纯多头）"
            : p.citic_net_short_chg_1d >= 300
            ? "空单加仓（警惕期现套利盘）"
            : "多空对冲平衡";

        const contractRows = (p.contracts || [])
          .map(
            (c) => `
            <div style="display:flex;justify-content:space-between;padding:2px 0;">
              <span class="num" style="font-weight:600;">${c.contract}</span>
              <span class="num">多 ${c.citic_long}(${fmtIntSigned(c.citic_long_chg)}) / 空 ${c.citic_short}(${fmtIntSigned(c.citic_short_chg)})</span>
              <span class="num" style="font-weight:600;">净空 ${c.citic_net_short} (${fmtIntSigned(c.citic_net_short_chg)})</span>
            </div>`
          )
          .join("");

        return `
          <div class="fut-card" data-prod="${p.product}">
            <div class="fut-head">
              <span class="fut-title">${p.product} ${p.name}</span>
              <span class="fut-track">${(p.index_groups || []).join(" / ")}</span>
            </div>
            <div class="fut-metrics">
              <div>中信净空单：<strong class="num">${p.citic_net_short.toLocaleString("zh-CN")}</strong> 手</div>
              <div>单日变动：<strong class="num ${chg1Cls}">${fmtIntSigned(p.citic_net_short_chg_1d)}</strong> 手</div>
              <div>近5日净空：<strong class="num ${chg5Cls}">${fmtIntSigned(p.citic_net_short_chg_5d)}</strong> 手</div>
              <div>1日对冲盘：<strong class="num">${fmtSigned(p.est_hedge_notional_1d_yi, 1)}</strong> 亿</div>
              <div style="grid-column:1 / -1;color:var(--ink-secondary);font-size:11.5px;margin-top:2px;">
                多 ${p.citic_long.toLocaleString("zh-CN")}(${fmtIntSigned(p.citic_long_chg)}) ｜ 空 ${p.citic_short.toLocaleString("zh-CN")}(${fmtIntSigned(p.citic_short_chg)}) · <strong>${signalTxt}</strong>
              </div>
            </div>
            <div class="fut-contracts">
              <div style="color:var(--ink-muted);margin-bottom:4px;">中信期货(代客)分合约持仓明细 (${p.date})：</div>
              ${contractRows}
            </div>
          </div>
        `;
      });

    wrap.innerHTML = cards.length
      ? cards.join("")
      : `<div class="panel-subtitle">暂无中金所期指席位数据</div>`;

    wrap.querySelectorAll(".fut-card").forEach((el) => {
      el.addEventListener("click", () => el.classList.toggle("expanded"));
    });
  }

  function renderPoolTimelineSVG(timeline) {
    const container = document.getElementById("pool-timeline-chart");
    if (!timeline || !timeline.length) {
      container.innerHTML = `<div class="panel-subtitle">暂无时序数据</div>`;
      return;
    }
    const W = 680;
    const H = 225;
    const padL = 48;
    const padR = 48;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const flows = timeline.map((d) => d.net_flow_yi);
    const cums = timeline.map((d) => d.cum_net_flow_yi);
    const maxAbsFlow = Math.max(10, ...flows.map((v) => Math.abs(v))) * 1.15;
    const minCum = Math.min(0, ...cums);
    const maxCum = Math.max(10, ...cums);
    const cumSpan = Math.max(1, maxCum - minCum);

    const zeroY = padT + plotH / 2;
    const yFlow = (v) => zeroY - (v / maxAbsFlow) * (plotH / 2);
    const yCum = (v) => padT + plotH - ((v - minCum) / cumSpan) * plotH;

    const stepX = plotW / timeline.length;
    const barW = Math.max(8, Math.min(22, stepX * 0.56));

    let barsSvg = "";
    let linePts = [];
    let labelsSvg = "";

    timeline.forEach((pt, i) => {
      const cx = padL + stepX * i + stepX / 2;
      const yVal = yFlow(pt.net_flow_yi);
      const barTop = Math.min(zeroY, yVal);
      const barH = Math.max(1.5, Math.abs(yVal - zeroY));
      const color = pt.net_flow_yi >= 0 ? "var(--cn-up)" : "var(--cn-down)";
      barsSvg += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${barTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="2" fill="${color}" opacity="0.82">
        <title>${pt.date}\n单日净申赎: ${fmtSigned(pt.net_flow_yi, 2)} 亿元\n区间累计: ${fmtSigned(pt.cum_net_flow_yi, 2)} 亿元\n全池成交: ${fmtNum(pt.amount_yi, 1)} 亿元</title>
      </rect>`;

      const cy = yCum(pt.cum_net_flow_yi);
      linePts.push(`${cx.toFixed(1)},${cy.toFixed(1)}`);

      if (i === 0 || i === timeline.length - 1 || i % 4 === 0) {
        labelsSvg += `<text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="var(--font-mono)">${pt.date.slice(5)}</text>`;
      }
    });

    const dotsSvg = timeline
      .map((pt, i) => {
        const cx = padL + stepX * i + stepX / 2;
        const cy = yCum(pt.cum_net_flow_yi);
        return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.6" fill="var(--accent-navy)" />`;
      })
      .join("");

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="225" role="img" aria-label="20日资金净流向时序图">
        <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="var(--border-hairline)" />
        <line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="var(--border-strong)" stroke-dasharray="3,3" />
        <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-hairline)" />
        <text x="${padL - 6}" y="${padT + 9}" text-anchor="end" fill="var(--ink-muted)" font-size="10" font-family="var(--font-mono)">+${Math.round(maxAbsFlow)}亿</text>
        <text x="${padL - 6}" y="${zeroY + 4}" text-anchor="end" fill="var(--ink-muted)" font-size="10" font-family="var(--font-mono)">0</text>
        <text x="${padL - 6}" y="${padT + plotH}" text-anchor="end" fill="var(--ink-muted)" font-size="10" font-family="var(--font-mono)">-${Math.round(maxAbsFlow)}亿</text>
        <text x="${W - padR + 6}" y="${padT + 9}" text-anchor="start" fill="var(--accent-navy)" font-size="10" font-family="var(--font-mono)">${fmtSigned(maxCum, 0)}亿</text>
        <text x="${W - padR + 6}" y="${padT + plotH}" text-anchor="start" fill="var(--accent-navy)" font-size="10" font-family="var(--font-mono)">${fmtSigned(minCum, 0)}亿</text>
        ${barsSvg}
        <polyline fill="none" stroke="var(--accent-navy)" stroke-width="2.2" points="${linePts.join(" ")}" />
        ${dotsSvg}
        ${labelsSvg}
      </svg>
    `;
  }

  function renderIndexGroups(groups) {
    const wrap = document.getElementById("index-group-bars");
    const maxAbs5d = Math.max(10, ...groups.map((g) => Math.abs(g.net_flow_5d_yi)));

    wrap.innerHTML = groups
      .map((g) => {
        const activeCls = state.indexFilter === g.index_group ? "active" : "";
        const pct = Math.min(100, Math.max(6, (Math.abs(g.net_flow_5d_yi) / maxAbs5d) * 100));
        const fill = g.net_flow_5d_yi >= 0 ? "var(--cn-up)" : "var(--cn-down)";
        const lRatio = Number(g.late_30m_ratio_pct || 0);
        return `
          <div class="group-row ${activeCls}" data-group="${g.index_group}" title="挂钩期指: ${g.linked_futures || '--'} | 点击筛选 ${g.index_group} 赛道">
            <div class="group-name">${g.index_group}<small>(${g.etf_count})</small></div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${fill};"></div>
            </div>
            <div class="group-metric num ${clsSigned(g.net_flow_5d_yi)}">${fmtSigned(g.net_flow_5d_yi, 1)}亿</div>
            <div class="group-metric num hide-sm" style="color:${lRatio >= 24 ? 'var(--cn-up)' : 'var(--ink-secondary)'};">尾盘 ${fmtNum(lRatio, 1)}%</div>
          </div>
        `;
      })
      .join("");

    wrap.querySelectorAll(".group-row").forEach((el) => {
      el.addEventListener("click", () => {
        const grp = el.getAttribute("data-group");
        state.indexFilter = state.indexFilter === grp ? "ALL" : grp;
        document.getElementById("select-index-filter").value = state.indexFilter;
        renderIndexGroups(groups);
        renderTable();
      });
    });
  }

  function renderAlerts() {
    const feed = document.getElementById("alert-feed");
    const all = state.data.alerts || [];
    const filtered =
      state.alertLevel === "ALL" ? all : all.filter((a) => a.level === state.alertLevel);

    if (!filtered.length) {
      feed.innerHTML = `<div class="panel-subtitle" style="padding:8px 2px;">当前筛选条件下无异动预警信号。</div>`;
      return;
    }

    feed.innerHTML = filtered
      .map((a) => {
        const bCls =
          a.level === "CRITICAL"
            ? "badge badge-crit"
            : a.level === "WARNING"
            ? "badge badge-warn"
            : "badge badge-info";
        const bTxt =
          a.level === "CRITICAL" ? "一级预警" : a.level === "WARNING" ? "二级预警" : "观察信号";
        return `
          <div class="alert-item" data-code="${a.code}">
            <div class="alert-top">
              <span class="${bCls}">${bTxt}</span>
              <span class="alert-cat">${a.category}</span>
            </div>
            <div class="alert-title">${a.title}</div>
            <div class="alert-detail">${a.detail}</div>
          </div>
        `;
      })
      .join("");

    feed.querySelectorAll(".alert-item").forEach((el) => {
      el.addEventListener("click", () => {
        const code = el.getAttribute("data-code");
        if (code && /^\d{6}$/.test(code)) {
          openDrawer(code);
        }
      });
    });
  }

  function renderTable() {
    const tbody = document.getElementById("etf-table-body");
    const q = state.search.trim().toLowerCase();

    let rows = (state.data.etfs || []).filter((r) => {
      if (state.indexFilter !== "ALL" && r.index_group !== state.indexFilter) return false;
      if (
        state.tagFilter !== "ALL" &&
        r.nt_action_tag !== state.tagFilter &&
        r.nt_purity_tag !== state.tagFilter
      ) {
        return false;
      }
      if (
        q &&
        !r.code.toLowerCase().includes(q) &&
        !r.name.toLowerCase().includes(q) &&
        !r.index_group.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const key = state.sortKey;
    const mul = state.sortDir === "asc" ? 1 : -1;
    rows.sort((a, b) => {
      const va = a[key];
      const vb = b[key];
      if (typeof va === "string") return va.localeCompare(vb, "zh-CN") * mul;
      return ((Number(va) || 0) - (Number(vb) || 0)) * mul;
    });

    tbody.innerHTML = rows
      .map((r) => {
        const vrStyle = r.vol_ratio_20d >= 1.8 ? "font-weight:700;color:var(--cn-up);" : "";
        const l30 = Number(r.late_30m_ratio_pct || 0);
        const l30Style = l30 >= 28 ? "font-weight:700;color:var(--cn-up);" : l30 >= 22 ? "font-weight:600;color:var(--alert-warn);" : "";
        const pur = Number(r.nt_purity_pct ?? 100);
        const purStyle = pur >= 88 ? "color:var(--cn-up);font-weight:600;" : pur < 75 ? "color:var(--alert-warn);" : "";
        const scoreBg =
          r.nt_activity_score >= 65
            ? "background:var(--cn-up-bg);color:var(--cn-up);"
            : r.nt_activity_score >= 40
            ? "background:var(--alert-warn-bg);color:var(--alert-warn);"
            : "background:var(--bg-subtle);color:var(--ink-secondary);";

        return `
          <tr data-code="${r.code}">
            <td class="num" style="font-weight:600;">${r.code}</td>
            <td class="etf-name-cell">${r.name}<span class="etf-idx-tag">${r.index_group} · ${r.linked_futures || ""}</span></td>
            <td class="num">${fmtNum(r.price, 3)}</td>
            <td class="num ${clsSigned(r.change_1d_pct)}">${fmtSigned(r.change_1d_pct, 2)}%</td>
            <td class="num" style="font-weight:600;">${fmtNum(r.amount_1d_yi, 2)}</td>
            <td class="num" style="${vrStyle}">${fmtNum(r.vol_ratio_20d, 2)}x</td>
            <td class="num" style="${l30Style}" title="尾盘30分成交 ${fmtNum(r.late_30m_amount_yi, 2)}亿 | 最后15分占比 ${fmtNum(r.late_15m_ratio_pct, 1)}%">${fmtNum(l30, 1)}%</td>
            <td class="num ${clsSigned(r.change_5d_pct)}">${fmtSigned(r.change_5d_pct, 2)}%</td>
            <td class="num ${clsSigned(r.net_flow_1d_yi)}" style="font-weight:600;">${fmtSigned(r.net_flow_1d_yi, 2)}</td>
            <td class="num ${clsSigned(r.net_flow_5d_yi)}" style="font-weight:700;">${fmtSigned(r.net_flow_5d_yi, 2)}</td>
            <td class="num" style="${purStyle}" title="${r.nt_purity_tag} (套利水分折减 ${r.arb_offset_ratio_pct || 0}%)">${fmtNum(pur, 0)}%</td>
            <td class="num"><strong>${fmtNum(r.nt_est_value_yi, 1)}</strong> <small style="color:var(--ink-muted);">(${r.nt_est_ratio_pct}%)</small></td>
            <td class="num"><span class="score-pill" style="${scoreBg}">${r.nt_activity_score}</span></td>
            <td>
              <span class="${tagClass(r.nt_action_tag)}">${r.nt_action_tag}</span>
              <small style="color:var(--ink-muted);margin-left:4px;">${r.nt_purity_tag || ""}</small>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("tr").forEach((tr) => {
      tr.addEventListener("click", () => openDrawer(tr.getAttribute("data-code")));
    });
  }

  function buildEtfDetailSVG(chart20d) {
    if (!chart20d || chart20d.length < 2) return "";
    const W = 560;
    const H = 215;
    const padL = 46;
    const padR = 46;
    const padT = 14;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const prices = chart20d.map((d) => d.close);
    const flows = chart20d.map((d) => d.net_flow_yi);
    const minP = Math.min(...prices) * 0.995;
    const maxP = Math.max(...prices) * 1.005;
    const pSpan = Math.max(0.001, maxP - minP);
    const maxAbsF = Math.max(2, ...flows.map((v) => Math.abs(v))) * 1.2;

    const zeroY = padT + plotH * 0.58;
    const flowHalfH = plotH * 0.38;
    const yFlow = (v) => zeroY - (v / maxAbsF) * flowHalfH;
    const yPrice = (p) => padT + plotH - ((p - minP) / pSpan) * plotH;

    const stepX = plotW / chart20d.length;
    const barW = Math.max(6, Math.min(18, stepX * 0.55));

    let bars = "";
    let pts = [];
    let dates = "";

    chart20d.forEach((d, i) => {
      const cx = padL + stepX * i + stepX / 2;
      const yf = yFlow(d.net_flow_yi);
      const top = Math.min(zeroY, yf);
      const bh = Math.max(1.2, Math.abs(yf - zeroY));
      const col = d.net_flow_yi >= 0 ? "var(--cn-up)" : "var(--cn-down)";
      const lateNote = d.late_30m_ratio_pct != null ? `\n尾盘30m占比: ${d.late_30m_ratio_pct}% (${d.late_30m_amount_yi}亿)` : "";
      bars += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="1.5" fill="${col}" opacity="0.72">
        <title>${d.date}\n收盘价: ${d.close}\n成交额: ${d.amount_yi} 亿\n总份额: ${d.shares_yi} 亿份 (${fmtSigned(d.share_delta_yi)}亿份)\n估算净申赎: ${fmtSigned(d.net_flow_yi)} 亿元${lateNote}</title>
      </rect>`;
      pts.push(`${cx.toFixed(1)},${yPrice(d.close).toFixed(1)}`);
      if (i === 0 || i === chart20d.length - 1 || i % 5 === 0) {
        dates += `<text x="${cx.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="var(--font-mono)">${d.date.slice(5)}</text>`;
      }
    });

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="215">
        <line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="var(--border-strong)" stroke-dasharray="3,3" />
        <text x="${padL - 5}" y="${padT + 10}" text-anchor="end" font-size="10" fill="var(--accent-navy)" font-family="var(--font-mono)">${maxP.toFixed(3)}</text>
        <text x="${padL - 5}" y="${padT + plotH}" text-anchor="end" font-size="10" fill="var(--accent-navy)" font-family="var(--font-mono)">${minP.toFixed(3)}</text>
        <text x="${W - padR + 5}" y="${zeroY - flowHalfH + 6}" text-anchor="start" font-size="10" fill="var(--ink-muted)" font-family="var(--font-mono)">+${Math.round(maxAbsF)}亿</text>
        <text x="${W - padR + 5}" y="${zeroY + flowHalfH}" text-anchor="start" font-size="10" fill="var(--ink-muted)" font-family="var(--font-mono)">-${Math.round(maxAbsF)}亿</text>
        ${bars}
        <polyline fill="none" stroke="var(--accent-navy)" stroke-width="2.2" points="${pts.join(" ")}" />
        ${dates}
      </svg>
    `;
  }

  function openDrawer(code) {
    const r = (state.data.etfs || []).find((e) => e.code === code);
    if (!r) return;
    state.selectedCode = code;

    document.getElementById("drawer-title").textContent = `${r.name} (${r.code}.${r.exchange.toUpperCase()})`;
    document.getElementById("drawer-subtitle").textContent =
      `赛道：${r.index_group} (挂钩期指 ${r.linked_futures || "--"}) ｜ 核心持有主体：${(r.holder_entities || []).join("、")}`;

    const lateHist = (r.late_history_5d || []).slice().reverse();
    const lateRows = lateHist
      .map(
        (d) => `
        <tr>
          <td class="num" style="text-align:left;">${d.date}</td>
          <td class="num">${fmtNum(d.full_amount_yi, 2)}亿</td>
          <td class="num" style="font-weight:600;">${fmtNum(d.late_30m_amount_yi, 2)}亿 (${fmtNum(d.late_30m_ratio_pct, 1)}%)</td>
          <td class="num">${fmtNum(d.late_15m_ratio_pct, 1)}%</td>
          <td class="num ${clsSigned(d.late_30m_return_pct)}">${fmtSigned(d.late_30m_return_pct, 2)}%</td>
        </tr>`
      )
      .join("");

    const recent5 = (r.chart_20d || []).slice(-5).reverse();
    const recentRows = recent5
      .map(
        (d) => `
        <tr>
          <td class="num" style="text-align:left;">${d.date}</td>
          <td class="num">${d.close.toFixed(3)}</td>
          <td class="num">${fmtNum(d.amount_yi, 2)}亿</td>
          <td class="num">${fmtNum(d.shares_yi, 2)}亿份</td>
          <td class="num ${clsSigned(d.net_flow_yi)}" style="font-weight:600;">${fmtSigned(d.net_flow_yi, 2)}亿</td>
        </tr>`
      )
      .join("");

    const instTxt =
      r.disclosed_inst_ratio_pct != null
        ? `${r.disclosed_inst_ratio_pct}% (${r.disclosed_inst_date})`
        : "定期报告基准校准";

    document.getElementById("drawer-body").innerHTML = `
      <p style="margin:0 0 14px;font-size:12.5px;color:var(--ink-secondary);">${r.note}</p>
      <div class="drawer-grid">
        <div class="mini-stat">
          <div class="mini-stat-label">国家队预计持仓市值</div>
          <div class="mini-stat-val">${fmtNum(r.nt_est_value_yi, 2)} 亿</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">预计持仓份额 / 占比</div>
          <div class="mini-stat-val">${fmtNum(r.nt_est_shares_yi, 1)}亿份 (${r.nt_est_ratio_pct}%)</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">尾盘30m占比 (强度)</div>
          <div class="mini-stat-val ${r.late_30m_ratio_pct >= 24 ? 'up' : ''}">${fmtNum(r.late_30m_ratio_pct, 1)}% (${r.late_30m_intensity}x)</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">申购纯度 (${r.linked_futures}校准)</div>
          <div class="mini-stat-val">${fmtNum(r.nt_purity_pct, 0)}% · <span style="font-size:12px;">${r.nt_purity_tag}</span></div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">1日净申赎 (提纯归因)</div>
          <div class="mini-stat-val ${clsSigned(r.net_flow_1d_yi)}">${fmtSigned(r.net_flow_1d_yi, 2)}亿 (${fmtSigned(r.nt_est_flow_1d_yi, 1)}亿)</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">5日净申赎 (提纯归因)</div>
          <div class="mini-stat-val ${clsSigned(r.net_flow_5d_yi)}">${fmtSigned(r.net_flow_5d_yi, 2)}亿 (${fmtSigned(r.nt_est_flow_5d_yi, 1)}亿)</div>
        </div>
      </div>

      <div style="margin-bottom:16px;padding:10px 12px;background:var(--bg-subtle);border-radius:var(--radius-sm);font-size:12px;color:var(--ink-secondary);line-height:1.6;">
        <div>历史汇金系基准占比：<strong class="num">${r.baseline_nt_ratio_pct}%</strong> ｜ 最新披露机构占比：<strong class="num">${instTxt}</strong></div>
        <div>挂钩期指 <strong class="num">${r.linked_futures}</strong> 中信净空单变动：单日 <strong class="num">${fmtIntSigned(r.futures_citic_ns_chg_1d)}</strong> 手 ／ 近5日 <strong class="num">${fmtIntSigned(r.futures_citic_ns_chg_5d)}</strong> 手 ｜ 套利水分折减率：<strong class="num">${r.arb_offset_ratio_pct}%</strong></div>
      </div>

      <h4 style="margin:0 0 8px;font-size:13.5px;">近 20 日收盘价走势（折线）与每日估算资金净申赎（红绿柱）</h4>
      <div style="border:1px solid var(--border-hairline);border-radius:var(--radius-sm);padding:8px;margin-bottom:16px;">
        ${buildEtfDetailSVG(r.chart_20d)}
      </div>

      <h4 style="margin:0 0 8px;font-size:13.5px;">辅助因子①：近 5 个完整交易日尾盘脉冲明细（均匀基准 30m=12.5% / 15m=6.25%）</h4>
      <table class="etf-table" style="font-size:12px;margin-bottom:16px;">
        <thead>
          <tr>
            <th style="text-align:left;">日期</th>
            <th>全天成交</th>
            <th>14:30-15:00成交(占比)</th>
            <th>最后15m占比</th>
            <th>尾盘30m涨跌</th>
          </tr>
        </thead>
        <tbody>${lateRows || '<tr><td colspan="5">暂无分钟数据</td></tr>'}</tbody>
      </table>

      <h4 style="margin:0 0 8px;font-size:13.5px;">近 5 个交易日逐日量价与官方份额账单</h4>
      <table class="etf-table" style="font-size:12px;">
        <thead>
          <tr>
            <th style="text-align:left;">日期</th>
            <th>收盘价</th>
            <th>成交额</th>
            <th>官方总份额</th>
            <th>估算净申赎</th>
          </tr>
        </thead>
        <tbody>${recentRows}</tbody>
      </table>
    `;

    document.getElementById("drawer-backdrop").classList.add("open");
    document.getElementById("etf-detail-drawer").classList.add("open");
  }

  function closeDrawer() {
    document.getElementById("drawer-backdrop").classList.remove("open");
    document.getElementById("etf-detail-drawer").classList.remove("open");
  }

  function exportCSV() {
    if (!state.data || !state.data.etfs) return;
    const headers = [
      "代码", "名称", "宽基赛道", "挂钩期指", "行情日", "份额日", "最新价", "当日涨跌%",
      "当日成交(亿)", "20日量比", "尾盘30分成交(亿)", "尾盘30分占比%", "最后15分占比%",
      "5日涨跌%", "最新份额(亿份)", "单日净申赎(亿)", "5日净申赎(亿)",
      "申购纯度%", "套利水分折减%", "国家队预计持仓(亿)", "预计持仓占比%",
      "参与度评分", "状态信号", "纯度判定"
    ];
    const lines = [headers.join(",")];
    state.data.etfs.forEach((r) => {
      lines.push(
        [
          r.code,
          `"${r.name}"`,
          `"${r.index_group}"`,
          r.linked_futures || "",
          r.trade_date,
          r.share_data_date,
          r.price,
          r.change_1d_pct,
          r.amount_1d_yi,
          r.vol_ratio_20d,
          r.late_30m_amount_yi,
          r.late_30m_ratio_pct,
          r.late_15m_ratio_pct,
          r.change_5d_pct,
          r.latest_shares_yi,
          r.net_flow_1d_yi,
          r.net_flow_5d_yi,
          r.nt_purity_pct,
          r.arb_offset_ratio_pct,
          r.nt_est_value_yi,
          r.nt_est_ratio_pct,
          r.nt_activity_score,
          `"${r.nt_action_tag}"`,
          `"${r.nt_purity_tag || ""}"`,
        ].join(",")
      );
    });
    const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `national_team_etf_${state.data.summary.trade_date || "latest"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    document.getElementById("btn-theme-toggle").addEventListener("click", (e) => {
      const root = document.documentElement;
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      e.currentTarget.textContent = next === "dark" ? "切换浅色研报" : "切换深色终端";
    });

    document.getElementById("btn-export-csv").addEventListener("click", exportCSV);
    document.getElementById("btn-close-drawer").addEventListener("click", closeDrawer);
    document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    document.getElementById("input-etf-search").addEventListener("input", (e) => {
      state.search = e.target.value || "";
      renderTable();
    });

    document.getElementById("select-index-filter").addEventListener("change", (e) => {
      state.indexFilter = e.target.value;
      renderIndexGroups(state.data.summary.index_groups || []);
      renderTable();
    });

    document.getElementById("select-tag-filter").addEventListener("change", (e) => {
      state.tagFilter = e.target.value;
      renderTable();
    });

    document.querySelectorAll("#alert-level-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#alert-level-tabs .tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.alertLevel = btn.getAttribute("data-level");
        renderAlerts();
      });
    });

    document.querySelectorAll("#etf-main-table thead th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.getAttribute("data-sort");
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "desc" ? "asc" : "desc";
        } else {
          state.sortKey = key;
          state.sortDir = key === "code" || key === "name" ? "asc" : "desc";
        }
        renderTable();
      });
    });
  }

  async function init() {
    bindEvents();
    try {
      const payload = await loadDashboardData();
      state.data = payload;

      const sel = document.getElementById("select-index-filter");
      (payload.summary.index_groups || []).forEach((g) => {
        const opt = document.createElement("option");
        opt.value = g.index_group;
        opt.textContent = `${g.index_group} (${g.etf_count})`;
        sel.appendChild(opt);
      });

      renderKPIs(payload.summary, payload.alerts || [], payload.updated_at);
      renderFuturesPanel(payload.summary.futures);
      renderPoolTimelineSVG(payload.summary.timeline_20d || []);
      renderIndexGroups(payload.summary.index_groups || []);
      renderAlerts();
      renderTable();
    } catch (err) {
      document.getElementById("alert-feed").innerHTML =
        `<div class="panel-subtitle">数据加载失败：${err.message}。请先运行 <code>python3 -m src.cli track</code> 生成最新数据。</div>`;
    }
  }

  init();
})();
