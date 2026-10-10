"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 10 (Era 1) — Rising Star / Homo naledi. A schematic of cave passages; a
// light descends through constrictions to a chamber where dim points rest.
export default function CavePassageAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  // waypoints down through the passage to the resting chamber
  const px = [160, 132, 150, 118, 150, 160];
  const py = [26, 62, 94, 128, 156, 168];

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* passage walls (angular, schematic) */}
        <g fill="none" stroke={c.strokeDim(0.5)} strokeWidth={1.3} strokeLinejoin="round">
          <path d="M148 20 L120 60 L138 94 L104 130 L120 160" />
          <path d="M172 20 L146 62 L164 96 L134 128 L150 150" />
          {/* resting chamber */}
          <path d="M112 158 C112 184 208 184 208 158 C208 144 180 138 160 138 C140 138 112 144 112 158 Z" />
        </g>

        {/* dim points already at rest */}
        {[[142, 166], [176, 168], [190, 160]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.6} fill={c.glow(0.35)} />
        ))}

        {/* descending light */}
        <motion.circle
          r={4}
          fill={c.glow(1)}
          initial={false}
          animate={
            play
              ? { cx: [...px, px[0]], cy: [...py, py[0]], opacity: [1, 1, 1, 1, 1, 0.4, 1] }
              : { cx: 150, cy: 120, opacity: 0.9 }
          }
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.2, 0.4, 0.6, 0.78, 0.9, 1] } : undefined}
          style={{ filter: "blur(0.4px)" }}
        />
      </svg>
    </div>
  );
}
