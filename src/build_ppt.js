/**
 * build_ppt.js
 * Generates a 13-slide PowerPoint from the analysis outputs.
 *
 * Usage:
 *   node src/build_ppt.js
 *
 * Prerequisites:
 *   npm install          (installs pptxgenjs from package.json)
 *   Run analysis.py first to generate the 4 chart PNGs in outputs/
 */

const pptxgen = require("pptxgenjs");
const path    = require("path");

const ROOT   = path.resolve(__dirname, "..");
const OUTDIR = path.join(ROOT, "outputs");

const IMG = {
  fig1: path.join(OUTDIR, "fig1_global_price_landscape.png"),
  fig2: path.join(OUTDIR, "fig2_time_series.png"),
  fig3: path.join(OUTDIR, "fig3_asia_deep_dive.png"),
  fig4: path.join(OUTDIR, "fig4_tax_policy.png"),
};

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title  = "Global & Asia Fuel Price Analysis";
pres.author = "Data Analysis Report";

// ─── Palette ─────────────────────────────────────────────────────────────────
const C = {
  navy:   "1D3557", teal:  "2A9D8F", coral:  "E63946",
  amber:  "F4A261", light: "F8F9FA", white:  "FFFFFF",
  grey:   "8D99AE", greylt:"DEE2E6", card:   "EEF2F7",
};

const makeShadow = () => ({ type: "outer", color: "000000", blur: 5, offset: 2, angle: 135, opacity: 0.08 });

function darkBg(s)  { s.background = { color: C.navy }; }
function lightBg(s) { s.background = { color: C.light }; }

function sectionTag(s, label) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.4, y: 0.22, w: 1.6, h: 0.28,
    fill: { color: C.teal }, line: { color: C.teal }, rectRadius: 0.06,
  });
  s.addText(label.toUpperCase(), {
    x: 0.4, y: 0.22, w: 1.6, h: 0.28,
    fontSize: 8, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
  });
}

function lightTitle(s, title) {
  s.addText(title, {
    x: 0.4, y: 0.6, w: 9.2, h: 0.6,
    fontSize: 26, bold: true, color: C.navy, fontFace: "Calibri",
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: 1.18, w: 9.2, h: 0.04,
    fill: { color: C.greylt }, line: { color: C.greylt },
  });
}

function statCard(s, x, y, w, h, value, label, accent) {
  s.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: C.white }, line: { color: C.greylt, pt: 1 }, shadow: makeShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x, y, w: 0.07, h,
    fill: { color: accent || C.teal }, line: { color: accent || C.teal },
  });
  s.addText(value, {
    x: x + 0.18, y: y + 0.08, w: w - 0.22, h: h * 0.55,
    fontSize: 26, bold: true, color: accent || C.navy, fontFace: "Calibri", valign: "middle",
  });
  s.addText(label, {
    x: x + 0.18, y: y + h * 0.58, w: w - 0.22, h: h * 0.38,
    fontSize: 10, color: C.grey, fontFace: "Calibri", valign: "top", wrap: true,
  });
}

