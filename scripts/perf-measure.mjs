// Performance measurement for The Human Thread. Run against a production
// server (`npm run build && npm run start`), never `next dev`.
//
//   node scripts/perf-measure.mjs --label before [--url http://localhost:3000] [--runs 3]
//                                 [--keep-trace] [--headed] [--scroll-ms 30000]
//
// Writes docs/perf/<label>.json (every raw sample plus medians) and prints a
// summary. The same script is rerun after each stage so numbers stay
// comparable. Methodology is written up in docs/perf/baseline.md.
//
// Per run (fresh browser context, 1440x900, dark theme):
//   1. Load: LCP, CLS during load, transferred JS, DOM nodes.
//   2. Panel open: clicks one featured card and one chronicle row per era
//      (26 samples) and records each click's Event Timing duration (the INP
//      measure: input → next paint) plus click → first frame with the dialog.
//   3. Scroll, twice — CPU unthrottled and at 4x throttle: 30 s of wheel input
//      (100 px every 50 ms, wall-clock paced) under a Chrome trace. Long tasks
//      come from the trace (renderer main-thread tasks > 50 ms); dropped frames
//      from requestAnimationFrame gaps; CLS accumulated over the scroll.
//   4. DOM nodes after walking every era to the bottom of the page.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, createWriteStream } from "node:fs";
import { createGzip } from "node:zlib";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const LABEL = opt("label", "run");
const URL_ = opt("url", "http://localhost:3000");
const RUNS = Number(opt("runs", "3"));
const SCROLL_MS = Number(opt("scroll-ms", "30000"));
const KEEP_TRACE = args.includes("--keep-trace");
// Headed runs use the machine's real GPU; headless in a GPU-less container
// composites in software and reads pessimistic on frame metrics.
const HEADED = args.includes("--headed");
const OUT_DIR = join(ROOT, "docs/perf");
mkdirSync(OUT_DIR, { recursive: true });

const FRAME_MS = 1000 / 60;

// ── in-page instrumentation, installed before any app code runs ──────────
const INIT = () => {
  localStorage.setItem("theme", "dark");
  const m = (window.__perf = {
    lcp: 0,
    cls: 0,
    clsEntries: [],
    longtasks: [],
    events: [],
    frames: null,
  });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) m.lcp = e.renderTime || e.loadTime || e.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      if (e.hadRecentInput) continue;
      m.cls += e.value;
      m.clsEntries.push({ t: e.startTime, v: e.value });
    }
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) m.longtasks.push({ t: e.startTime, d: e.duration });
  }).observe({ type: "longtask", buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      if (e.interactionId) m.events.push({ name: e.name, t: e.startTime, d: e.duration, id: e.interactionId });
    }
  }).observe({ type: "event", durationThreshold: 16, buffered: true });
  m.startFrames = () => {
    const f = (m.frames = { gaps: [], stop: false });
    let last = performance.now();
    const tick = (now) => {
      f.gaps.push(now - last);
      last = now;
      if (!f.stop) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
};

const median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const pct = (xs, p) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)];
};
const round = (x, d = 1) => (x == null ? null : Math.round(x * 10 ** d) / 10 ** d);

async function domNodes(page) {
  return page.evaluate(() => document.getElementsByTagName("*").length);
}

