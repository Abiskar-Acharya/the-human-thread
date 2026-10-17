"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 02 (Era 2) — Pinnacle Point. Coastline cross-section; the tideline glow
// pulses with the swell while a steady ember holds in the cave mouth above.
export default function TidelineAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 3;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* cliff face (left) with a cave-mouth void */}
        <path
          d="M0 0 L150 0 L150 66 C138 66 128 74 128 88 C128 102 138 110 150 110 L150 200 L0 200 Z"
          fill={c.fill(0.14)}
          stroke={c.strokeDim(0.5)}
          strokeWidth={1.4}
        />
        {/* water plane (right), gently swelling */}
        <motion.path
          fill={c.fill(0.1)}
          stroke={c.strokeDim(0.4)}
          strokeWidth={1}
          initial={false}
          animate={
            play
              ? { d: ["M150 128 C210 122 270 132 320 126 L320 200 L150 200 Z", "M150 132 C210 138 270 124 320 134 L320 200 L150 200 Z", "M150 128 C210 122 270 132 320 126 L320 200 L150 200 Z"] }
              : { d: "M150 130 C210 126 270 130 320 128 L320 200 L150 200 Z" }
          }
          transition={play ? { duration: T, repeat: Infinity, ease: "easeInOut" } : undefined}
        />
        {/* tideline glow, pulsing with the swell */}
        <motion.line
          x1={150}
          x2={320}
          y1={129}
          y2={127}
          stroke={c.glow(0.9)}
          strokeWidth={2.4}
          strokeLinecap="round"
          // Explicit start values: with keyframes and no `initial`, framer
          // writes undefined attributes on the first frame.
          initial={{ opacity: 0.7, y1: 129, y2: 127 }}
          animate={play ? { opacity: [0.35, 0.95, 0.35], y1: [129, 133, 129], y2: [127, 131, 127] } : { opacity: 0.7, y1: 129, y2: 127 }}
          transition={play ? { duration: T, repeat: Infinity, ease: "easeInOut" } : undefined}
        />
        {/* cave ember */}
        <motion.circle
          cx={139}
          cy={88}
          r={4}
          fill={c.glow(1)}
          animate={play ? { opacity: [0.7, 0.9, 0.7], scale: [0.9, 1.1, 0.9] } : { opacity: 0.85 }}
          transition={play ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" } : undefined}
          style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
        />
      </svg>
    </div>
  );
}
