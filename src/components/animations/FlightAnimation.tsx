"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

export default function FlightAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animState = isPlaying && !reducedMotion ? "running" : "paused";

  // Curved flight path as a bezier
  const pathD = "M 15,160 Q 50,140 80,100 Q 110,60 150,50 Q 170,45 185,30";

  // Airplane silhouette (simple shape, pointing right-up)
  const planeSize = 8;

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-full h-full max-w-[200px] max-h-[200px]">
        <defs>
          <style>{`
            @keyframes flyPath {
              0% { offset-distance: 0%; }
              100% { offset-distance: 100%; }
            }
            @keyframes dashDraw {
              from { stroke-dashoffset: 300; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes trailFade {
              0% { stroke-dashoffset: 0; opacity: 0.4; }
              100% { stroke-dashoffset: -300; opacity: 0; }
            }
            .airplane {
              offset-path: path("${pathD}");
              offset-rotate: auto;
              animation: flyPath 6s ease-in-out infinite;
              animation-play-state: ${animState};
            }
            .flight-path-draw {
              animation: dashDraw 6s ease-in-out infinite;
              animation-play-state: ${animState};
            }
            .flight-trail {
              animation: trailFade 6s ease-in-out infinite;
              animation-play-state: ${animState};
            }
          `}</style>
        </defs>

        {/* Ground line */}
        <line
          x1="0"
          y1="175"
          x2="200"
          y2="175"
          stroke={accent}
          strokeWidth="0.5"
          opacity="0.15"
        />

        {/* Horizon cityscape silhouette (minimal) */}
        <path
          d="M0,175 L20,175 L22,165 L26,165 L28,175 L45,175 L47,160 L49,160 L51,175 L70,175 L72,168 L78,168 L80,175 L200,175"
          fill="none"
          stroke={accent}
          strokeWidth="0.5"
          opacity="0.1"
        />

        {/* Dotted path line (drawn progressively) */}
        <path
          d={pathD}
          fill="none"
          stroke={accent}
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.25"
          className="flight-path-draw"
        />

        {/* Trail behind the plane */}
        <path
          d={pathD}
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="300"
          opacity="0.3"
          className="flight-trail"
        />

        {/* Airplane silhouette following path */}
        <g className="airplane">
          {/* Fuselage */}
          <polygon
            points={`${-planeSize},0 ${planeSize},0 ${planeSize + 2},-1 ${-planeSize + 2},1`}
            fill={accent}
            opacity="0.8"
          />
          {/* Wings */}
          <polygon
            points={`${-2},-1 ${2},-1 ${4},-${planeSize - 1} ${-1},-${planeSize - 1}`}
            fill={accent}
            opacity="0.6"
          />
          <polygon
            points={`${-2},1 ${2},1 ${4},${planeSize - 1} ${-1},${planeSize - 1}`}
            fill={accent}
            opacity="0.6"
          />
          {/* Tail */}
          <polygon
            points={`${-planeSize},0 ${-planeSize - 3},-3 ${-planeSize - 1},0`}
            fill={accent}
            opacity="0.5"
          />
        </g>

        {/* Cloud wisps */}
        {[
          { x: 40, y: 80, w: 25 },
          { x: 120, y: 55, w: 20 },
          { x: 160, y: 75, w: 18 },
        ].map((cloud, i) => (
          <ellipse
            key={`cloud-${i}`}
            cx={cloud.x}
            cy={cloud.y}
            rx={cloud.w}
            ry={4}
            fill={accent}
            opacity="0.05"
          />
        ))}
      </svg>
    </div>
  );
}
