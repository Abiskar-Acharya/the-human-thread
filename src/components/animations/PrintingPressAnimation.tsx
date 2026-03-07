"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

interface GearProps {
  cx: number;
  cy: number;
  outerR: number;
  innerR: number;
  teeth: number;
  accent: string;
  className: string;
  opacity?: number;
}

function Gear({ cx, cy, outerR, innerR, teeth, accent, className, opacity = 0.6 }: GearProps) {
  const toothDepth = (outerR - innerR) * 0.7;
  const points: string[] = [];

  for (let i = 0; i < teeth; i++) {
    const angle1 = (i / teeth) * Math.PI * 2;
    const angle2 = ((i + 0.3) / teeth) * Math.PI * 2;
    const angle3 = ((i + 0.5) / teeth) * Math.PI * 2;
    // Base of tooth
    points.push(`${cx + Math.cos(angle1) * innerR},${cy + Math.sin(angle1) * innerR}`);
    // Top of tooth
    points.push(`${cx + Math.cos(angle2) * (innerR + toothDepth)},${cy + Math.sin(angle2) * (innerR + toothDepth)}`);
    points.push(`${cx + Math.cos(angle3) * (innerR + toothDepth)},${cy + Math.sin(angle3) * (innerR + toothDepth)}`);
    // Back to base
    const angle5 = ((i + 1) / teeth) * Math.PI * 2;
    points.push(`${cx + Math.cos(angle5) * innerR},${cy + Math.sin(angle5) * innerR}`);
  }

  return (
    <g className={className}>
      <polygon
        points={points.join(" ")}
        fill="none"
        stroke={accent}
        strokeWidth="1.5"
        opacity={opacity}
      />
      <circle cx={cx} cy={cy} r={innerR * 0.35} fill="none" stroke={accent} strokeWidth="1" opacity={opacity * 0.7} />
      <circle cx={cx} cy={cy} r={3} fill={accent} opacity={opacity} />
      {/* Spokes */}
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={cx + Math.cos(a) * (innerR * 0.35)}
            y1={cy + Math.sin(a) * (innerR * 0.35)}
            x2={cx + Math.cos(a) * 3}
            y2={cy + Math.sin(a) * 3}
            stroke={accent}
            strokeWidth="1"
            opacity={opacity * 0.5}
          />
        );
      })}
    </g>
  );
}

export default function PrintingPressAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animState = isPlaying && !reducedMotion ? "running" : "paused";

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-full h-full max-w-[200px] max-h-[200px]">
        <defs>
          <style>{`
            @keyframes gearCW {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes gearCCW {
              from { transform: rotate(0deg); }
              to { transform: rotate(-360deg); }
            }
            .gear-cw {
              animation: gearCW 8s linear infinite;
              animation-play-state: ${animState};
              transform-origin: 75px 90px;
            }
            .gear-ccw {
              animation: gearCCW 6.4s linear infinite;
              animation-play-state: ${animState};
              transform-origin: 130px 90px;
            }
            .gear-small {
              animation: gearCW 5s linear infinite;
              animation-play-state: ${animState};
              transform-origin: 100px 140px;
            }
          `}</style>
          <filter id="gear-shadow">
            <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor={accent} floodOpacity="0.2" />
          </filter>
        </defs>

        {/* Connecting belt/chain between gears */}
        <ellipse
          cx="102"
          cy="90"
          rx="48"
          ry="6"
          fill="none"
          stroke={accent}
          strokeWidth="0.5"
          opacity="0.15"
          strokeDasharray="3 3"
        />

        {/* Main gear (left) */}
        <Gear
          cx={75}
          cy={90}
          outerR={38}
          innerR={30}
          teeth={12}
          accent={accent}
          className="gear-cw"
          opacity={0.6}
        />

        {/* Secondary gear (right) - interlocking */}
        <Gear
          cx={130}
          cy={90}
          outerR={30}
          innerR={24}
          teeth={10}
          accent={accent}
          className="gear-ccw"
          opacity={0.5}
        />

        {/* Small gear (bottom center) */}
        <Gear
          cx={100}
          cy={140}
          outerR={22}
          innerR={17}
          teeth={8}
          accent={accent}
          className="gear-small"
          opacity={0.4}
        />

        {/* Press frame outline */}
        <rect
          x="30"
          y="30"
          width="140"
          height="145"
          rx="6"
          fill="none"
          stroke={accent}
          strokeWidth="0.5"
          opacity="0.1"
        />

        {/* Text lines at bottom representing printed text */}
        {[170, 176, 182].map((y, i) => (
          <line
            key={`text-${i}`}
            x1={60}
            y1={y}
            x2={140 - i * 10}
            y2={y}
            stroke={accent}
            strokeWidth="1"
            opacity={0.15 + i * 0.05}
          />
        ))}
      </svg>
    </div>
  );
}
