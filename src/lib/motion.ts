// The one place motion timing lives. Components import these instead of
// writing duration literals; the CSS side reads the matching custom
// properties (--motion-*) defined in globals.css. Only transform and opacity
// are ever animated.
export const EASE = [0.2, 0, 0, 1] as const;

export const DURATION = {
  open: 0.18,
  close: 0.14,
  crossfade: 0.12,
} as const;

export const SPRING = { type: "spring", stiffness: 520, damping: 42, mass: 0.8 } as const;

export const fade = (reduced: boolean, d: number = DURATION.crossfade) => ({
  initial: reduced ? false : ({ opacity: 0 } as const),
  animate: { opacity: 1, transition: { duration: reduced ? 0 : d, ease: EASE } },
  exit: { opacity: 0, transition: { duration: reduced ? 0 : DURATION.close, ease: EASE } },
});
