/**
 * EVENT_NODES — the knots in the weave.
 *
 * Derived once from the era data: the 10 featured events per era
 * (the "10 cards per era" philosophy from V2 — all events stay in the
 * data files; the first ten are featured). Each node gets:
 *
 *  - a scroll position inside its era's range
 *  - a horizontal UV lane (alternating around centre, deterministic jitter)
 *  - a significance score derived from curatorial order (events are
 *    hand-ordered in the data; earlier = more defining). Override by
 *    adding an explicit `significance` field to an event later.
 */

import { eras } from "./data/eras";
import type { HistoricalEvent } from "./data/types";
import { SECTIONS } from "./journey";

export const EVENTS_PER_ERA = 10;

export interface EventNode {
  id: string;
  eraId: number;
  eventIndex: number;
  event: HistoricalEvent;
  /** 0–1 position on the full runway */
  p: number;
  /** horizontal position in weave UV space (0–1) */
  uvX: number;
  /** 1–5, drives knot size */
  significance: number;
  accent: string;
}

// Curatorial-order significance: the first event of an era defines it.
const SIGNIFICANCE_BY_INDEX = [5, 4, 4, 3, 3, 3, 2, 2, 2, 1];

// Deterministic jitter so lanes don't read as a rigid zigzag.
function jitter(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x); // 0–1
}

function buildNodes(): EventNode[] {
  const nodes: EventNode[] = [];

  for (const section of SECTIONS) {
    if (section.eraId == null) continue;
    const era = eras.find((e) => e.id === section.eraId);
    if (!era) continue;

    const featured = era.events.slice(0, EVENTS_PER_ERA);
    const [a, b] = section.range;
    const span = b - a;

    featured.forEach((event, i) => {
      // Spread events through the middle 84% of the era's range so the
      // first knot doesn't collide with the era title entrance.
      const t = (i + 0.5) / featured.length;
      const p = a + span * (0.08 + t * 0.84);

      const side = i % 2 === 0 ? -1 : 1;
      const uvX = 0.5 + side * (0.13 + jitter(era.id * 100 + i) * 0.1);

      nodes.push({
        id: `${era.id}-${i}`,
        eraId: era.id,
        eventIndex: i,
        event,
        p,
        uvX,
        significance: SIGNIFICANCE_BY_INDEX[i] ?? 1,
        accent: era.accent,
      });
    });
  }

  return nodes;
}

export const EVENT_NODES: EventNode[] = buildNodes();

/** Max simultaneous knots the shader tracks. */
export const MAX_ACTIVE_NODES = 12;

/** Half-window of runway progress in which a knot is alive on screen. */
export const NODE_WINDOW = 0.024;

/**
 * Nodes near a progress value, by |Δp|, capped at MAX_ACTIVE_NODES.
 * The window matches roughly one viewport of runway travel.
 */
export function activeNodesAt(p: number, window = NODE_WINDOW): EventNode[] {
  const out: EventNode[] = [];
  for (const n of EVENT_NODES) {
    const d = Math.abs(n.p - p);
    if (d < window) out.push(n);
  }
  out.sort((x, y) => Math.abs(x.p - p) - Math.abs(y.p - p));
  return out.slice(0, MAX_ACTIVE_NODES);
}

/** Map a node's runway position to a weave-UV y for the current frame. */
export function nodeUvY(node: EventNode, p: number, window = NODE_WINDOW): number {
  // Δp within ±window maps to y sweeping 1 (bottom entry) → 0 (top exit).
  const t = (node.p - p) / window; // +1 … -1
  return 0.5 + t * 0.42;
}
