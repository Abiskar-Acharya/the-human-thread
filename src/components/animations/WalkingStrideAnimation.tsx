"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 06 — Turkana Boy. A tall, long-limbed side-view figure strides left to
// right; a footprint glows and fades under each step; seamless re-entry.
export default function WalkingStrideAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;

  const legSwing = { duration: 0.9, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        <line x1={0} y1={178} x2={320} y2={178} stroke={c.strokeDim(0.3)} strokeWidth={1} />

        {/* footprint glows, timed to the stride */}
        {[110, 160, 210].map((fx, i) => (
          <motion.ellipse
            key={fx}
            cx={fx}
            cy={178}
            rx={6}
            ry={2.5}
            fill={c.glow(0.7)}
            animate={play ? { opacity: [0, 0.7, 0] } : { opacity: 0.25 }}
            transition={play ? { duration: 3, repeat: Infinity, ease: EASE, times: [0, 0.1, 0.5], delay: i * 0.9 } : undefined}
          />
        ))}

        <motion.g
          initial={false}
          animate={play ? { x: [-150, 150], opacity: [0, 1, 1, 1, 0] } : { x: 0, opacity: 0.92 }}
          transition={play ? { duration: 3, repeat: Infinity, ease: "linear", times: undefined } : undefined}
        >
          <g stroke={c.bone(0.92)} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* head + spine (long-limbed, upright) */}
            <circle cx={160} cy={78} r={9} fill={c.bone(0.15)} />
            <path d="M160 87 L160 128" />
            {/* arms swing counter to legs */}
            <motion.path
              d="M160 96 L160 124"
              style={{ originX: "160px", originY: "96px" }}
              animate={play ? { rotate: [18, -18, 18] } : { rotate: 8 }}
              transition={play ? legSwing : undefined}
            />
            <motion.path
              d="M160 96 L160 124"
              style={{ originX: "160px", originY: "96px" }}
              animate={play ? { rotate: [-18, 18, -18] } : { rotate: -8 }}
              transition={play ? legSwing : undefined}
            />
            {/* pelvis */}
            <path d="M154 128 L166 128" />
            {/* legs — long, efficient stride */}
            <motion.path
              d="M160 128 L160 178"
              style={{ originX: "160px", originY: "128px" }}
              animate={play ? { rotate: [22, -22, 22] } : { rotate: 12 }}
              transition={play ? legSwing : undefined}
            />
            <motion.path
              d="M160 128 L160 178"
              style={{ originX: "160px", originY: "128px" }}
              animate={play ? { rotate: [-22, 22, -22] } : { rotate: -12 }}
              transition={play ? legSwing : undefined}
            />
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
