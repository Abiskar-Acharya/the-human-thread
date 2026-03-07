// Unified eras data file — re-exports all era groups and types
export type { Era, HistoricalEvent, EraStat, AnimationType, Model3D } from "./eras-1-4";

import type { Era } from "./eras-1-4";
import { erasGroup1 } from "./eras-1-4";
import { erasGroup2 } from "./eras-5-8";
import { erasGroup3 } from "./eras-9-11";
import { erasGroup4 } from "./eras-12-13";

// New events from content expansion
import { newEventsEra01 } from "./new-events-era01";
import { newEventsEra02 } from "./new-events-era02";
import { newEventsEra03 } from "./new-events-era03";
import { newEventsEra04 } from "./new-events-era04";
import { newEventsEra05, newEventsEra06, newEventsEra07 } from "./new-events-era-05-07";
import { newEventsEra08, newEventsEra09, newEventsEra10 } from "./new-events-era-08-10";
import { newEventsEra11, newEventsEra12, newEventsEra13 } from "./new-events-era11-13";

// Map of era ID to new events
const newEventsByEra: Record<number, Era["events"]> = {
  1: newEventsEra01,
  2: newEventsEra02,
  3: newEventsEra03,
  4: newEventsEra04,
  5: newEventsEra05,
  6: newEventsEra06,
  7: newEventsEra07,
  8: newEventsEra08,
  9: newEventsEra09,
  10: newEventsEra10,
  11: newEventsEra11,
  12: newEventsEra12,
  13: newEventsEra13,
};

// Merge new events into each era
const baseEras: Era[] = [...erasGroup1, ...erasGroup2, ...erasGroup3, ...erasGroup4];

export const eras: Era[] = baseEras.map((era) => ({
  ...era,
  events: [...era.events, ...(newEventsByEra[era.id] ?? [])],
}));
