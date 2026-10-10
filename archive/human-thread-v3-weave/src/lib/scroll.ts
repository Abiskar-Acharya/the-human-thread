"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * The shared mutable scroll state — the core architectural decision.
 *
 * Written by ONE requestAnimationFrame loop (driven by Lenis).
 * Read by Three.js in useFrame (zero React overhead).
 * Read by DOM overlays via useScrollRaf (direct style writes).
 *
 * Nothing scroll-driven ever passes through React state.
 */
export const scrollState = {
  /** 0 → 1 across the entire runway */
  progress: 0,
  /** signed px/s, low-pass filtered */
  velocity: 0,
  /** finale slow-motion value, 0 → 1 over the last 4% */
  impact: 0,
};

let lenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenis;
}

/** Scroll the runway to a given progress (0–1). */
export function scrollToProgress(p: number) {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const top = p * max;
  if (lenis) lenis.scrollTo(top, { duration: 1.6 });
  else window.scrollTo({ top, behavior: "smooth" });
}

/* ------------------------------------------------------------------ */
/*  Math helpers shared across the app                                 */
/* ------------------------------------------------------------------ */

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(a: number, b: number, x: number): number {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/**
 * The envelope: 0 before a0, ramps to 1 by a1, holds, ramps back to 0
 * between b0 and b1. Every overlay's visibility is an envelope over
 * scroll progress — no IntersectionObserver, no refs to the runway.
 */
export function envelope(
  p: number,
  a0: number,
  a1: number,
  b0: number,
  b1: number
): number {
  return smoothstep(a0, a1, p) * (1 - smoothstep(b0, b1, p));
}

/** Finale progress over the last stretch of the runway. */
export function impactProgress(p: number): number {
  return smoothstep(0.96, 1.0, p);
}

/* ------------------------------------------------------------------ */
/*  The single scroll loop                                             */
/* ------------------------------------------------------------------ */

type RafSubscriber = (p: number, v: number) => void;
const subscribers = new Set<RafSubscriber>();

/**
 * Mounted once in page.tsx. Creates Lenis, runs the single rAF loop,
 * writes scrollState every frame, then notifies DOM subscribers.
 */
export function useScrollDriver(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1.1, touchMultiplier: 1.6 });

    let rafId = 0;
    let lastScroll = 0;
    let lastTime = performance.now();

    const raf = (time: number) => {
      lenis?.raf(time);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const dt = Math.max(time - lastTime, 1) / 1000;

      const rawVelocity = (y - lastScroll) / dt;
      // Low-pass filter the velocity so the shader blur breathes
      scrollState.velocity += (rawVelocity - scrollState.velocity) * 0.12;
      scrollState.progress = max > 0 ? clamp01(y / max) : 0;
      scrollState.impact = impactProgress(scrollState.progress);

      lastScroll = y;
      lastTime = time;

      for (const fn of subscribers) fn(scrollState.progress, scrollState.velocity);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenis = null;
    };
  }, [enabled]);
}

/**
 * DOM-side per-frame hook. The callback receives (progress, velocity)
 * every frame and writes styles imperatively. Never set React state here.
 */
export function useScrollRaf(fn: RafSubscriber) {
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    const wrapped: RafSubscriber = (p, v) => fnRef.current(p, v);
    subscribers.add(wrapped);
    return () => {
      subscribers.delete(wrapped);
    };
  }, []);
}

/**
 * Panel style applier — writes opacity/transform/visibility directly,
 * skipping writes when alpha hasn't meaningfully changed.
 */
export function applyPanel(
  el: HTMLElement | null,
  lastAlpha: { current: number },
  alpha: number,
  transform?: (a: number) => string
) {
  if (!el) return;
  if (Math.abs(alpha - lastAlpha.current) < 0.004) return;
  lastAlpha.current = alpha;
  el.style.opacity = alpha.toFixed(3);
  el.style.visibility = alpha < 0.01 ? "hidden" : "visible";
  el.style.pointerEvents = alpha > 0.5 ? "auto" : "none";
  if (transform) el.style.transform = transform(alpha);
}
