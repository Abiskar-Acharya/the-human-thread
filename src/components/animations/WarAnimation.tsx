"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

interface Mark {
  row: number;
  lane: number; // staggered offset within the field
  side: 1 | -1; // -1 left field, 1 right field
}

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  seed: number;
}

// Abstract elegy: two opposing fields of chevrons advance, clash at center,
// dissolve into drifting ash that settles. No figures — only marks and embers.
const ROWS = 5;
const PER_SIDE = 5;

export default function WarAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const embersRef = useRef<Ember[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        W = rect.width;
        H = rect.height;
      }
    };
    resize();

    const { h: hue, s } = hexToHSL(accent);
    const sat = Math.max(35, Math.min(s, 80));

    const marks: Mark[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let lane = 0; lane < PER_SIDE; lane++) {
        marks.push({ row: r, lane, side: -1 });
        marks.push({ row: r, lane, side: 1 });
      }
    }

    embersRef.current = Array.from({ length: 28 }, (_, i) => ({
      x: 0.5,
      y: 0.5,
      vx: 0,
      vy: 0,
      seed: i * 12.9898,
    }));

    const drawChevron = (cx: number, cy: number, dir: 1 | -1, scale: number, alpha: number) => {
      const w = 7 * scale;
      const h = 6 * scale;
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 58%, ${alpha})`;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(cx - dir * w, cy - h);
      ctx.lineTo(cx + dir * w, cy);
      ctx.lineTo(cx - dir * w, cy + h);
      ctx.stroke();
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const midX = W / 2;
      const rowGap = H / (ROWS + 1);

      // center line of the clash
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 62%, ${0.18 + 0.12 * Math.max(0, Math.sin(t * Math.PI))})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(midX, rowGap * 0.4);
      ctx.lineTo(midX, H - rowGap * 0.4);
      ctx.stroke();

      // Phases: advance 0..0.45, clash 0.45..0.6, dissolve 0.6..1
      const advance = Math.min(t / 0.45, 1);
      const clash = t > 0.45 && t < 0.6 ? (t - 0.45) / 0.15 : t >= 0.6 ? 1 : 0;
      const dissolve = t > 0.6 ? (t - 0.6) / 0.4 : 0;
      const ease = advance * advance * (3 - 2 * advance);

      // Marching chevrons (fade out as they dissolve)
      const markAlpha = 0.85 * (1 - dissolve);
      if (markAlpha > 0.02) {
        for (const m of marks) {
          const cy = rowGap * (m.row + 1);
          const startX = m.side === -1 ? W * 0.08 : W * 0.92;
          const laneShift = (m.lane - (PER_SIDE - 1) / 2) * 16;
          const sx = startX - m.side * laneShift * 0.15;
          const targetX = midX - m.side * (14 + m.lane * 2);
          const cx = sx + (targetX - sx) * ease;
          drawChevron(cx, cy, m.side === -1 ? 1 : -1, 1, markAlpha);
        }
      }

      // Clash: brief crossing diagonal strokes + sparks at the center line
      if (clash > 0 && dissolve < 1) {
        const intensity = clash * (1 - dissolve) * (0.6 + 0.4 * Math.sin(t * 40));
        ctx.strokeStyle = `hsla(${hue}, ${sat}%, 72%, ${0.5 * intensity})`;
        ctx.lineWidth = 1.5;
        for (let r = 0; r < ROWS; r++) {
          const cy = rowGap * (r + 1);
          const j = Math.sin(r * 3.3 + t * 25) * 5;
          ctx.beginPath();
          ctx.moveTo(midX - 10, cy - 6 + j);
          ctx.lineTo(midX + 10, cy + 6 + j);
          ctx.moveTo(midX + 10, cy - 6 - j);
          ctx.lineTo(midX - 10, cy + 6 - j);
          ctx.stroke();
        }
        // sparks
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2 + t * 6;
          const rad = 4 + ((Math.sin(t * 30 + i) + 1) / 2) * 14 * clash;
          const cy = rowGap * (1 + (i % ROWS));
          ctx.beginPath();
          ctx.arc(midX + Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.5, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${hue}, ${sat}%, 70%, ${0.7 * intensity})`;
          ctx.fill();
        }
      }

      // Dissolve into drifting ash/embers that settle toward the floor
      if (dissolve > 0) {
        for (const e of embersRef.current) {
          const rise = Math.sin(e.seed) * 0.5 + 0.5;
          const ex = midX + Math.cos(e.seed * 2.1) * (10 + rise * 26);
          const drift = Math.sin(t * 2 + e.seed) * 14 * dissolve;
          const fall = dissolve * dissolve * (H * 0.32);
          const ey = H * (0.3 + rise * 0.4) + fall + drift * 0.3;
          const a = (0.7 - dissolve * 0.45) * (0.5 + rise * 0.5);
          ctx.beginPath();
          ctx.arc(ex + drift, ey, 1.4 + rise, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${hue}, ${sat}%, ${52 + rise * 18}%, ${Math.max(a, 0)})`;
          ctx.fill();
        }
      }
    };

    if (reducedMotion) {
      drawFrame(0.5); // static: the moment of the clash, held
      return;
    }

    const CYCLE = 6000;
    const animate = (now: number) => {
      if (!isPlaying) return;
      if (!startRef.current) startRef.current = now;
      const t = ((now - startRef.current) % CYCLE) / CYCLE;
      drawFrame(t);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      startRef.current = 0;
    };
  }, [accent, isPlaying, reducedMotion]);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
