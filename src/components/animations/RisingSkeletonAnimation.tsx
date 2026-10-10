"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 03 — Lucy. A simplified upright hominin rises from a crouch to standing;
// at the apex a light traces the spine base-to-skull, holds, then descends.
export default function RisingSkeletonAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 3.5;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* ground line */}
        <line x1={110} y1={176} x2={210} y2={176} stroke={c.strokeDim(0.35)} strokeWidth={1} />
        <motion.g
          style={{ transformBox: "fill-box", originX: "50%", originY: "100%" }}
          initial={false}
          animate={play ? { scaleY: [0.6, 1, 1, 0.6], y: [10, 0, 0, 10] } : { scaleY: 1, y: 0 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.78, 1] } : undefined}
        >
          <g fill="none" stroke={c.bone(0.9)} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            {/* skull */}
            <circle cx={160} cy={54} r={11} />
            {/* spine */}
            <path d="M160 65 L160 108" />
            {/* ribcage */}
            <path d="M160 74 C150 78 148 88 152 96" />
            <path d="M160 74 C170 78 172 88 168 96" />
            {/* pelvis */}
            <path d="M150 108 L170 108 L166 118 L154 118 Z" />
            {/* legs */}
            <path d="M154 118 L149 150 L146 176" />
            <path d="M166 118 L171 150 L174 176" />
            {/* arms */}
            <path d="M160 70 L142 96 L138 118" />
            <path d="M160 70 L178 96 L182 118" />
          </g>
        </motion.g>
        {/* spine light trace at apex */}
        <motion.path
          d="M160 176 L160 108 L160 65"
          fill="none"
          stroke={c.glow(0.95)}
          strokeWidth={2.4}
          strokeLinecap="round"
          initial={false}
          animate={play ? { pathLength: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] } : { pathLength: 1, opacity: 0.5 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.62, 0.78, 0.9] } : undefined}
        />
      </svg>
    </div>
  );
}
