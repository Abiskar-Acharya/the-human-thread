"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 01 — Sahelanthropus. Fragmented cranium shards drift inward and
// assemble, hold, turn a few degrees to "look" at you, then dissolve back.
const SHARDS: { d: string; dx: number; dy: number }[] = [
  // cranial dome
  { d: "M120 96 C118 62 138 44 166 44 C196 44 214 64 214 92", dx: -46, dy: -30 },
  // back of skull
  { d: "M214 92 C216 108 210 120 200 128", dx: 42, dy: -18 },
  // brow ridge
  { d: "M120 96 C122 104 128 108 140 108", dx: -40, dy: 22 },
  // orbital socket
  { d: "M136 104 C130 104 126 112 132 118 C138 122 146 118 146 110 C146 105 142 104 136 104 Z", dx: -30, dy: 34 },
  // nasal / cheek
  { d: "M150 110 C150 122 144 130 150 140", dx: 8, dy: 40 },
  // upper jaw
  { d: "M150 140 C158 150 176 152 190 146", dx: 30, dy: 40 },
  // zygomatic
  { d: "M164 116 C176 118 188 122 196 132", dx: 44, dy: 18 },
];

export default function SkullAssemblyAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        <motion.g
          style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
          animate={play ? { rotate: [-4, -4, 0, 11, 11, -4] } : { rotate: -1 }}
          transition={play ? { duration: 4, repeat: Infinity, ease: EASE, times: [0, 0.35, 0.5, 0.68, 0.8, 1] } : undefined}
        >
          {SHARDS.map((s, i) => (
            <motion.path
              key={i}
              d={s.d}
              fill="none"
              stroke={c.bone(0.9)}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={
                play
                  ? { x: [s.dx, 0, 0, 0, s.dx * 0.9], y: [s.dy, 0, 0, 0, s.dy * 0.9], opacity: [0, 1, 1, 1, 0] }
                  : { x: 0, y: 0, opacity: 0.92 }
              }
              transition={
                play
                  ? { duration: 4, repeat: Infinity, ease: EASE, times: [0, 0.38, 0.5, 0.82, 1], delay: i * 0.04 }
                  : undefined
              }
            />
          ))}
          {/* warm ember beneath the bone */}
          <motion.circle
            cx={160}
            cy={96}
            r={40}
            fill={c.glow(0.06)}
            animate={play ? { opacity: [0, 0.5, 0.5, 0], scale: [0.8, 1, 1, 0.8] } : { opacity: 0.3 }}
            transition={play ? { duration: 4, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.8, 1] } : undefined}
            style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
          />
        </motion.g>
      </svg>
    </div>
  );
}
