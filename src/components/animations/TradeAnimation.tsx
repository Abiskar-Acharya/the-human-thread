"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

// Fixed map-like field of trade hubs (viewBox 0..200 x, 0..176 y).
const NODES = [
  { x: 26, y: 120 },
  { x: 62, y: 64 },
  { x: 96, y: 132 },
  { x: 124, y: 52 },
  { x: 158, y: 104 },
  { x: 180, y: 58 },
];

// Routes between hubs (indices into NODES); each gets a drawn arc + cargo pulse.
const ROUTES: Array<[number, number]> = [
  [0, 1],
  [1, 3],
  [3, 5],
  [0, 2],
  [2, 4],
  [4, 5],
  [1, 2],
  [3, 4],
];

// Build a quadratic arc bowing away from the midpoint for that sea-lane feel.
function arcPath(a: (typeof NODES)[number], b: (typeof NODES)[number]) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const bow = Math.min(len * 0.32, 34);
  const cx = mx + (-dy / len) * bow;
  const cy = my + (dx / len) * bow;
  return `M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}`;
}

export default function TradeAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animState = isPlaying && !reducedMotion ? "running" : "paused";
  const { h: hue, s } = hexToHSL(accent);
  const sat = Math.max(40, Math.min(s, 85));
  const stroke = `hsla(${hue}, ${sat}%, 60%, 0.55)`;
  const faint = `hsla(${hue}, ${sat}%, 60%, 0.18)`;
  const core = `hsla(${hue}, ${sat}%, 62%, 0.9)`;
  const CYCLE = 7; // seconds for full draw+fade loop

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg
        viewBox="0 0 200 176"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <style>{`
            @keyframes routeDraw {
              0% { stroke-dashoffset: 200; opacity: 0; }
              12% { opacity: 0.7; }
              55% { stroke-dashoffset: 0; opacity: 0.7; }
              82% { opacity: 0.7; }
              100% { stroke-dashoffset: 0; opacity: 0.12; }
            }
            @keyframes cargoMove {
              0%, 12% { offset-distance: 0%; opacity: 0; }
              20% { opacity: 1; }
              70% { offset-distance: 100%; opacity: 1; }
              80%, 100% { offset-distance: 100%; opacity: 0; }
            }
            @keyframes hubPulse {
              0%, 100% { r: 2.6; opacity: 0.55; }
              50% { r: 3.8; opacity: 0.95; }
            }
            .trade-route {
              stroke-dasharray: 200;
              animation: routeDraw ${CYCLE}s ease-in-out infinite;
              animation-play-state: ${animState};
            }
            .trade-cargo {
              offset-rotate: 0deg;
              animation: cargoMove ${CYCLE}s ease-in-out infinite;
              animation-play-state: ${animState};
            }
            .trade-hub {
              animation: hubPulse 3.4s ease-in-out infinite;
              animation-play-state: ${animState};
            }
          `}</style>
        </defs>

        {/* Faint base graticule for a map feel */}
        {[44, 88, 132].map((y) => (
          <line key={`h${y}`} x1="8" y1={y} x2="192" y2={y} stroke={faint} strokeWidth="0.4" />
        ))}

        {/* Routes */}
        {ROUTES.map(([ai, bi], i) => {
          const d = arcPath(NODES[ai], NODES[bi]);
          const delay = (i / ROUTES.length) * CYCLE * 0.45;
          return (
            <g key={`route-${i}`}>
              <path
                className="trade-route"
                d={d}
                fill="none"
                stroke={stroke}
                strokeWidth="1.4"
                strokeLinecap="round"
                style={{
                  animationDelay: `${delay}s`,
                  strokeDashoffset: reducedMotion ? 0 : 200,
                  opacity: reducedMotion ? 0.5 : undefined,
                }}
              />
              {!reducedMotion && (
                <circle
                  className="trade-cargo"
                  r="2.2"
                  fill={core}
                  style={{ offsetPath: `path('${d}')`, animationDelay: `${delay}s` }}
                />
              )}
            </g>
          );
        })}

        {/* Hubs */}
        {NODES.map((n, i) => (
          <g key={`node-${i}`}>
            <circle cx={n.x} cy={n.y} r="6" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.4" />
            <circle
              className="trade-hub"
              cx={n.x}
              cy={n.y}
              r={reducedMotion ? 3 : 2.6}
              fill={core}
              style={{ animationDelay: `${(i * 0.4).toFixed(2)}s` }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
