"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 01 (Era 2) — Jebel Irhoud. Translucent sediment layers dissolve upward
// to reveal a modern skull; a glow then traces its rounded outline.
const SKULL = "M112 118 C104 86 122 58 156 56 C192 54 214 78 212 110 C211 124 204 134 192 138 C190 148 182 154 172 154 L168 146 L160 152 L152 146 L150 138 C132 138 116 132 112 118 Z";
const LAYERS = [148, 128, 108, 88, 68];

export default function SedimentRevealAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* skull body */}
        <path d={SKULL} fill={c.fill(0.16)} stroke={c.bone(0.85)} strokeWidth={1.7} strokeLinejoin="round" />
        <circle cx={140} cy={112} r={7} fill={c.fill(0.28)} stroke={c.bone(0.7)} strokeWidth={1.2} />

        {/* outline glow trace */}
        <motion.path
          d={SKULL}
          fill="none"
          stroke={c.glow(0.95)}
          strokeWidth={2.2}
          strokeLinejoin="round"
          initial={false}
          animate={play ? { pathLength: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] } : { pathLength: 1, opacity: 0.5 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.68, 0.85, 1] } : undefined}
        />

        {/* sediment sheets dissolving upward */}
        {LAYERS.map((y, i) => (
          <motion.rect
            key={y}
            x={92}
            y={y}
            width={140}
            height={22}
            fill={c.fill(0.5)}
            initial={false}
            animate={play ? { opacity: [0.75, 0, 0, 0.75], y: [y, y - 10, y - 10, y] } : { opacity: 0 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.42, 0.9, 1], delay: (LAYERS.length - i) * 0.05 } : undefined}
          />
        ))}
      </svg>
    </div>
  );
}
