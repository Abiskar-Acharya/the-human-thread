// Picks which events headline each era's helix. Event files are sorted
// chronologically, so taking the first N would only ever show an era's
// opening centuries. Instead the era is cut into N equal slices of its
// chronology and each slice contributes its richest event — the one with
// the most bespoke material behind it (hand-built animation, curated photo,
// cross-era links). Every other event still lives in the era's chronicle.
import type { Era, HistoricalEvent } from "@/data/eras";
import { inboundConnections } from "./connections";

export const FEATURED_PER_ERA = 10;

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

const cache = new Map<number, number[]>();

/** Indices into `era.events` of the featured events, in chronological order. */
export function featuredIndices(era: Era): number[] {
  const hit = cache.get(era.id);
  if (hit) return hit;

  const total = era.events.length;
  const count = Math.min(FEATURED_PER_ERA, total);
  const picks: number[] = [];
  for (let slice = 0; slice < count; slice++) {
    const start = Math.floor((slice * total) / count);
    const end = Math.floor(((slice + 1) * total) / count);
    const mid = (start + end - 1) / 2;
    let best = start;
    let bestScore = -Infinity;
    for (let i = start; i < end; i++) {
      // Ties go to the event nearest the slice centre, so picks stay evenly
      // spaced through the era when nothing stands out.
      const score = richness(era.id, i, era.events[i]) - Math.abs(i - mid) * 0.01;
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    }
    picks.push(best);
  }

  cache.set(era.id, picks);
  return picks;
}
