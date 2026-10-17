// Shape of the event dataset: field lengths, per-era counts, and how many
// events carry each optional enrichment. Feeds docs/perf/baseline.md.
//
//   bun scripts/dataset-stats.ts            # prints markdown, writes docs/perf/dataset.json
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { eras } from "../src/data/eras";
import { featuredIndices } from "../src/lib/featured";

const ROOT = join(import.meta.dir, "..");

function dist(xs: number[]) {
  const s = [...xs].sort((a, b) => a - b);
  const q = (p: number) => s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))];
  return {
    min: s[0],
    p10: q(0.1),
    p50: q(0.5),
    p90: q(0.9),
    p99: q(0.99),
    max: s[s.length - 1],
    mean: Math.round(s.reduce((a, b) => a + b, 0) / s.length),
  };
}

const all = eras.flatMap((era) => era.events.map((event, index) => ({ era, event, index })));
const lengths = {
  title: dist(all.map(({ event }) => event.title.length)),
  brief: dist(all.map(({ event }) => event.brief.length)),
  detail: dist(all.map(({ event }) => event.detail.length)),
  factEach: dist(all.flatMap(({ event }) => event.facts.map((f) => f.length))),
  date: dist(all.map(({ event }) => event.date.length)),
};

const has = (pred: (e: (typeof all)[number]["event"]) => boolean) => all.filter(({ event }) => pred(event)).length;
const inbound = new Set<string>();
for (const { event } of all) for (const c of event.connections ?? []) inbound.add(`${c.targetEraId}:${c.targetEventIndex}`);

const coverage = {
  total: all.length,
  image: has((e) => !!e.image),
  connectionsOut: has((e) => !!e.connections?.length),
  connectionLinks: all.reduce((n, { event }) => n + (event.connections?.length ?? 0), 0),
  connectionTargets: inbound.size,
  model3d: has((e) => !!e.model3d),
  animationExplicit: has((e) => !!e.animation),
  animationPath: has((e) => !!e.animationPath),
};

const perEra = eras.map((era) => {
  const featured = new Set(featuredIndices(era));
  return {
    id: era.id,
    name: era.name,
    events: era.events.length,
    image: era.events.filter((e) => e.image).length,
    animation: era.events.filter((e) => e.animation).length,
    connections: era.events.filter((e) => e.connections?.length).length,
    model3d: era.events.filter((e) => e.model3d).length,
    featuredWithImage: [...featured].filter((i) => era.events[i].image).length,
    featuredWithAnimation: [...featured].filter((i) => era.events[i].animation).length,
  };
});

// Long-tail titles/briefs that will stress fixed-height cards and TOC rows.
const longest = {
  titles: [...all].sort((a, b) => b.event.title.length - a.event.title.length).slice(0, 5)
    .map(({ era, index, event }) => `${era.id}:${index} (${event.title.length}) ${event.title}`),
  dates: [...all].sort((a, b) => b.event.date.length - a.event.date.length).slice(0, 5)
    .map(({ era, index, event }) => `${era.id}:${index} (${event.date.length}) ${event.date}`),
};

const out = { lengths, coverage, perEra, longest };
mkdirSync(join(ROOT, "docs/perf"), { recursive: true });
writeFileSync(join(ROOT, "docs/perf/dataset.json"), JSON.stringify(out, null, 2) + "\n");

const row = (cells: (string | number)[]) => `| ${cells.join(" | ")} |`;
console.log(row(["field (chars)", "min", "p10", "p50", "p90", "p99", "max", "mean"]));
console.log(row(Array(8).fill("---")));
for (const [k, d] of Object.entries(lengths)) console.log(row([k, d.min, d.p10, d.p50, d.p90, d.p99, d.max, d.mean]));
console.log();
console.log(row(["era", "events", "image", "animation", "connections out", "model3d", "featured w/ image", "featured w/ animation"]));
console.log(row(Array(8).fill("---")));
for (const e of perEra)
  console.log(row([`${String(e.id).padStart(2, "0")} ${e.name}`, e.events, e.image, e.animation, e.connections, e.model3d, e.featuredWithImage, e.featuredWithAnimation]));
console.log();
console.log(JSON.stringify(coverage));
console.log(longest);
