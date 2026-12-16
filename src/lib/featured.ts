// Rhythm spotlight inside each 10-card era.
// On mobile (1 column) every card renders as a full-width editorial hero.
// On tablet/desktop (>= 2 columns), indices 0 and 5 span 2 columns so the
// 10 cards form a balanced mosaic with ZERO orphan cells in both 2-col
// ([0+0], [1,2], [3,4], [5+5], [6,7], [8,9]) and 3-col ([0+0,1], [2,3,4],
// [5+5,6], [7,8,9]) grids.

export const EVENTS_PER_ERA = 10;

const KEYNOTE_POSITIONS = new Set([0, 5]);

export function isFeatured(_eraId: number, index: number): boolean {
  return KEYNOTE_POSITIONS.has(index);
}