// ── Slide 1: Title ────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  darkBg(s);
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.18, h: 5.625,
    fill: { color: C.teal }, line: { color: C.teal },
  });
  s.addShape(pres.shapes.OVAL, {
    x: 7.8, y: 0.3, w: 2.6, h: 2.6,
    fill: { color: C.coral, transparency: 85 }, line: { color: C.coral, transparency: 70 },
  });
  s.addShape(pres.shapes.OVAL, {
    x: 8.3, y: 2.5, w: 1.5, h: 1.5,
    fill: { color: C.teal, transparency: 80 }, line: { color: C.teal, transparency: 65 },
  });
  s.addText("Global & Asia", { x: 0.5, y: 0.7,  w: 7.8, h: 0.75, fontSize: 42, bold: true, color: C.white,  fontFace: "Calibri" });
  s.addText("Fuel Price Analysis", { x: 0.5, y: 1.42, w: 7.8, h: 0.75, fontSize: 42, bold: true, color: C.teal, fontFace: "Calibri" });
  s.addText(
    "Comprehensive data study covering 60+ countries across 9 regions\nTime series 2015 – 2026  ·  Price, Tax, Subsidy & Affordability",
    { x: 0.5, y: 2.3, w: 8, h: 0.8, fontSize: 14, color: C.greylt, fontFace: "Calibri", lineSpacingMultiple: 1.4 }
  );
  const stats = [["60+","Countries Tracked"],["9","World Regions"],["12","Years of Data"],["6","Datasets Merged"]];
  stats.forEach(([v, l], i) => {
    const bx = 0.5 + i * 2.25, by = 4.35, bw = 2.1, bh = 0.95;
    s.addShape(pres.shapes.RECTANGLE, {
      x: bx, y: by, w: bw, h: bh,
      fill: { color: C.white, transparency: 88 }, line: { color: C.white, transparency: 60, pt: 1 },
    });
    s.addText(v, { x: bx, y: by + 0.06, w: bw, h: 0.5, fontSize: 28, bold: true, color: C.teal, fontFace: "Calibri", align: "center" });
    s.addText(l, { x: bx, y: by + 0.55, w: bw, h: 0.35, fontSize: 9, color: C.greylt, fontFace: "Calibri", align: "center" });
  });
}

// ── Slide 2: Executive Summary ────────────────────────────────────────────────
{
  const s = pres.addSlide();
  lightBg(s); sectionTag(s, "Summary"); lightTitle(s, "Executive Summary — Key Findings");
  const findings = [
    { icon: "①", title: "Global Price Spread",     body: "Netherlands $2.10 vs Venezuela $0.02/L. Global mean $1.10 with std dev 0.50 — prices diverge sharply by region and policy.", a: C.coral },
    { icon: "②", title: "Asia Subsidy Impact",     body: "9/22 Asian countries subsidise fuel. Subsidised avg $0.88/L vs $1.18/L non-subsidised — a 25.9% reduction driven by government policy.", a: C.teal },
    { icon: "③", title: "Crude Oil Transmission",  body: "2022 peak at $100.93/bbl (Ukraine war). Brent-to-pump correlation > 0.98 across all tracked countries.", a: C.amber },
    { icon: "④", title: "Tax Policy Divergence",   body: "Europe avg gasoline tax > 55%; Middle East < 10%. Carbon-tax countries price fuel $0.78/L higher. t-test: p = 0.005.", a: C.navy },
    { icon: "⑤", title: "Affordability Pressure",  body: "Pakistan & Bangladesh spend > 15% of daily wage on 1L. Singapore & Japan < 5% despite higher absolute prices.", a: C.coral },
  ];
  findings.slice(0, 2).forEach(({ icon, title, body, a }, i) => {
    const cx = 0.4 + i * 4.85, cy = 1.35, cw = 4.6, ch = 1.55;
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: C.white }, line: { color: C.greylt, pt: 1 }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: 0.07, fill: { color: a }, line: { color: a } });
    s.addText(`${icon}  ${title}`, { x: cx+0.18, y: cy+0.15, w: cw-0.3, h: 0.38, fontSize: 13, bold: true, color: C.navy, fontFace: "Calibri" });
    s.addText(body, { x: cx+0.18, y: cy+0.55, w: cw-0.3, h: 0.9, fontSize: 10, color: "444444", fontFace: "Calibri", wrap: true, lineSpacingMultiple: 1.3 });
  });
  findings.slice(2).forEach(({ icon, title, body, a }, i) => {
    const cx = 0.4 + i * 3.22, cy = 3.1, cw = 3.0, ch = 2.2;
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: C.white }, line: { color: C.greylt, pt: 1 }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: 0.07, fill: { color: a }, line: { color: a } });
    s.addText(`${icon}  ${title}`, { x: cx+0.15, y: cy+0.15, w: cw-0.22, h: 0.4, fontSize: 12, bold: true, color: C.navy, fontFace: "Calibri", wrap: true });
    s.addText(body, { x: cx+0.15, y: cy+0.58, w: cw-0.22, h: 1.5, fontSize: 9.5, color: "444444", fontFace: "Calibri", wrap: true, lineSpacingMultiple: 1.35 });
  });
}

