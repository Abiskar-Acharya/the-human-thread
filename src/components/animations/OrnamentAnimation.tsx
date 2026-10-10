"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 05 (Era 2) — Krapina eagle talons. A talon rotates in; incision marks
// appear one by one; a cord threads through and the pendant swings.
const TALON = "M150 46 C176 52 196 74 200 104 C202 128 192 150 168 160";
// cut marks along the inner curve
const MARKS = [
  "M172 66 L182 62", "M186 88 L196 86", "M192 112 L202 112",
  "M188 134 L198 138", "M176 152 L184 158",
];

export default function OrnamentAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 3.5;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* cord from the top anchor */}
        <line x1={150} y1={20} x2={150} y2={46} stroke={c.strokeDim(0.6)} strokeWidth={1.2} />

        {/* pendant swings from the anchor hole */}
        <motion.g
          style={{ originX: "150px", originY: "46px" }}
          initial={false}
          animate={play ? { rotate: [0, 0, 0, 7, -7, 4, 0] } : { rotate: -3 }}
          transition={play ? { duration: T, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.6, 0.72, 0.84, 0.94, 1] } : undefined}
        >
          <motion.path
            d={TALON}
            fill="none"
            stroke={c.bone(0.9)}
            strokeWidth={3}
            strokeLinecap="round"
            initial={false}
            animate={play ? { pathLength: [0, 1, 1, 1] } : { pathLength: 1 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.22, 0.9, 1] } : undefined}
          />
          <circle cx={150} cy={48} r={3} fill="none" stroke={c.bone(0.8)} strokeWidth={1.4} />

          {MARKS.map((d, i) => {
            const t0 = 0.28 + i * 0.07;
            return (
              <motion.path
                key={i}
                d={d}
                stroke={c.glow(0.95)}
                strokeWidth={1.6}
                strokeLinecap="round"
                initial={false}
                animate={play ? { pathLength: [0, 0, 1, 1], opacity: [0, 0, 1, 0.7] } : { pathLength: 1, opacity: 0.8 }}
                transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, t0, t0 + 0.05, 1] } : undefined}
              />
            );
          })}
        </motion.g>
      </svg>
    </div>
  );
}
