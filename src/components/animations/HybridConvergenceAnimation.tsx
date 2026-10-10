"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 09 (Era 2) — Denny the hybrid. Two silhouettes (warm Neanderthal, cool
// Denisovan) converge; where they overlap a single hybrid form emerges.
const FIGURE = "M0 -46 C10 -46 14 -38 14 -30 C14 -23 10 -18 6 -16 C18 -12 22 2 22 24 C22 40 14 46 0 46 C-14 46 -22 40 -22 24 C-22 2 -18 -12 -6 -16 C-10 -18 -14 -23 -14 -30 C-14 -38 -10 -46 0 -46 Z";

export default function HybridConvergenceAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 3.5;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        <g transform="translate(160 100)">
          {/* warm parent from the left */}
          <motion.path
            d={FIGURE}
            fill={c.glow(0.16)}
            stroke={c.glow(0.85)}
            strokeWidth={1.6}
            initial={false}
            animate={play ? { x: [-64, 0, 0, -64, -64], opacity: [0, 1, 0.5, 0, 0] } : { x: -28, opacity: 0.8 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.3, 0.5, 0.72, 1] } : undefined}
          />
          {/* cool parent from the right */}
          <motion.path
            d={FIGURE}
            fill={c.bone(0.12)}
            stroke={c.bone(0.8)}
            strokeWidth={1.6}
            initial={false}
            animate={play ? { x: [64, 0, 0, 64, 64], opacity: [0, 1, 0.5, 0, 0] } : { x: 28, opacity: 0.8 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.3, 0.5, 0.72, 1] } : undefined}
          />
          {/* hybrid emerging at centre */}
          <motion.path
            d={FIGURE}
            fill={c.fill(0.24)}
            stroke={c.glow(0.95)}
            strokeWidth={1.8}
            initial={false}
            animate={play ? { opacity: [0, 0, 1, 1, 0], scale: [0.9, 0.9, 1.02, 1, 0.9] } : { opacity: 0.9, scale: 1 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.4, 0.56, 0.86, 1] } : undefined}
            style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
          />
        </g>
      </svg>
    </div>
  );
}