// ── Slides 3-4: Global ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  lightBg(s); sectionTag(s, "Section 1"); lightTitle(s, "Global Fuel Price Landscape");
  s.addImage({ path: IMG.fig1, x: 0.3, y: 1.3, w: 9.4, h: 4.0 });
  s.addText("60 countries · Data as of March 2026  ·  Global avg $1.10/L  ·  Range: $0.02 (Venezuela) – $2.10 (Netherlands)", {
    x: 0.3, y: 5.3, w: 9.4, h: 0.25, fontSize: 8.5, color: C.grey, fontFace: "Calibri", align: "center",
  });
}
{
  const s = pres.addSlide();
  darkBg(s); sectionTag(s, "Section 1");
  s.addText("Global Price Highlights", { x: 0.5, y: 0.55, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.white, fontFace: "Calibri" });
  const bigStats = [
    { v: "$1.10", l: "Global Average\nUSD / Litre",      a: C.teal },
    { v: "$0.50", l: "Std Deviation\n(High Dispersion)", a: C.amber },
    { v: "$2.10", l: "Highest Price\n(Netherlands)",     a: C.coral },
    { v: "$0.02", l: "Lowest Price\n(Venezuela)",        a: C.grey },
  ];
  bigStats.forEach(({ v, l, a }, i) => {
    const bx = 0.4 + i * 2.38, by = 1.55, bw = 2.15, bh = 1.5;
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: bw, h: bh, fill: { color: C.white, transparency: 92 }, line: { color: a, pt: 2 } });
    s.addText(v, { x: bx, y: by+0.15, w: bw, h: 0.7, fontSize: 34, bold: true, color: a, fontFace: "Calibri", align: "center" });
    s.addText(l, { x: bx, y: by+0.88, w: bw, h: 0.55, fontSize: 10, color: C.greylt, fontFace: "Calibri", align: "center", lineSpacingMultiple: 1.3 });
  });
  const insights = [
    ["Europe",      "$1.71 / L", "Highest regional average — driven by heavy excise & carbon taxes"],
    ["Middle East", "$0.76 / L", "Lowest regional average — heavily subsidised by oil-producing states"],
    ["Asian avg",   "$1.10 / L", "Matches global mean; wide intra-region spread ($0.40 – $1.90)"],
  ];
  insights.forEach(([region, price, note], i) => {
    const ry = 3.45 + i * 0.63;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: ry, w: 9.2, h: 0.55, fill: { color: C.white, transparency: 92 }, line: { color: C.white, transparency: 80, pt: 1 } });
    s.addText(region, { x: 0.6,  y: ry+0.08, w: 1.7,  h: 0.38, fontSize: 12, bold: true, color: C.teal,   fontFace: "Calibri" });
    s.addText(price,  { x: 2.3,  y: ry+0.08, w: 1.5,  h: 0.38, fontSize: 14, bold: true, color: C.white,  fontFace: "Calibri" });
    s.addText(note,   { x: 3.85, y: ry+0.1,  w: 5.55, h: 0.36, fontSize: 10.5,           color: C.greylt, fontFace: "Calibri" });
  });
}

