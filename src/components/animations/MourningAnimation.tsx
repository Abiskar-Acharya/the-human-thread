"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { accentTokens, EASE } from "./svg-anim";
import type { AnimationProps } from "./ContextualAnimation";

// Card 06 (Era 2) — Shanidar. A figure rests in an earth hollow; abstract
// four-petal flowers drift down and settle over it. Dignified, quiet.
const FLOWERS = [
  { x: 130, delay: 0.0, drift: -6 },
  { x: 152, delay: 0.12, drift: 4 },
  { x: 170, delay: 0.06, drift: -3 },
  { x: 188, delay: 0.2, drift: 5 },
  { x: 160, delay: 0.28, drift: 0 },
];

function Petal({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g fill="none" stroke={c} strokeWidth={1.4}>
      <ellipse cx={x} cy={y - 4} rx={2.4} ry={4} />
      <ellipse cx={x} cy={y + 4} rx={2.4} ry={4} />
      <ellipse cx={x - 4} cy={y} rx={4} ry={2.4} />
      <ellipse cx={x + 4} cy={y} rx={4} ry={2.4} />
    </g>
  );
}

export default function MourningAnimation({ accent, isPlaying }: AnimationProps) {
  const reduced = useReducedMotion();
  const c = accentTokens(accent);
  const play = isPlaying && !reduced;
  const T = 4;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* earth hollow */}
        <path d="M96 150 C96 122 132 116 160 116 C188 116 224 122 224 150" fill={c.fill(0.1)} stroke={c.strokeDim(0.5)} strokeWidth={1.4} />
        <line x1={70} y1={150} x2={250} y2={150} stroke={c.strokeDim(0.4)} strokeWidth={1.2} />
        {/* reposed figure — a curled silhouette */}
        <path d="M124 148 C122 132 140 128 158 130 C176 132 196 134 198 148" fill={c.fill(0.28)} stroke={c.bone(0.6)} strokeWidth={1.5} />
        <circle cx={130} cy={136} r={6} fill={c.fill(0.32)} stroke={c.bone(0.6)} strokeWidth={1.2} />

        {/* settling flowers */}
        {FLOWERS.map((f, i) => (
          <motion.g
            key={i}
            initial={false}
            animate={play ? { y: [-70, f.drift * 4, 0, 0, -70], opacity: [0, 1, 1, 0.6, 0] } : { y: 0, opacity: 0.8 }}
            transition={play ? { duration: T, repeat: Infinity, ease: EASE, times: [0, 0.45, 0.55, 0.85, 1], delay: f.delay } : undefined}
          >
            <Petal x={f.x} y={140} c={c.glow(0.7)} />
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
