"use client";

import { useRef } from "react";
import { useScrollRaf, applyPanel, smoothstep } from "@/lib/scroll";

/**
 * The finale overlay — appears as the weave unravels in the last few
 * percent of the runway.
 */
export default function ImpactFlash() {
  const ref = useRef<HTMLDivElement>(null);
  const lastAlpha = useRef(-1);

  useScrollRaf((p) => {
    const alpha = smoothstep(0.965, 0.995, p);
    applyPanel(ref.current, lastAlpha, alpha, (a) => `scale(${(0.96 + a * 0.04).toFixed(4)})`);
  });

  return (
    <div
      ref={ref}
      className="overlay-panel inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
    >
      <p className="font-mono text-[10px] tracking-[0.5em] uppercase text-parchment-dim mb-8">
        2026 — and counting
      </p>
      <h2 className="font-heading italic text-4xl md:text-6xl lg:text-7xl leading-[1.15] max-w-3xl">
        Seven million years.
        <br />
        One thread.
      </h2>
      <p className="mt-8 max-w-md text-parchment-dim text-sm leading-relaxed">
        Every knot you passed was someone&rsquo;s whole world. The fabric is
        still on the loom — you are holding the shuttle now.
      </p>
      <p className="mt-12 font-mono text-[10px] tracking-[0.35em] uppercase text-parchment-dim/60">
        The story continues
      </p>
    </div>
  );
}