// ── Slides 5-6: Time Series ───────────────────────────────────────────────────
{
  const s = pres.addSlide();
  lightBg(s); sectionTag(s, "Section 2"); lightTitle(s, "Time-Series Analysis  (2015 – 2026)");
  s.addImage({ path: IMG.fig2, x: 0.3, y: 1.3, w: 9.4, h: 4.0 });
  s.addText("Monthly gasoline prices · 10 countries · Brent crude annual avg · YoY heatmap · Waterfall chart", {
    x: 0.3, y: 5.3, w: 9.4, h: 0.25, fontSize: 8.5, color: C.grey, fontFace: "Calibri", align: "center",
  });
}
{
  const s = pres.addSlide();
  darkBg(s); sectionTag(s, "Section 2");
  s.addText("Crude Oil Market & Price Transmission", { x: 0.5, y: 0.55, w: 9, h: 0.65, fontSize: 28, bold: true, color: C.white, fontFace: "Calibri" });
  const events = [
    { yr: "2015–16", a: C.coral, title: "OPEC Price War",      body: "Brent plunged to $44/bbl.\nUS shale boom flooded supply." },
    { yr: "2020",    a: C.coral, title: "COVID-19 Collapse",   body: "Demand crash drove Brent\nto $41/bbl. YoY: −35%." },
    { yr: "2021",    a: C.teal,  title: "Post-COVID Recovery", body: "Fastest rebound on record.\nBrent surged +70% YoY." },
    { yr: "2022",    a: C.amber, title: "Ukraine War Peak",    body: "Brent peaked at $100.93/bbl.\nEnergy crisis swept Europe." },
    { yr: "2025–26", a: C.teal,  title: "Hormuz Crisis Spike", body: "Supply shock: $92/bbl.\nMiddle East tensions escalate." },
  ];
  events.forEach(({ yr, a, title, body }, i) => {
    const ex = 0.4 + i * 1.88, ey = 1.45, ew = 1.75, eh = 2.8;
    s.addShape(pres.shapes.RECTANGLE, { x: ex, y: ey, w: ew, h: eh, fill: { color: C.white, transparency: 90 }, line: { color: a, pt: 2 } });
    s.addShape(pres.shapes.RECTANGLE, { x: ex, y: ey, w: ew, h: 0.07, fill: { color: a }, line: { color: a } });
    s.addText(yr,    { x: ex+0.1, y: ey+0.12, w: ew-0.15, h: 0.3,  fontSize: 11, bold: true, color: a,       fontFace: "Calibri" });
    s.addText(title, { x: ex+0.1, y: ey+0.42, w: ew-0.15, h: 0.5,  fontSize: 11, bold: true, color: C.white, fontFace: "Calibri", wrap: true });
    s.addText(body,  { x: ex+0.1, y: ey+0.96, w: ew-0.15, h: 1.6,  fontSize: 9.5,            color: C.greylt, fontFace: "Calibri", wrap: true, lineSpacingMultiple: 1.4 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 4.55, w: 9.2, h: 0.75, fill: { color: C.teal, transparency: 85 }, line: { color: C.teal, pt: 1 } });
  s.addText("Statistical finding:  Brent crude price correlates with pump gasoline price at r > 0.98 across ALL 10 tracked countries — confirming near-perfect transmission of crude oil shocks to retail fuel prices.", {
    x: 0.6, y: 4.62, w: 8.8, h: 0.62, fontSize: 11, color: C.white, fontFace: "Calibri", wrap: true, lineSpacingMultiple: 1.3,
  });
}

// ── Slides 7-8: Asia ──────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  lightBg(s); sectionTag(s, "Section 3"); lightTitle(s, "Asia Fuel Market — Deep Dive");
  s.addImage({ path: IMG.fig3, x: 0.3, y: 1.3, w: 9.4, h: 4.0 });
  s.addText("22 Asian countries · Income, subsidy, import dependency, EV adoption, CO₂, fuel burden", {
    x: 0.3, y: 5.3, w: 9.4, h: 0.25, fontSize: 8.5, color: C.grey, fontFace: "Calibri", align: "center",
  });
}
{
  const s = pres.addSlide();
  lightBg(s); sectionTag(s, "Section 3"); lightTitle(s, "Asia: Affordability & Subsidy Impact");
  statCard(s, 0.4, 1.35,         3.8, 1.2, "9 / 22",  "Asian nations still\nsubsidise fuel",              C.coral);
  statCard(s, 0.4, 1.35 + 1.37, 3.8, 1.2, "-25.9%",  "Average price reduction\nfrom subsidies",           C.teal);
  statCard(s, 0.4, 1.35 + 2.74, 3.8, 1.2, "$0.31",   "Per-litre saving for\nsubsidised consumers",        C.amber);

  const header = ["Country","Gas (USD/L)","% Daily Wage","Burden"].map(t => ({
    text: t, options: { bold: true, color: C.white, fill: { color: C.navy }, fontSize: 10 },
  }));
  const rows = [
    ["Afghanistan","0.72","35%","Critical"], ["Timor-Leste","0.86","30%","Critical"],
    ["Myanmar","0.95","24%","Critical"],     ["Nepal","1.02","21%","Critical"],
    ["Bangladesh","1.05","20%","Critical"],  ["Pakistan","0.82","14%","Moderate"],
    ["India","1.17","13%","Moderate"],       ["Vietnam","1.08","11%","Moderate"],
    ["Brunei","0.38","1%","Affordable"],     ["Singapore","1.89","2%","Affordable"],
  ];
  const burdenColor = b => b==="Critical"?"E63946":b==="Moderate"?"E76F51":"2A9D8F";
  const dataRows = rows.map(([c, g, w, b]) => [
    { text: c, options: { fontSize: 9 } }, { text: g, options: { fontSize: 9, align: "center" } },
    { text: w, options: { fontSize: 9, align: "center" } },
    { text: b, options: { fontSize: 9, bold: true, color: burdenColor(b), align: "center" } },
  ]);
  s.addTable([header, ...dataRows], {
    x: 4.6, y: 1.35, w: 5.1, h: 4.15,
    colW: [1.5, 1.15, 1.2, 1.25],
    border: { pt: 0.5, color: C.greylt }, fill: { color: C.white }, rowH: 0.36,
  });
}

// ── Slides 9-10: Tax ──────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  lightBg(s); sectionTag(s, "Section 4"); lightTitle(s, "Fuel Tax & Policy Analysis");
  s.addImage({ path: IMG.fig4, x: 0.3, y: 1.3, w: 9.4, h: 4.0 });
  s.addText("30 countries · Stacked tax structure · Effective tax rates · Carbon tax premium · Regional heatmap", {
    x: 0.3, y: 5.3, w: 9.4, h: 0.25, fontSize: 8.5, color: C.grey, fontFace: "Calibri", align: "center",
  });
}
{
  const s = pres.addSlide();
  darkBg(s); sectionTag(s, "Section 4");
  s.addText("Tax Policy Insights", { x: 0.5, y: 0.55, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.white, fontFace: "Calibri" });
  [
    { v: "56.7%",  l: "Europe avg\ngasoline tax",     a: C.coral },
    { v: "18.5%",  l: "Middle East avg\ngasoline tax", a: C.teal  },
    { v: "+$0.78", l: "Carbon tax\nprice premium",    a: C.amber },
    { v: "p=0.005",l: "t-test: High vs\nLow tax",     a: C.grey  },
  ].forEach(({ v, l, a }, i) => {
    const bx = 0.4 + i * 2.38, by = 1.45, bw = 2.1, bh = 1.25;
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: bw, h: bh, fill: { color: C.white, transparency: 92 }, line: { color: a, pt: 2 } });
    s.addText(v, { x: bx, y: by+0.1, w: bw, h: 0.6, fontSize: 28, bold: true, color: a, fontFace: "Calibri", align: "center" });
    s.addText(l, { x: bx, y: by+0.72, w: bw, h: 0.45, fontSize: 10, color: C.greylt, fontFace: "Calibri", align: "center", lineSpacingMultiple: 1.3 });
  });
  const hdr = ["Region","Gas Tax %","Diesel Tax %","VAT %","Eff. Rate"].map(t => ({
    text: t, options: { bold: true, color: C.white, fill: { color: C.navy }, fontSize: 10 },
  }));
  const taxRows = [
    ["Europe","56.7","49.9","21.7","0.57"],["East Asia","40.0","33.3","11.0","0.40"],
    ["Oceania","33.0","33.0","10.0","0.33"],["South Asia","34.3","31.3","10.7","0.43"],
    ["S. America","28.0","25.0","0.0","0.28"],["N. America","23.3","22.7","7.0","0.23"],
    ["SE Asia","19.5","15.3","7.8","0.20"],["Africa","19.0","20.0","11.3","0.19"],
    ["Middle East","18.5","11.8","12.3","0.20"],
  ].map(r => r.map(t => ({ text: t, options: { fontSize: 9 } })));
  s.addTable([hdr, ...taxRows], {
    x: 0.4, y: 2.95, w: 9.2, h: 2.5,
    colW: [2.0,1.8,1.8,1.6,1.8],
    border: { pt: 0.5, color: "2A4060" }, fill: { color: "14263A" }, rowH: 0.26,
  });
}

