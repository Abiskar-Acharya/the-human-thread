"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

const SOIL_Y = 150;
// x positions and individual heights for a small field of grain stalks.
const STALKS = [
  { x: 40, h: 78 },
  { x: 70, h: 96 },
  { x: 100, h: 70 },
  { x: 130, h: 92 },
  { x: 160, h: 82 },
];

// Grain head: angled awns branching from the stalk tip.
function GrainHead({ fill }: { fill: string }) {
  const awns = [-22, -11, 0, 11, 22];
  return (
    <g>
      {awns.map((a, i) => (
        <line
          key={i}
          x1="0"
          y1="0"
          x2={Math.sin((a * Math.PI) / 180) * 9}
          y2={-12 - Math.abs(a) * 0.18}
          stroke={fill}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      <ellipse cx="0" cy="-7" rx="2.4" ry="7" fill={fill} />
    </g>
  );
}

export default function AgricultureAnimation({ accent, isPlaying }: AnimationProps) {
  const reducedMotion = useReducedMotion();
  const animState = isPlaying && !reducedMotion ? "running" : "paused";
  const { h: hue } = hexToHSL(accent);

  const stalk = `hsla(${hue}, 60%, 58%, 0.9)`;
  const head = `hsla(${hue}, 70%, 64%, 0.95)`;
  const soil = `hsla(${hue}, 40%, 48%, 0.4)`;
  const sun = `hsla(${hue}, 80%, 66%, 0.85)`;
  const rain = `hsla(${hue}, 55%, 62%, 0.6)`;

  return (
    <div className="w-full h-full relative overflow-hidden">
      <svg
        viewBox="0 0 200 176"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <style>{`
            @keyframes grow {
              0% { transform: scaleY(0); opacity: 0; }
              35% { opacity: 1; }
              60% { transform: scaleY(1); }
              100% { transform: scaleY(1); }
            }
            @keyframes sway {
              0%, 100% { transform: rotate(-3deg); }
              50% { transform: rotate(3deg); }
            }
            @keyframes sunArc {
              0% { transform: translate(-70px, 30px); opacity: 0.2; }
              50% { transform: translate(0, -8px); opacity: 0.9; }
              100% { transform: translate(70px, 30px); opacity: 0.2; }
            }
            @keyframes rainfall {
              0% { transform: translateY(-30px); opacity: 0; }
              30% { opacity: 0.7; }
              100% { transform: translateY(120px); opacity: 0; }
            }
            .ag-sun {
              animation: sunArc 9s ease-in-out infinite;
              animation-play-state: ${animState};
            }
            .ag-rain {
              animation: rainfall 2.2s linear infinite;
              animation-play-state: ${animState};
            }
            .ag-stalk-grow {
              animation: grow 4s ease-out forwards;
              animation-play-state: ${animState};
              transform-box: fill-box;
              transform-origin: bottom center;
              ${reducedMotion ? "transform: scaleY(1); opacity: 1;" : ""}
            }
            .ag-stalk-sway {
              animation: sway 3.5s ease-in-out infinite;
              animation-play-state: ${animState};
              transform-box: fill-box;
              transform-origin: bottom center;
            }
          `}</style>
        </defs>

        {/* Sun arc cueing the growth cycle */}
        <g className="ag-sun" style={reducedMotion ? { transform: "translate(0,-8px)", opacity: 0.9 } : undefined}>
          <circle cx="100" cy="40" r="12" fill={sun} />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * 45 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={100 + Math.cos(a) * 16}
                y1={40 + Math.sin(a) * 16}
                x2={100 + Math.cos(a) * 21}
                y2={40 + Math.sin(a) * 21}
                stroke={sun}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* Rain dots feeding the crop */}
        {!reducedMotion &&
          [25, 55, 85, 115, 145, 175].map((x, i) => (
            <line
              key={i}
              className="ag-rain"
              x1={x}
              y1="55"
              x2={x}
              y2="61"
              stroke={rain}
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ animationDelay: `${(i % 3) * 0.7}s` }}
            />
          ))}

        {/* Soil line */}
        <line x1="0" y1={SOIL_Y} x2="200" y2={SOIL_Y} stroke={soil} strokeWidth="2" />
        {Array.from({ length: 20 }, (_, i) => (
          <line
            key={i}
            x1={i * 10 + 3}
            y1={SOIL_Y + 2}
            x2={i * 10}
            y2={SOIL_Y + 7}
            stroke={soil}
            strokeWidth="1"
          />
        ))}

        {/* Grain stalks growing from the soil, then swaying */}
        {STALKS.map((s, i) => (
          <g
            key={i}
            className="ag-stalk-grow"
            style={reducedMotion ? undefined : { animationDelay: `${i * 0.4}s` }}
          >
            <g
              className="ag-stalk-sway"
              style={reducedMotion ? undefined : { animationDelay: `${i * 0.5}s` }}
            >
              <line
                x1={s.x}
                y1={SOIL_Y}
                x2={s.x}
                y2={SOIL_Y - s.h}
                stroke={stalk}
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* leaf blades */}
              <path
                d={`M${s.x},${SOIL_Y - s.h * 0.45} q-12,-4 -16,-14`}
                fill="none"
                stroke={stalk}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d={`M${s.x},${SOIL_Y - s.h * 0.6} q12,-4 16,-14`}
                fill="none"
                stroke={stalk}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <g transform={`translate(${s.x}, ${SOIL_Y - s.h})`}>
                <GrainHead fill={head} />
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
