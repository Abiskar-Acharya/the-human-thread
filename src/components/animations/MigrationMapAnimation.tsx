"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 07 — Dmanisi. Minimal coastlines; a pulse in East Africa traces a slow
// dotted arc north to a second bloom in the Caucasus.
export default function MigrationMapAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 3.5;

  // abstract landmass outlines (Africa lower-left, Eurasia upper-right)
  const AFRICA = "M96 176 C78 150 82 120 100 104 C118 90 118 70 108 56 C130 62 150 84 148 112 C146 140 124 166 96 176 Z";
  const EURASIA = "M150 70 C176 52 214 48 250 60 C238 74 210 78 196 92 C182 104 168 104 156 96 Z";
  const source = { x: 118, y: 120 };
  const dest = { x: 214, y: 66 };

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        <path d={AFRICA} fill={c.fill(0.08)} stroke={c.strokeDim(0.55)} strokeWidth={1.3} />
        <path d={EURASIA} fill={c.fill(0.08)} stroke={c.strokeDim(0.55)} strokeWidth={1.3} />

        {/* migration arc */}
        <motion.path
          d={`M${source.x} ${source.y} Q 176 60 ${dest.x} ${dest.y}`}
          fill="none"
          stroke={c.glow(0.85)}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray="2 7"
          initial={false}
          animate={play ? { pathLength: [0, 0, 1, 1, 0], opacity: [0, 0.2, 1, 1, 0] } : { pathLength: 1, opacity: 0.8 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.16, 0.62, 0.86, 1] } : undefined}
        />

        {/* source pulse (East Africa) */}
        <circle cx={source.x} cy={source.y} r={3.5} fill={c.glow(0.95)} />
        <motion.circle
          cx={source.x}
          cy={source.y}
          r={3.5}
          fill="none"
          stroke={c.glow(0.7)}
          strokeWidth={1.4}
          animate={play ? { scale: [1, 3.2], opacity: [0.7, 0] } : { scale: 1.6, opacity: 0.4 }}
          transition={play ? { duration: 1.6, repeat: Infinity, ease: EASE } : undefined}
          style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
        />

        {/* destination bloom (Caucasus) */}
        <motion.circle
          cx={dest.x}
          cy={dest.y}
          r={3.5}
          fill={c.glow(0.95)}
          animate={play ? { scale: [0, 0, 1.4, 1, 0], opacity: [0, 0, 1, 1, 0] } : { scale: 1, opacity: 0.85 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.6, 0.7, 0.86, 1] } : undefined}
          style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
        />
      </svg>
    </div>
  );
}