// ── Slide 11: Statistical Analysis ───────────────────────────────────────────
{
  const s = pres.addSlide();
  lightBg(s); sectionTag(s, "Statistics"); lightTitle(s, "Statistical Analysis Summary");
  const tests = [
    {
      title: "Welch t-test", sub: "High-Tax vs Low-Tax Countries",
      stats: [["High-tax mean","$1.59 / L"],["Low-tax mean","$0.93 / L"],["t-statistic","3.715"],["p-value","0.0052  ✓"]],
      result: "Significant difference confirmed", a: C.coral,
    },
    {
      title: "Pearson Correlation", sub: "Import Dependency ~ Gasoline Price",
      stats: [["Correlation r","0.6772"],["p-value","0.0005  ✓"],["Countries","22 Asian"],["Interpretation","Strong positive"]],
      result: "Higher import dependency = Higher prices", a: C.teal,
    },
    {
      title: "Brent Transmission", sub: "Crude Oil to Pump Price (per country)",
      stats: [["Germany","r = 0.9984"],["Japan","r = 0.9979"],["China","r = 0.9968"],["Lowest (MY)","r = 0.9841"]],
      result: "Near-perfect transmission globally", a: C.amber,
    },
  ];
  tests.forEach(({ title, sub, stats, result, a }, i) => {
    const cx = 0.4 + i * 3.2, cy = 1.35, cw = 3.0, ch = 4.05;
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: C.white }, line: { color: C.greylt, pt: 1 }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: 0.07, fill: { color: a }, line: { color: a } });
    s.addText(title, { x: cx+0.15, y: cy+0.15, w: cw-0.25, h: 0.38, fontSize: 14, bold: true, color: C.navy, fontFace: "Calibri" });
    s.addText(sub,   { x: cx+0.15, y: cy+0.52, w: cw-0.25, h: 0.35, fontSize: 9.5, color: C.grey, fontFace: "Calibri" });
    stats.forEach(([k, v], j) => {
      const ry = cy + 1.0 + j * 0.52;
      s.addShape(pres.shapes.RECTANGLE, { x: cx+0.12, y: ry, w: cw-0.22, h: 0.44, fill: { color: C.card }, line: { color: C.greylt, pt: 0.5 } });
      s.addText(k, { x: cx+0.2,          y: ry+0.08, w: cw*0.55, h: 0.28, fontSize: 9,    color: C.grey,  fontFace: "Calibri" });
      s.addText(v, { x: cx + cw * 0.5,   y: ry+0.06, w: cw*0.46, h: 0.32, fontSize: 10.5, bold: true, color: C.navy, fontFace: "Calibri", align: "right" });
    });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: cx+0.12, y: cy+ch-0.62, w: cw-0.22, h: 0.44,
      fill: { color: a, transparency: 88 }, line: { color: a, pt: 1 }, rectRadius: 0.06,
    });
    s.addText(result, {
      x: cx+0.12, y: cy+ch-0.62, w: cw-0.22, h: 0.44,
      fontSize: 9, bold: true, color: a, fontFace: "Calibri", align: "center", valign: "middle", margin: 0,
    });
  });
}

