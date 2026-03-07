"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

export default function WheelAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const spokeCount = 8;
  const spokes = Array.from({ length: spokeCount }, (_, i) => i);

  const animState = isPlaying && !reducedMotion ? "running" : "paused";

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-full h-full max-w-[200px] max-h-[200px]">
        <defs>
          <style>{`
            @keyframes wheelSpin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes wheelSpinReverse {
              from { transform: rotate(360deg); }
              to { transform: rotate(0deg); }
            }
            .wheel-main {
              animation: wheelSpin 12s linear infinite;
              animation-play-state: ${animState};
              transform-origin: 100px 100px;
            }
            .wheel-inner {
              animation: wheelSpinReverse 18s linear infinite;
              animation-play-state: ${animState};
              transform-origin: 100px 100px;
            }
          `}</style>
        </defs>

        {/* Outer wheel */}
        <g className="wheel-main">
          {/* Rim */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke={accent}
            strokeWidth="3"
            opacity="0.7"
          />
          <circle
            cx="100"
            cy="100"
            r="75"
            fill="none"
            stroke={accent}
            strokeWidth="1"
            opacity="0.3"
          />

          {/* Hub */}
          <circle cx="100" cy="100" r="10" fill={accent} opacity="0.5" />
          <circle cx="100" cy="100" r="6" fill={accent} opacity="0.8" />

          {/* Spokes */}
          {spokes.map((i) => {
            const angle = (i * 360) / spokeCount;
            const rad = (angle * Math.PI) / 180;
            const x2 = 100 + Math.cos(rad) * 78;
            const y2 = 100 + Math.sin(rad) * 78;
            return (
              <line
                key={i}
                x1="100"
                y1="100"
                x2={x2}
                y2={y2}
                stroke={accent}
                strokeWidth="2"
                opacity="0.6"
              />
            );
          })}

          {/* Decorative rim dots */}
          {spokes.map((i) => {
            const angle = (i * 360) / spokeCount + 360 / (spokeCount * 2);
            const rad = (angle * Math.PI) / 180;
            const cx = 100 + Math.cos(rad) * 80;
            const cy = 100 + Math.sin(rad) * 80;
            return (
              <circle
                key={`dot-${i}`}
                cx={cx}
                cy={cy}
                r="2.5"
                fill={accent}
                opacity="0.5"
              />
            );
          })}
        </g>

        {/* Inner decorative wheel */}
        <g className="wheel-inner">
          <circle
            cx="100"
            cy="100"
            r="35"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
            opacity="0.3"
            strokeDasharray="6 6"
          />
          {[0, 60, 120, 180, 240, 300].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x2 = 100 + Math.cos(rad) * 34;
            const y2 = 100 + Math.sin(rad) * 34;
            return (
              <line
                key={`inner-${angle}`}
                x1={100 + Math.cos(rad) * 12}
                y1={100 + Math.sin(rad) * 12}
                x2={x2}
                y2={y2}
                stroke={accent}
                strokeWidth="1"
                opacity="0.25"
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
