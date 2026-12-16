// Cross-event links across the curated 10-per-era Human Thread.
// Events declare outbound `connections`; this builds the reverse index once
// so the reading pane can show both "Led to" and "Grew out of" links.
import { curatedEras as eras } from "@/lib/curated-eras";

export interface EventRef {
  eraId: number;
  index: number;
}

export interface InboundLink extends EventRef {
  label: string;
}

let inbound: Map<string, InboundLink[]> | null = null;

const key = (eraId: number, index: number) => `${eraId}:${index}`;

export function inboundConnections(eraId: number, index: number): InboundLink[] {
  if (!inbound) {
    inbound = new Map();
    for (const era of eras) {
      era.events.forEach((event, i) => {
        for (const c of event.connections ?? []) {
          const k = key(c.targetEraId, c.targetEventIndex);
          const list = inbound!.get(k) ?? [];
          list.push({ eraId: era.id, index: i, label: c.label });
          inbound!.set(k, list);
        }
      });
    }
  }
  return inbound.get(key(eraId, index)) ?? [];
}

export function getEvent({ eraId, index }: EventRef) {
  const era = eras.find((e) => e.id === eraId);
  const event = era?.events[index];
  return era && event ? { era, event } : null;
}

/** Steps through the whole thread: past an era's last event into the next era. */
export function stepEvent(ref: EventRef, delta: 1 | -1): EventRef | null {
  const eraPos = eras.findIndex((e) => e.id === ref.eraId);
  if (eraPos < 0) return null;
  const next = ref.index + delta;
  if (next >= 0 && next < eras[eraPos].events.length) {
    return { eraId: ref.eraId, index: next };
  }
  const neighbour = eras[eraPos + delta];
  if (!neighbour || neighbour.events.length === 0) return null;
  return {
    eraId: neighbour.id,
    index: delta === 1 ? 0 : neighbour.events.length - 1,
  };
}
