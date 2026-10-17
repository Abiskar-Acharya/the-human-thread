// WCAG text-contrast audit at computed styles, both themes.
//
//   node scripts/contrast-audit.mjs --label before [--url http://localhost:3000]
//
// Mounts every era (walks the page), then for each element that directly
// owns visible text: composites its color over the stack of ancestor
// background colors (alpha included, element/ancestor opacity applied to the
// text), and checks the WCAG AA threshold for its size — 3:1 at >= 24px, or
// >= 18.66px bold; 4.5:1 otherwise. Background images and gradients are not
// sampled (the solid colour under them is used); aria-hidden ornaments are
// skipped. Writes docs/perf/<label>-contrast.json.
import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (n, f) => (args.indexOf(`--${n}`) >= 0 ? args[args.indexOf(`--${n}`) + 1] : f);
const LABEL = opt("label", "run");
const URL_ = opt("url", "http://localhost:3000");

const AUDIT = (band) => {
  // Computed colours arrive as rgb()/rgba(), or as color(srgb r g b / a) with
  // 0–1 channels when the source used color-mix().
  const parse = (c) => {
    let m = c.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
      return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 };
    }
    m = c.match(/color\(srgb ([^)]+)\)/);
    if (m) {
      const p = m[1].split(/[ /]+/).filter(Boolean).map(Number);
      return { r: p[0] * 255, g: p[1] * 255, b: p[2] * 255, a: p[3] ?? 1 };
    }
    return null;
  };
  const over = (top, bottom) => {
    const a = top.a + bottom.a * (1 - top.a);
    if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
    const mix = (k) => (top[k] * top.a + bottom[k] * bottom.a * (1 - top.a)) / a;
    return { r: mix("r"), g: mix("g"), b: mix("b"), a };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const bgOf = (el) => {
    const stack = [];
    for (let n = el; n; n = n.parentElement) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0) stack.push(c);
      if (c && c.a === 1) break;
    }
    let bg = parse(getComputedStyle(document.body).backgroundColor) ?? { r: 255, g: 255, b: 255, a: 1 };
    for (let i = stack.length - 1; i >= 0; i--) bg = over(stack[i], bg);
    return { ...bg, a: 1 };
  };
  const out = [];
  const seen = new Set();
  const root = band.root ? document.querySelector(band.root) : document.body;
  if (!root) return [];
  for (const el of root.querySelectorAll("*")) {
    if (el.closest("[aria-hidden=true]") || el.closest("svg") || el.closest("canvas")) continue;
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim()).join(" ");
    if (!own) continue;
    // Ornament runs ("///", "·", rules) are decoration, not reading text.
    if (/^[\/·|•—–\-\s]+$/.test(own)) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    // Only text that has settled: scroll-linked entrances (the helix) fade and
    // transform cards until they pass mid-viewport.
    if (rect.top < band.top || rect.bottom > band.bottom) continue;
    let opacity = 1;
    for (let n = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
    if (opacity < 0.05) continue; // hidden-by-animation, not readable text
    const fg0 = parse(cs.color);
    if (!fg0) continue;
    const bg = bgOf(el);
    const fg = over({ ...fg0, a: fg0.a * opacity }, bg);
    const size = parseFloat(cs.fontSize);
    const bold = Number(cs.fontWeight) >= 700;
    const large = size >= 24 || (bold && size >= 18.66);
    const need = large ? 3 : 4.5;
    const r = ratio(fg, bg);
    const cls = (el.getAttribute("class") || "").split(/\s+/).slice(0, 4).join(".");
    const key = `${el.tagName}.${cls}|${cs.color}|${size}`;
    const sample = own.slice(0, 48);
    out.push({ key, tag: el.tagName.toLowerCase(), cls, size, opacity: Math.round(opacity * 100) / 100, ratio: Math.round(r * 100) / 100, need, pass: r >= need, color: cs.color, sample });
    seen.add(key);
  }
  return out;
};

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const result = {};
for (const theme of ["dark", "light"]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
  const page = await ctx.newPage();
  await page.goto(URL_, { waitUntil: "networkidle" });
  await page.evaluate((t) => document.documentElement.classList.toggle("dark", t === "dark"), theme);
  await page.waitForTimeout(3500);
  // Step down the whole page; at each stop audit the settled band (below the
  // fixed header, above mid-viewport), so every element is measured at rest.
  const band = { top: 56, bottom: 470 };
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  let runs = [];
  for (let y = 0; y < height; y += 380) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(260);
    runs = runs.concat(await page.evaluate(AUDIT, band));
  }
  // The reading panel, opened from a chronicle row.
  await page.evaluate(() => document.getElementById("era-5")?.scrollIntoView());
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector("#era-5 .chronicle-row, #era-5 .s-card-hit")?.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(800);
  await page.click("#era-5 .chronicle-row, #era-5 .s-card-hit");
  await page.waitForTimeout(1800);
  runs = runs.concat(await page.evaluate(AUDIT, { top: 0, bottom: 10000, root: "[role=dialog], .rp" }));
  // Collapse duplicates: one row per (element class, colour, size).
  // Text whose ancestor opacity chain is < 0.95 was caught mid-transition
  // (scroll-scrubbed chapter intros, entrances): reported separately, not
  // counted as a resting-state failure.
  const transient = runs.filter((r) => r.opacity < 0.95);
  runs = runs.filter((r) => r.opacity >= 0.95);
  const byKey = new Map();
  for (const r of runs) {
    const prev = byKey.get(r.key);
    if (!prev) byKey.set(r.key, { ...r, count: 1 });
    else {
      prev.count++;
      if (r.ratio < prev.ratio) Object.assign(prev, { ratio: r.ratio, sample: r.sample });
    }
  }
  const rows = [...byKey.values()].sort((a, b) => a.ratio / a.need - b.ratio / b.need);
  const fails = rows.filter((r) => !r.pass);
  result[theme] = {
    textStyles: rows.length,
    failingStyles: fails.length,
    failingRuns: fails.reduce((s, r) => s + r.count, 0),
    totalRuns: rows.reduce((s, r) => s + r.count, 0),
    worst: fails.slice(0, 25),
    under11pxFailing: fails.filter((r) => r.size < 11).length,
    transientRuns: transient.length,
    transientFailing: transient.filter((r) => !r.pass).length,
    transientSamples: [...new Map(transient.filter((r) => !r.pass).map((r) => [r.key, r])).values()].slice(0, 10),
  };
  await ctx.close();
}
await browser.close();
mkdirSync(join(ROOT, "docs/perf"), { recursive: true });
writeFileSync(join(ROOT, `docs/perf/${LABEL}-contrast.json`), JSON.stringify(result, null, 2) + "\n");
for (const t of ["dark", "light"]) {
  const r = result[t];
  console.log(`${t}: at rest ${r.failingStyles}/${r.textStyles} text styles fail AA (${r.failingRuns}/${r.totalRuns} runs), ${r.under11pxFailing} failing styles under 11px; mid-transition ${r.transientFailing}/${r.transientRuns} runs below AA`);
  for (const w of r.worst.slice(0, 12)) console.log(`   ${w.ratio}:1 (need ${w.need}) ${w.size}px <${w.tag}> ${w.cls.slice(0, 50)} “${w.sample.slice(0, 32)}” ×${w.count}`);
}
