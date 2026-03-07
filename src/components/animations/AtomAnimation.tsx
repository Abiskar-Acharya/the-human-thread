"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

function hexToRGB(hex: string): { r: number; g: number; b: number } {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

interface Ring {
  radius: number;
  startTime: number;
  speed: number;
  maxRadius: number;
}

export default function AtomAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const ringsRef = useRef<Ring[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        const dpr = window.devicePixelRatio;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resize();

    const w = canvas.width / window.devicePixelRatio;
    const h = canvas.height / window.devicePixelRatio;
    const cx = w / 2;
    const cy = h / 2;
    const maxR = Math.min(w, h) * 0.48;
    const { r, g, b } = hexToRGB(accent);

    // Emit a new ring every ~1.2 seconds
    const ringInterval = 1.2;
    let nextRingTime = 0;

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Spawn new rings
      if (t >= nextRingTime) {
        ringsRef.current.push({
          radius: 0,
          startTime: t,
          speed: 30 + Math.random() * 20,
          maxRadius: maxR,
        });
        nextRingTime = t + ringInterval;
      }

      // Core glow
      const corePulse = 0.6 + 0.4 * Math.sin(t * 3);
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12);
      coreGrad.addColorStop(0, `rgba(255, 255, 255, ${corePulse * 0.9})`);
      coreGrad.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, ${corePulse * 0.6})`);
      coreGrad.addColorStop(1, "transparent");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fill();

      // Inner bright spot
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${corePulse})`;
      ctx.fill();

      // Draw expanding rings
      for (let i = ringsRef.current.length - 1; i >= 0; i--) {
        const ring = ringsRef.current[i];
        const age = t - ring.startTime;
        ring.radius = age * ring.speed;

        if (ring.radius > ring.maxRadius) {
          ringsRef.current.splice(i, 1);
          continue;
        }

        const progress = ring.radius / ring.maxRadius;
        const alpha = (1 - progress) * 0.6;
        const lineWidth = 2 * (1 - progress) + 0.5;

        ctx.beginPath();
        ctx.arc(cx, cy, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        // Secondary distortion ring
        if (progress < 0.7) {
          ctx.beginPath();
          ctx.arc(cx, cy, ring.radius * 0.95, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${Math.min(255, r + 50)}, ${Math.min(255, g + 50)}, ${Math.min(255, b + 50)}, ${alpha * 0.3})`;
          ctx.lineWidth = lineWidth * 0.5;
          ctx.stroke();
        }
      }

      // Ambient particles scattered by shockwaves
      const particleCount = 20;
      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2 + t * 0.2;
        const dist = 15 + (Math.sin(t * 1.5 + i * 1.3) * 0.5 + 0.5) * maxR * 0.6;
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist;
        const pAlpha = 0.15 + 0.15 * Math.sin(t * 2 + i);

        ctx.beginPath();
        ctx.arc(px, py, 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${pAlpha})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      // Static: draw a few concentric rings
      ctx.clearRect(0, 0, w, h);
      for (let i = 1; i <= 4; i++) {
        const radius = (i / 4) * maxR * 0.8;
        const alpha = 1 - i / 5;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      // Core
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, 0.8)`;
      ctx.fill();
      return;
    }

    const animate = () => {
      if (!isPlaying) return;
      timeRef.current += 0.016;
      drawFrame(timeRef.current);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
    };
  }, [accent, isPlaying, reducedMotion]);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
