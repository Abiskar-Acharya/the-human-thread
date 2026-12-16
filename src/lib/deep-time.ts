// Deep Time perspective & thematic thread guides across 7,000,000 years.
// Helps readers feel the staggering scale of human evolution — 99.8% of our
// journey happened before the first city ever existed.

export interface EraDeepTime {
  /** Share of the 7,000,000-year human story occupied by this era. */
  spanLabel: string;
  /** Short poetic depth marker for mobile chapter ribbons. */
  depthNote: string;
  /** Percentage of the 7M-year journey elapsed at the start of this era (0–100). */
  elapsedPct: number;
}

export const ERA_DEEP_TIME: Record<number, EraDeepTime> = {
  1: { spanLabel: "95.7% of human time", depthNote: "6.7 million years", elapsedPct: 0 },
  2: { spanLabel: "3.6% of human time", depthNote: "250,000 years", elapsedPct: 95.7 },
  3: { spanLabel: "0.57% of human time", depthNote: "40,000 years", elapsedPct: 99.3 },
  4: { spanLabel: "0.09% of human time", depthNote: "6,500 years", elapsedPct: 99.87 },
  5: { spanLabel: "0.03% of human time", depthNote: "2,300 years", elapsedPct: 99.96 },
  6: { spanLabel: "0.02% of human time", depthNote: "1,700 years", elapsedPct: 99.975 },
  7: { spanLabel: "0.01% of human time", depthNote: "950 years", elapsedPct: 99.986 },
  8: { spanLabel: "0.004% of human time", depthNote: "300 years", elapsedPct: 99.993 },
  9: { spanLabel: "0.002% of human time", depthNote: "150 years", elapsedPct: 99.996 },
  10: { spanLabel: "0.0006% of human time", depthNote: "45 years", elapsedPct: 99.998 },
  11: { spanLabel: "0.0006% of human time", depthNote: "46 years", elapsedPct: 99.999 },
  12: { spanLabel: "0.0004% of human time", depthNote: "29 years", elapsedPct: 99.9995 },
  13: { spanLabel: "0.0001% of human time", depthNote: "Right now", elapsedPct: 99.9999 },
};

export interface ThreadTheme {
  id: string;
  label: string;
  query: string;
  tagline: string;
}

export const DISCOVERY_THREADS: ThreadTheme[] = [
  {
    id: "ancestors",
    label: "Ancestors & Evolution",
    query: "homo",
    tagline: "From Sahelanthropus to Sapiens",
  },
  {
    id: "neanderthals",
    label: "Neanderthal DNA",
    query: "neanderthal",
    tagline: "The cousin species living inside us",
  },
  {
    id: "fire",
    label: "Fire & Energy",
    query: "fire",
    tagline: "From campfires to fusion ignition",
  },
  {
    id: "dna",
    label: "Genetics & Medicine",
    query: "dna",
    tagline: "Decoding the biological thread",
  },
  {
    id: "art",
    label: "Art & Language",
    query: "cave",
    tagline: "When humans first spoke in symbols",
  },
  {
    id: "cosmos",
    label: "Space & Future",
    query: "space",
    tagline: "Leaving the savanna for the stars",
  },
];