async function newPage(browser) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });
  await context.addInitScript(INIT);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(URL_, { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForTimeout(3000); // hero intro settles
  return { context, page, errors };
}

// ── 1. load ──────────────────────────────────────────────────────────────
async function measureLoad(browser) {
  const { context, page, errors } = await newPage(browser);
  const r = await page.evaluate(() => {
    const res = performance.getEntriesByType("resource");
    const js = res.filter((e) => e.initiatorType === "script" || /\.js(\?|$)/.test(e.name));
    const nav = performance.getEntriesByType("navigation")[0];
    return {
      lcp: window.__perf.lcp,
      cls: window.__perf.cls,
      jsTransferKB: js.reduce((s, e) => s + e.transferSize, 0) / 1024,
      jsDecodedKB: js.reduce((s, e) => s + e.decodedBodySize, 0) / 1024,
      jsFiles: js.length,
      domContentLoaded: nav.domContentLoadedEventEnd,
      domNodes: document.getElementsByTagName("*").length,
      loadLongtasks: window.__perf.longtasks.length,
      loadLongtaskMs: window.__perf.longtasks.reduce((s, e) => s + e.d, 0),
    };
  });
  await context.close();
  return { ...r, errors };
}

// ── 2. panel open ────────────────────────────────────────────────────────
async function measurePanel(browser) {
  const { context, page, errors } = await newPage(browser);
  const samples = [];
  const eraIds = await page.evaluate(() =>
    [...document.querySelectorAll("section[id^=era-]")].map((s) => s.id)
  );

  async function clickAndMeasure(selector, kind, eraId) {
    const el = await page.$(selector);
    if (!el) return;
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(900); // let the helix settle and lazy rows mount
    const box = await el.boundingBox();
    if (!box) return;
    // "Opened" = a modal dialog appeared (pre-Stage-1 UI) or the reading
    // pane is showing a different title than before the click (three-pane UI).
    await page.evaluate(() => {
      window.__perf.events = [];
      const w = (window.__open = { click: 0, frame: 0, before: document.getElementById("rp-title")?.textContent ?? null });
      window.__shown = () =>
        !!document.querySelector("[role=dialog]") ||
        (!!document.querySelector('.rp[data-open="true"] #rp-title') &&
          document.getElementById("rp-title").textContent !== w.before);
      document.addEventListener("click", () => (w.click = performance.now()), { capture: true, once: true });
      const mo = new MutationObserver(() => {
        if (window.__shown()) {
          mo.disconnect();
          requestAnimationFrame(() => requestAnimationFrame(() => (w.frame = performance.now())));
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    });
    await page.mouse.click(box.x + box.width / 2, box.y + Math.min(box.height / 2, 120));
    await page.waitForTimeout(700);
    const r = await page.evaluate(() => {
      const ev = window.__perf.events;
      const byId = new Map();
      for (const e of ev) byId.set(e.id, Math.max(byId.get(e.id) ?? 0, e.d));
      return {
        interaction: byId.size ? Math.max(...byId.values()) : null,
        toFrame: window.__open.frame && window.__open.click ? window.__open.frame - window.__open.click : null,
        opened: window.__shown(),
      };
    });
    samples.push({ eraId, kind, ...r });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(700);
  }

  for (const id of eraIds) {
    // Featured cards mount lazily near the viewport: bring the era in first.
    await page.evaluate((i) => document.getElementById(i).scrollIntoView(), id);
    await page.waitForTimeout(1200);
    await page.waitForSelector(`#${id} .timeline-card, #${id} .s-card-hit`, { timeout: 10000 }).catch(() => null);
    // Two opens per era: a featured card and a list row (pre-Stage-1), or
    // the era's first and seventh card (three-pane stream).
    await clickAndMeasure(`#${id} .timeline-card, #${id} .s-card-hit`, "card", id);
    // (Row blocks hold at most six cards, so index across the era, not the block.)
    const second = (await page.$(`#${id} .chronicle-row`)) ? `#${id} .chronicle-row` : `#${id} [data-event="${id.slice(4)}:6"] .s-card-hit`;
    await clickAndMeasure(second, "card-2", id);
  }
  await context.close();
  // Event Timing drops interactions under its 16 ms threshold: those count as 16.
  const inter = samples.filter((s) => s.opened).map((s) => s.interaction ?? 16);
  const frames = samples.filter((s) => s.opened && s.toFrame != null).map((s) => s.toFrame);
  return {
    samples,
    opened: samples.filter((s) => s.opened).length,
    interactionP50: median(inter),
    interactionP95: pct(inter, 95),
    toFrameP50: median(frames),
    toFrameP95: pct(frames, 95),
    errors,
  };
}

// ── 3. scroll under trace ────────────────────────────────────────────────
function analyseTrace(events) {
  // Renderer main thread = the thread named CrRendererMain in the renderer
  // that ran our page; take the busiest one.
  const names = new Map();
  for (const e of events) {
    if (e.ph === "M" && e.name === "thread_name" && e.args?.name === "CrRendererMain") {
      names.set(`${e.pid}:${e.tid}`, true);
    }
  }
  const tasksBy = new Map();
  for (const e of events) {
    if (e.ph !== "X" || !names.has(`${e.pid}:${e.tid}`)) continue;
    // Each task appears twice, as RunTask wrapping ThreadControllerImpl::RunTask;
    // count only the inner one.
    if (e.name !== "ThreadControllerImpl::RunTask") continue;
    const k = `${e.pid}:${e.tid}`;
    if (!tasksBy.has(k)) tasksBy.set(k, []);
    tasksBy.get(k).push(e);
  }
  let main = [];
  for (const list of tasksBy.values()) {
    if (list.reduce((s, e) => s + (e.dur || 0), 0) > main.reduce((s, e) => s + (e.dur || 0), 0)) main = list;
  }
  const long = main.filter((e) => e.dur / 1000 > 50).map((e) => e.dur / 1000);
  let droppedReported = 0;
  let presented = 0;
  for (const e of events) {
    if (e.name === "PipelineReporter" && e.ph === "b") {
      const st = e.args?.chrome_frame_reporter?.state;
      if (st === "STATE_DROPPED") droppedReported++;
      else if (st === "STATE_PRESENTED_ALL" || st === "STATE_PRESENTED_PARTIAL") presented++;
    }
  }
  return {
    mainTasks: main.length,
    longTasks: long.length,
    longTaskTotalMs: long.reduce((s, d) => s + d, 0),
    longTaskMaxMs: long.length ? Math.max(...long) : 0,
    longTaskHistogram: {
      "50-100": long.filter((d) => d < 100).length,
      "100-250": long.filter((d) => d >= 100 && d < 250).length,
      "250+": long.filter((d) => d >= 250).length,
    },
    pipelineDropped: droppedReported,
    pipelinePresented: presented,
  };
}

async function measureScroll(browser, throttle, runIndex) {
  const { context, page, errors } = await newPage(browser);
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: throttle });
  const clsBefore = await page.evaluate(() => window.__perf.cls);
  await page.evaluate(() => {
    window.__perf.longtasks = [];
    window.__perf.startFrames();
  });

  // CPU sampling profile on the first unthrottled run: attributes main-thread
  // time to script chunks / functions (production bundles, so chunk names).
  const profile = runIndex === 0 && throttle === 1;
  if (profile) {
    await cdp.send("Profiler.enable");
    await cdp.send("Profiler.setSamplingInterval", { interval: 500 });
    await cdp.send("Profiler.start");
  }

  const traceEvents = [];
  cdp.on("Tracing.dataCollected", (d) => traceEvents.push(...d.value));
  const traceDone = new Promise((r) => cdp.once("Tracing.tracingComplete", r));
  await cdp.send("Tracing.start", {
    traceConfig: {
      recordMode: "recordContinuously",
      includedCategories: [
        "devtools.timeline",
        "disabled-by-default-devtools.timeline",
        "disabled-by-default-devtools.timeline.frame",
        "toplevel",
        "benchmark",
        "cc",
        "blink.user_timing",
      ],
    },
    transferMode: "ReportEvents",
  });

  await page.mouse.move(720, 450);
  const start = Date.now();
  let steps = 0;
  while (Date.now() - start < SCROLL_MS) {
    const due = start + steps * 50;
    const wait = due - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    await page.mouse.wheel(0, 100);
    steps++;
  }
  await page.waitForTimeout(500);

  await cdp.send("Tracing.end");
  await traceDone;
  const cpu = profile ? summariseProfile((await cdp.send("Profiler.stop")).profile) : null;
  const inPage = await page.evaluate(() => {
    const f = window.__perf.frames;
    f.stop = true;
    return {
      gaps: f.gaps,
      longtasks: window.__perf.longtasks,
      cls: window.__perf.cls,
      scrollY: window.scrollY,
      height: document.documentElement.scrollHeight,
      domNodes: document.getElementsByTagName("*").length,
    };
  });
  const counters = await cdp.send("Memory.getDOMCounters").catch(() => null);
  await context.close();

  const gaps = inPage.gaps.slice(1);
  const dropped = gaps.reduce((s, g) => s + Math.max(0, Math.round(g / FRAME_MS) - 1), 0);
  const trace = analyseTrace(traceEvents);
  if (KEEP_TRACE && runIndex === 0) {
    const file = join(OUT_DIR, "traces", `${LABEL}-scroll-${throttle}x.json.gz`);
    mkdirSync(dirname(file), { recursive: true });
    await new Promise((res) => {
      const gz = createGzip();
      gz.pipe(createWriteStream(file)).on("finish", res);
      gz.end(JSON.stringify({ traceEvents }));
    });
  }
  return {
    throttle,
    wheelSteps: steps,
    scrolledPx: inPage.scrollY,
    pageHeight: inPage.height,
    frames: gaps.length,
    droppedFrames: dropped,
    droppedPct: (dropped / (gaps.length + dropped)) * 100,
    worstFrameMs: Math.max(...gaps),
    p95FrameMs: pct(gaps, 95),
    longTasksInPage: inPage.longtasks.length,
    clsDuringScroll: inPage.cls - clsBefore,
    domNodesAfter: inPage.domNodes,
    jsEventListeners: counters?.jsEventListeners ?? null,
    ...trace,
    threadBusyMs: threadBusy(traceEvents),
    cpu,
    errors,
  };
}

// Busy time per thread (top-level tasks only), e.g. renderer main vs the
// compositor / GPU-process threads that do raster and compositing.
function threadBusy(events) {
  const tn = new Map();
  const pn = new Map();
  for (const e of events) {
    if (e.ph !== "M") continue;
    if (e.name === "thread_name") tn.set(`${e.pid}:${e.tid}`, e.args.name);
    if (e.name === "process_name") pn.set(e.pid, e.args.name);
  }
  const busy = {};
  for (const e of events) {
    if (e.ph !== "X" || e.name !== "ThreadControllerImpl::RunTask") continue;
    const k = `${pn.get(e.pid) ?? e.pid}/${tn.get(`${e.pid}:${e.tid}`) ?? e.tid}`;
    busy[k] = (busy[k] ?? 0) + e.dur / 1000;
  }
  return Object.fromEntries(
    Object.entries(busy)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([k, v]) => [k, Math.round(v)])
  );
}

// Self time by script file and by function from a CPU profile.
function summariseProfile(profile) {
  const dt = new Map();
  const { samples, timeDeltas, nodes } = profile;
  for (let i = 0; i < samples.length; i++) dt.set(samples[i], (dt.get(samples[i]) ?? 0) + (timeDeltas[i] ?? 0) / 1000);
  const byFile = {};
  const byFn = {};
  let total = 0;
  for (const n of nodes) {
    const ms = dt.get(n.id) ?? 0;
    if (!ms) continue;
    total += ms;
    const f = n.callFrame;
    const file = f.url ? f.url.split("/").pop().replace(/\?.*$/, "") : `(${f.functionName || "native"})`;
    byFile[file] = (byFile[file] ?? 0) + ms;
    const fn = `${f.functionName || "(anonymous)"} @ ${file}:${f.lineNumber}:${f.columnNumber}`;
    byFn[fn] = (byFn[fn] ?? 0) + ms;
  }
  const top = (o, n) =>
    Object.entries(o)
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([k, v]) => ({ k, ms: Math.round(v), pct: Math.round((v / total) * 1000) / 10 }));
  return { totalMs: Math.round(total), byFile: top(byFile, 14), byFn: top(byFn, 20) };
}

