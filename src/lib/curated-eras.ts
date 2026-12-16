// Curated 10-events-per-era view of The Human Thread.
// Preserves the complete archival dataset in src/data/events/eraNN.ts while
// presenting a tightly sequenced, strictly chronological 10-card arc per era
// (130 defining moments across 13 eras), with remapped cross-era connections
// and bespoke 3D card-face visual overrides.

import { eras as rawEras, type Era, type HistoricalEvent } from "@/data/eras";
import picks from "@/data/featured.json";
import { CARD_3D_VISUALS } from "@/data/card-3d-visuals";

export { CARD_3D_VISUALS };

const curatedPicks = picks as Record<string, number[]>;

// Map raw `${eraId}:${rawIndex}` -> curated index `0..9` so cross-era links resolve cleanly.
const rawToCurated = new Map<string, number>();
for (const era of rawEras) {
  const indices = curatedPicks[String(era.id)] ?? era.events.slice(0, 10).map((_, i) => i);
  indices.forEach((rawIdx, curatedIdx) => {
    rawToCurated.set(`${era.id}:${rawIdx}`, curatedIdx);
  });
}

export const curatedEras: Era[] = rawEras.map((era) => {
  const indices = curatedPicks[String(era.id)] ?? era.events.slice(0, 10).map((_, i) => i);
  const events: HistoricalEvent[] = indices
    .map((rawIdx) => {
      const source = era.events[rawIdx];
      if (!source) return null;

      const visual = CARD_3D_VISUALS[`${era.id}:${rawIdx}`];
      const remappedConnections = source.connections
        ?.map((c) => {
          const targetIdx = rawToCurated.get(`${c.targetEraId}:${c.targetEventIndex}`);
          if (targetIdx === undefined) return null;
          return {
            targetEraId: c.targetEraId,
            targetEventIndex: targetIdx,
            label: c.label,
          };
        })
        .filter((c): c is NonNullable<typeof c> => c !== null);

      return {
        ...source,
        ...(visual
          ? {
              image: visual.src,
              imageAlt: visual.alt,
              imageCredit: visual.credit,
            }
          : {}),
        ...(remappedConnections && remappedConnections.length > 0
          ? { connections: remappedConnections }
          : { connections: undefined }),
      };
    })
    .filter((ev): ev is HistoricalEvent => ev !== null);

  return {
    ...era,
    events,
  };
});

export const TOTAL_CURATED_EVENTS = curatedEras.reduce((sum, era) => sum + era.events.length, 0);

/** Check whether a curated event has a bespoke 3D card-face visual. */
export function hasBespoke3DVisual(eraId: number, curatedIndex: number): boolean {
  const indices = curatedPicks[String(eraId)] ?? [];
  const rawIdx = indices[curatedIndex];
  return rawIdx !== undefined && `${eraId}:${rawIdx}` in CARD_3D_VISUALS;
}
