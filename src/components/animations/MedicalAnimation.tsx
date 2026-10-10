"use client";

import type { AnimationProps } from "./ContextualAnimation";

/**
 * Medical / biology archetype: petri dish, irregular cells, and a slow clearing
 * halo. Built from SVG + CSS so it stays crisp inside the cinematic card frame.
 */
export default function MedicalAnimation({ accent, isPlaying }: AnimationProps) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 240 176"
        className="w-full h-full max-w-[260px]"
        style={{ animationPlayState: isPlaying ? "running" : "paused" }}
      >
        <defs>
          <filter id="medical-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="medical-halo" cx="36%" cy="42%" r="52%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
            <stop offset="54%" stopColor={accent} stopOpacity="0.13" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <style>{`
            .dish-breathe { animation: dishBreath 3.4s cubic-bezier(.45,0,.2,1) infinite; transform-origin: 120px 88px; }
            .halo-clear { animation: haloClear 3.4s cubic-bezier(.45,0,.2,1) infinite; transform-origin: 86px 72px; }
            .microbe { animation: microbeDrift 3.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
            .microbe.fade-a { animation-name: microbeFadeA; }
            .microbe.fade-b { animation-name: microbeFadeB; }
            .pulse-ring { animation: medicalPulse 3.4s ease-out infinite; transform-origin: 86px 72px; }
            @keyframes dishBreath { 0%, 100% { transform: scale(0.985); opacity: .72; } 48% { transform: scale(1.015); opacity: .98; } }
            @keyframes haloClear { 0%, 18% { transform: scale(.08); opacity: 0; } 46% { opacity: .95; } 74%, 100% { transform: scale(1.85); opacity: 0; } }
            @keyframes medicalPulse { 0%, 22% { transform: scale(.12); opacity: 0; } 55% { opacity: .42; } 84%, 100% { transform: scale(1.85); opacity: 0; } }
            @keyframes microbeDrift { 0%, 100% { transform: translate(0,0) rotate(0deg); } 50% { transform: translate(3px,-4px) rotate(9deg); } }
            @keyframes microbeFadeA { 0%, 28% { opacity: .76; transform: translate(0,0) scale(1); } 50%, 100% { opacity: .13; transform: translate(5px,-5px) scale(.72); } }
            @keyframes microbeFadeB { 0%, 42% { opacity: .68; transform: translate(0,0) scale(1); } 68%, 100% { opacity: .16; transform: translate(-4px,4px) scale(.76); } }
          `}</style>
        </defs>

        <g filter="url(#medical-glow)">
          <ellipse
            className="dish-breathe"
            cx="120"
            cy="88"
            rx="76"
            ry="50"
            fill="none"
            stroke={accent}
            strokeWidth="1.4"
            opacity="0.5"
          />
          <ellipse cx="120" cy="88" rx="62" ry="38" fill="none" stroke={accent} strokeWidth="0.7" opacity="0.18" />
          <circle className="halo-clear" cx="86" cy="72" r="45" fill="url(#medical-halo)" />
          <circle className="pulse-ring" cx="86" cy="72" r="20" fill="none" stroke={accent} strokeWidth="1" />

          {[
            [82, 68, 5, "fade-a"], [104, 56, 3, "fade-a"], [132, 61, 4, "fade-b"],
            [153, 82, 5, "fade-b"], [139, 108, 3, ""], [105, 114, 5, "fade-a"],
            [74, 100, 4, "fade-a"], [160, 111, 3, ""], [118, 82, 4, "fade-b"],
            [92, 88, 3, "fade-a"], [139, 77, 4, "fade-b"], [122, 124, 2.8, ""],
          ].map(([cx, cy, r, cls], i) => (
            <g key={i} className={`microbe ${cls}`} style={{ animationDelay: `${-i * 0.17}s` }}>
              <path
                d={`M ${Number(cx) - Number(r)} ${cy} q ${Number(r)} -${Number(r) * 1.2} ${Number(r) * 2} 0 q ${Number(r)} ${Number(r)} 0 ${Number(r) * 2} q -${Number(r)} ${Number(r) * 0.8} -${Number(r) * 2} 0 q -${Number(r)} -${Number(r)} 0 -${Number(r) * 2} Z`}
                fill={accent}
                opacity="0.58"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