// ── 4. DOM after visiting everything ─────────────────────────────────────
async function measureFullDom(browser, { expandAll = false } = {}) {
  const { context, page } = await newPage(browser);
  if (expandAll) {
    // Every era's full list open: the worst case for event-proportional DOM.
    await page.evaluate(() => document.querySelectorAll(".chronicle-more").forEach((b) => b.click()));
    await page.waitForTimeout(500);
  }
  const eraIds = await page.evaluate(() =>
    [...document.querySelectorAll("section[id^=era-]")].map((s) => s.id)
  );
  for (const id of eraIds) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView(), id);
    await page.waitForTimeout(250);
    // walk the section so every lazy row mounts
    const h = await page.evaluate((i) => document.getElementById(i).offsetHeight, id);
    for (let y = 0; y < h; y += 700) {
      await page.evaluate(() => window.scrollBy(0, 700));
      await page.waitForTimeout(60);
    }
  }
  await page.waitForTimeout(1000);
  const r = await page.evaluate(() => ({
    domNodes: document.getElementsByTagName("*").length,
    svgNodes: document.querySelectorAll("svg *").length,
    cards: document.querySelectorAll(".timeline-card, .s-card").length,
    chronicleRows: document.querySelectorAll(".chronicle-row").length,
    height: document.documentElement.scrollHeight,
  }));
  await context.close();
  return r;
}

