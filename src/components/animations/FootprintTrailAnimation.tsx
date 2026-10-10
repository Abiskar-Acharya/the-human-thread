"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 02 — Laetoli. Top-down ash plane; two trails of prints bloom bottom to
// top in alternating sequence, then fade oldest-to-newest.
const STEPS = Array.from({ length: 6 }, (_, i) => ({
  x: i % 2 === 0 ? 138 : 182, // left / right trail
  y: 172 - i * 24,
  rot: i % 2 === 0 ? -8 : 8,
}));

export default function FootprintTrailAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 3.5;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {STEPS.map((s, i) => {
          const bloom = 0.06 + i * 0.09; // stagger up the trail
          return (
            <motion.g
              key={i}
              style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
              initial={false}
              animate={
                play
                  ? { opacity: [0, 0, 1, 1, 0], scale: [0.4, 0.4, 1, 1, 0.9], rotate: s.rot }
                  : { opacity: i < 4 ? 0.85 : 0.3, scale: 1, rotate: s.rot }
              }
              transition={
                play
                  ? { duration: T, repeat: Infinity, ease: EASE, times: [0, bloom, bloom + 0.06, 0.72 + i * 0.03, 0.86 + i * 0.02] }
                  : undefined
              }
            >
              {/* sole */}
              <ellipse cx={s.x} cy={s.y} rx={7} ry={13} fill={c.fill(0.5)} stroke={c.stroke(0.85)} strokeWidth={1.5} />
              {/* heel */}
              <ellipse cx={s.x} cy={s.y + 11} rx={5} ry={5} fill={c.fill(0.5)} stroke={c.stroke(0.85)} strokeWidth={1.4} />
              {/* fresh-press warmth */}
              <ellipse cx={s.x} cy={s.y} rx={9} ry={16} fill="none" stroke={c.glow(0.35)} strokeWidth={1} />
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
