"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useRef, useEffect, useState } from "react";
import type { AnimationProps } from "./ContextualAnimation";

export default function DNAAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animRef = useRef<number>(0);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reducedMotion || !isPlaying) return;

    const animate = () => {
      setOffset((prev) => (prev + 0.02) % (Math.PI * 2));
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion]);

  // Generate helix points
  const steps = 24;
  const viewW = 120;
  const viewH = 200;
  const centerX = viewW / 2;
  const amplitude = 30;
  const stepH = viewH / steps;

  const strand1Points: Array<{ x: number; y: number; z: number }> = [];
  const strand2Points: Array<{ x: number; y: number; z: number }> = [];

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 3 + offset;
    const y = i * stepH;
    const z1 = Math.cos(t);
    const z2 = Math.cos(t + Math.PI);
    strand1Points.push({ x: centerX + Math.sin(t) * amplitude, y, z: z1 });
    strand2Points.push({ x: centerX + Math.sin(t + Math.PI) * amplitude, y, z: z2 });
  }

  const strand1Path = strand1Points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`)
    .join(" ");
  const strand2Path = strand2Points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`)
    .join(" ");

  // Rungs connecting the two strands (every 3 steps)
  const rungs: Array<{
    x1: number; y1: number; x2: number; y2: number;
    z: number;
  }> = [];

  for (let i = 1; i < steps; i += 2) {
    const avgZ = (strand1Points[i].z + strand2Points[i].z) / 2;
    rungs.push({
      x1: strand1Points[i].x,
      y1: strand1Points[i].y,
      x2: strand2Points[i].x,
      y2: strand2Points[i].y,
      z: avgZ,
    });
  }

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox={`0 0 ${viewW} ${viewH}`} className="w-full h-full max-w-[160px] max-h-[220px]">
        {/* Rungs behind (negative z) */}
        {rungs
          .filter((r) => r.z < 0)
          .map((r, i) => {
            const alpha = 0.15 + (1 + r.z) * 0.15;
            return (
              <line
                key={`rung-back-${i}`}
                x1={r.x1}
                y1={r.y1}
                x2={r.x2}
                y2={r.y2}
                stroke={accent}
                strokeWidth="1.5"
                opacity={alpha}
              />
            );
          })}

        {/* Back strand (lower z portions appear thinner/dimmer) */}
        <path
          d={strand2Path}
          fill="none"
          stroke={accent}
          strokeWidth="2"
          opacity="0.3"
          strokeLinecap="round"
        />

        {/* Front strand */}
        <path
          d={strand1Path}
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          opacity="0.7"
          strokeLinecap="round"
        />

        {/* Rungs in front (positive z) */}
        {rungs
          .filter((r) => r.z >= 0)
          .map((r, i) => {
            const alpha = 0.2 + r.z * 0.3;
            return (
              <line
                key={`rung-front-${i}`}
                x1={r.x1}
                y1={r.y1}
                x2={r.x2}
                y2={r.y2}
                stroke={accent}
                strokeWidth="2"
                opacity={alpha}
              />
            );
          })}

        {/* Base pair dots at rung midpoints */}
        {rungs.map((r, i) => {
          const mx = (r.x1 + r.x2) / 2;
          const my = (r.y1 + r.y2) / 2;
          const alpha = 0.3 + Math.abs(r.z) * 0.4;
          return (
            <circle
              key={`dot-${i}`}
              cx={mx}
              cy={my}
              r="2"
              fill={accent}
              opacity={alpha}
            />
          );
        })}

        {/* Node dots on strand 1 */}
        {strand1Points
          .filter((_, i) => i % 3 === 0)
          .map((p, i) => (
            <circle
              key={`s1-${i}`}
              cx={p.x}
              cy={p.y}
              r="2.5"
              fill={accent}
              opacity={0.4 + (1 + p.z) * 0.25}
            />
          ))}

        {/* Node dots on strand 2 */}
        {strand2Points
          .filter((_, i) => i % 3 === 0)
          .map((p, i) => (
            <circle
              key={`s2-${i}`}
              cx={p.x}
              cy={p.y}
              r="2"
              fill={accent}
              opacity={0.3 + (1 + p.z) * 0.2}
            />
          ))}
      </svg>
    </div>
  );
}