// ── run ──────────────────────────────────────────────────────────────────
const DOM_ONLY = args.includes("--dom-only");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  headless: !HEADED,
  args: ["--enable-features=EventTiming"],
});
if (DOM_ONLY) {
  const collapsed = await measureFullDom(browser);
  const expanded = await measureFullDom(browser, { expandAll: true });
  await browser.close();
  const file = join(OUT_DIR, `${LABEL}-dom.json`);
  writeFileSync(file, JSON.stringify({ label: LABEL, date: new Date().toISOString(), collapsed, expanded }, null, 2) + "\n");
  console.log({ collapsed, expanded });
  process.exit(0);
}
const runs = [];
for (let i = 0; i < RUNS; i++) {
  console.log(`run ${i + 1}/${RUNS}: load`);
  const load = await measureLoad(browser);
  console.log(`run ${i + 1}/${RUNS}: panel`);
  const panel = await measurePanel(browser);
  console.log(`run ${i + 1}/${RUNS}: scroll 1x`);
  const scroll1x = await measureScroll(browser, 1, i);
  console.log(`run ${i + 1}/${RUNS}: scroll 4x`);
  const scroll4x = await measureScroll(browser, 4, i);
  runs.push({ load, panel, scroll1x, scroll4x });
}
console.log("full-page DOM walk");
const fullDom = await measureFullDom(browser);
const version = browser.version();
await browser.close();

