/* ==========================================================================
   Crate Main Interactive App Window — Pixel-Accurate, Zero Emojis, 100% Mock Data
   - Exact Crate Dual-Panel Invoice Preview + Activity Sidebar (slide-in UX)
   - Pixel-Perfect Edit Invoice (Tabs, Prep Strip, Nested Category Accordions,
     Quick Add Pill adding 2 items live, Sticky Bottom Action Bar)
   - Exact Equipment Item History Drawer (slide-in UX, Area/Bar Charts, Units)
   ========================================================================== */
(function () {
  function svg(paths, cls = "") {
    return `<span class="ca-ic ${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg></span>`;
  }

  const IC = {
    file: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>'),
    send: svg('<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'),
    check: svg('<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>'),
    checkPlain: svg('<path d="M20 6 9 17l-5-5"/>', "sm"),
    dollar: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5a2.5 2.5 0 0 0-5 0c0 2 5 1.5 5 3.5a2.5 2.5 0 0 1-5 0"/>'),
    alert: svg('<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>'),
    swap: svg('<path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>'),
    xcirc: svg('<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    scan: svg('<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>'),
    sparkles: svg('<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>'),
    clipboard: svg('<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>'),
    box: svg('<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>'),
    card: svg('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>'),
    history: svg('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>'),
    shield: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v4M12 16h.01"/>'),
    note: svg('<path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    hardhat: svg('<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2Z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v3"/>'),
    eye: svg('<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>', "sm"),
    pencil: svg('<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>', "sm"),
    x: svg('<path d="M18 6 6 18M6 6l12 12"/>', "sm"),
    link: svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
    mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
    download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
    save: svg('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>'),
    camera: svg('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>'),
    monitor: svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    search: svg('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', "sm"),
    filter: svg('<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>', "sm"),
    columns: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18"/>', "sm"),
    chevDown: svg('<path d="m6 9 6 6 6-6"/>', "sm"),
    chevRight: svg('<path d="m9 18 6-6-6-6"/>', "sm"),
    arrowLeft: svg('<path d="m12 19-7-7 7-7M19 12H5"/>'),
    bank: svg('<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>'),
    trendUp: svg('<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>'),
    trendDown: svg('<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>'),
    refresh: svg('<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>', "sm"),
    cart: svg('<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>', "sm"),
    puzzle: svg('<path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.5 2.5 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/>', "sm"),
    calendar: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', "sm"),
    checkSq: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m9 12 2 2 4-4"/>', "sm"),
    wallet: svg('<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>'),
    triangleAlert: svg('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>'),
    chevUpDown: svg('<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>', "sm"),
    collapse: svg('<path d="m7 20 5-5 5 5M7 4l5 5 5-5"/>', "sm"),
    list: svg('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', "sm"),
    arrowDownLeft: svg('<path d="M17 7 7 17M17 17H7V7"/>'),
    arrowUpRight: svg('<path d="M7 17 17 7M7 7h10v10"/>'),
  };

  /* 100% Fictional Mock Data — Zero real clients, jobs, or vendors */
  const INVOICES = [
    { stage: "paid", type: "Equipment", num: "INV-26-760", tag: "EQ", cust: "Echo Media Group", job: "Neon Nights", items: 19, pickup: "2026-11-19", paidDate: "2026-11-23", total: "$3,432.67", ring: "green", ic: IC.dollar, col: "var(--green)" },
    { stage: "confirmed", type: "Equipment", num: "INV-26-595", tag: "EQ", cust: "Bright Light Studios", job: "Burbank Stage B", items: 4, pickup: "2026-12-02", paidDate: "—", total: "$2,200.00", ring: "blue", ic: IC.check, col: "var(--blue)" },
    { stage: "confirmed", type: "Equipment", num: "INV-26-594", tag: "EQ", cust: "Northstar Pictures", job: "Desert Mirage", items: 6, pickup: "2026-11-28", paidDate: "—", total: "$4,850.00", ring: "blue", ic: IC.check, col: "var(--blue)" },
    { stage: "paid", type: "ShareGrid", num: "SG-9104", tag: "SG", cust: "CineCraft Pictures", job: "ShareGrid Order", items: 2, pickup: "2026-11-20", paidDate: "2026-11-20", total: "$3,625.00", ring: "green", ic: IC.dollar, col: "var(--green)" },
    { stage: "partial", type: "Job", num: "INV-26-592", tag: "JOB", cust: "Delta Productions", job: "Coastal Spec Spot", items: 9, pickup: "2026-11-18", paidDate: "—", total: "$8,450.00", ring: "amber", ic: IC.dollar, col: "var(--ink)" },
    { stage: "sent", type: "Standard", num: "INV-26-591", tag: "STD", cust: "Silverlake Cinema Co.", job: "Studio Lot Prep", items: 3, pickup: "2026-12-06", paidDate: "—", total: "$3,088.36", ring: "sky", ic: IC.send, col: "var(--ink)" },
    { stage: "attention", type: "L&D", num: "INV-26-590", tag: "L&D", cust: "Foxtrot Creative", job: "Missing Matte Box", items: 1, pickup: "2026-11-12", paidDate: "—", total: "$480.00", ring: "red", ic: IC.alert, col: "var(--red)" },
  ];

  const ESTIMATES = [
    { stage: "sent", type: "Equipment", num: "EST-26-120", cust: "Echo Media Group", job: "Neon Nights", items: 3, date: "2026-12-02", total: "$2,200", ring: "sky", ic: IC.send },
    { stage: "draft", type: "Equipment", num: "EST-26-119", cust: "Bright Light Studios", job: "Burbank Stage B", items: 4, date: "2026-12-05", total: "$5,800", ring: "gray", ic: IC.file },
    { stage: "sent", type: "Job", num: "EST-26-118", cust: "Northstar Pictures", job: "Desert Mirage", items: 2, date: "2026-12-08", total: "$7,200", ring: "sky", ic: IC.send },
    { stage: "converted", type: "Equipment", num: "EST-26-117", cust: "Delta Productions", job: "Coastal Spec Spot", items: 5, date: "2026-11-24", total: "$6,400", ring: "green", ic: IC.swap },
  ];

  const EQUIPMENT = [
    { id: "smallhd", name: 'SmallHD Cine 7 On-Board 7" Monitor', tab: "Items", qty: 3, rate: "50", rentals: 38, last: "$50", val: "$2,500", rev: "$2,789.55", util: "14%", gold: true, pills: [["Available", "green"]] },
    { id: "alexa", name: "ARRI ALEXA Mini LF Kit (32395)", tab: "Items", qty: 2, rate: "1500", rentals: 14, last: "$1,440", val: "$68,000", rev: "$24,800.00", util: "31%", pills: [["1/2 Available", "amber"], ["1/2 Out", "blue"]] },
    { id: "aputure", name: "Aputure 600d Pro", tab: "Items", qty: 3, rate: "200", rentals: 18, last: "$200", val: "$5,700", rev: "$4,120.00", util: "22%", pills: [["2/3 Available", "amber"], ["1/3 L&D (Fix)", "purple"]] },
    { id: "skypanel", name: "ARRI SkyPanel S60-C", tab: "Items", qty: 4, rate: "350", rentals: 22, last: "$350", val: "$18,400", rev: "$9,450.00", util: "26%", pills: [["Available", "green"]] },
    { id: "dolly", name: "Dana Dolly Production Kit", tab: "Kits", qty: 2, rate: "175", rentals: 11, last: "$175", val: "$2,900", rev: "$2,450.00", util: "19%", pills: [["Available", "green"]] },
    { id: "cooke", name: "Cooke S4/i 5-Lens Kit", tab: "Kits", qty: 1, rate: "650", rentals: 8, last: "$650", val: "$45,000", rev: "$11,700.00", util: "18%", pills: [["Available", "green"]] },
  ];

  const QUICK_ADD_CATALOG = [
    { id: "laowa28", name: "Laowa Ranger Zoom 28-75mm T2.9 [PL/EF]", dept: "LENSES", cat: "Cinema Lenses", rate: 89, days: 3, qty: 1, net: "$162.76" },
    { id: "coreswx", name: "Core SWX Hypercore 9 Mini 150Wh Gold Mount Battery", dept: "SUPPORT", cat: "Batteries", rate: 12, days: 3, qty: 6, net: "$131.67" },
    { id: "smallhd7", name: 'SmallHD Cine 7 On-Board 7" Monitor', dept: "SUPPORT", cat: "Monitors", rate: 50, days: 3, qty: 1, net: "$91.44" },
  ];

  const PEOPLE = [
    { name: "Echo Media Group", role: "Customers", tags: ["CUSTOMER"], email: "maya@echomedia.co", last: "Today", owes: "$2,200", days: "", ring: "amber", ic: IC.dollar },
    { name: "Bright Light Studios", role: "Consigners", tags: ["CUSTOMER", "CONSIGNER"], email: "ops@brightlight.co", last: "Nov 28", owes: "$475", days: "", ring: "amber", ic: IC.dollar },
    { name: "Delta Productions", role: "Customers", tags: ["CUSTOMER"], email: "ap@deltaproductions.co", last: "Nov 24", owes: "$5,800", days: "175 days", ring: "red", ic: IC.alert },
    { name: "Jordan Reyes", role: "Contractors", tags: ["CONTRACTOR"], email: "jordan@reyesdp.co", last: "Nov 22", owes: "—", days: "", ring: "gray", ic: IC.check },
    { name: "CineCraft Pictures", role: "Customers", tags: ["CUSTOMER"], email: "bookings@cinecraft.co", last: "Nov 20", owes: "—", days: "", ring: "gray", ic: IC.check },
    { name: "Pacific Camera Service", role: "Vendors", tags: ["VENDOR"], email: "service@pacificcam.co", last: "Nov 15", owes: "—", days: "", ring: "gray", ic: IC.check },
  ];

  const DOCS = [
    { title: "Rental Agreement & COI — INV-26-760", name: "Maya Lin", email: "maya@echomedia.co", job: "Neon Nights", people: "Echo Media Group", status: "signed", lbl: "Signed", cls: "green", dot: false },
    { title: "Equipment Release — INV-26-595", name: "Sam Patel", email: "sam@brightlight.co", job: "Burbank Stage B", people: "Bright Light Studios", status: "awaiting", lbl: "Sent", cls: "blue", dot: true },
    { title: "Crew W9 Onboarding — Jordan Reyes", name: "Jordan Reyes", email: "jordan@reyesdp.co", job: "—", people: "Jordan Reyes", status: "awaiting", lbl: "Viewed", cls: "amber", dot: false },
    { title: "Consignment Agreement — VENICE 2", name: "Alex Rivera", email: "alex@brightlight.co", job: "—", people: "Bright Light Studios", status: "signed", lbl: "Signed", cls: "green", dot: false },
  ];

  const WH_JOBS = [
    { id: "INV-26-760 · Echo Media Group", dates: "Dec 2 — Dec 4 · 3 items", step: 1 },
    { id: "INV-26-595 · Bright Light Studios", dates: "Nov 28 — Nov 30 · 4 items", step: 2 },
    { id: "INV-26-594 · Northstar Pictures", dates: "Nov 24 — Nov 26 · 6 items", step: 3 },
  ];

  const DEFAULT_EXTRA_LINES = [
    { id: "laowa75", name: "Laowa Ranger Zoom 75-180mm T2.9 [PL/EF]", dept: "LENSES", cat: "Cinema Lenses", rate: 89, days: 3, qty: 1, net: "$162.76" },
  ];

  const ROUTES = {
    invoices: "app.trycrate.co/invoices",
    estimates: "app.trycrate.co/estimates",
    warehouse: "app.trycrate.co/warehouse",
    equipment: "app.trycrate.co/equipment",
    documents: "app.trycrate.co/documents",
    people: "app.trycrate.co/people",
    finance: "app.trycrate.co/finance",
  };

  const state = {
    view: "invoices",
    invStage: "all",
    invType: "All",
    previewInv: null,
    editingInv: false,
    qpOpen: false,
    qpPicked: [],
    extraLines: [...DEFAULT_EXTRA_LINES],
    estStage: "all",
    estType: "All",
    eqTab: "Items",
    eqHistoryItem: null,
    peopleTab: "All",
    docFilter: "all",
    finTab: "Dashboard",
    autopilot: true,
  };

  let stageEl, mainEl, cursorEl, urlEl, ctrlBtn;
  let timers = [];

  function clearTimers() { timers.forEach((id) => clearTimeout(id)); timers = []; }
  function after(ms, fn) {
    const id = setTimeout(() => { if (state.autopilot) fn(); }, ms);
    timers.push(id);
  }

  function renderInvoices() {
    const rows = INVOICES.filter((r) =>
      (state.invStage === "all" || r.stage === state.invStage) &&
      (state.invType === "All" || r.type === state.invType)
    );
    const stages = [
      { id: "draft", lbl: "Draft", num: 1, ic: IC.file, col: "var(--ink-3)" },
      { id: "sent", lbl: "Sent", num: 1, ic: IC.send, col: "#38bdf8" },
      { id: "confirmed", lbl: "Confirmed", num: 2, ic: IC.check, col: "var(--blue)" },
      { id: "partial", lbl: "Partially Paid", num: 1, ic: IC.dollar, col: "var(--amber)" },
      { id: "paid", lbl: "Paid", num: 2, ic: IC.dollar, col: "var(--green)" },
    ];
    return `
      <div class="ca-head">
        <div><h3>Invoices</h3><p>Manage rental invoices for customers</p></div>
        <div class="ca-head-actions">
          <button class="ca-btn-ghost" data-ca-view="estimates" type="button">${IC.sparkles} New from List</button>
          <button class="ca-btn-split" data-ca-edit-inv="1" type="button"><span>${IC.plus} New Equipment invoice</span><span class="ca-split-chev">${IC.chevDown}</span></button>
        </div>
      </div>
      <div class="ca-seg-bar">
        ${["All", "Equipment", "Standard", "Job", "L&D", "ShareGrid"].map((t) =>
          `<button class="ca-seg-btn ${state.invType === t ? "on" : ""}" data-ca-invtype="${t}" type="button">${t}</button>`
        ).join("")}
      </div>
      <div class="ca-stage-lbl">Invoice Stages (click to isolate)</div>
      <div class="ca-stage-row">
        ${stages.map((s, idx) => `
          <button class="ca-stage-card ${state.invStage === s.id ? "active" : ""}" data-ca-invstage="${s.id}" type="button">
            <span class="ca-stage-ic" style="color:${s.col};">${s.ic}</span>
            <span class="ca-stage-name">${s.lbl}</span>
            <span class="ca-stage-num">${s.num}</span>
          </button>
          ${idx < stages.length - 1 ? '<span class="ca-stage-arrow">→</span>' : ""}
        `).join("")}
        <span class="ca-stage-div"></span>
        <button class="ca-stage-card ${state.invStage === "attention" ? "active" : ""}" data-ca-invstage="attention" type="button">
          <span class="ca-stage-ic" style="color:var(--red);">${IC.alert}</span>
          <span class="ca-stage-name">Needs attention</span>
          <span class="ca-stage-num">1</span>
        </button>
      </div>
      <div class="ca-toolbar">
        <div class="ca-toolbar-left">
          <span class="ca-search-input">${IC.search} Search invoices…</span>
          <span class="ca-btn-ghost">${IC.filter} Filters</span>
          <span class="ca-fpill">Draft</span>
          <span class="ca-fpill">Sent</span>
          <span class="ca-fpill">Confirmed</span>
          <span class="ca-fpill-div"></span>
          <span class="ca-fpill">Unpaid</span>
          <span class="ca-fpill">Paid</span>
        </div>
        <span class="ca-btn-ghost">${IC.columns} Columns</span>
      </div>
      <div class="ca-table-wrap">
        <table class="ca-table">
          <thead><tr><th>Stage</th><th>Invoice #</th><th>Customer</th><th>Job</th><th>Items</th><th>Pickup Date</th><th>Payment Date</th><th style="text-align:right;">Total</th></tr></thead>
          <tbody>
            ${rows.map((r) => `
              <tr data-ca-open-inv="${r.num}" style="cursor:pointer;">
                <td><span class="ca-ring ${r.ring}">${r.ic}</span></td>
                <td><strong style="color:${r.col}; font-variant-numeric:tabular-nums;">${r.num}</strong><span class="ca-tag">${r.tag}</span></td>
                <td>${r.cust}</td>
                <td style="color:var(--ink-2);">${r.job}</td>
                <td style="font-variant-numeric:tabular-nums;">${r.items}</td>
                <td style="color:var(--ink-2); font-variant-numeric:tabular-nums;">${r.pickup}</td>
                <td style="color:var(--ink-3); font-variant-numeric:tabular-nums;">${r.paidDate}</td>
                <td style="text-align:right; font-weight:700; color:${r.col}; font-variant-numeric:tabular-nums;">${r.total}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderEstimates() {
    const rows = ESTIMATES.filter((r) =>
      (state.estStage === "all" || r.stage === state.estStage) &&
      (state.estType === "All" || r.type === state.estType)
    );
    return `
      <div class="ca-head">
        <div><h3>Estimates</h3><p>Create and track project estimates</p></div>
        <div class="ca-head-actions">
          <span class="ca-btn-ghost">${IC.sparkles} New from List</span>
          <span class="ca-btn-split"><span>${IC.plus} New Equipment Estimate</span><span class="ca-split-chev">${IC.chevDown}</span></span>
        </div>
      </div>
      <div class="ca-seg-bar">
        ${["All", "Equipment", "Standard", "Job"].map((t) =>
          `<button class="ca-seg-btn ${state.estType === t ? "on" : ""}" data-ca-esttype="${t}" type="button">${t}</button>`
        ).join("")}
      </div>
      <div class="ca-stage-lbl">Estimate Stages (click to isolate)</div>
      <div class="ca-stage-row">
        ${[
          { id: "draft", lbl: "Draft", num: 1, ic: IC.file, col: "var(--ink-3)" },
          { id: "sent", lbl: "Sent", num: 2, ic: IC.send, col: "#38bdf8" },
          { id: "converted", lbl: "Converted", num: 1, ic: IC.swap, col: "var(--green)" },
        ].map((s, idx) => `
          <button class="ca-stage-card ${state.estStage === s.id ? "active" : ""}" data-ca-eststage="${s.id}" type="button">
            <span class="ca-stage-ic" style="color:${s.col};">${s.ic}</span>
            <span class="ca-stage-name">${s.lbl}</span>
            <span class="ca-stage-num">${s.num}</span>
          </button>
          ${idx < 2 ? '<span class="ca-stage-arrow">→</span>' : ""}
        `).join("")}
      </div>
      <div class="ca-toolbar">
        <div class="ca-toolbar-left">
          <span class="ca-search-input">${IC.search} Search estimates…</span>
          <span class="ca-btn-ghost">${IC.filter} Filters <span style="background:var(--blue); color:#fff; border-radius:99px; padding:0 5px; font-size:10px;">1</span></span>
          <span class="ca-fpill">Draft</span>
          <span class="ca-fpill">Confirmed</span>
          <span class="ca-fpill excluded">Converted</span>
          <span class="ca-fpill">Abandoned</span>
        </div>
        <span class="ca-btn-ghost">${IC.columns} Columns</span>
      </div>
      <div class="ca-table-wrap">
        <table class="ca-table">
          <thead><tr><th>Stage</th><th>Estimate #</th><th>Customer</th><th>Job</th><th>Items</th><th>Pickup Date</th><th style="text-align:right;">Total</th></tr></thead>
          <tbody>
            ${rows.map((r) => `
              <tr>
                <td><span class="ca-ring ${r.ring}">${r.ic}</span></td>
                <td><strong style="font-variant-numeric:tabular-nums;">${r.num}</strong><span class="ca-tag">EQ</span></td>
                <td>${r.cust}</td>
                <td style="color:var(--ink-2);">${r.job}</td>
                <td>${r.items}</td>
                <td style="color:var(--ink-2); font-variant-numeric:tabular-nums;">${r.date}</td>
                <td style="text-align:right; font-weight:700; font-variant-numeric:tabular-nums;">${r.total}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderWarehouse() {
    const labels = ["Pulling", "Packed", "Returned"];
    return `
      <div class="ca-wh-header">
        <div style="display:flex; align-items:center; gap:9px;">
          <span style="width:26px; height:26px; border-radius:8px; background:var(--blue); color:#fff; display:grid; place-items:center; font-size:12px; font-weight:700;">A</span>
          <strong style="font-size:15px;">Warehouse</strong>
          <span style="font-size:12.5px; color:var(--ink-3);">· a-good-cause</span>
        </div>
        <span style="font-size:12px; color:var(--ink-3);">Floor Mode · Live</span>
      </div>
      <div class="ca-wh-wrap">
        <button class="ca-scan-btn" id="ca-wh-scan" type="button">${IC.scan} Scan anything</button>
        <div class="ca-search-input" style="width:100%;">${IC.search} Search jobs…</div>
        <div class="ca-seg-bar" style="margin-bottom:2px;">
          <button class="ca-seg-btn on" type="button">All</button>
          <button class="ca-seg-btn" type="button">Upcoming</button>
          <button class="ca-seg-btn" type="button">Active</button>
          <button class="ca-seg-btn" type="button">Returning</button>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:600; color:var(--ink-3); padding:2px 2px;">
          <span>TODAY · NEEDS WORK</span><span>${WH_JOBS.length} jobs</span>
        </div>
        ${WH_JOBS.map((j, i) => `
          <div class="ca-wh-card" data-ca-wh="${i}">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div>
                <div style="font-size:13.5px; font-weight:700;">${j.id}</div>
                <div style="font-size:12px; color:var(--ink-3); margin-top:2px;">${j.dates}</div>
              </div>
              <span style="color:var(--ink-3);">${IC.chevRight}</span>
            </div>
            <div class="ca-wh-bars">
              <span class="${j.step >= 1 ? "done" : ""}"></span>
              <span class="${j.step >= 2 ? "done" : ""}"></span>
              <span class="${j.step >= 3 ? "done" : ""}"></span>
            </div>
            <div style="text-align:right; font-size:11px; color:var(--ink-3); margin-top:4px; font-weight:500;">${labels[j.step - 1]}</div>
          </div>`).join("")}
      </div>
    `;
  }

  function renderEquipment() {
    const rows = state.eqTab === "Items"
      ? EQUIPMENT.filter((e) => e.tab === "Items")
      : state.eqTab === "Kits"
      ? EQUIPMENT.filter((e) => e.tab === "Kits")
      : EQUIPMENT;
    return `
      <div class="ca-head">
        <div><h3>Equipment</h3><p>Track, price and organize your rental gear</p></div>
        <div class="ca-head-actions">
          <span class="ca-btn-ghost">Performance</span>
          <span class="ca-btn-ghost">Bundle Creator</span>
          <span class="ca-btn-ghost">Tags</span>
          <span class="ca-btn-ghost">${IC.calendar} Gear Holds</span>
          <span class="ca-btn-split"><span>${IC.plus} Add Item</span><span class="ca-split-chev">${IC.chevDown}</span></span>
        </div>
      </div>
      <div class="ca-seg-bar">
        <button class="ca-seg-btn ${state.eqTab === "Kits" ? "on" : ""}" data-ca-eqtab="Kits" type="button"><span style="color:var(--green);">${IC.link}</span> Kits <span class="ca-seg-count">2</span></button>
        <button class="ca-seg-btn ${state.eqTab === "Items" ? "on" : ""}" data-ca-eqtab="Items" type="button">Items <span class="ca-seg-count">42</span></button>
        <button class="ca-seg-btn ${state.eqTab === "Sub" ? "on" : ""}" data-ca-eqtab="Sub" type="button"><span style="color:var(--blue);">${IC.puzzle}</span> Sub-Items <span class="ca-seg-count">0</span></button>
        <button class="ca-seg-btn ${state.eqTab === "Catalog" ? "on" : ""}" data-ca-eqtab="Catalog" type="button"><span style="color:#9333ea;">${IC.cart}</span> Catalog <span class="ca-seg-count">3</span></button>
      </div>
      <div class="ca-search-input" style="width:100%; margin-bottom:10px;">${IC.search} Search equipment or category…</div>
      <div class="ca-toolbar">
        <div class="ca-toolbar-left">
          <span class="ca-btn-ghost">${IC.chevUpDown} Expand Sub-items</span>
          <span class="ca-btn-ghost">${IC.filter} Filters ${IC.chevDown}</span>
          <span class="ca-btn-ghost">Status ${IC.chevDown}</span>
          <span class="ca-btn-ghost">Ownership ${IC.chevDown}</span>
        </div>
        <div class="ca-toolbar-left">
          <span class="ca-btn-ghost">${IC.checkSq} Select</span>
          <span class="ca-btn-ghost">${IC.columns} Columns</span>
          <span class="ca-btn-ghost">.CSV</span>
        </div>
      </div>
      <div class="ca-table-wrap">
        <table class="ca-table">
          <thead><tr><th>Item Name</th><th>Qty</th><th>Rate</th><th>Rentals</th><th>Last Rate</th><th>Status</th><th></th></tr></thead>
          <tbody>
            ${rows.map((r) => `
              <tr data-ca-eq-open="${r.id}" style="cursor:pointer;">
                <td><span class="ca-gear-thumb ${r.gold ? "gold" : ""}">${r.gold ? IC.monitor : IC.camera}</span><strong>${r.name}</strong></td>
                <td style="font-variant-numeric:tabular-nums;">${r.qty}</td>
                <td style="font-variant-numeric:tabular-nums;">${r.rate}</td>
                <td style="color:var(--ink-2); font-variant-numeric:tabular-nums;">${r.rentals}</td>
                <td style="color:var(--blue); font-weight:600; font-variant-numeric:tabular-nums;">${r.last}</td>
                <td><div style="display:flex; flex-direction:column; align-items:flex-start; gap:3px;">${r.pills.map(([txt, cls]) => `<span class="ca-pill ${cls}">${txt}</span>`).join("")}</div></td>
                <td style="color:var(--ink-3);">···</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderDocuments() {
    const rows = DOCS.filter((d) => state.docFilter === "all" || d.status === state.docFilter);
    return `
      <div class="ca-head">
        <div><h3>Documents</h3><p>Send, track, and manage documents for e-signature</p></div>
        <div class="ca-head-actions">
          <span class="ca-btn-ghost">Manage Templates</span>
          <span class="ca-btn-split"><span>${IC.send} Send Document</span></span>
        </div>
      </div>
      <div class="ca-stage-row">
        <button class="ca-stage-card ${state.docFilter === "awaiting" ? "active" : ""}" data-ca-doc="awaiting" type="button" style="min-width:112px;">
          <span class="ca-stage-ic" style="color:var(--ink-2);">${IC.send}</span>
          <span class="ca-stage-name">Awaiting</span>
          <span class="ca-stage-num">2</span>
        </button>
        <span class="ca-stage-arrow">→</span>
        <button class="ca-stage-card ${state.docFilter === "signed" ? "active" : ""}" data-ca-doc="signed" type="button" style="min-width:112px;">
          <span class="ca-stage-ic" style="color:var(--ink-2);">${IC.check}</span>
          <span class="ca-stage-name">Signed</span>
          <span class="ca-stage-num">2</span>
        </button>
        <span class="ca-stage-div"></span>
        <button class="ca-stage-card" data-ca-doc="all" type="button" style="min-width:112px;">
          <span class="ca-stage-ic" style="color:var(--ink-3);">${IC.xcirc}</span>
          <span class="ca-stage-name">Voided</span>
          <span class="ca-stage-num">0</span>
        </button>
        <button class="ca-stage-card" data-ca-doc="all" type="button" style="min-width:112px;">
          <span class="ca-stage-ic" style="color:var(--ink-3);">${IC.clock}</span>
          <span class="ca-stage-name">Expired</span>
          <span class="ca-stage-num">0</span>
        </button>
      </div>
      <div class="ca-toolbar">
        <span class="ca-search-input" style="min-width:240px;">${IC.search} Search documents…</span>
        <span class="ca-btn-ghost">${IC.checkSq} Select</span>
      </div>
      <div class="ca-table-wrap">
        <table class="ca-table">
          <thead><tr><th>Title</th><th>Recipient</th><th>Linked (Jobs)</th><th>Linked (People)</th><th>Status</th></tr></thead>
          <tbody>
            ${rows.map((d) => `
              <tr>
                <td><strong style="color:var(--blue);">${d.title}</strong>${d.dot ? '<span class="ca-red-dot"></span>' : ""}</td>
                <td><div style="font-weight:600;">${d.name}</div><div style="font-size:11px; color:var(--ink-3);">${d.email}</div></td>
                <td style="color:${d.job === "—" ? "var(--ink-3)" : "var(--blue)"};">${d.job}</td>
                <td style="color:var(--ink-2);">${d.people}</td>
                <td><span class="ca-pill ${d.cls}">${d.lbl}</span></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderPeople() {
    const rows = PEOPLE.filter((p) => state.peopleTab === "All" || p.role === state.peopleTab);
    return `
      <div class="ca-head">
        <div><h3>People</h3><p>Customers, contractors, consigners and vendors in one place</p></div>
        <span class="ca-btn-split"><span>${IC.plus} Add</span><span class="ca-split-chev">${IC.chevDown}</span></span>
      </div>
      <div class="ca-seg-bar">
        ${["All", "Customers", "Contractors", "Consigners", "Vendors"].map((t) =>
          `<button class="ca-seg-btn ${state.peopleTab === t ? "on" : ""}" data-ca-ptab="${t}" type="button">${t}</button>`
        ).join("")}
      </div>
      <div class="ca-stage-lbl">Stages (click to isolate)</div>
      <div class="ca-people-top">
        <div style="display:flex; gap:10px;">
          <div class="ca-stage-card"><span class="ca-stage-ic" style="color:var(--green);">${IC.arrowDownLeft}</span><span class="ca-stage-name">Owes you</span><span class="ca-stage-num">3</span></div>
          <div class="ca-stage-card"><span class="ca-stage-ic" style="color:var(--amber);">${IC.arrowUpRight}</span><span class="ca-stage-name">You owe</span><span class="ca-stage-num">1</span></div>
          <div class="ca-stage-card"><span class="ca-stage-ic" style="color:var(--red);">${IC.alert}</span><span class="ca-stage-name">Over 60 days</span><span class="ca-stage-num">1</span></div>
        </div>
        <div class="ca-balance-card">
          <div class="ca-balance-nums">
            <div><span>THEY OWE YOU</span><strong style="color:var(--green); font-size:17px;">$15,075</strong></div>
            <div style="text-align:center;"><span>NET</span><strong style="color:var(--green); font-size:16px;">+$14,211</strong></div>
            <div style="text-align:right;"><span>YOU OWE THEM</span><strong style="color:var(--amber); font-size:17px;">$864</strong></div>
          </div>
          <div class="ca-balance-bar"><i></i></div>
        </div>
      </div>
      <div class="ca-toolbar">
        <div class="ca-toolbar-left">
          <span class="ca-search-input">${IC.search} Find anyone…</span>
          <span class="ca-fpill">Has balance</span>
          <span class="ca-fpill">Oldest first</span>
        </div>
        <div class="ca-toolbar-left">
          <span class="ca-btn-ghost">${IC.columns} Columns</span>
          <span class="ca-btn-ghost">${IC.clock} Timeline</span>
        </div>
      </div>
      <div class="ca-table-wrap">
        <table class="ca-table">
          <thead><tr><th>Status</th><th>Name</th><th>Type</th><th>Contact</th><th>Last activity</th><th style="text-align:right;">Owes you</th></tr></thead>
          <tbody>
            ${rows.map((p) => `
              <tr>
                <td><span class="ca-ring ${p.ring}">${p.ic}</span></td>
                <td><strong>${p.name}</strong></td>
                <td>${p.tags.map((t) => `<span class="ca-tag" style="margin-left:0; margin-right:4px;">${t}</span>`).join("")}</td>
                <td style="color:var(--ink-2);">${p.email}</td>
                <td style="color:var(--ink-2);">${p.last}</td>
                <td style="text-align:right; font-variant-numeric:tabular-nums;">
                  <div style="font-weight:700;">${p.owes}</div>
                  ${p.days ? `<div style="font-size:10.5px; color:var(--red);">${p.days}</div>` : ""}
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderFinance() {
    return `
      <div class="ca-fin-nav">
        ${["Dashboard", "Transactions"].map((t) =>
          `<button class="ca-fin-tab ${state.finTab === t ? "on" : ""}" data-ca-fin="${t}" type="button">${t}</button>`
        ).join("")}
        <span class="ca-fin-tab">Rules</span>
        <span class="ca-fin-tab">Chart of Accounts</span>
        <span class="ca-fin-tab">Cash Flow</span>
        <span class="ca-fin-tab">Studio*</span>
        <span class="ca-fin-tab">Reports</span>
      </div>
      <div class="ca-head" style="margin-bottom:10px;">
        <div>
          <h3>Finance</h3>
          <p>Balances, cash flow and what's owed across your accounts</p>
          <span class="ca-btn-ghost" style="margin-top:8px; padding:4px 10px; font-size:11.5px;">Last 6 Months ${IC.chevDown}</span>
        </div>
        <div class="ca-head-actions">
          <span class="ca-btn-ghost">${IC.refresh} Sync</span>
          <span class="ca-btn-ghost">${IC.bank} Connect Bank</span>
        </div>
      </div>
      ${state.finTab === "Dashboard" ? `
        <div class="ca-fin-grid">
          <div class="ca-fin-card">
            <div class="ca-fin-card-top"><span class="lbl">Balance</span><span class="ca-fin-ic" style="background:var(--blue-soft); color:var(--blue);">${IC.wallet}</span></div>
            <div class="val">$137,457.78</div><div class="sub">Excludes credit cards</div>
          </div>
          <div class="ca-fin-card">
            <div class="ca-fin-card-top"><span class="lbl">Income</span><span class="ca-fin-ic" style="background:var(--green-soft); color:var(--green);">${IC.trendUp}</span></div>
            <div class="val">$307,664.64</div><div class="sub">Last 6 months</div>
          </div>
          <div class="ca-fin-card">
            <div class="ca-fin-card-top"><span class="lbl">Expenses</span><span class="ca-fin-ic" style="background:var(--red-soft); color:var(--red);">${IC.trendDown}</span></div>
            <div class="val">$264,814.28</div><div class="sub">Last 6 months</div>
          </div>
          <div class="ca-fin-card">
            <div class="ca-fin-card-top"><span class="lbl">Net</span><span class="ca-fin-ic" style="background:var(--green-soft); color:var(--green);">${IC.trendUp}</span></div>
            <div class="val" style="color:var(--green);">+$42,850.36</div><div class="sub">Income minus expenses</div>
          </div>
        </div>
        <div class="ca-fin-row2">
          <div class="ca-fin-card" style="display:flex; align-items:center; gap:12px;">
            <svg width="44" height="44" viewBox="0 0 44 44" style="flex-shrink:0;">
              <circle cx="22" cy="22" r="18" fill="none" stroke="var(--line)" stroke-width="4" />
              <circle cx="22" cy="22" r="18" fill="none" stroke="var(--green)" stroke-width="4" stroke-dasharray="100 113" stroke-linecap="round" transform="rotate(-90 22 22)" />
              <text x="22" y="26" text-anchor="middle" fill="var(--green)" font-size="12" font-weight="700">88</text>
            </svg>
            <div>
              <div class="lbl">Health</div>
              <div style="font-weight:700; font-size:14.5px;">Excellent</div>
              <span class="ca-tag" style="margin-left:0; margin-top:2px;">Zero Inbox</span>
            </div>
          </div>
          <div class="ca-fin-card">
            <div class="ca-fin-card-top"><span class="lbl">Pipeline</span><span class="ca-fin-ic" style="background:var(--blue-soft); color:var(--blue);">${IC.swap}</span></div>
            <div style="display:flex; justify-content:space-between; font-size:12.5px; margin-top:6px;"><span>In</span><strong style="color:var(--green);">$56,605.42</strong></div>
            <div style="display:flex; justify-content:space-between; font-size:12.5px; margin-top:3px;"><span>Out</span><strong style="color:var(--red);">$864.00</strong></div>
          </div>
          <div class="ca-fin-card">
            <div class="ca-fin-card-top"><span class="lbl">Owed</span><span class="ca-fin-ic" style="background:var(--red-soft); color:var(--red);">${IC.triangleAlert}</span></div>
            <div class="val" style="font-size:16.5px;">$864.00</div>
            <div class="sub">1 owner · open consignment payouts</div>
          </div>
        </div>
        <div style="font-size:12px; font-weight:700; margin-bottom:6px;">Accounts <span style="color:var(--ink-3); font-weight:500;">2</span></div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div>
            <div class="ca-fin-card" style="display:flex; justify-content:space-between; align-items:center;">
              <div style="display:flex; align-items:center; gap:10px;">
                <span style="width:34px; height:34px; border-radius:9px; background:var(--blue-soft); color:var(--blue); display:grid; place-items:center;">${IC.bank}</span>
                <div><strong style="font-size:13px;">Operating Checking</strong><div class="sub">Business Checking</div></div>
              </div>
              <strong style="font-size:15px; font-variant-numeric:tabular-nums;">$23,752.27</strong>
            </div>
            <div style="text-align:center; font-size:11px; color:var(--ink-3); margin-top:4px; display:flex; align-items:center; justify-content:center; gap:4px;">${IC.refresh} Sync · 11/29/2026</div>
          </div>
          <div>
            <div class="ca-fin-card" style="display:flex; justify-content:space-between; align-items:center;">
              <div style="display:flex; align-items:center; gap:10px;">
                <span style="width:34px; height:34px; border-radius:9px; background:var(--blue-soft); color:var(--blue); display:grid; place-items:center;">${IC.wallet}</span>
                <div><strong style="font-size:13px;">Gear Reserve Savings</strong><div class="sub">Business Savings</div></div>
              </div>
              <strong style="font-size:15px; font-variant-numeric:tabular-nums;">$113,705.51</strong>
            </div>
            <div style="text-align:center; font-size:11px; color:var(--ink-3); margin-top:4px; display:flex; align-items:center; justify-content:center; gap:4px;">${IC.refresh} Sync · 11/29/2026</div>
          </div>
        </div>
        <div class="ca-fin-charts">
          <div class="ca-fin-card">
            <div class="ca-fin-card-top" style="margin-bottom:8px;"><strong style="font-size:12.5px;">Cash flow</strong><span class="sub">Last 6 months</span></div>
            <svg viewBox="0 0 260 66" style="width:100%; height:62px; display:block;">
              <line x1="0" y1="14" x2="260" y2="14" stroke="var(--line)" stroke-dasharray="3 3" />
              <line x1="0" y1="40" x2="260" y2="40" stroke="var(--line)" stroke-dasharray="3 3" />
              <rect x="24" y="28" width="12" height="34" rx="3" fill="var(--green)" />
              <rect x="39" y="38" width="12" height="24" rx="3" fill="var(--red)" opacity="0.8" />
              <rect x="78" y="22" width="12" height="40" rx="3" fill="var(--green)" />
              <rect x="93" y="34" width="12" height="28" rx="3" fill="var(--red)" opacity="0.8" />
              <rect x="132" y="16" width="12" height="46" rx="3" fill="var(--green)" />
              <rect x="147" y="30" width="12" height="32" rx="3" fill="var(--red)" opacity="0.8" />
              <rect x="186" y="8" width="12" height="54" rx="3" fill="var(--green)" />
              <rect x="201" y="24" width="12" height="38" rx="3" fill="var(--red)" opacity="0.8" />
            </svg>
          </div>
          <div class="ca-fin-card">
            <div class="ca-fin-card-top" style="margin-bottom:6px;"><strong style="font-size:12.5px;">Spending by category</strong><span class="sub">$264,814</span></div>
            <div style="display:flex; align-items:center; gap:14px;">
              <svg width="58" height="58" viewBox="0 0 58 58" style="flex-shrink:0;">
                <circle cx="29" cy="29" r="21" fill="none" stroke="#d97706" stroke-width="10" stroke-dasharray="70 132" transform="rotate(-90 29 29)" />
                <circle cx="29" cy="29" r="21" fill="none" stroke="var(--blue)" stroke-width="10" stroke-dasharray="56 132" stroke-dashoffset="-70" transform="rotate(-90 29 29)" />
              </svg>
              <div style="font-size:11.5px; display:flex; flex-direction:column; gap:4px; flex:1;">
                <div style="display:flex; justify-content:space-between;"><span><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#d97706;margin-right:6px;"></i>Gear &amp; Prep</span><strong>53%</strong></div>
                <div style="display:flex; justify-content:space-between;"><span><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--blue);margin-right:6px;"></i>Supplies</span><strong>42%</strong></div>
                <div style="display:flex; justify-content:space-between;"><span><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#9333ea;margin-right:6px;"></i>Office</span><strong>5%</strong></div>
              </div>
            </div>
          </div>
        </div>
      ` : `
        <div class="ca-table-wrap">
          <table class="ca-table">
            <thead><tr><th>Transaction</th><th>Category</th><th>Linked Invoice</th><th style="text-align:right;">Amount</th></tr></thead>
            <tbody>
              <tr><td><strong>ACH Deposit — Echo Media Group</strong></td><td><span class="ca-pill green">Equipment Rental</span></td><td>INV-26-760</td><td style="text-align:right; color:var(--green); font-weight:700;">+$3,432.67</td></tr>
              <tr><td><strong>Stripe Payout — Delta Productions</strong></td><td><span class="ca-pill green">Equipment Rental</span></td><td>INV-26-592</td><td style="text-align:right; color:var(--green); font-weight:700;">+$6,400.00</td></tr>
              <tr><td><strong>Pacific Camera Service — Lens Calib</strong></td><td><span class="ca-pill amber">Gear Maintenance</span></td><td>—</td><td style="text-align:right; font-weight:600;">−$480.00</td></tr>
            </tbody>
          </table>
        </div>
      `}
    `;
  }

  /* ========================================================================
     EXACT DUAL-PANEL INVOICE PREVIEW + ACTIVITY SIDEBAR (ref-3.png)
     ======================================================================== */
  function renderInvoicePreviewOverlay() {
    const inv = INVOICES.find((x) => x.num === state.previewInv) || INVOICES[0];
    return `
      <div class="ca-overlay-bg" id="ca-overlay-bg">
        <div class="ca-inv-preview-wrap">
          <div class="ca-inv-items-card">
            <div style="padding:12px 14px; border-bottom:1px solid var(--line); display:flex; justify-content:space-between; align-items:flex-start;">
              <div>
                <strong style="font-size:13.5px;">${inv.num}</strong>
                <div style="font-size:11px; color:var(--ink-3);">${inv.cust} · ${inv.job}</div>
              </div>
              <span class="ca-tag" style="margin:0;">${inv.items} items</span>
            </div>
            <div class="ca-inv-items-list">
              <div style="font-size:9.5px; font-weight:700; color:var(--ink-3); letter-spacing:0.06em;">CAMERAS</div>
              <div style="font-size:10.5px; color:var(--ink-2); margin-bottom:4px;">Cinema Cameras</div>
              <div style="display:flex; justify-content:space-between; font-weight:700;">
                <span>ARRI Alexa Mini LF Kit (32395)</span><span class="ca-tag" style="margin:0;">1</span>
              </div>
              <div class="ca-sub-tree">
                <div class="ca-sub-row"><span>ARRI Mini LF AC/DC Power Adapter</span><span>1</span></div>
                <div class="ca-sub-row"><span>ARRI CCH-2 Support</span><span>1</span></div>
                <div class="ca-sub-row"><span>Bright Tangerine 15mm Rod (9")</span><span>×2</span></div>
                <div class="ca-sub-row"><span>ARRI Mini Side Bracket MSB-3</span><span>1</span></div>
                <div class="ca-sub-row"><span>ARRI BUD-3 Baseplate</span><span>1</span></div>
                <div class="ca-sub-row"><span>ARRI MVF-2 Viewfinder</span><span>1</span></div>
                <div class="ca-sub-row"><span>Mini LF Jason Case</span><span>1</span></div>
              </div>
              <div style="font-size:9.5px; font-weight:700; color:var(--ink-3); letter-spacing:0.06em; margin-top:8px;">LENSES</div>
              <div style="font-size:10.5px; color:var(--ink-2); margin-bottom:3px;">Cinema Lenses</div>
              <div style="display:flex; justify-content:space-between; font-weight:700;">
                <span>Laowa Ranger Zoom 75-180mm T2.9</span><span class="ca-tag" style="margin:0;">1</span>
              </div>
            </div>
            <div style="padding:10px 14px; border-top:1px solid var(--line); background:var(--bg-subtle); display:flex; justify-content:space-between; align-items:center; font-size:11.5px;">
              <span style="color:var(--ink-3);">Tap to open the full document</span>
              <button type="button" data-ca-edit-inv="1" style="color:var(--blue); font-weight:700;">Open Invoice →</button>
            </div>
          </div>

          <div class="ca-inv-activity-sb">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div>
                <strong style="font-size:15px;">${inv.num}</strong>
                <div style="font-size:11.5px; color:var(--ink-3);">${inv.cust} · ${inv.job}</div>
              </div>
              <button type="button" id="ca-close-overlay" style="color:var(--ink-3); padding:2px 4px;">${IC.x}</button>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <span class="ca-btn-ghost" style="justify-content:center; color:var(--blue);">${IC.link} Copy Link</span>
              <span class="ca-btn-ghost" style="justify-content:center;">${IC.clipboard} Prep</span>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:12px; padding-bottom:10px; border-bottom:1px solid var(--line);">
              <div><div style="font-size:10.5px; color:var(--ink-3);">Total</div><strong style="font-size:14px;">${inv.total}</strong></div>
              <div><div style="font-size:10.5px; color:var(--ink-3);">Stage</div><span class="ca-pill green" style="margin-top:2px;">Paid ${IC.chevDown}</span></div>
              <div><div style="font-size:10.5px; color:var(--ink-3);">Pickup</div><strong>${inv.pickup}</strong></div>
              <div><div style="font-size:10.5px; color:var(--ink-3);">Return</div><strong>2026-11-24</strong></div>
            </div>
            <div style="font-size:11px; color:var(--ink-3);">18 views · First opened Nov 19 at 2:40 PM</div>
            <div>
              <div style="font-size:10px; font-weight:700; color:var(--ink-3); letter-spacing:0.06em; margin-bottom:6px;">ACTIVITY</div>
              <div class="ca-act-item"><span class="ca-act-ic">${IC.dollar}</span><div><strong>Payment received in full</strong><div style="font-size:10.5px; color:var(--ink-3);">10:10 PM · $3,432.67 via Zelle</div></div></div>
              <div class="ca-act-item"><span class="ca-act-ic">${IC.download}</span><div><strong>Downloaded PDF</strong><div style="font-size:10.5px; color:var(--ink-3);">3:30 PM</div></div></div>
              <div class="ca-act-item"><span class="ca-act-ic">${IC.eye}</span><div><strong>Viewed invoice</strong> <span class="ca-tag" style="margin-left:4px;">4×</span><div style="font-size:10.5px; color:var(--ink-3);">2:40 PM – 2:58 PM</div></div></div>
              <div class="ca-act-item"><span class="ca-act-ic">${IC.file}</span><div><strong>Invoice created</strong><div style="font-size:10.5px; color:var(--ink-3);">Nov 19 · 2:39 PM</div></div></div>
            </div>
            <div style="margin-top:auto; display:flex; flex-direction:column; gap:7px; padding-top:10px; border-top:1px solid var(--line);">
              <button type="button" id="ca-open-edit-btn" data-ca-edit-inv="1" style="width:100%; padding:9px; border-radius:9px; background:var(--blue); color:var(--on-accent); font-weight:700; font-size:12.5px; display:flex; align-items:center; justify-content:center; gap:6px;">${IC.pencil} Edit Invoice</button>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:7px;">
                <span class="ca-btn-ghost" style="justify-content:center;">${IC.mail} Email</span>
                <span class="ca-btn-ghost" style="justify-content:center;">${IC.download} PDF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     PIXEL-PERFECT EDIT INVOICE VIEW (exact ref-2.png!)
     ======================================================================== */
  function renderEditInvoice() {
    const lensLines = state.extraLines.filter((l) => l.dept === "LENSES");
    const supportLines = state.extraLines.filter((l) => l.dept === "SUPPORT");

    function renderLineRow(l) {
      const sub = (l.rate * l.days * l.qty).toLocaleString();
      return `
        <div class="ca-ed-row ${l.fresh ? "fresh" : ""}">
          <div class="ca-stepper"><span>${l.qty}</span><span style="color:var(--ink-3); font-size:10px;">±</span></div>
          <div>
            <div style="display:flex; align-items:center; gap:6px;">
              <div class="ca-select-box" style="flex:1;"><span>${l.name}</span>${IC.chevUpDown}</div>
              <span style="color:var(--ink-3);">${IC.pencil}</span>
            </div>
            <div style="margin-top:4px;"><span class="ca-tag" style="margin-left:0;">${IC.box} Owned</span></div>
          </div>
          <div class="ca-stepper"><span>${l.days}</span><span style="color:var(--ink-3); font-size:10px;">±</span></div>
          <div class="ca-stepper"><span>${l.rate}</span><span style="color:var(--ink-3); font-size:10px;">±</span></div>
          <div class="ca-stepper" style="justify-content:center;"><span>0</span></div>
          <div style="text-align:right;">
            <strong style="font-variant-numeric:tabular-nums;">$${sub}.00</strong>
            <div style="font-size:10px; color:var(--ink-3); font-variant-numeric:tabular-nums;">= ${l.net}</div>
          </div>
        </div>`;
    }

    return `
      <div class="ca-editor-shell">
        <!-- Open Document Tabs Bar (exact ref-2.png!) -->
        <div class="ca-doc-tabs">
          <button type="button" id="ca-exit-edit" class="ca-doc-tab-close" title="Close">${IC.x}</button>
          <span class="ca-doc-tab active">INV-26-760 · Echo Media… ${IC.x}</span>
          <span class="ca-doc-tab">INV-26-595 · Bright Light… ${IC.x}</span>
          <span class="ca-doc-tab">INV-26-594 · Northstar… ${IC.x}</span>
        </div>

        <!-- Edit Invoice Top Action Bar (exact ref-2.png!) -->
        <div class="ca-editor-topbar">
          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" id="ca-exit-edit-2" style="color:var(--ink-2); display:inline-flex;">${IC.arrowLeft}</button>
            <strong style="font-size:15.5px; letter-spacing:-0.02em;">Edit Invoice</strong>
          </div>
          <div class="ca-prep-strip">
            <div class="ca-prep-bars">
              <div><i style="background:var(--blue);"></i>Prep</div>
              <div><i></i>Out</div>
              <div><i></i>Returned</div>
            </div>
            <div style="font-size:10px; color:var(--ink-3); line-height:1.25;">Due Nov 24<br/>Not checked in</div>
            <span class="ca-btn-ghost" style="padding:5px 9px;">${IC.clipboard} Prep</span>
            <span class="ca-btn-ghost" style="padding:5px 9px;">${IC.box} Check In</span>
            <span class="ca-btn-ghost" style="padding:5px 9px;">${IC.card} Payment</span>
            <span class="ca-btn-ghost" style="padding:5px 9px;">${IC.history} History <span style="opacity:0.65;">v4</span></span>
          </div>
        </div>

        <!-- Scrollable Nested Category Accordions -->
        <div class="ca-editor-scroll">
          <div class="ca-line-tray">
            <strong>Line Items</strong>
            <div style="display:flex; align-items:center; gap:10px; color:var(--ink-2); font-size:11.5px;">
              <span style="display:inline-flex; align-items:center; gap:4px;">${IC.list} Jump to ${IC.chevDown}</span>
              <span style="display:inline-flex; align-items:center; gap:4px;">${IC.collapse} Collapse all</span>
            </div>
          </div>

          <!-- CAMERAS Department -->
          <div class="ca-dept-box">
            <div class="ca-dept-head"><span>${IC.chevDown} CAMERAS</span><span>${IC.chevUpDown}</span></div>
            <div class="ca-dept-body">
              <div class="ca-cat-box">
                <div class="ca-cat-head"><span>${IC.chevDown} Cinema Cameras</span><span>${IC.chevUpDown}</span></div>
                <div class="ca-col-hdr"><span>QTY</span><span>ITEM / DESCRIPTION</span><span>DAYS</span><span>RATE ($/DAY)</span><span>DISC %</span><span style="text-align:right;">SUBTOTAL</span></div>
                <div class="ca-ed-row">
                  <div class="ca-stepper"><span>1</span><span style="color:var(--ink-3); font-size:10px;">±</span></div>
                  <div>
                    <div style="display:flex; align-items:center; gap:6px;">
                      <div class="ca-select-box" style="flex:1;"><span>ARRI Alexa Mini LF Kit (32395)</span>${IC.chevUpDown}</div>
                      <span style="color:var(--ink-3);">${IC.pencil}</span>
                    </div>
                  </div>
                  <div class="ca-stepper"><span>3</span><span style="color:var(--ink-3); font-size:10px;">±</span></div>
                  <div class="ca-stepper"><span>950</span><span style="color:var(--ink-3); font-size:10px;">±</span></div>
                  <div class="ca-stepper" style="justify-content:center;"><span>0</span></div>
                  <div style="text-align:right;"><strong>$2,850.00</strong></div>
                </div>
                <div class="ca-sub-line">${IC.eye} <span>1</span> ARRI Cage System w/ Alexa 35 BUD-3 Baseplate</div>
                <div class="ca-sub-line">${IC.eye} <span>1</span> Bright Tangerine Leftfield 3</div>
                <div class="ca-sub-line">${IC.eye} <span>1</span> ARRI MVF-2 Viewfinder</div>
                <div style="padding:8px; text-align:center; background:var(--card);">
                  <span class="ca-add-pill-sm">${IC.plus} Add to Cinema Cameras</span>
                </div>
              </div>
              <div><span class="ca-add-pill-sm">${IC.plus} ADD TO CAMERAS</span></div>
            </div>
          </div>

          <!-- LENSES Department -->
          <div class="ca-dept-box">
            <div class="ca-dept-head"><span>${IC.chevDown} LENSES</span><span>${IC.chevUpDown}</span></div>
            <div class="ca-dept-body">
              <div class="ca-cat-box">
                <div class="ca-cat-head"><span>${IC.chevDown} Cinema Lenses</span><span>${IC.chevUpDown}</span></div>
                <div class="ca-col-hdr"><span>QTY</span><span>ITEM / DESCRIPTION</span><span>DAYS</span><span>RATE ($/DAY)</span><span>DISC %</span><span style="text-align:right;">SUBTOTAL</span></div>
                ${lensLines.map(renderLineRow).join("")}
                <div style="padding:8px; text-align:center; background:var(--card);">
                  <span class="ca-add-pill-sm">${IC.plus} Add to Cinema Lenses</span>
                </div>
              </div>
              <div><span class="ca-add-pill-sm">${IC.plus} ADD TO LENSES</span></div>
            </div>
          </div>

          <!-- CAMERA SUPPORT & ACCESSORIES Department (appears/updates when items added!) -->
          ${supportLines.length ? `
            <div class="ca-dept-box">
              <div class="ca-dept-head"><span>${IC.chevDown} CAMERA SUPPORT &amp; ACCESSORIES</span><span>${IC.chevUpDown}</span></div>
              <div class="ca-dept-body">
                <div class="ca-cat-box">
                  <div class="ca-cat-head"><span>${IC.chevDown} Batteries &amp; Monitors</span><span>${IC.chevUpDown}</span></div>
                  <div class="ca-col-hdr"><span>QTY</span><span>ITEM / DESCRIPTION</span><span>DAYS</span><span>RATE ($/DAY)</span><span>DISC %</span><span style="text-align:right;">SUBTOTAL</span></div>
                  ${supportLines.map(renderLineRow).join("")}
                </div>
              </div>
            </div>` : ""}
        </div>

        <!-- Floating Quick Add Pill (exact ref-2.png + DocumentLineItems.tsx!) -->
        <div class="ca-quick-pill-wrap">
          ${state.qpOpen ? `
            <div class="ca-qp-popover">
              <div style="padding:9px 13px; border-bottom:1px solid var(--line); display:flex; justify-content:space-between; align-items:center; font-size:11.5px; font-weight:700;">
                <span>Quick Add Equipment</span>
                <span style="color:var(--ink-3); font-weight:500;">Select items to add</span>
              </div>
              ${QUICK_ADD_CATALOG.map((item) => {
                const picked = state.qpPicked.includes(item.id);
                return `
                  <button type="button" class="ca-qp-opt ${picked ? "picked" : ""}" data-ca-qp-pick="${item.id}">
                    <div><strong>${item.name}</strong><div style="font-size:10.5px; color:var(--ink-3);">${item.cat} · $${item.rate}/day</div></div>
                    <span class="ca-pill ${picked ? "blue" : ""}" style="${picked ? "" : "background:var(--line); color:var(--ink-2);"}">${picked ? `${IC.checkPlain} Selected` : "+ Pick"}</span>
                  </button>`;
              }).join("")}
              <div style="padding:9px 13px; background:var(--bg-subtle); display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:11.5px; color:var(--ink-3);">${state.qpPicked.length} selected</span>
                <button type="button" id="ca-qp-commit" style="padding:6px 14px; border-radius:8px; background:var(--blue); color:var(--on-accent); font-size:12px; font-weight:700;">
                  Add${state.qpPicked.length ? ` (${state.qpPicked.length})` : ""}
                </button>
              </div>
            </div>` : ""}
          <div class="ca-quick-pill">
            <span class="ca-qp-btn">${IC.shield} L&amp;D</span>
            <span class="ca-qp-btn">${IC.note} Misc.</span>
            <button type="button" class="ca-qp-btn center ${state.qpOpen ? "active" : ""}" id="ca-qp-toggle">${IC.plus} Equipment</button>
            <span class="ca-qp-btn">${IC.hardhat} Labor</span>
            <span class="ca-qp-btn">${IC.scan} Scan</span>
          </div>
        </div>

        <!-- Sticky Bottom Status & Save Bar (exact ref-2.png!) -->
        <div class="ca-editor-footer">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="ca-btn-ghost" style="padding:5px 10px;"><i style="width:7px;height:7px;border-radius:50%;background:var(--green);display:inline-block;"></i> Paid ${IC.chevDown}</span>
            <span class="ca-btn-ghost" style="padding:5px 10px; color:var(--ink-2); font-weight:500;">${IC.swap} Converted from EST-26-120</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="ca-btn-ghost" style="padding:5px 10px;">${IC.link} Copy Link</span>
            <span class="ca-btn-ghost" style="padding:5px 10px;">${IC.mail} Email ${IC.chevDown}</span>
            <span class="ca-btn-ghost" style="padding:5px 10px;">${IC.download} PDF</span>
            <span class="ca-btn-split"><span>${IC.save} Save</span><span class="ca-split-chev">${IC.chevDown}</span></span>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     EXACT EQUIPMENT ITEM HISTORY SLIDEOVER (ref-1.png — 100% Mock Data!)
     ======================================================================== */
  function renderEquipmentHistoryOverlay() {
    const eq = EQUIPMENT.find((x) => x.id === state.eqHistoryItem) || EQUIPMENT[0];
    return `
      <div class="ca-overlay-bg" id="ca-overlay-bg">
        <div class="ca-eq-drawer">
          <div class="ca-eq-drawer-top">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
              <div style="display:flex; gap:11px; align-items:flex-start;">
                <div class="ca-eq-thumb-lg">${IC.monitor}</div>
                <div>
                  <strong style="font-size:15.5px;">${eq.name}</strong>
                  <div style="display:flex; align-items:center; gap:8px; margin-top:4px; font-size:11.5px; color:var(--ink-2); flex-wrap:wrap;">
                    <span class="ca-pill green"><i style="width:6px;height:6px;border-radius:50%;background:var(--green);display:inline-block;"></i> Available ${IC.chevDown}</span>
                    <span>Qty <strong>${eq.qty}</strong> · Rate <strong>$${eq.rate}/day</strong> · Rented <strong>${eq.rentals}×</strong> · Value <strong>${eq.val}</strong></span>
                  </div>
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:6px;">
                <span class="ca-btn-ghost" style="padding:4px 8px; font-size:11px;">${IC.calendar} Hold ${IC.chevDown}</span>
                <span class="ca-toggle-pill">Shop <span class="ca-switch"></span></span>
                <button type="button" id="ca-close-overlay" style="color:var(--ink-3); padding:4px;">${IC.x}</button>
              </div>
            </div>
            <div style="display:flex; gap:16px; font-size:12px; font-weight:600;">
              <span style="padding:7px 2px; color:var(--ink-3);">Details</span>
              <span style="padding:7px 2px; color:var(--ink); border-bottom:2px solid var(--blue);">History <span class="ca-tag" style="margin-left:3px;">${eq.rentals}</span></span>
            </div>
          </div>

          <div class="ca-eq-drawer-body">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px;">History</strong>
              <div style="display:flex; align-items:center; gap:10px; font-size:11px; color:var(--ink-3);">
                <span style="display:inline-flex; gap:2px; padding:2px; border-radius:7px; background:var(--line);">
                  <span style="padding:2px 7px;">3m</span>
                  <span style="padding:2px 7px; border-radius:5px; background:var(--card); color:var(--ink); font-weight:600;">12m</span>
                  <span style="padding:2px 7px;">All</span>
                </span>
                <span>${eq.rentals} rentals since Feb 2026 · 3 events</span>
              </div>
            </div>

            <div class="ca-eq-kpis">
              <div class="ca-eq-kpi"><div class="k">Last rented for</div><div class="v">$${eq.rate}<span style="font-size:11px; font-weight:500; color:var(--ink-3);">/day</span></div><div class="s">Nov 19 · Echo Media</div></div>
              <div class="ca-eq-kpi"><div class="k">Revenue · 12m</div><div class="v">${eq.rev}</div><div class="s">none in the prior 12m</div></div>
              <div class="ca-eq-kpi"><div class="k">Rented · 12m</div><div class="v">${eq.rentals}×</div><div class="s">55 units out · avg 1.7 billed days</div></div>
              <div class="ca-eq-kpi"><div class="k">Utilisation · 12m</div><div class="v">${eq.util}</div><div class="s">158 of 1,092 unit-days · ${eq.qty} units</div></div>
            </div>

            <div class="ca-eq-charts">
              <div class="ca-eq-chart-card">
                <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:600; margin-bottom:6px;">
                  <span>Rate over time</span><span style="color:var(--blue); font-weight:500;">— Rented at &nbsp; --- List rate</span>
                </div>
                <svg viewBox="0 0 260 80" style="width:100%; height:76px; display:block;">
                  <defs><linearGradient id="caAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--blue)" stop-opacity="0.24"/><stop offset="100%" stop-color="var(--blue)" stop-opacity="0.01"/></linearGradient></defs>
                  <text x="2" y="14" fill="var(--ink-3)" font-size="8">$80</text>
                  <text x="2" y="34" fill="var(--ink-3)" font-size="8">$50</text>
                  <text x="2" y="66" fill="var(--ink-3)" font-size="8">$20</text>
                  <line x1="22" y1="31" x2="256" y2="31" stroke="var(--ink-3)" stroke-dasharray="3 3" opacity="0.55" />
                  <polygon fill="url(#caAreaGrad)" points="26,31 74,31 86,58 98,31 140,31 154,56 168,31 200,31 214,15 232,31 248,31 248,72 26,72" />
                  <polyline fill="none" stroke="var(--blue)" stroke-width="1.8" points="26,31 74,31 86,58 98,31 140,31 154,56 168,31 200,31 214,15 232,31 248,31" />
                  <circle cx="74" cy="31" r="2.5" fill="var(--blue)" /><circle cx="140" cy="31" r="2.5" fill="var(--blue)" /><circle cx="214" cy="15" r="2.5" fill="var(--blue)" /><circle cx="248" cy="31" r="2.5" fill="var(--blue)" />
                  <text x="236" y="25" fill="var(--ink)" font-size="8.5" font-weight="700">$${eq.rate}</text>
                </svg>
              </div>
              <div class="ca-eq-chart-card">
                <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:600; margin-bottom:6px;">
                  <span>Days out per month</span><span style="color:var(--blue); font-weight:500;">Out · Available</span>
                </div>
                <svg viewBox="0 0 180 80" style="width:100%; height:76px; display:block;">
                  <text x="2" y="14" fill="var(--ink-3)" font-size="8">100</text>
                  <text x="6" y="42" fill="var(--ink-3)" font-size="8">50</text>
                  <text x="10" y="70" fill="var(--ink-3)" font-size="8">0</text>
                  ${[14, 28, 16, 18, 16, 14, 22, 16, 12].map((h, i) => `
                    <rect x="${24 + i * 16}" y="8" width="8" height="62" rx="2" fill="var(--line)" />
                    <rect x="${24 + i * 16}" y="${70 - h}" width="8" height="${h}" rx="2" fill="var(--blue)" />
                  `).join("")}
                  <text x="41" y="38" fill="var(--ink)" font-size="8" font-weight="700">24</text>
                </svg>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; font-size:10px; font-weight:700; color:var(--ink-3); letter-spacing:0.06em;">
              <span>RENTALS</span><span>All ${eq.rentals}</span>
            </div>
            <div class="ca-table-wrap">
              <table class="ca-table" style="font-size:11.5px;">
                <thead><tr><th>DATES</th><th>INVOICE</th><th>CUSTOMER · JOB</th><th>QTY</th><th>DAYS</th><th>RATE</th><th style="text-align:right;">NET TOTAL</th></tr></thead>
                <tbody>
                  <tr><td>Nov 19–24</td><td style="color:var(--blue); font-weight:600;">INV-26-760</td><td>Echo Media Group · Neon Nights</td><td>1</td><td>3</td><td>$${eq.rate}</td><td style="text-align:right; font-weight:700;">$91.44</td></tr>
                  <tr><td>Nov 9–12</td><td style="color:var(--blue); font-weight:600;">INV-26-751</td><td>Bright Light Studios · Stage B</td><td>1</td><td>2</td><td>$${eq.rate}</td><td style="text-align:right; font-weight:700;">$100.00</td></tr>
                  <tr><td>Oct 26–28</td><td style="color:var(--blue); font-weight:600;">INV-26-734</td><td>Northstar Pictures · Desert Mirage</td><td>3</td><td>1</td><td>$${eq.rate}</td><td style="text-align:right; font-weight:700;">$150.00</td></tr>
                </tbody>
              </table>
            </div>

            <div style="font-size:10px; font-weight:700; color:var(--ink-3); letter-spacing:0.06em;">UNITS · ${eq.qty} tracked</div>
            <div class="ca-table-wrap">
              <div class="ca-unit-row"><span>${IC.chevRight} <strong>No serial</strong> <span class="ca-tag">Owned</span></span><span style="color:var(--ink-3);">0 rentals</span></div>
              <div class="ca-unit-row"><span>${IC.chevRight} <strong>1070030</strong> <span class="ca-tag">Owned</span></span><span style="color:var(--ink-3);">19 rentals</span></div>
              <div class="ca-unit-row"><span>${IC.chevRight} <strong>2220023</strong> <span class="ca-tag">Owned</span></span><span style="color:var(--ink-3);">19 rentals</span></div>
            </div>
          </div>

          <div class="ca-eq-drawer-foot">
            <button type="button" id="ca-close-overlay-2" class="ca-btn-ghost">Cancel</button>
            <button type="button" id="ca-close-overlay-3" style="padding:6px 14px; border-radius:8px; background:var(--blue); color:var(--on-accent); font-size:12px; font-weight:700;">Save changes</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderMain() {
    const isEdit = state.view === "invoices" && state.editingInv;
    mainEl.classList.toggle("no-pad", isEdit);
    const map = {
      invoices: () => (state.editingInv ? renderEditInvoice() : renderInvoices()),
      estimates: renderEstimates,
      warehouse: renderWarehouse,
      equipment: renderEquipment,
      documents: renderDocuments,
      people: renderPeople,
      finance: renderFinance,
    };
    let html = (map[state.view] || renderInvoices)();
    if (state.view === "invoices" && state.previewInv && !state.editingInv) {
      html += renderInvoicePreviewOverlay();
    } else if (state.view === "equipment" && state.eqHistoryItem) {
      html += renderEquipmentHistoryOverlay();
    }
    mainEl.innerHTML = html;
    if (urlEl) urlEl.textContent = ROUTES[state.view] || "app.trycrate.co/invoices";
    stageEl.querySelectorAll("[data-ca-view]").forEach((btn) => {
      if (btn.classList.contains("ca-nav-btn")) {
        btn.classList.toggle("active", btn.getAttribute("data-ca-view") === state.view);
      }
    });
    ctrlBtn.textContent = state.autopilot ? "Take control" : "Resume tour";
  }

  function stopAutopilot() {
    state.autopilot = false;
    clearTimers();
    cursorEl.classList.remove("visible", "clicking");
    ctrlBtn.textContent = "Resume tour";
  }

  function moveCursorTo(selector, onClick) {
    const el = stageEl.querySelector(selector);
    if (!el || !state.autopilot) return;
    const sr = stageEl.getBoundingClientRect();
    const tr = el.getBoundingClientRect();
    const x = tr.left - sr.left + tr.width * 0.55;
    const y = tr.top - sr.top + tr.height * 0.55;
    cursorEl.classList.add("visible");
    cursorEl.style.transform = `translate3d(${x.toFixed(0)}px, ${y.toFixed(0)}px, 0)`;
    after(720, () => {
      cursorEl.classList.add("clicking");
      after(140, () => { if (onClick) onClick(); });
      after(360, () => cursorEl.classList.remove("clicking"));
    });
  }

  function runTour() {
    clearTimers();
    if (!state.autopilot) return;
    state.view = "invoices";
    state.invStage = "all";
    state.invType = "All";
    state.previewInv = null;
    state.editingInv = false;
    state.qpOpen = false;
    state.qpPicked = [];
    state.eqHistoryItem = null;
    state.extraLines = [...DEFAULT_EXTRA_LINES];
    renderMain();

    after(950, () => {
      moveCursorTo('[data-ca-open-inv="INV-26-760"]', () => {
        state.previewInv = "INV-26-760";
        renderMain();
        after(1650, () => {
          moveCursorTo("#ca-open-edit-btn", () => {
            state.previewInv = null;
            state.editingInv = true;
            renderMain();
            after(1000, () => {
              moveCursorTo("#ca-qp-toggle", () => {
                state.qpOpen = true;
                renderMain();
                after(750, () => {
                  moveCursorTo('[data-ca-qp-pick="laowa28"]', () => {
                    state.qpPicked = ["laowa28"];
                    renderMain();
                    after(650, () => {
                      moveCursorTo('[data-ca-qp-pick="coreswx"]', () => {
                        state.qpPicked = ["laowa28", "coreswx"];
                        renderMain();
                        after(650, () => {
                          moveCursorTo("#ca-qp-commit", () => {
                            const toAdd = QUICK_ADD_CATALOG.filter((i) => state.qpPicked.includes(i.id)).map((i) => ({ ...i, fresh: true }));
                            state.extraLines = [...state.extraLines, ...toAdd];
                            state.qpOpen = false;
                            state.qpPicked = [];
                            renderMain();
                            after(1650, () => {
                              moveCursorTo('[data-ca-view="equipment"]', () => {
                                state.view = "equipment";
                                state.editingInv = false;
                                state.eqTab = "Items";
                                renderMain();
                                after(950, () => {
                                  moveCursorTo('[data-ca-eq-open="smallhd"]', () => {
                                    state.eqHistoryItem = "smallhd";
                                    renderMain();
                                    after(1900, () => {
                                      moveCursorTo('[data-ca-view="finance"]', () => {
                                        state.view = "finance";
                                        state.eqHistoryItem = null;
                                        state.finTab = "Dashboard";
                                        renderMain();
                                        after(1600, () => runTour());
                                      });
                                    });
                                  });
                                });
                              });
                            });
                          });
                        });
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  }

  function init() {
    stageEl = document.getElementById("ca-stage");
    mainEl = document.getElementById("ca-main");
    cursorEl = document.getElementById("ca-cursor");
    urlEl = document.getElementById("app-url");
    ctrlBtn = document.getElementById("app-play-btn");
    if (!stageEl || !mainEl) return;

    stageEl.addEventListener("pointerdown", () => {
      if (state.autopilot) stopAutopilot();
    }, true);

    stageEl.addEventListener("click", (e) => {
      const nav = e.target.closest("[data-ca-view]");
      if (nav) {
        state.view = nav.getAttribute("data-ca-view");
        state.invStage = "all";
        state.estStage = "all";
        state.previewInv = null;
        state.editingInv = false;
        state.qpOpen = false;
        state.eqHistoryItem = null;
        renderMain();
        return;
      }
      const openInv = e.target.closest("[data-ca-open-inv]");
      if (openInv) { state.previewInv = openInv.getAttribute("data-ca-open-inv"); renderMain(); return; }
      if (e.target.closest("[data-ca-edit-inv]")) { state.previewInv = null; state.editingInv = true; renderMain(); return; }
      if (e.target.closest("#ca-exit-edit") || e.target.closest("#ca-exit-edit-2")) { state.editingInv = false; state.qpOpen = false; renderMain(); return; }
      if (e.target.closest("#ca-qp-toggle")) { state.qpOpen = !state.qpOpen; renderMain(); return; }
      const qpPick = e.target.closest("[data-ca-qp-pick]");
      if (qpPick) {
        const id = qpPick.getAttribute("data-ca-qp-pick");
        state.qpPicked = state.qpPicked.includes(id) ? state.qpPicked.filter((x) => x !== id) : [...state.qpPicked, id];
        renderMain();
        return;
      }
      if (e.target.closest("#ca-qp-commit")) {
        const toAdd = QUICK_ADD_CATALOG.filter((i) => state.qpPicked.includes(i.id) && !state.extraLines.some((l) => l.id === i.id)).map((i) => ({ ...i, fresh: true }));
        state.extraLines = [...state.extraLines, ...toAdd];
        state.qpOpen = false;
        state.qpPicked = [];
        renderMain();
        return;
      }
      const openEq = e.target.closest("[data-ca-eq-open]");
      if (openEq) { state.eqHistoryItem = openEq.getAttribute("data-ca-eq-open"); renderMain(); return; }
      if (e.target.closest("#ca-close-overlay") || e.target.closest("#ca-close-overlay-2") || e.target.closest("#ca-close-overlay-3") || e.target.id === "ca-overlay-bg") {
        state.previewInv = null; state.eqHistoryItem = null; renderMain(); return;
      }
      const invSt = e.target.closest("[data-ca-invstage]");
      if (invSt) { const s = invSt.getAttribute("data-ca-invstage"); state.invStage = state.invStage === s ? "all" : s; renderMain(); return; }
      const invTy = e.target.closest("[data-ca-invtype]");
      if (invTy) { state.invType = invTy.getAttribute("data-ca-invtype"); renderMain(); return; }
      const estSt = e.target.closest("[data-ca-eststage]");
      if (estSt) { const s = estSt.getAttribute("data-ca-eststage"); state.estStage = state.estStage === s ? "all" : s; renderMain(); return; }
      const estTy = e.target.closest("[data-ca-esttype]");
      if (estTy) { state.estType = estTy.getAttribute("data-ca-esttype"); renderMain(); return; }
      const eqT = e.target.closest("[data-ca-eqtab]");
      if (eqT) { state.eqTab = eqT.getAttribute("data-ca-eqtab"); renderMain(); return; }
      const pT = e.target.closest("[data-ca-ptab]");
      if (pT) { state.peopleTab = pT.getAttribute("data-ca-ptab"); renderMain(); return; }
      const docF = e.target.closest("[data-ca-doc]");
      if (docF) { const d = docF.getAttribute("data-ca-doc"); state.docFilter = state.docFilter === d ? "all" : d; renderMain(); return; }
      const finT = e.target.closest("[data-ca-fin]");
      if (finT) { state.finTab = finT.getAttribute("data-ca-fin"); renderMain(); return; }
      const whC = e.target.closest("[data-ca-wh]");
      if (whC) { const i = Number(whC.getAttribute("data-ca-wh")); WH_JOBS[i].step = WH_JOBS[i].step >= 3 ? 1 : WH_JOBS[i].step + 1; renderMain(); return; }
      if (e.target.closest("#ca-wh-scan")) { WH_JOBS[0].step = WH_JOBS[0].step >= 3 ? 1 : WH_JOBS[0].step + 1; renderMain(); return; }
      if (e.target.closest("#ca-dark-toggle") && window.CrateProto) {
        const cur = document.documentElement.getAttribute("data-theme");
        window.CrateProto.applyTheme(cur === "dark" ? "light" : "dark");
      }
    });

    ctrlBtn.addEventListener("click", () => {
      if (state.autopilot) stopAutopilot();
      else { state.autopilot = true; runTour(); }
    });

    renderMain();
    let started = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !started && state.autopilot) {
          started = true;
          runTour();
        }
      });
    }, { threshold: 0.2 });
    io.observe(stageEl);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
