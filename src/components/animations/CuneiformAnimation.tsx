"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

// Simplified cuneiform-like wedge paths (stylized)
const wedgeGroups = [
  // Row 1 - three wedge characters
  { x: 20, y: 30, marks: [
    "M0,0 L8,-3 L10,0 L8,3 Z",        // horizontal wedge
    "M14,0 L14,-10 L16,-10 L16,0 Z",   // vertical wedge
    "M20,-2 L28,-5 L30,-2 L28,1 Z",    // horizontal wedge
  ]},
  // Row 2
  { x: 15, y: 60, marks: [
    "M0,-2 L0,-12 L2,-12 L2,-2 Z",     // vertical
    "M6,0 L14,-3 L16,0 L14,3 Z",       // horizontal
    "M6,-6 L14,-9 L16,-6 L14,-3 Z",    // horizontal high
    "M22,0 L22,-10 L24,-10 L24,0 Z",   // vertical
  ]},
  // Row 3
  { x: 25, y: 90, marks: [
    "M0,0 L8,-3 L10,0 L8,3 Z",
    "M0,-6 L8,-9 L10,-6 L8,-3 Z",
    "M14,-2 L14,-12 L16,-12 L16,-2 Z",
    "M20,0 L28,-3 L30,0 L28,3 Z",
  ]},
  // Row 4
  { x: 18, y: 120, marks: [
    "M0,-2 L0,-12 L2,-12 L2,-2 Z",
    "M6,-2 L0,-12 L2,-12 L8,-2 Z",     // diagonal wedge
    "M14,0 L22,-3 L24,0 L22,3 Z",
    "M28,-2 L28,-12 L30,-12 L30,-2 Z",
  ]},
  // Row 5
  { x: 22, y: 150, marks: [
    "M0,0 L8,-3 L10,0 L8,3 Z",
    "M14,0 L14,-10 L16,-10 L16,0 Z",
    "M20,-2 L28,-5 L30,-2 L28,1 Z",
    "M34,-2 L34,-12 L36,-12 L36,-2 Z",
  ]},
];

export default function CuneiformAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animState = isPlaying && !reducedMotion ? "running" : "paused";

  // Calculate total marks for stagger timing
  let markIndex = 0;

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 100 180" className="w-full h-full max-w-[160px] max-h-[200px]">
        <defs>
          <style>{`
            @keyframes inscribe {
              0% { stroke-dashoffset: 40; opacity: 0; }
              30% { opacity: 1; }
              100% { stroke-dashoffset: 0; opacity: 1; }
            }
            @keyframes fadeInFill {
              0% { fill-opacity: 0; }
              100% { fill-opacity: 0.7; }
            }
            .cuneiform-mark {
              animation: inscribe 1.2s ease-out forwards,
                         fadeInFill 0.8s ease-out 0.6s forwards;
              animation-play-state: ${animState};
              stroke-dasharray: 40;
              stroke-dashoffset: ${reducedMotion ? "0" : "40"};
              fill-opacity: ${reducedMotion ? "0.7" : "0"};
            }
          `}</style>
        </defs>

        {wedgeGroups.map((group, gi) =>
          group.marks.map((d, mi) => {
            const delay = markIndex * 0.15;
            markIndex++;
            return (
              <path
                key={`${gi}-${mi}`}
                className="cuneiform-mark"
                d={d}
                transform={`translate(${group.x}, ${group.y})`}
                fill={accent}
                stroke={accent}
                strokeWidth="0.5"
                style={{ animationDelay: `${delay}s, ${delay + 0.6}s` }}
              />
            );
          })
        )}

        {/* Faint "tablet" border */}
        <rect
          x="5"
          y="10"
          width="90"
          height="165"
          rx="4"
          fill="none"
          stroke={accent}
          strokeWidth="0.5"
          opacity="0.15"
        />
      </svg>
    </div>
  );
}
