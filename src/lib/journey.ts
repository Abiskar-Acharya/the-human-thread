/**
 * The journey — section ranges over scroll progress.
 *
 * Sections are mathematical ranges, not DOM elements. No DOM queries,
 * no observers. Earlier eras get slightly smaller windows (fewer known
 * events across millions of years); later eras breathe wider.
 */

export const TOTAL_PAGES = 14; // 1400vh scroll runway

export type SectionId =
  | "hero"
  | `era-${string}`
  | "finale";

export interface Section {
  id: SectionId;
  eraId: number | null; // null for hero/finale
  range: [number, number];
}

export const SECTIONS: Section[] = [
  { id: "hero", eraId: null, range: [0.0, 0.07] },
  { id: "era-01", eraId: 1, range: [0.08, 0.15] },
  { id: "era-02", eraId: 2, range: [0.16, 0.22] },
  { id: "era-03", eraId: 3, range: [0.23, 0.29] },
  { id: "era-04", eraId: 4, range: [0.3, 0.36] },
  { id: "era-05", eraId: 5, range: [0.37, 0.43] },
  { id: "era-06", eraId: 6, range: [0.44, 0.49] },
  { id: "era-07", eraId: 7, range: [0.5, 0.55] },
  { id: "era-08", eraId: 8, range: [0.56, 0.61] },
  { id: "era-09", eraId: 9, range: [0.62, 0.67] },
  { id: "era-10", eraId: 10, range: [0.68, 0.73] },
  { id: "era-11", eraId: 11, range: [0.74, 0.79] },
  { id: "era-12", eraId: 12, range: [0.8, 0.86] },
  { id: "era-13", eraId: 13, range: [0.87, 0.95] },
  { id: "finale", eraId: null, range: [0.96, 1.0] },
];

/** The section whose range contains p (gaps resolve to the previous section). */
export function sectionAt(p: number): Section {
  for (let i = SECTIONS.length - 1; i >= 0; i--) {
    if (p >= SECTIONS[i].range[0]) return SECTIONS[i];
  }
  return SECTIONS[0];
}

/** 0→1 progress within a section's own range. */
export function sectionProgress(p: number, s: Section): number {
  const [a, b] = s.range;
  const t = (p - a) / (b - a);
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

/** Index of a section in SECTIONS. */
export function sectionIndex(s: Section): number {
  return SECTIONS.findIndex((x) => x.id === s.id);
}

/** The next section (clamped at the end). */
export function nextSection(s: Section): Section {
  const i = sectionIndex(s);
  return SECTIONS[Math.min(i + 1, SECTIONS.length - 1)];
}

/**
 * Transition blend at the tail of a section: 0 through the body,
 * ramping 0→1 across the final 2% of progress before the boundary.
 */
export function transitionBlend(p: number, s: Section): number {
  const end = s.range[1];
  const start = end - 0.02;
  if (p <= start) return 0;
  if (p >= end) return 1;
  const t = (p - start) / (end - start);
  return t * t * (3 - 2 * t);
}
