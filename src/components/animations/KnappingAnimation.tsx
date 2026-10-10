"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 04 — Lomekwi 3. Two stone forms collide; a flake arcs off catching
// light; the struck core rotates to reveal a fresh edge, then reverses.
export default function KnappingAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 3.5;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* struck core (right of centre), rotates slightly to reveal edge */}
        <motion.g
          style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
          initial={false}
          animate={play ? { rotate: [0, 0, 9, 9, 0] } : { rotate: 5 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.34, 0.5, 0.8, 1] } : undefined}
        >
          <polygon
            points="158,86 190,80 206,100 196,126 168,128 152,108"
            fill={c.fill(0.42)}
            stroke={c.stroke(0.85)}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {/* fresh cutting edge, brightens after strike */}
          <motion.polyline
            points="206,100 196,126 168,128"
            fill="none"
            stroke={c.glow(0.9)}
            strokeWidth={2.4}
            strokeLinecap="round"
            animate={play ? { opacity: [0.2, 0.2, 1, 1, 0.2] } : { opacity: 0.7 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.34, 0.52, 0.8, 1] } : undefined}
          />
        </motion.g>

        {/* hammerstone approaches from the left, strikes, retreats */}
        <motion.polygon
          points="96,92 122,84 136,104 124,122 100,120 88,104"
          fill={c.fill(0.42)}
          stroke={c.stroke(0.85)}
          strokeWidth={1.8}
          strokeLinejoin="round"
          initial={false}
          animate={play ? { x: [-34, 20, 20, -34, -34], y: [-6, 4, 4, -6, -6] } : { x: -6, y: 0 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.32, 0.4, 0.7, 1] } : undefined}
        />

        {/* flake peels off in an arc, catching light */}
        <motion.polygon
          points="0,0 12,4 6,16"
          fill={c.glow(0.85)}
          stroke={c.glow(1)}
          strokeWidth={1}
          initial={false}
          animate={
            play
              ? { x: [150, 150, 214, 232, 150], y: [104, 104, 78, 150, 104], rotate: [0, 0, 140, 300, 0], opacity: [0, 0, 1, 0.4, 0] }
              : { x: 214, y: 96, rotate: 120, opacity: 0.6 }
          }
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.36, 0.52, 0.72, 0.9] } : undefined}
        />
      </svg>
    </div>
  );
}