// ── Slide 12: Conclusions ─────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  darkBg(s);
  s.addShape(pres.shapes.OVAL, { x: 7.0, y: -0.5, w: 4.0, h: 4.0, fill: { color: C.teal, transparency: 88 }, line: { color: C.teal, transparency: 75 } });
  s.addShape(pres.shapes.OVAL, { x: -0.5, y: 3.5, w: 3.0, h: 3.0, fill: { color: C.coral, transparency: 88 }, line: { color: C.coral, transparency: 75 } });
  s.addText("Conclusions & Recommendations", { x: 0.5, y: 0.35, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.white, fontFace: "Calibri" });
  const conclusions = [
    { num: "01", head: "Tax Reform is the Primary Price Driver",      body: "Europe's fuel taxes (>55%) account for more than half the price at the pump. Policymakers should prioritise excise restructuring over supply-side measures.", a: C.teal  },
    { num: "02", head: "Subsidies Distort Markets but Protect Poor", body: "Fuel subsidies lower prices by ~26% in Asia, but cost billions fiscally. Targeted cash transfers may better address affordability without market distortions.", a: C.amber },
    { num: "03", head: "Crude Oil Shocks Transmit Immediately",      body: "With r > 0.98, pump prices track Brent crude almost perfectly. Countries should build strategic reserves and hedging mechanisms to buffer supply shocks.", a: C.coral },
    { num: "04", head: "EV Transition Requires Income Threshold",    body: "EV adoption correlates strongly with income (r ~ 0.65). Low-income Asian nations remain locked into fossil fuel dependency; targeted EV subsidies could accelerate transition.", a: C.grey  },
  ];
  conclusions.forEach(({ num, head, body, a }, i) => {
    const row = Math.floor(i / 2), col = i % 2;
    const cx = 0.4 + col * 4.85, cy = 1.3 + row * 1.9, cw = 4.55, ch = 1.75;
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: C.white, transparency: 92 }, line: { color: a, pt: 1.5 } });
    s.addText(num,  { x: cx+0.12, y: cy+0.12, w: 0.55,      h: 0.55, fontSize: 22, bold: true, color: a,       fontFace: "Calibri" });
    s.addText(head, { x: cx+0.7,  y: cy+0.12, w: cw-0.85,   h: 0.5,  fontSize: 12, bold: true, color: C.white, fontFace: "Calibri", wrap: true });
    s.addText(body, { x: cx+0.12, y: cy+0.7,  w: cw-0.22,   h: 0.95, fontSize: 9.5,            color: C.greylt, fontFace: "Calibri", wrap: true, lineSpacingMultiple: 1.35 });
  });
}

