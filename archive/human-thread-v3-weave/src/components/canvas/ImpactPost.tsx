"use client";

import { useFrame } from "@react-three/fiber";
import type { RefObject } from "react";
import type { BloomEffect, ChromaticAberrationEffect } from "postprocessing";
import { scrollState } from "@/lib/scroll";

/**
 * ImpactPost — the finale conductor. Over the last 4% of scroll the
 * bloom surges, chromatic aberration spikes at the midpoint and the
 * weave unravels (handled in the shader via uImpact). Renders nothing;
 * mutates effect parameters from scrollState each frame.
 */
export default function ImpactPost({
  bloom,
  chroma,
}: {
  bloom: RefObject<BloomEffect | null>;
  chroma: RefObject<ChromaticAberrationEffect | null>;
}) {
  useFrame(() => {
    const impact = scrollState.impact;

    if (bloom.current) {
      bloom.current.intensity = 0.8 + impact * 2.0;
    }
    if (chroma.current) {
      // 0 → 1 → 0 hump: strongest mid-impact, settles at the very end
      const ca = impact * (1 - impact) * 4;
      const off = 0.0004 + ca * 0.006;
      chroma.current.offset.set(off, off);
    }
  });

  return null;
}
