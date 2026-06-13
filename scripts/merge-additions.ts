// Merges src/data/events/additions/eraNN-add.ts into each canonical
// events/eraNN.ts: concatenate, sort chronologically, remap the existing
// title-based connections to their new indexes, then re-emit. Idempotent-ish:
// run once after the drafting agents finish.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { eras } from "../src/data/eras";
import type { HistoricalEvent } from "../src/data/types";

const ROOT = join(import.meta.dir, "..");
const pad = (n: number) => String(n).padStart(2, "0");

// ---- chronological sort key -------------------------------------------------
// Returns a signed "years before present" value; smaller = older. We map every
// date string to an approximate numeric year-before-present so mixed formats
// (MYA, BCE, CE, ranges, "c.") order correctly.
const YEAR_NOW = 2025;

// Approximate years-before-present for any date string; larger = older.
// Handles "MYA/BYA", "12,000 years ago", "3000 BCE", "1969", "476 CE", and
// "c."/circa prefixes. Ranges fall back to their first number.
function yearsBeforePresent(raw: string): number {
  const s = raw.toLowerCase().replace(/circa|ca\.|c\.|about|~|approx\.?/g, "").trim();

  const mya = s.match(/([\d.]+)\s*(m|b)ya/);
  if (mya) {
    const n = parseFloat(mya[1]);
    return n * (mya[2] === "b" ? 1_000_000_000 : 1_000_000);
  }
  const ya = s.match(/([\d,]+)\s*(years?\s*ago|ya|bp)\b/);
  if (ya) return parseInt(ya[1].replace(/,/g, ""), 10);

  const bce = s.match(/([\d,]+)\s*(bce|bc)\b/);
  if (bce) return parseInt(bce[1].replace(/,/g, ""), 10) + YEAR_NOW;

  // CE/AD or a bare/decade year ("1969", "1920s", "476 CE"). The optional
  // trailing 's' covers decade forms whose word boundary the plain \d would
  // miss; ranges fall back to the first matched year.
  const ce = s.match(/(\d{1,4})s?\s*(ce|ad)\b/);
  if (ce) return YEAR_NOW - parseInt(ce[1], 10);

  const year = s.match(/\b(\d{3,4})s?\b/);
  if (year) return YEAR_NOW - parseInt(year[1], 10);

  return 0;
}

// ---- load additions ---------------------------------------------------------
async function loadAdditions(eraId: number): Promise<HistoricalEvent[]> {
  const file = join(ROOT, `src/data/events/additions/era${pad(eraId)}-add.ts`);
  if (!existsSync(file)) return [];
  const mod = await import(file);
  const arr = mod[`era${pad(eraId)}Additions`];
  return Array.isArray(arr) ? arr : [];
}

// Snapshot of connection targets by title (captured before the merge)
interface ConnSnap {
  fromEra: number;
  fromTitle: string;
  targetEraId: number;
  targetEventIndex: number;
  targetTitle: string;
}
const connSnaps: ConnSnap[] = JSON.parse(
  readFileSync(join(ROOT, "scripts/connections-snapshot.json"), "utf8")
);

// ---- merge ------------------------------------------------------------------
const merged: Record<number, HistoricalEvent[]> = {};
let added = 0;
for (const era of eras) {
  const additions = await loadAdditions(era.id);
  added += additions.length;
  const all = [...era.events, ...additions];
  all.sort((a, b) => yearsBeforePresent(b.date) - yearsBeforePresent(a.date)); // oldest first
  merged[era.id] = all;
}

// Remap connections: find the new index of each recorded target title
function findIndex(eraId: number, title: string): number {
  return merged[eraId].findIndex((e) => e.title === title);
}
let remapped = 0;
let lostConns = 0;
for (const era of eras) {
  for (const ev of merged[era.id]) {
    if (!ev.connections) continue;
    for (const conn of ev.connections) {
      const snap = connSnaps.find(
        (c) =>
          c.fromTitle === ev.title &&
          c.targetEraId === conn.targetEraId &&
          c.targetEventIndex === conn.targetEventIndex
      );
      const title = snap?.targetTitle;
      if (!title) continue;
      const idx = findIndex(conn.targetEraId, title);
      if (idx >= 0) {
        conn.targetEventIndex = idx;
        remapped++;
      } else {
        lostConns++;
      }
    }
  }
}

// ---- emit -------------------------------------------------------------------
for (const era of eras) {
  const nn = pad(era.id);
  const body = JSON.stringify(merged[era.id], null, 2);
  const content = `// ============================================================================
// Era ${nn}: ${era.name} — ${merged[era.id].length} events
// Content is canonical here; edit/add events in this file only.
// ============================================================================
import type { HistoricalEvent } from "../types";

export const era${nn}Events: HistoricalEvent[] = ${body};
`;
  writeFileSync(join(ROOT, `src/data/events/era${nn}.ts`), content);
}

const total = Object.values(merged).reduce((n, a) => n + a.length, 0);
console.log(`additions merged: ${added}`);
console.log(`connections remapped: ${remapped}, lost: ${lostConns}`);
console.log(`TOTAL events now: ${total}`);
for (const era of eras) console.log(`  era ${pad(era.id)}: ${merged[era.id].length}`);
