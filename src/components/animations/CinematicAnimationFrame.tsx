"use client";

import { useMemo, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CinematicAnimationFrameProps {
  accent: string;
  isPlaying: boolean;
  isExpanded: boolean;
  children: ReactNode;
}

function seededUnit(index: number, salt: number) {
  const x = Math.sin((index + 1) * (salt + 17.913)) * 10000;
  return x - Math.floor(x);
}

/**
 * Museum-grade stage around every card animation.
 *
 * The existing event animations remain the subject; this adds the shared visual
 * language from the master design prompt: void depth, luminous accent dust,
 * optical rings, scanline drift, and a soft vignette. It is intentionally CSS-
 * driven so it upgrades all current SVG/canvas/Lottie animations without
 * introducing per-frame React state.
 */
export default function CinematicAnimationFrame({
  accent,
  isPlaying,
  isExpanded,
  children,
}: CinematicAnimationFrameProps) {
  const reducedMotion = useReducedMotion();
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${8 + seededUnit(i, 3) * 84}%`,
        top: `${10 + seededUnit(i, 11) * 76}%`,
        size: `${1 + seededUnit(i, 23) * 2.4}px`,
        opacity: 0.12 + seededUnit(i, 41) * 0.36,
        delay: `${seededUnit(i, 53) * -7}s`,
        duration: `${5 + seededUnit(i, 67) * 6}s`,
      })),
    []
  );

  const style = {
    "--event-accent": accent,
  } as CSSProperties;

  return (
    <div
      className="cinematic-frame"
      data-playing={isPlaying && !reducedMotion ? "true" : "false"}
      data-expanded={isExpanded ? "true" : "false"}
      style={style}
      aria-hidden="true"
    >
      <div className="cinematic-frame__void" />
      <div className="cinematic-frame__orb" />

      <svg
        className="cinematic-frame__rings"
        viewBox="0 0 320 220"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="frame-fade" cx="50%" cy="50%" r="62%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
            <stop offset="55%" stopColor={accent} stopOpacity="0.08" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="160" cy="112" rx="112" ry="66" fill="url(#frame-fade)" />
        <ellipse className="frame-ring frame-ring--one" cx="160" cy="110" rx="104" ry="58" />
        <ellipse className="frame-ring frame-ring--two" cx="160" cy="110" rx="76" ry="42" />
        <path className="frame-arc frame-arc--one" d="M45 120 C88 48 226 42 276 116" />
        <path className="frame-arc frame-arc--two" d="M64 154 C110 196 228 184 266 122" />
      </svg>

      <div className="cinematic-frame__dust">
        {particles.map((p) => (
          <span
            key={p.id}
            style={
              {
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
                animationDelay: p.delay,
                animationDuration: p.duration,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="cinematic-frame__subject">{children}</div>
      <div className="cinematic-frame__scan" />
      <div className="cinematic-frame__vignette" />
    </div>
  );
}