// ── Slide 13: End ─────────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  darkBg(s);
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0,     w: 10, h: 0.18, fill: { color: C.teal  }, line: { color: C.teal  } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.445, w: 10, h: 0.18, fill: { color: C.coral }, line: { color: C.coral } });
  s.addShape(pres.shapes.OVAL,      { x: 3.5, y: 0.5, w: 3, h: 3, fill: { color: C.teal, transparency: 92 }, line: { color: C.teal, transparency: 80 } });
  s.addText("Thank You",                       { x: 1, y: 1.3, w: 8, h: 1.1, fontSize: 52, bold: true, color: C.white, fontFace: "Calibri", align: "center" });
  s.addText("Global & Asia Fuel Price Analysis", { x: 1, y: 2.45, w: 8, h: 0.45, fontSize: 18, color: C.teal, fontFace: "Calibri", align: "center" });
  s.addText("Data sources: GlobalPetrolPrices · IEA · World Bank · EIA · OPEC\nAnalysis period: 2015 – 2026  ·  60 countries  ·  9 regions  ·  6 datasets", {
    x: 1, y: 3.1, w: 8, h: 0.7, fontSize: 11, color: C.grey, fontFace: "Calibri", align: "center", lineSpacingMultiple: 1.5,
  });
  s.addShape(pres.shapes.OVAL, { x: 4.25, y: 4.1, w: 1.5, h: 0.65, fill: { color: C.teal, transparency: 80 }, line: { color: C.teal } });
  s.addText("13 Slides", { x: 4.25, y: 4.1, w: 1.5, h: 0.65, fontSize: 11, bold: true, color: C.white, fontFace: "Calibri", align: "center", valign: "middle", margin: 0 });
}

// ─── Save ─────────────────────────────────────────────────────────────────────
const outPath = path.join(OUTDIR, "fuel_price_analysis.pptx");
pres.writeFile({ fileName: outPath })
  .then(() => console.log("Saved:", outPath))
  .catch(e  => { console.error(e); process.exit(1); });
