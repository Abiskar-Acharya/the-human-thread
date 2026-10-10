"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 05 — Ledi-Geraru jaw. A branching tree grows upward; one node pulses
// amber and a new lineage branch emerges from it, distinct from the rest.
const BRANCHES = [
  "M160 184 L160 132",
  "M160 132 L128 96",
  "M160 132 L192 96",
  "M128 96 L108 64",
  "M128 96 L140 62",
  "M192 96 L204 66",
];
// the new lineage — grows later, from the highlighted node
const NEW_BRANCH = "M192 96 L176 58 L182 34";

export default function PhylogenyBranchAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {BRANCHES.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke={c.stroke(0.75)}
            strokeWidth={1.6}
            strokeLinecap="round"
            initial={false}
            animate={play ? { pathLength: [0, 1, 1, 1], opacity: [0, 1, 1, 0.15] } : { pathLength: 1, opacity: 0.85 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.5, 0.9, 1], delay: i * 0.05 } : undefined}
          />
        ))}

        {/* highlighted node */}
        <motion.circle
          cx={192}
          cy={96}
          r={4}
          fill={c.glow(0.9)}
          initial={false}
          animate={play ? { scale: [0, 0, 1.6, 1, 1, 0], opacity: [0, 0, 1, 0.9, 0.9, 0] } : { scale: 1.2, opacity: 1 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.45, 0.55, 0.62, 0.9, 1] } : undefined}
          style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
        />

        {/* the new branch, drawn after the pulse */}
        <motion.path
          d={NEW_BRANCH}
          fill="none"
          stroke={c.glow(0.9)}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={play ? { pathLength: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] } : { pathLength: 1, opacity: 0.9 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.58, 0.8, 0.92, 1] } : undefined}
        />
      </svg>
    </div>
  );
}