const m = (f) => round(median(runs.map(f)));
const summary = {
  lcpMs: m((r) => r.load.lcp),
  clsLoad: round(median(runs.map((r) => r.load.cls)), 4),
  jsTransferKB: m((r) => r.load.jsTransferKB),
  jsDecodedKB: m((r) => r.load.jsDecodedKB),
  domNodesLoad: m((r) => r.load.domNodes),
  panelInteractionP50: m((r) => r.panel.interactionP50),
  panelInteractionP95: m((r) => r.panel.interactionP95),
  panelToFrameP95: m((r) => r.panel.toFrameP95),
  scroll1x: {
    longTasks: m((r) => r.scroll1x.longTasks),
    longTaskMaxMs: m((r) => r.scroll1x.longTaskMaxMs),
    droppedFrames: m((r) => r.scroll1x.droppedFrames),
    droppedPct: m((r) => r.scroll1x.droppedPct),
    p95FrameMs: m((r) => r.scroll1x.p95FrameMs),
    cls: round(median(runs.map((r) => r.scroll1x.clsDuringScroll)), 4),
    domNodesAfter: m((r) => r.scroll1x.domNodesAfter),
  },
  scroll4x: {
    longTasks: m((r) => r.scroll4x.longTasks),
    longTaskMaxMs: m((r) => r.scroll4x.longTaskMaxMs),
    longTaskTotalMs: m((r) => r.scroll4x.longTaskTotalMs),
    droppedFrames: m((r) => r.scroll4x.droppedFrames),
    droppedPct: m((r) => r.scroll4x.droppedPct),
    p95FrameMs: m((r) => r.scroll4x.p95FrameMs),
    scrolledPx: m((r) => r.scroll4x.scrolledPx),
    cls: round(median(runs.map((r) => r.scroll4x.clsDuringScroll)), 4),
  },
  domNodesFullWalk: fullDom.domNodes,
};

const out = {
  label: LABEL,
  url: URL_,
  date: new Date().toISOString(),
  chromium: version,
  runs: RUNS,
  summary,
  fullDom,
  raw: runs,
};
const file = join(OUT_DIR, `${LABEL}.json`);
writeFileSync(file, JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
console.log(`wrote ${file}`);
