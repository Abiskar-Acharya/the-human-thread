"use client";

import { useEffect, useState } from "react";

/**
 * A single shared rAF loop that watches frame duration. When frames blow past
 * the budget, `degraded` flips true so decorative layers (tethers) can shed
 * opacity gracefully instead of stuttering. Recovers when frames settle.
 *
 * One module-level loop serves every subscriber — mounting 100 tethers does
 * not create 100 monitors.
 */
const BUDGET_MS = 12;
const TRIP_FRAMES = 8; // sustained slow frames before degrading
const RECOVER_FRAMES = 40; // sustained good frames before recovering

let degraded = false;
let rafId = 0;
let last = 0;
let slow = 0;
let good = 0;
const subscribers = new Set<(d: boolean) => void>();

function tick(now: number) {
  if (last) {
    const dt = now - last;
    if (dt > BUDGET_MS) {
      slow++;
      good = 0;
      if (!degraded && slow >= TRIP_FRAMES) {
        degraded = true;
        subscribers.forEach((fn) => fn(true));
      }
    } else {
      good++;
      slow = 0;
      if (degraded && good >= RECOVER_FRAMES) {
        degraded = false;
        subscribers.forEach((fn) => fn(false));
      }
    }
  }
  last = now;
  rafId = requestAnimationFrame(tick);
}

export function useFrameBudget(): boolean {
  const [isDegraded, setIsDegraded] = useState(degraded);

  useEffect(() => {
    subscribers.add(setIsDegraded);
    if (subscribers.size === 1) {
      last = 0;
      slow = 0;
      good = 0;
      rafId = requestAnimationFrame(tick);
    }
    return () => {
      subscribers.delete(setIsDegraded);
      if (subscribers.size === 0) cancelAnimationFrame(rafId);
    };
  }, []);

  return isDegraded;
}
