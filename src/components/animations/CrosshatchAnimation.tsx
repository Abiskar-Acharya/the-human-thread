"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 07 (Era 2) — Blombos crosshatch, the oldest known drawing. Six diagonal
// lines draw themselves — three one way, three crossing — then glow and erase.
const LINES = [
  "M118 132 L156 78", "M138 138 L176 84", "M158 144 L196 90", // one direction
  "M118 84 L170 128", "M132 78 L184 122", "M146 72 L198 116", // crossing
];

export default function CrosshatchAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* silcrete stone surface */}
        <rect x={92} y={56} width={140} height={92} rx={10} fill={c.fill(0.12)} stroke={c.strokeDim(0.45)} strokeWidth={1.4} />

        {LINES.map((d, i) => {
          const t0 = 0.08 + i * 0.1;
          return (
            <motion.path
              key={i}
              d={d}
              fill="none"
              stroke={c.glow(0.9)}
              strokeWidth={2}
              strokeLinecap="round"
              initial={false}
              animate={play ? { pathLength: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] } : { pathLength: 1, opacity: 0.85 }}
              transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, t0, t0 + 0.08, 0.82 - i * 0.02, 0.94 - i * 0.015] } : undefined}
            />
          );
        })}
      </svg>
    </div>
  );
}
