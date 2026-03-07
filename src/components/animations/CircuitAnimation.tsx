"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

// Define circuit trace paths and nodes
const traces = [
  // Horizontal traces
  { d: "M 20,40 L 80,40", len: 60 },
  { d: "M 100,40 L 180,40", len: 80 },
  { d: "M 30,80 L 90,80 L 90,60", len: 80 },
  { d: "M 110,60 L 110,80 L 170,80", len: 80 },
  { d: "M 20,120 L 60,120 L 60,100", len: 60 },
  { d: "M 80,100 L 80,120 L 140,120 L 140,100", len: 80 },
  { d: "M 160,100 L 160,120 L 180,120", len: 40 },
  { d: "M 40,160 L 100,160", len: 60 },
  { d: "M 120,160 L 180,160", len: 60 },
  // Vertical connectors
  { d: "M 80,40 L 80,60 L 100,60 L 100,40", len: 60 },
  { d: "M 60,120 L 60,140 L 40,140 L 40,160", len: 60 },
  { d: "M 140,120 L 140,140 L 120,140 L 120,160", len: 60 },
];

// Node positions (circuit junction points)
const nodes = [
  { x: 20, y: 40 },
  { x: 80, y: 40 },
  { x: 100, y: 40 },
  { x: 180, y: 40 },
  { x: 30, y: 80 },
  { x: 90, y: 60 },
  { x: 110, y: 60 },
  { x: 170, y: 80 },
  { x: 20, y: 120 },
  { x: 60, y: 100 },
  { x: 80, y: 100 },
  { x: 140, y: 100 },
  { x: 160, y: 100 },
  { x: 180, y: 120 },
  { x: 40, y: 160 },
  { x: 100, y: 160 },
  { x: 120, y: 160 },
  { x: 180, y: 160 },
];

// "Chip" rectangles
const chips = [
  { x: 82, y: 52, w: 16, h: 16 },
  { x: 62, y: 92, w: 16, h: 16 },
  { x: 132, y: 92, w: 16, h: 16 },
];

export default function CircuitAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animState = isPlaying && !reducedMotion ? "running" : "paused";

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-full h-full max-w-[200px] max-h-[200px]">
        <defs>
          <style>{`
            @keyframes electricPulse {
              0% { stroke-dashoffset: 200; }
              100% { stroke-dashoffset: -200; }
            }
            @keyframes nodeGlow {
              0%, 100% { r: 2.5; opacity: 0.5; }
              50% { r: 3.5; opacity: 0.9; }
            }
            @keyframes chipPulse {
              0%, 100% { opacity: 0.3; }
              50% { opacity: 0.6; }
            }
            .circuit-trace {
              stroke-dasharray: 200;
              stroke-dashoffset: 200;
            }
            .circuit-pulse {
              stroke-dasharray: 15 185;
              animation: electricPulse 3s linear infinite;
              animation-play-state: ${animState};
            }
            .circuit-node {
              animation: nodeGlow 2s ease-in-out infinite;
              animation-play-state: ${animState};
            }
            .circuit-chip {
              animation: chipPulse 3s ease-in-out infinite;
              animation-play-state: ${animState};
            }
          `}</style>
        </defs>

        {/* Background grid */}
        {Array.from({ length: 10 }, (_, i) => (
          <line
            key={`grid-h-${i}`}
            x1="0"
            y1={i * 20 + 10}
            x2="200"
            y2={i * 20 + 10}
            stroke={accent}
            strokeWidth="0.2"
            opacity="0.05"
          />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line
            key={`grid-v-${i}`}
            x1={i * 20 + 10}
            y1="0"
            x2={i * 20 + 10}
            y2="200"
            stroke={accent}
            strokeWidth="0.2"
            opacity="0.05"
          />
        ))}

        {/* Static traces (background) */}
        {traces.map((trace, i) => (
          <path
            key={`trace-bg-${i}`}
            d={trace.d}
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
            opacity="0.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {/* Animated electricity pulses */}
        {traces.map((trace, i) => (
          <path
            key={`trace-pulse-${i}`}
            d={trace.d}
            fill="none"
            stroke={accent}
            strokeWidth="2"
            opacity="0.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="circuit-pulse"
            style={{ animationDelay: `${i * 0.25}s`, animationDuration: `${2 + (i % 3)}s` }}
          />
        ))}

        {/* Chips */}
        {chips.map((chip, i) => (
          <g key={`chip-${i}`}>
            <rect
              x={chip.x}
              y={chip.y}
              width={chip.w}
              height={chip.h}
              rx="2"
              fill={accent}
              className="circuit-chip"
              style={{ animationDelay: `${i * 0.8}s` }}
            />
            {/* Chip pins */}
            {[-1, 1].map((side) => (
              [0.25, 0.5, 0.75].map((pos, pi) => (
                <line
                  key={`pin-${i}-${side}-${pi}`}
                  x1={side === -1 ? chip.x - 4 : chip.x + chip.w + 4}
                  y1={chip.y + chip.h * pos}
                  x2={side === -1 ? chip.x : chip.x + chip.w}
                  y2={chip.y + chip.h * pos}
                  stroke={accent}
                  strokeWidth="1"
                  opacity="0.3"
                />
              ))
            ))}
          </g>
        ))}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <circle
            key={`node-${i}`}
            cx={node.x}
            cy={node.y}
            r="2.5"
            fill={accent}
            className="circuit-node"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
