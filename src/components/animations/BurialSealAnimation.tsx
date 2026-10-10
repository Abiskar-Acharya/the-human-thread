"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 10 (Era 2) — Mtoto, Africa's oldest burial. A curled child rests in a
// small pit; earth closes gently over it; a single point of light remains,
// pulsing softly on the sealed surface.
export default function BurialSealAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* ground surface line */}
        <line x1={64} y1={96} x2={256} y2={96} stroke={c.strokeDim(0.4)} strokeWidth={1.2} />

        {/* pit + curled child (revealed before the earth closes) */}
        <path d="M124 96 C120 150 200 150 196 96" fill={c.fill(0.1)} stroke={c.strokeDim(0.5)} strokeWidth={1.3} />
        <motion.g
          animate={play ? { opacity: [1, 1, 0.15, 0.15, 1] } : { opacity: 0.5 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.28, 0.5, 0.9, 1] } : undefined}
        >
          <path d="M142 132 C140 118 156 114 168 118 C182 122 186 128 184 134" fill={c.fill(0.3)} stroke={c.bone(0.6)} strokeWidth={1.5} />
          <circle cx={146} cy={122} r={6} fill={c.fill(0.34)} stroke={c.bone(0.6)} strokeWidth={1.2} />
        </motion.g>

        {/* earth closing in from both sides */}
        <motion.path
          d="M124 96 C120 150 160 150 160 150 L124 150 Z"
          fill={c.fill(0.22)}
          initial={false}
          animate={play ? { x: [-30, 0, 0, -30], opacity: [0, 1, 1, 0] } : { x: 0, opacity: 0.6 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.45, 0.9, 1] } : undefined}
        />
        <motion.path
          d="M196 96 C200 150 160 150 160 150 L196 150 Z"
          fill={c.fill(0.22)}
          initial={false}
          animate={play ? { x: [30, 0, 0, 30], opacity: [0, 1, 1, 0] } : { x: 0, opacity: 0.6 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.45, 0.9, 1] } : undefined}
        />

        {/* the marker light — appears once sealed, pulses like a held breath */}
        <motion.circle
          cx={160}
          cy={96}
          r={4}
          fill={c.glow(1)}
          animate={play ? { opacity: [0, 0, 0.9, 0.5, 0.9, 0], scale: [0.5, 0.5, 1.1, 0.9, 1.1, 0.5] } : { opacity: 0.85, scale: 1 }}
          transition={play ? { duration: T, repeat: Infinity, ease: "easeInOut", times: [0, 0.5, 0.62, 0.74, 0.86, 1] } : undefined}
          style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
        />
      </svg>
    </div>
  );
}
