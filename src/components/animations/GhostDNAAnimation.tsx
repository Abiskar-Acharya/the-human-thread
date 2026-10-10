"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 08 (Era 2) — Denisovans. From a tiny finger bone a double helix unfurls,
// briefly resolves into the ghost of a face, then collapses back to the bone.
const STRAND_A = "M160 40 C196 66 124 92 160 118 C196 144 124 170 160 196";
const STRAND_B = "M160 40 C124 66 196 92 160 118 C124 144 196 170 160 196";
const FACE = "M150 70 C170 62 192 76 194 100 C196 118 188 132 176 140 L178 150 L168 152";

export default function GhostDNAAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  const rungs = Array.from({ length: 6 }, (_, i) => 52 + i * 26);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* finger bone at centre */}
        <motion.rect
          x={155}
          y={112}
          width={10}
          height={16}
          rx={5}
          fill={c.bone(0.85)}
          animate={play ? { opacity: [1, 0.2, 0.2, 1] } : { opacity: 0.7 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.2, 0.8, 1] } : undefined}
        />

        {/* helix strands */}
        {[STRAND_A, STRAND_B].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke={c.stroke(0.75)}
            strokeWidth={1.6}
            strokeLinecap="round"
            initial={false}
            animate={play ? { pathLength: [0, 1, 1, 0], opacity: [0, 0.9, 0.9, 0] } : { pathLength: 1, opacity: 0.6 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.4, 0.72, 1] } : undefined}
          />
        ))}
        {rungs.map((y, i) => {
          const off = Math.sin((y - 40) / 26) * 30;
          return (
            <motion.line
              key={i}
              x1={160 - off}
              x2={160 + off}
              y1={y}
              y2={y}
              stroke={c.glow(0.5)}
              strokeWidth={1.2}
              animate={play ? { opacity: [0, 0.6, 0.6, 0] } : { opacity: 0.4 }}
              transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.4, 0.72, 1], delay: i * 0.03 } : undefined}
            />
          );
        })}

        {/* ghost face resolving briefly */}
        <motion.path
          d={FACE}
          fill="none"
          stroke={c.glow(0.85)}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={play ? { pathLength: [0, 0, 1, 1, 0], opacity: [0, 0, 0.85, 0.85, 0] } : { pathLength: 1, opacity: 0.4 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.42, 0.56, 0.66, 0.78] } : undefined}
        />
      </svg>
    </div>
  );
}
