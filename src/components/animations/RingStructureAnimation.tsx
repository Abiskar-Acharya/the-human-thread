"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 03 (Era 2) — Bruniquel. Top-down: broken stalagmite segments are placed
// one by one into a ring in absolute dark; the completed circle glows.
const N = 12;
const RX = 160;
const RY = 100;
const RADIUS = 58;

export default function RingStructureAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  const segs = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    return { x: RX + Math.cos(a) * RADIUS, y: RY + Math.sin(a) * RADIUS, a: (a * 180) / Math.PI + 90 };
  });

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* completion glow ring */}
        <motion.circle
          cx={RX}
          cy={RY}
          r={RADIUS}
          fill="none"
          stroke={c.glow(0.5)}
          strokeWidth={1.4}
          animate={play ? { opacity: [0, 0, 0.8, 0.8, 0] } : { opacity: 0.4 }}
          transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.42, 0.55, 0.82, 1] } : undefined}
        />
        {segs.map((s, i) => {
          const place = 0.06 + i * 0.028;
          return (
            <motion.g
              key={i}
              initial={false}
              animate={play ? { opacity: [0, 0, 1, 1, 0], scale: [0.3, 0.3, 1, 1, 0.3], rotate: s.a } : { opacity: 0.9, scale: 1, rotate: s.a }}
              transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, place, place + 0.05, 0.86, 1] } : undefined}
              style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
            >
              <rect x={s.x - 3.5} y={s.y - 9} width={7} height={18} rx={2.5} fill={c.fill(0.45)} stroke={c.stroke(0.85)} strokeWidth={1.3} />
              <circle cx={s.x} cy={s.y + 9} r={2.4} fill={c.glow(0.55)} />
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
