"use client";

import { useRef, useEffect, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

// A meditative light-bloom: concentric rings expand and fade from a still core
// beneath a stylized Bodhi-leaf silhouette, while a ring of orbiting "thought"
// particles gradually decelerates and settles to rest (craving quieting).
interface Thought {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  damping: number;
}

interface Ring {
  phase: number; // 0..1 lifecycle
  speed: number;
}

export default function EnlightenmentAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const thoughtsRef = useRef<Thought[]>([]);
  const ringsRef = useRef<Ring[]>([]);
  const reducedMotion = useReducedMotion();

  const init = useCallback(() => {
    const { h } = hexToHSL(accent);
    void h;
    thoughtsRef.current = [];
    for (let i = 0; i < 12; i++) {
      thoughtsRef.current.push({
        angle: (i / 12) * Math.PI * 2,
        radius: 0.34 + Math.random() * 0.06,
        speed: 0.02 + Math.random() * 0.02,
        size: 1.6 + Math.random() * 1.4,
        damping: 0.985 + Math.random() * 0.01,
      });
    }
    ringsRef.current = [
      { phase: 0, speed: 0.006 },
      { phase: 0.33, speed: 0.006 },
      { phase: 0.66, speed: 0.006 },
    ];
  }, [accent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio;
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (rect) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    const cx = w / 2;
    const cy = h * 0.56;
    const base = Math.min(w, h);
    const { h: hue, s: sat } = hexToHSL(accent);

    init();

    const drawBodhiLeaf = () => {
      // A heart-shaped peepal leaf with a long drip-tip, rising above the core.
      const lw = base * 0.34;
      const lh = base * 0.42;
      const topY = cy - base * 0.28;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, topY + lh); // drip tip at bottom
      ctx.bezierCurveTo(cx - lw, topY + lh * 0.55, cx - lw * 0.7, topY, cx, topY - lh * 0.12);
      ctx.bezierCurveTo(cx + lw * 0.7, topY, cx + lw, topY + lh * 0.55, cx, topY + lh);
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, ${sat}%, 50%, 0.5)`;
      ctx.fill();
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 70%, 0.6)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      // central vein
      ctx.beginPath();
      ctx.moveTo(cx, topY - lh * 0.08);
      ctx.lineTo(cx, topY + lh);
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 72%, 0.5)`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    };

    const drawCore = () => {
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, base * 0.3);
      glow.addColorStop(0, `hsla(${hue}, ${sat}%, 62%, 0.85)`);
      glow.addColorStop(0.5, `hsla(${hue}, ${sat}%, 55%, 0.5)`);
      glow.addColorStop(1, `hsla(${hue}, ${sat}%, 50%, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, base * 0.3, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawRing = (phase: number) => {
      const r = phase * base * 0.46;
      const alpha = (1 - phase) * 0.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 70%, ${alpha})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };

    const drawThought = (t: Thought) => {
      const x = cx + Math.cos(t.angle) * t.radius * base;
      const y = cy + Math.sin(t.angle) * t.radius * base;
      ctx.beginPath();
      ctx.arc(x, y, t.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, ${sat}%, 66%, 0.7)`;
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      drawBodhiLeaf();
      for (const ring of ringsRef.current) drawRing(ring.phase);
      drawCore();
      for (const t of thoughtsRef.current) drawThought(t);
    };

    if (reducedMotion) {
      ringsRef.current = [{ phase: 0.25, speed: 0 }, { phase: 0.6, speed: 0 }];
      render();
      return;
    }

    const animate = () => {
      if (!isPlaying) return;
      for (const ring of ringsRef.current) {
        ring.phase += ring.speed;
        if (ring.phase >= 1) ring.phase -= 1;
      }
      for (const t of thoughtsRef.current) {
        t.angle += t.speed;
        t.speed *= t.damping; // settle toward stillness
        if (t.speed < 0.0008) t.speed = 0.0008;
      }
      render();
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animRef.current);
  }, [accent, isPlaying, reducedMotion, init]);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
