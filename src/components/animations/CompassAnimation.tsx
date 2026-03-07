"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

export default function CompassAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animState = isPlaying && !reducedMotion ? "running" : "paused";

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-full h-full max-w-[200px] max-h-[200px]">
        <defs>
          <style>{`
            @keyframes needleSpin {
              0% { transform: rotate(0deg); }
              20% { transform: rotate(25deg); }
              35% { transform: rotate(-10deg); }
              50% { transform: rotate(365deg); }
              70% { transform: rotate(350deg); }
              85% { transform: rotate(362deg); }
              100% { transform: rotate(360deg); }
            }
            @keyframes roseRotate {
              from { transform: rotate(0deg); }
              to { transform: rotate(-360deg); }
            }
            .compass-needle {
              animation: needleSpin 8s ease-in-out infinite;
              animation-play-state: ${animState};
              transform-origin: 100px 100px;
            }
            .compass-rose-outer {
              animation: roseRotate 60s linear infinite;
              animation-play-state: ${animState};
              transform-origin: 100px 100px;
            }
          `}</style>
        </defs>

        {/* Outer ring */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          opacity="0.3"
        />
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke={accent}
          strokeWidth="0.5"
          opacity="0.2"
        />

        {/* Degree marks */}
        <g className="compass-rose-outer">
          {Array.from({ length: 36 }, (_, i) => {
            const angle = (i * 10 * Math.PI) / 180;
            const isMajor = i % 9 === 0;
            const innerR = isMajor ? 75 : 80;
            return (
              <line
                key={`tick-${i}`}
                x1={100 + Math.cos(angle) * innerR}
                y1={100 + Math.sin(angle) * innerR}
                x2={100 + Math.cos(angle) * 85}
                y2={100 + Math.sin(angle) * 85}
                stroke={accent}
                strokeWidth={isMajor ? 1.5 : 0.5}
                opacity={isMajor ? 0.6 : 0.3}
              />
            );
          })}
        </g>

        {/* Cardinal direction labels */}
        <text x="100" y="28" textAnchor="middle" fill={accent} fontSize="11" fontFamily="monospace" opacity="0.7">N</text>
        <text x="100" y="180" textAnchor="middle" fill={accent} fontSize="11" fontFamily="monospace" opacity="0.5">S</text>
        <text x="178" y="104" textAnchor="middle" fill={accent} fontSize="11" fontFamily="monospace" opacity="0.5">E</text>
        <text x="22" y="104" textAnchor="middle" fill={accent} fontSize="11" fontFamily="monospace" opacity="0.5">W</text>

        {/* Compass rose (8-point star) */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = ((angle - 90) * Math.PI) / 180;
          const isMajor = angle % 90 === 0;
          const len = isMajor ? 35 : 20;
          const tipX = 100 + Math.cos(rad) * len;
          const tipY = 100 + Math.sin(rad) * len;
          const leftRad = rad - 0.25;
          const rightRad = rad + 0.25;
          const baseLen = isMajor ? 8 : 5;
          return (
            <polygon
              key={`rose-${angle}`}
              points={`${tipX},${tipY} ${100 + Math.cos(leftRad) * baseLen},${100 + Math.sin(leftRad) * baseLen} ${100 + Math.cos(rightRad) * baseLen},${100 + Math.sin(rightRad) * baseLen}`}
              fill={accent}
              opacity={isMajor ? 0.25 : 0.12}
            />
          );
        })}

        {/* Inner circles */}
        <circle cx="100" cy="100" r="50" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.15" />

        {/* Needle */}
        <g className="compass-needle">
          {/* North (colored) half */}
          <polygon
            points="100,35 96,100 104,100"
            fill={accent}
            opacity="0.8"
          />
          {/* South (dark) half */}
          <polygon
            points="100,165 96,100 104,100"
            fill={accent}
            opacity="0.25"
          />
          {/* Center pin */}
          <circle cx="100" cy="100" r="4" fill={accent} opacity="0.9" />
          <circle cx="100" cy="100" r="2" fill="#06060b" />
        </g>
      </svg>
    </div>
  );
}
