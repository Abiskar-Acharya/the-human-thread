"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 09 (Era 1) — Trinil engraved shell. A single line traces a zigzag across
// a concave shell surface; warmth glows in the fresh groove behind the tip.
const ZIGZAG = "M96 104 L126 82 L156 106 L186 82 L216 106 L246 84";

export default function EngravingAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* shell surface — nested concave arcs */}
        <g fill="none" stroke={c.strokeDim(0.4)} strokeLinecap="round">
          <path d="M70 150 C120 96 200 96 250 150" strokeWidth={1.6} />
          <path d="M84 150 C126 108 194 108 236 150" strokeWidth={1} />
          <path d="M100 150 C134 120 186 120 220 150" strokeWidth={1} />
        </g>

        {/* cool settled groove */}
        <motion.path
          d={ZIGZAG}
          fill="none"
          stroke={c.stroke(0.7)}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={play ? { pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] } : { pathLength: 1, opacity: 0.8 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.85, 1] } : undefined}
        />

        {/* bright glowing tip trail */}
        <motion.path
          d={ZIGZAG}
          fill="none"
          stroke={c.glow(0.95)}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          initial={false}
          animate={play ? { pathLength: [0, 1, 1, 0], pathOffset: [0, 0, 0, 0], opacity: [0, 0.9, 0.5, 0] } : { pathLength: 1, opacity: 0.4 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.72, 1] } : undefined}
          style={{ filter: "blur(1px)" }}
        />
      </svg>
    </div>
  );
}
