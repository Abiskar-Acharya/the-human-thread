"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 08 — Acheulean hand axe. A symmetrical teardrop rotates on its vertical
// axis (simulated via scaleX) while a raking light catches each knapped facet.
export default function HandAxeRotateAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id={`axe-rake-${c.hue}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={c.glow(0)} />
            <stop offset="50%" stopColor={c.glow(0.5)} />
            <stop offset="100%" stopColor={c.glow(0)} />
          </linearGradient>
        </defs>

        <motion.g
          style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
          initial={false}
          animate={play ? { scaleX: [1, 0.16, 1, 0.16, 1] } : { scaleX: 0.85 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.3, 0.5, 0.8, 1] } : undefined}
        >
          {/* teardrop hand axe body */}
          <path
            d="M160 40 C182 66 190 96 184 124 C178 148 168 160 160 168 C152 160 142 148 136 124 C130 96 138 66 160 40 Z"
            fill={c.fill(0.4)}
            stroke={c.stroke(0.9)}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {/* knapped facet lines */}
          <g stroke={c.stroke(0.45)} strokeWidth={1} fill="none" strokeLinecap="round">
            <path d="M160 46 L150 110 L160 162" />
            <path d="M160 46 L170 110 L160 162" />
            <path d="M150 110 L136 122" />
            <path d="M170 110 L184 122" />
            <path d="M150 78 L160 92 L170 78" />
          </g>
          {/* raking highlight sweeping across facets */}
          <motion.rect
            x={130}
            y={38}
            width={22}
            height={132}
            fill={`url(#axe-rake-${c.hue})`}
            animate={play ? { x: [126, 178, 126, 178, 126] } : { x: 150 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.3, 0.5, 0.8, 1] } : undefined}
          />
        </motion.g>
      </svg>
    </div>
  );
}
