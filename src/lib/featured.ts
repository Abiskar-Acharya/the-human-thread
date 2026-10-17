// Which events headline each era. The picks are frozen in
// src/data/featured.json so enriching the data (adding photos, links,
// animations) can never silently reshuffle the art direction. Edit that file
// to change a pick; `suggestFeatured` is only for proposing new ones.
//
// Suggestion rule: cut the era's chronology into N equal slices and take each
// slice's richest event (hand-built animation, photo, cross-era links), ties
// going to the event nearest the slice centre.
import type { Era, HistoricalEvent } from "@/data/eras";
import picks from "@/data/featured.json";
import { inboundConnections } from "./connections";

export const FEATURED_PER_ERA = 10;

const frozen = picks as Record<string, number[]>;
const sets = new Map<number, Set<number>>();

/** Indices into `era.events` of the featured events, in chronological order. */
export function featuredIndices(era: Era): number[] {
  return frozen[era.id] ?? [];
}

export function isFeatured(eraId: number, index: number): boolean {
  let set = sets.get(eraId);
  if (!set) {
    set = new Set(frozen[eraId] ?? []);
    sets.set(eraId, set);
  }
  return set.has(index);
}

function richness(eraId: number, index: number, event: HistoricalEvent): number {
  let score = 0;
  if (event.animation) score += 4;
  if (event.animationPath) score += 4;
  if (event.model3d) score += 3;
  if (event.image) score += 3;
  if (event.connections?.length) score += 2;
  if (inboundConnections(eraId, index).length) score += 2;
  return score;
}

/** Proposes picks for an era; never used at runtime. */
export function suggestFeatured(era: Era): number[] {
  const total = era.events.length;
  const count = Math.min(FEATURED_PER_ERA, total);
  const out: number[] = [];
  for (let slice = 0; slice < count; slice++) {
    const start = Math.floor((slice * total) / count);
    const end = Math.floor(((slice + 1) * total) / count);
    const mid = (start + end - 1) / 2;
    let best = start;
    let bestScore = -Infinity;
    for (let i = start; i < end; i++) {
      const score = richness(era.id, i, era.events[i]) - Math.abs(i - mid) * 0.01;
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    }
    out.push(best);
  }
  return out;
}
