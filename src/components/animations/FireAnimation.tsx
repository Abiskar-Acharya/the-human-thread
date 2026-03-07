"use client";

import { useRef, useEffect, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

function hexToHSL(hex: string): { h: number; s: number; l: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

export default function FireAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const reducedMotion = useReducedMotion();

  const createParticle = useCallback(
    (w: number, h: number): Particle => {
      const baseHue = hexToHSL(accent).h;
      return {
        x: w * 0.3 + Math.random() * w * 0.4,
        y: h + Math.random() * 10,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -(1.5 + Math.random() * 3),
        life: 0,
        maxLife: 40 + Math.random() * 60,
        size: 2 + Math.random() * 4,
        hue: baseHue + (Math.random() - 0.5) * 30,
      };
    },
    [accent]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      }
    };
    resize();

    const w = canvas.width / window.devicePixelRatio;
    const h = canvas.height / window.devicePixelRatio;

    // Initialize particles
    particlesRef.current = [];
    for (let i = 0; i < 70; i++) {
      const p = createParticle(w, h);
      p.life = Math.random() * p.maxLife;
      p.y = h - (p.life / p.maxLife) * h;
      particlesRef.current.push(p);
    }

    if (reducedMotion) {
      // Static frame: draw particles once
      ctx.clearRect(0, 0, w, h);
      for (const p of particlesRef.current) {
        const progress = p.life / p.maxLife;
        const alpha = 1 - progress;
        const lightness = 50 + progress * 30;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, ${lightness}%, ${alpha * 0.8})`;
        ctx.fill();
      }
      return;
    }

    const animate = () => {
      if (!isPlaying) return;
      ctx.clearRect(0, 0, w, h);

      // Subtle glow at bottom
      const glow = ctx.createRadialGradient(w / 2, h, 0, w / 2, h, h * 0.6);
      const { h: hue } = hexToHSL(accent);
      glow.addColorStop(0, `hsla(${hue}, 80%, 50%, 0.15)`);
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.life++;
        p.x += p.vx + Math.sin(p.life * 0.1) * 0.3;
        p.y += p.vy;
        p.vy *= 0.99;

        const progress = p.life / p.maxLife;
        const alpha = 1 - progress;
        const lightness = 50 + progress * 30;

        if (p.life >= p.maxLife) {
          particlesRef.current[i] = createParticle(w, h);
          continue;
        }

        // Outer glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.5 * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, ${lightness}%, ${alpha * 0.15})`;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, ${lightness}%, ${alpha * 0.8})`;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
    };
  }, [accent, isPlaying, reducedMotion, createParticle]);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
