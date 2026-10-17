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

const AUDIT = () => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 };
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
  for (const el of document.querySelectorAll("body *")) {
    if (el.closest("[aria-hidden=true]") || el.closest("svg") || el.closest("canvas")) continue;
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim()).join(" ");
    if (!own) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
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
    out.push({ key, tag: el.tagName.toLowerCase(), cls, size, ratio: Math.round(r * 100) / 100, need, pass: r >= need, color: cs.color, sample });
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
  // hero first, then each era mounted (lazy rows mount once and stay)
  let runs = await page.evaluate(AUDIT);
  const ids = await page.evaluate(() => [...document.querySelectorAll("section[id^=era-]")].map((s) => s.id));
  for (const id of ids) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView(), id);
    await page.waitForTimeout(1200);
    runs = runs.concat(await page.evaluate(AUDIT));
  }
  // Collapse duplicates: one row per (element class, colour, size).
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
  };
  await ctx.close();
}
await browser.close();
mkdirSync(join(ROOT, "docs/perf"), { recursive: true });
writeFileSync(join(ROOT, `docs/perf/${LABEL}-contrast.json`), JSON.stringify(result, null, 2) + "\n");
for (const t of ["dark", "light"]) {
  const r = result[t];
  console.log(`${t}: ${r.failingStyles}/${r.textStyles} text styles fail AA (${r.failingRuns}/${r.totalRuns} runs), ${r.under11pxFailing} failing styles under 11px`);
  for (const w of r.worst.slice(0, 12)) console.log(`   ${w.ratio}:1 (need ${w.need}) ${w.size}px <${w.tag}> ${w.cls.slice(0, 50)} “${w.sample.slice(0, 32)}” ×${w.count}`);
}
