/* ==========================================================================
   Crate Two Side-by-Side Vertical Tablet Views (Admin LEFT · Public RIGHT)
   - Left tablet: Exact Crate Admin UI (Quote Requests -> Estimates ->
     Documents -> Invoices Paid)
   - Right tablet: Exact Public Client UI (Shop Cart -> Public Estimate ->
     Rental Agreement Signer -> Public Pay Link)
   - Mobile (< 840px): Clean Admin | Public toggle
   - Slower autopilot cursor gliding across both tablets + instant takeover
   ========================================================================== */
(function () {
  function wtSvg(paths) {
    return `<span style="display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths}</svg></span>`;
  }
  const WT_IC = {
    zap: wtSvg('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    check: wtSvg('<path d="M20 6 9 17l-5-5"/>'),
    eye: wtSvg('<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'),
    camera: wtSvg('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>'),
  };

  const CATALOG = [
    { id: "alexa", name: "ARRI ALEXA Mini LF", cat: "camera", rate: 1500 },
    { id: "skypanel", name: "ARRI SkyPanel S60-C", cat: "lighting", rate: 350 },
    { id: "cne35", name: "Canon CN-E 35mm T1.5", cat: "lens", rate: 150 },
    { id: "oconnor", name: "OConnor 2575D Head", cat: "support", rate: 155 },
  ];

  const STEP_META = [
    {
      adminUrl: "app.trycrate.co/quote-requests",
      clientUrl: "shop.trycrate.co/a-good-cause",
      cap: "1 / 5 · Client builds a cart on your public shop (right) — the moment they submit, it lands in Crate Admin (left).",
    },
    {
      adminUrl: "app.trycrate.co/quote-requests",
      clientUrl: "shop.trycrate.co/a-good-cause",
      cap: "2 / 5 · In Crate Admin (left), verify live availability and click Quick Convert to create Estimate EST-26-004.",
    },
    {
      adminUrl: "app.trycrate.co/estimates",
      clientUrl: "app.trycrate.co/estimate/est-26-004",
      cap: "3 / 5 · Client adjusts quantities on their public link (right) and accepts — Crate Admin (left) updates live.",
    },
    {
      adminUrl: "app.trycrate.co/documents",
      clientUrl: "app.trycrate.co/sign/inv-26-595",
      cap: "4 / 5 · Client signs the OTP-verified Rental Agreement (right) — Admin Documents (left) flips from Viewed to Signed.",
    },
    {
      adminUrl: "app.trycrate.co/invoices",
      clientUrl: "app.trycrate.co/pay/inv-26-595",
      cap: "5 / 5 · Client pays online (right) — receipt shows $0 Balance Due and INV-26-595 turns Paid in Admin (left).",
    },
  ];

  const state = {
    step: 0,
    cart: { alexa: 0, skypanel: 0, cne35: 0, oconnor: 0 },
    quoteSubmitted: false,
    converted: false,
    estAccepted: false,
    docSigned: false,
    invPaid: false,
    mobilePane: "client",
    pulseTarget: null,
    autopilot: true,
  };

  let stageEl, adminBody, clientBody, adminUrlEl, clientUrlEl, cursorEl, capEl, ctrlBtn, stepBtns, toggleBtns;
  let timers = [];

  function clearTimers() { timers.forEach((id) => clearTimeout(id)); timers = []; }
  function after(ms, fn) {
    const id = setTimeout(() => { if (state.autopilot) fn(); }, ms);
    timers.push(id);
  }

  function getItems() {
    const list = CATALOG.filter((c) => state.cart[c.id] > 0).map((c) => ({
      ...c,
      qty: state.cart[c.id],
      total: c.rate * state.cart[c.id],
    }));
    if (list.length === 0) {
      return [
        { ...CATALOG[0], qty: 1, total: 1500 },
        { ...CATALOG[1], qty: 1, total: 350 },
      ];
    }
    return list;
  }
  function getCartCount() { return Object.values(state.cart).reduce((a, b) => a + b, 0); }
  function getOrderTotal() { return getItems().reduce((sum, i) => sum + i.total, 0); }
  function fmt(n) { return "$" + n.toLocaleString(); }

  /* ==================== LEFT TABLET: EXACT CRATE ADMIN ==================== */
  function renderAdminTablet() {
    const items = getItems();
    const total = getOrderTotal();

    if (state.step === 0 || state.step === 1) {
      return `
        <div class="wt-app-topbar">
          <div class="wt-brand-sm"><span class="wt-av-blue">A</span><span>Quote Requests</span></div>
          <span class="ca-pill ${state.quoteSubmitted && !state.converted ? "blue" : "green"}">
            ${state.converted ? "Converted" : state.quoteSubmitted ? "1 Unreviewed" : "0 Unreviewed"}
          </span>
        </div>
        <div class="wt-scroll-area">
          <div class="ca-seg-bar" style="margin-bottom:4px;">
            <span class="ca-seg-btn ${state.quoteSubmitted && !state.converted ? "on" : ""}">Unreviewed ${state.quoteSubmitted && !state.converted ? 1 : 0}</span>
            <span class="ca-seg-btn ${state.converted ? "on" : ""}">Converted ${state.converted ? 1 : 0}</span>
            <span class="ca-seg-btn">All</span>
          </div>
          ${!state.quoteSubmitted && state.step === 0 ? `
            <div class="wt-card" style="margin:auto 0; padding:34px 18px; text-align:center; color:var(--ink-3); font-size:12.5px;">
              <div style="font-weight:700; color:var(--ink-2); margin-bottom:5px;">Listening for shop requests…</div>
              Submit a cart on the Public Shop tablet on the right to watch it arrive here in real time.
            </div>
          ` : `
            <div class="wt-card ${state.pulseTarget === "admin" ? "wt-pulse" : ""}">
              <div class="wt-card-pad" style="display:flex; justify-content:space-between; align-items:flex-start;">
                <div>
                  <strong style="font-size:15px;">Maya Lin</strong>
                  <div style="font-size:11.5px; color:var(--ink-2);">maya@echomedia.co · Echo Media Group</div>
                  <div style="font-size:11px; color:var(--ink-3); margin-top:3px;">Pickup 2026-12-02 → Return 2026-12-04 · 1 billable day</div>
                </div>
                <span class="ca-pill ${state.converted ? "green" : "blue"}">${state.converted ? "Converted" : "Unreviewed"}</span>
              </div>
              <div style="padding:0 14px 6px; font-size:11px; font-weight:600; color:var(--ink-3);">Items (${items.length})</div>
              ${items.map((it) => `
                <div class="wt-item-row">
                  <div><span class="wt-avail-dot"></span><strong>${it.name}</strong><div style="font-size:10.5px; color:var(--ink-3); padding-left:13px;">${it.cat} · Available</div></div>
                  <strong style="font-variant-numeric:tabular-nums;">×${it.qty} · ${fmt(it.rate)}/d</strong>
                </div>`).join("")}
              <div class="wt-card-pad" style="background:var(--bg-subtle); border-top:1px solid var(--line); display:flex; align-items:center; justify-content:space-between;">
                <strong style="font-size:13px; font-variant-numeric:tabular-nums;">${fmt(total)}/day est.</strong>
                <button class="wt-btn-blue" id="wt-quick-convert" type="button">
                  ${state.converted ? `${WT_IC.check} Converted to EST-26-004` : `${WT_IC.zap} Quick Convert`}
                </button>
              </div>
            </div>
          `}
        </div>
      `;
    }

    if (state.step === 2) {
      return `
        <div class="wt-app-topbar">
          <div class="wt-brand-sm"><span class="wt-av-blue">A</span><span>Estimates</span></div>
          <span class="ca-pill ${state.estAccepted ? "green" : "blue"}">${state.estAccepted ? "Accepted → INV-26-595" : "Client viewing live"}</span>
        </div>
        <div class="wt-scroll-area">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
            <div class="ca-stage-card" style="min-width:0; padding:9px;"><span class="ca-stage-name">Draft</span><span class="ca-stage-num">1</span></div>
            <div class="ca-stage-card ${!state.estAccepted ? "active" : ""}" style="min-width:0; padding:9px;"><span class="ca-stage-name">Sent</span><span class="ca-stage-num">${state.estAccepted ? 1 : 2}</span></div>
            <div class="ca-stage-card ${state.estAccepted ? "active" : ""}" style="min-width:0; padding:9px;"><span class="ca-stage-name">Converted</span><span class="ca-stage-num">${state.estAccepted ? 2 : 1}</span></div>
          </div>
          <div class="wt-card ${state.pulseTarget === "admin" ? "wt-pulse" : ""}">
            <div class="wt-item-row" style="background:var(--bg-subtle); font-size:10.5px; color:var(--ink-3); font-weight:600;">
              <span>Estimate #</span><span>Customer</span><span>Total</span><span>Stage</span>
            </div>
            <div class="wt-item-row" style="background:${state.estAccepted ? "var(--green-soft)" : "var(--blue-soft)"};">
              <strong>EST-26-004</strong>
              <span>Echo Media</span>
              <strong style="font-variant-numeric:tabular-nums;">${fmt(total)}</strong>
              <span class="ca-pill ${state.estAccepted ? "green" : "blue"}">${state.estAccepted ? "Accepted" : "Sent"}</span>
            </div>
            <div class="wt-item-row" style="opacity:0.65;"><span>EST-26-003</span><span>Bright Light</span><span>$5,800</span><span>Draft</span></div>
            <div class="wt-item-row" style="opacity:0.65;"><span>EST-26-002</span><span>Acme Film Co.</span><span>$7,200</span><span>Sent</span></div>
          </div>
          <div class="wt-card" style="margin-top:auto;">
            <div class="wt-card-pad" style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:12px;">
              <span style="color:var(--ink-2);">${state.estAccepted ? "Converted to INV-26-595." : "Client edits on right sync here live."}</span>
              ${state.estAccepted ? `<button class="wt-btn-blue" id="wt-goto-docs" type="button">Send Docs →</button>` : ""}
            </div>
          </div>
        </div>
      `;
    }

    if (state.step === 3) {
      return `
        <div class="wt-app-topbar">
          <div class="wt-brand-sm"><span class="wt-av-blue">A</span><span>Documents</span></div>
          <span class="ca-pill ${state.docSigned ? "green" : "amber"}">${state.docSigned ? `${WT_IC.check} Signed` : `${WT_IC.eye} Viewed`}</span>
        </div>
        <div class="wt-scroll-area">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <div class="ca-stage-card ${!state.docSigned ? "active" : ""}" style="min-width:0; padding:9px;"><span class="ca-stage-name">Awaiting</span><span class="ca-stage-num">${state.docSigned ? 1 : 2}</span></div>
            <div class="ca-stage-card ${state.docSigned ? "active" : ""}" style="min-width:0; padding:9px;"><span class="ca-stage-name">Signed</span><span class="ca-stage-num">${state.docSigned ? 3 : 2}</span></div>
          </div>
          <div class="wt-card ${state.pulseTarget === "admin" ? "wt-pulse" : ""}">
            <div class="wt-card-pad">
              <strong style="font-size:13.5px; color:var(--blue);">Rental Agreement &amp; COI — INV-26-595</strong>
              <div style="font-size:11.5px; color:var(--ink-2); margin-top:2px;">Maya Lin · maya@echomedia.co</div>
            </div>
            <div class="wt-item-row"><span>Signatures</span><strong>${state.docSigned ? "1 / 1 Complete" : "0 / 1 Pending"}</strong></div>
            <div class="wt-item-row"><span>Audit Trail</span><strong style="color:var(--ink-2);">${state.docSigned ? "OTP Verified · Filed" : "Opened by client"}</strong></div>
            <div class="wt-item-row"><span>Warehouse Hold</span><strong style="color:${state.docSigned ? "var(--green)" : "var(--amber)"};">${state.docSigned ? "Clear to release" : "Waiting on COI"}</strong></div>
          </div>
          ${state.docSigned ? `
            <div class="wt-card" style="margin-top:auto;">
              <div class="wt-card-pad" style="display:flex; align-items:center; justify-content:space-between; font-size:12px;">
                <span style="color:var(--green); font-weight:600; display:inline-flex; align-items:center; gap:5px;">${WT_IC.check} Filed to INV-26-595</span>
                <button class="wt-btn-blue" id="wt-goto-pay" type="button">Collect Pay →</button>
              </div>
            </div>` : ""}
        </div>
      `;
    }

    return `
      <div class="wt-app-topbar">
        <div class="wt-brand-sm"><span class="wt-av-blue">A</span><span>Invoices</span></div>
        <span class="ca-pill ${state.invPaid ? "green" : "amber"}">${state.invPaid ? "$ Paid" : "Unpaid"}</span>
      </div>
      <div class="wt-scroll-area">
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
          <div class="ca-stage-card" style="min-width:0; padding:9px;"><span class="ca-stage-name">Confirmed</span><span class="ca-stage-num">${state.invPaid ? 1 : 2}</span></div>
          <div class="ca-stage-card" style="min-width:0; padding:9px;"><span class="ca-stage-name">Partial</span><span class="ca-stage-num">1</span></div>
          <div class="ca-stage-card ${state.invPaid ? "active" : ""}" style="min-width:0; padding:9px;"><span class="ca-stage-name">Paid</span><span class="ca-stage-num">${state.invPaid ? 3 : 2}</span></div>
        </div>
        <div class="wt-card ${state.pulseTarget === "admin" ? "wt-pulse" : ""}">
          <div class="wt-item-row" style="background:var(--bg-subtle); font-size:10.5px; color:var(--ink-3); font-weight:600;">
            <span>Invoice #</span><span>Customer</span><span>Total</span><span>Payment</span>
          </div>
          <div class="wt-item-row" style="background:${state.invPaid ? "var(--green-soft)" : "transparent"};">
            <strong style="color:${state.invPaid ? "var(--green)" : "var(--blue)"};">INV-26-595</strong>
            <span>Echo Media</span>
            <strong style="font-variant-numeric:tabular-nums; color:${state.invPaid ? "var(--green)" : "var(--ink)"};">${fmt(total)}</strong>
            <span class="ca-pill ${state.invPaid ? "green" : "amber"}">${state.invPaid ? "Paid" : "Unpaid"}</span>
          </div>
          <div class="wt-item-row" style="opacity:0.65;"><span>INV-26-594</span><span>Bright Light</span><span>$4,850</span><span>Confirmed</span></div>
          <div class="wt-item-row" style="opacity:0.65;"><span>INV-26-593</span><span>Delta Prod.</span><span>$6,400</span><span>Paid</span></div>
        </div>
        <div class="wt-card" style="margin-top:auto;">
          <div class="wt-card-pad" style="font-size:12px; color:var(--ink-2);">
            ${state.invPaid
              ? `<strong style="color:var(--green); display:inline-flex; align-items:center; gap:5px;">${WT_IC.check} ${fmt(total)} synced to Finance Studio</strong> · Floor Mode pull sheet cleared.`
              : "Waiting for client payment on the right tablet."}
          </div>
        </div>
      </div>
    `;
  }

  /* ==================== RIGHT TABLET: EXACT PUBLIC CLIENT PAGE ==================== */
  function renderClientTablet() {
    const items = getItems();
    const total = getOrderTotal();
    const count = getCartCount();

    if (state.step === 0 || state.step === 1) {
      return `
        <div class="wt-app-topbar">
          <div class="wt-brand-sm"><span class="wt-av-amber">A</span><span>A Good Cause</span></div>
          <span class="wt-cart-btn">Cart (${count})</span>
        </div>
        <div class="wt-scroll-area">
          ${state.quoteSubmitted ? `<div class="wt-green-banner ${state.pulseTarget === "client" ? "wt-pulse" : ""}" style="display:flex;align-items:center;gap:6px;">${WT_IC.check} Quote request submitted (${count || items.length} items · Dec 2–4)</div>` : ""}
          <div class="wt-shop-grid-2">
            ${CATALOG.map((item) => {
              const qty = state.cart[item.id];
              return `
                <div class="wt-gear-card">
                  <div class="wt-gear-img">${WT_IC.camera}</div>
                  <div class="wt-gear-body">
                    <div class="wt-gear-title">${item.name}</div>
                    <div><span class="wt-rate-pill">${fmt(item.rate)}/day</span></div>
                    ${qty === 0
                      ? `<button class="wt-add-btn" data-wt-add="${item.id}" type="button">Add to Quote</button>`
                      : `<div class="wt-in-cart-row">
                           <button class="wt-remove-btn" data-wt-rem="${item.id}" type="button">Remove</button>
                           <div class="wt-mini-step">
                             <button data-wt-qty="${item.id}" data-d="-1" type="button">−</button>
                             <span>${qty}</span>
                             <button data-wt-qty="${item.id}" data-d="1" type="button">+</button>
                           </div>
                         </div>`
                    }
                  </div>
                </div>`;
            }).join("")}
          </div>
          <div class="wt-card" style="margin-top:auto;">
            <div class="wt-card-pad" style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <div style="font-size:11.5px;">
                <strong>Maya Lin</strong> · Echo Media
                <div style="color:var(--ink-3); font-size:10.5px;">Dec 2–4 · ${count} item${count === 1 ? "" : "s"}</div>
              </div>
              <button class="wt-add-btn" id="wt-submit-quote" type="button" style="width:auto; padding:7px 12px; display:inline-flex; align-items:center; gap:5px;">
                ${state.quoteSubmitted ? `${WT_IC.check} Sent` : "Submit Quote →"}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.step === 2) {
      return `
        <div class="wt-app-topbar">
          <div class="wt-brand-sm"><span class="wt-av-blue">AG</span><span>A Good Cause</span></div>
          <span class="ca-pill ${state.estAccepted ? "green" : "amber"}">● ${state.estAccepted ? "Accepted" : "Awaiting review"}</span>
        </div>
        <div class="wt-scroll-area">
          ${state.estAccepted ? `<div class="wt-green-banner wt-pulse" style="display:flex;align-items:center;gap:6px;">${WT_IC.check} Estimate accepted. The team has been notified.</div>` : ""}
          <div class="wt-card ${state.pulseTarget === "client" ? "wt-pulse" : ""}">
            <div class="wt-card-pad">
              <div style="font-size:10px; font-weight:700; color:var(--ink-3); letter-spacing:0.06em;">ESTIMATE</div>
              <div style="font-size:19px; font-weight:700;">EST-26-004</div>
              <div style="font-size:11.5px; color:var(--ink-2);">Maya Lin · Autumn Commercial Shoot · Dec 2–4</div>
            </div>
            <div class="wt-sheet-cat">Equipment &amp; Lighting</div>
            ${items.map((it) => `
              <div class="wt-item-row">
                <div><strong>${it.name}</strong><div style="font-size:10.5px; color:var(--ink-3);">${fmt(it.rate)}/day</div></div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <div class="wt-mini-step">
                    <button data-wt-est-qty="${it.id}" data-d="-1" type="button">−</button>
                    <span>${it.qty}</span>
                    <button data-wt-est-qty="${it.id}" data-d="1" type="button">+</button>
                  </div>
                  <strong style="min-width:48px; text-align:right; font-variant-numeric:tabular-nums;">${fmt(it.total)}</strong>
                </div>
              </div>`).join("")}
            <div class="wt-card-pad" style="display:flex; align-items:center; justify-content:space-between; background:var(--bg-subtle); border-top:1px solid var(--line);">
              <strong style="font-size:14.5px; font-variant-numeric:tabular-nums;">${fmt(total)}</strong>
              <button class="wt-btn-green" id="wt-accept-est" type="button">${state.estAccepted ? `${WT_IC.check} Accepted` : "Accept estimate"}</button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.step === 3) {
      return `
        <div class="wt-app-topbar">
          <div class="wt-brand-sm"><span class="wt-av-blue">AG</span><span>Rental Agreement</span></div>
          <span class="ca-pill ${state.docSigned ? "green" : "amber"}">${state.docSigned ? `${WT_IC.check} Signed` : "1 field left"}</span>
        </div>
        <div class="wt-scroll-area">
          <div class="wt-card">
            <div style="background:#111114; color:#fff; padding:12px 14px;">
              <div style="font-size:13px; font-weight:700;">Equipment Rental Agreement — INV-26-595</div>
              <div style="font-size:10.5px; opacity:0.68;">Page 1 of 2 · Email OTP verified for maya@echomedia.co</div>
            </div>
            <div class="wt-card-pad" style="display:flex; flex-direction:column; gap:10px;">
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:11.5px;">
                <div style="padding:7px 9px; border-radius:7px; background:var(--bg-subtle); border:1px solid var(--line);">
                  <div style="font-size:9.5px; color:var(--ink-3); font-weight:700;">FULL NAME</div><strong>Maya Lin</strong>
                </div>
                <div style="padding:7px 9px; border-radius:7px; background:var(--bg-subtle); border:1px solid var(--line);">
                  <div style="font-size:9.5px; color:var(--ink-3); font-weight:700;">COI POLICY</div><strong>ATH-904821 ($1M)</strong>
                </div>
              </div>
              <button class="wt-sign-box ${state.docSigned ? "signed" : ""}" id="wt-sign-doc" type="button">
                <span style="display:inline-flex;align-items:center;gap:6px;">${state.docSigned ? `${WT_IC.check} Signed — Maya Lin (OTP)` : "Click to Sign Rental Agreement"}</span>
                <span style="font-size:11px; opacity:0.8;">${state.docSigned ? "Filed" : "Sign ↓"}</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="wt-app-topbar">
        <div class="wt-brand-sm"><span class="wt-av-blue">AG</span><span>A Good Cause</span></div>
        <span class="ca-pill ${state.invPaid ? "green" : "amber"}">● ${state.invPaid ? "Paid" : "Balance due"}</span>
      </div>
      <div class="wt-scroll-area">
        ${state.invPaid ? `<div class="wt-green-banner wt-pulse" style="display:flex;align-items:center;gap:6px;">${WT_IC.check} Invoice Paid in Full — Thank you for your payment of ${fmt(total)}.</div>` : ""}
        <div class="wt-card">
          <div class="wt-card-pad">
            <div style="font-size:10px; font-weight:700; color:var(--ink-3); letter-spacing:0.06em;">INVOICE</div>
            <div style="font-size:19px; font-weight:700;">INV-26-595</div>
            <div style="font-size:11.5px; color:var(--ink-2);">Maya Lin · Autumn Commercial Shoot</div>
          </div>
          <div class="wt-sheet-cat">Equipment &amp; Lighting</div>
          ${items.map((it) => `
            <div class="wt-item-row">
              <strong>${it.name}</strong>
              <span style="color:var(--ink-3);">×${it.qty}</span>
              <strong style="font-variant-numeric:tabular-nums;">${fmt(it.total)}</strong>
            </div>`).join("")}
          <div class="wt-card-pad" style="display:flex; align-items:center; justify-content:space-between; background:var(--bg-subtle); border-top:1px solid var(--line);">
            <div>
              <div style="font-size:10px; color:var(--ink-3); font-weight:700;">BALANCE DUE</div>
              <strong style="font-size:15px; font-variant-numeric:tabular-nums;">${state.invPaid ? "$0" : fmt(total)}</strong>
            </div>
            ${state.invPaid
              ? `<button class="wt-btn-outline" id="wt-replay-all" type="button">↺ Replay flow</button>`
              : `<button class="wt-btn-blue" id="wt-pay-now" type="button">Pay ${fmt(total)} now</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    if (!adminBody || !clientBody) return;
    adminBody.innerHTML = renderAdminTablet();
    clientBody.innerHTML = renderClientTablet();
    adminUrlEl.textContent = STEP_META[state.step].adminUrl;
    clientUrlEl.textContent = STEP_META[state.step].clientUrl;
    capEl.textContent = STEP_META[state.step].cap;
    stageEl.setAttribute("data-mobile-pane", state.mobilePane);

    toggleBtns.forEach((b) => b.classList.toggle("on", b.getAttribute("data-wt-pane") === state.mobilePane));
    stepBtns.forEach((b, i) => {
      b.classList.toggle("active", i === state.step);
      const bar = b.querySelector(".flow-step-prog");
      if (bar) bar.style.width = i < state.step ? "100%" : i === state.step && !state.autopilot ? "100%" : "0%";
    });
    ctrlBtn.textContent = state.autopilot ? "Take control" : "Resume tour";
  }

  function setStepProgress(pct) {
    const bar = stepBtns[state.step]?.querySelector(".flow-step-prog");
    if (bar) bar.style.width = pct + "%";
  }

  function moveCursorTo(selector, paneHint, onClick) {
    if (!state.autopilot) return;
    if (paneHint && state.mobilePane !== paneHint) {
      state.mobilePane = paneHint;
      render();
    }
    const target = stageEl.querySelector(selector);
    if (!target) return;
    const sr = stageEl.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    if (tr.width === 0 && tr.height === 0) return;
    const x = tr.left - sr.left + tr.width * 0.55;
    const y = tr.top - sr.top + tr.height * 0.55;
    cursorEl.classList.add("visible");
    cursorEl.style.transform = `translate3d(${x.toFixed(0)}px, ${y.toFixed(0)}px, 0)`;
    after(1050, () => {
      cursorEl.classList.add("clicking");
      after(180, () => { if (onClick) onClick(); });
      after(480, () => cursorEl.classList.remove("clicking"));
    });
  }

  function stopAutopilot() {
    state.autopilot = false;
    clearTimers();
    cursorEl.classList.remove("visible", "clicking");
    ctrlBtn.textContent = "Resume tour";
    setStepProgress(100);
  }

  function runAutopilotForStep(stepIdx) {
    clearTimers();
    if (!state.autopilot) return;
    state.step = stepIdx;
    state.pulseTarget = null;

    if (stepIdx === 0) {
      state.cart = { alexa: 0, skypanel: 0, cne35: 0, oconnor: 0 };
      state.quoteSubmitted = false;
      state.converted = false;
      state.estAccepted = false;
      state.docSigned = false;
      state.invPaid = false;
      state.mobilePane = "client";
      render();
      setStepProgress(10);
      after(1100, () => {
        moveCursorTo('[data-wt-add="alexa"]', "client", () => {
          state.cart.alexa = 1;
          render();
          setStepProgress(38);
          after(1200, () => {
            moveCursorTo('[data-wt-add="skypanel"]', "client", () => {
              state.cart.skypanel = 1;
              render();
              setStepProgress(68);
              after(1200, () => {
                moveCursorTo("#wt-submit-quote", "client", () => {
                  state.quoteSubmitted = true;
                  state.pulseTarget = "admin";
                  render();
                  setStepProgress(100);
                  after(1800, () => runAutopilotForStep(1));
                });
              });
            });
          });
        });
      });
    } else if (stepIdx === 1) {
      state.quoteSubmitted = true;
      state.converted = false;
      state.mobilePane = "admin";
      render();
      setStepProgress(25);
      after(1200, () => {
        moveCursorTo("#wt-quick-convert", "admin", () => {
          state.converted = true;
          state.pulseTarget = "client";
          render();
          setStepProgress(100);
          after(1900, () => runAutopilotForStep(2));
        });
      });
    } else if (stepIdx === 2) {
      state.estAccepted = false;
      state.mobilePane = "client";
      if (getCartCount() === 0) state.cart = { alexa: 1, skypanel: 1, cne35: 0, oconnor: 0 };
      render();
      setStepProgress(20);
      after(1200, () => {
        moveCursorTo('[data-wt-est-qty="skypanel"][data-d="1"]', "client", () => {
          state.cart.skypanel = Math.min(5, (state.cart.skypanel || 1) + 1);
          state.pulseTarget = "admin";
          render();
          setStepProgress(60);
          after(1500, () => {
            moveCursorTo("#wt-accept-est", "client", () => {
              state.estAccepted = true;
              state.pulseTarget = "admin";
              render();
              setStepProgress(100);
              after(2000, () => runAutopilotForStep(3));
            });
          });
        });
      });
    } else if (stepIdx === 3) {
      state.docSigned = false;
      state.mobilePane = "client";
      render();
      setStepProgress(25);
      after(1300, () => {
        moveCursorTo("#wt-sign-doc", "client", () => {
          state.docSigned = true;
          state.pulseTarget = "admin";
          render();
          setStepProgress(100);
          after(2100, () => runAutopilotForStep(4));
        });
      });
    } else if (stepIdx === 4) {
      state.invPaid = false;
      state.mobilePane = "client";
      render();
      setStepProgress(25);
      after(1300, () => {
        moveCursorTo("#wt-pay-now", "client", () => {
          state.invPaid = true;
          state.pulseTarget = "admin";
          render();
          setStepProgress(100);
          after(3200, () => runAutopilotForStep(0));
        });
      });
    }
  }

  function init() {
    stageEl = document.getElementById("wt-stage");
    adminBody = document.getElementById("wt-admin-body");
    clientBody = document.getElementById("wt-client-body");
    adminUrlEl = document.getElementById("wt-admin-url");
    clientUrlEl = document.getElementById("wt-client-url");
    cursorEl = document.getElementById("wt-cursor");
    capEl = document.getElementById("flow-caption");
    ctrlBtn = document.getElementById("flow-play-btn");
    stepBtns = Array.from(document.querySelectorAll("[data-flow-step]"));
    toggleBtns = Array.from(document.querySelectorAll("[data-wt-pane]"));
    if (!stageEl || !adminBody || !clientBody) return;

    stageEl.addEventListener("pointerdown", () => {
      if (state.autopilot) stopAutopilot();
    }, true);

    toggleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mobilePane = btn.getAttribute("data-wt-pane");
        render();
      });
    });

    stageEl.addEventListener("click", (e) => {
      state.pulseTarget = null;
      const addBtn = e.target.closest("[data-wt-add]");
      if (addBtn) { state.cart[addBtn.getAttribute("data-wt-add")] = 1; render(); return; }
      const remBtn = e.target.closest("[data-wt-rem]");
      if (remBtn) { state.cart[remBtn.getAttribute("data-wt-rem")] = 0; render(); return; }
      const qtyBtn = e.target.closest("[data-wt-qty]");
      if (qtyBtn) {
        const id = qtyBtn.getAttribute("data-wt-qty");
        state.cart[id] = Math.max(0, Math.min(9, (state.cart[id] || 0) + Number(qtyBtn.getAttribute("data-d"))));
        render();
        return;
      }
      if (e.target.closest("#wt-submit-quote")) {
        if (getCartCount() === 0) state.cart = { alexa: 1, skypanel: 1, cne35: 0, oconnor: 0 };
        state.quoteSubmitted = true; state.pulseTarget = "admin"; state.step = 1; render(); return;
      }
      if (e.target.closest("#wt-quick-convert")) {
        state.converted = true; state.pulseTarget = "client"; state.step = 2; render(); return;
      }
      const estQtyBtn = e.target.closest("[data-wt-est-qty]");
      if (estQtyBtn) {
        const id = estQtyBtn.getAttribute("data-wt-est-qty");
        if (getCartCount() === 0) state.cart = { alexa: 1, skypanel: 1, cne35: 0, oconnor: 0 };
        state.cart[id] = Math.max(1, Math.min(9, (state.cart[id] || 1) + Number(estQtyBtn.getAttribute("data-d"))));
        state.pulseTarget = "admin"; render(); return;
      }
      if (e.target.closest("#wt-accept-est")) { state.estAccepted = true; state.pulseTarget = "admin"; render(); return; }
      if (e.target.closest("#wt-goto-docs")) { state.step = 3; render(); return; }
      if (e.target.closest("#wt-sign-doc")) { state.docSigned = true; state.pulseTarget = "admin"; render(); return; }
      if (e.target.closest("#wt-goto-pay")) { state.step = 4; render(); return; }
      if (e.target.closest("#wt-pay-now")) { state.invPaid = true; state.pulseTarget = "admin"; render(); return; }
      if (e.target.closest("#wt-replay-all")) { state.autopilot = true; runAutopilotForStep(0); }
    });

    stepBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAutopilot();
        state.step = Number(btn.getAttribute("data-flow-step"));
        if (state.step >= 1) state.quoteSubmitted = true;
        if (state.step >= 2) state.converted = true;
        if (state.step > 0 && getCartCount() === 0) state.cart = { alexa: 1, skypanel: 1, cne35: 0, oconnor: 0 };
        render();
      });
    });

    ctrlBtn.addEventListener("click", () => {
      if (state.autopilot) stopAutopilot();
      else { state.autopilot = true; runAutopilotForStep(state.step); }
    });

    render();
    let started = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !started && state.autopilot) {
          started = true;
          runAutopilotForStep(0);
        }
      });
    }, { threshold: 0.2 });
    io.observe(stageEl);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
