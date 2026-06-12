"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

// Minimal landmass blob (a stylized continent) and the migration route across it.
const LAND =
  "M14,118 C8,96 22,82 40,80 C52,60 84,54 104,66 C124,52 158,58 168,76 " +
  "C188,80 196,98 186,114 C192,130 174,142 152,138 C130,150 92,150 70,140 " +
  "C44,144 22,138 14,118 Z";

// The out-of-Africa journey path (left/lower origin sweeping up and right).
const ROUTE = "M30,128 C58,124 70,104 96,98 C124,92 138,74 172,70";

export default function MigrationAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animState = isPlaying && !reducedMotion ? "running" : "paused";
  const { h: hue } = hexToHSL(accent);

  const stroke = `hsla(${hue}, 60%, 62%, 0.9)`;
  const land = `hsla(${hue}, 35%, 50%, 0.18)`;
  const landEdge = `hsla(${hue}, 45%, 58%, 0.45)`;
  const figureFill = `hsla(${hue}, 65%, 62%, 0.85)`;

  // Three walkers staggered along the route.
  const walkers = [0, 1.7, 3.4];

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg
        viewBox="0 0 200 176"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <style>{`
            @keyframes traceRoute {
              0% { stroke-dashoffset: 220; }
              55% { stroke-dashoffset: 0; }
              100% { stroke-dashoffset: 0; }
            }
            @keyframes marchPath {
              0% { offset-distance: 0%; opacity: 0; }
              8% { opacity: 1; }
              92% { opacity: 1; }
              100% { offset-distance: 100%; opacity: 0; }
            }
            @keyframes stride {
              0%, 100% { transform: rotate(8deg); }
              50% { transform: rotate(-8deg); }
            }
            .mig-route {
              stroke-dasharray: 4 4;
              animation: traceRoute 6s ease-in-out infinite;
              animation-play-state: ${animState};
              stroke-dashoffset: ${reducedMotion ? "0" : "220"};
            }
            .mig-walker {
              offset-path: path('${ROUTE}');
              animation: marchPath 6s linear infinite;
              animation-play-state: ${animState};
            }
            .mig-leg {
              animation: stride 0.5s ease-in-out infinite;
              animation-play-state: ${animState};
              transform-origin: center top;
            }
          `}</style>
        </defs>

        {/* Landmass */}
        <path d={LAND} fill={land} stroke={landEdge} strokeWidth="1" />

        {/* Origin marker (the cradle) */}
        <circle cx="30" cy="128" r="4" fill={figureFill} />
        <circle cx="30" cy="128" r="8" fill="none" stroke={stroke} strokeWidth="0.75" opacity="0.5" />

        {/* Migration route */}
        <path
          className="mig-route"
          d={ROUTE}
          fill="none"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Walking human silhouettes traversing the route */}
        {walkers.map((delay, i) => (
          <g
            key={i}
            className="mig-walker"
            style={reducedMotion ? { offsetDistance: `${30 + i * 25}%` } : { animationDelay: `${-delay}s` }}
          >
            {/* head */}
            <circle cx="0" cy="-8" r="2.2" fill={figureFill} />
            {/* torso */}
            <line x1="0" y1="-6" x2="0" y2="0" stroke={figureFill} strokeWidth="1.6" strokeLinecap="round" />
            {/* striding legs */}
            <g className="mig-leg" style={reducedMotion ? undefined : { animationDelay: `${delay * 0.1}s` }}>
              <line x1="0" y1="0" x2="-2.5" y2="5" stroke={figureFill} strokeWidth="1.4" strokeLinecap="round" />
            </g>
            <g className="mig-leg" style={{ animationDelay: "0.25s" }}>
              <line x1="0" y1="0" x2="2.5" y2="5" stroke={figureFill} strokeWidth="1.4" strokeLinecap="round" />
            </g>
          </g>
        ))}

        {/* Destination marker */}
        <circle cx="172" cy="70" r="3" fill="none" stroke={stroke} strokeWidth="1.25" opacity="0.7" />
      </svg>
    </div>
  );
}
