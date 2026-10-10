"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 04 (Era 2) — Blombos paint kit. A grinder passes across a flat stone;
// ground ochre accumulates in its wake; a shell vessel slowly fills.
export default function OchreMixingAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 3.5;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* grinding stone slab */}
        <rect x={74} y={92} width={150} height={44} rx={8} fill={c.fill(0.14)} stroke={c.strokeDim(0.5)} strokeWidth={1.4} />

        {/* accumulating ochre film */}
        <motion.rect
          x={84}
          y={104}
          height={22}
          rx={4}
          fill={c.glow(0.4)}
          initial={false}
          animate={play ? { width: [0, 128, 128, 0], opacity: [0, 0.6, 0.6, 0] } : { width: 120, opacity: 0.5 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.82, 1] } : undefined}
        />

        {/* the grinder passing back and forth */}
        <motion.ellipse
          cx={100}
          cy={110}
          rx={13}
          ry={10}
          fill={c.fill(0.5)}
          stroke={c.stroke(0.85)}
          strokeWidth={1.6}
          initial={false}
          animate={play ? { cx: [92, 200, 108, 196, 92] } : { cx: 150 }}
          transition={play ? { duration: T, repeat: Infinity, ease: "easeInOut", times: [0, 0.28, 0.5, 0.78, 1] } : undefined}
        />

        {/* shell vessel filling at lower right */}
        <path d="M236 150 C236 132 268 132 268 150 C268 162 252 168 252 168 C252 168 236 162 236 150 Z" fill={c.fill(0.12)} stroke={c.strokeDim(0.6)} strokeWidth={1.4} />
        <motion.path
          d="M240 150 C240 138 264 138 264 150 C264 160 252 164 252 164 C252 164 240 160 240 150 Z"
          fill={c.glow(0.45)}
          initial={false}
          animate={play ? { opacity: [0, 0, 0.7, 0.7, 0] } : { opacity: 0.6 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.7, 0.85, 1] } : undefined}
        />
      </svg>
    </div>
  );
}
