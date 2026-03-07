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

export default function ForgeAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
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
    const { r, g, b } = hexToRGB(accent);

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Multiple pulsing layers
      const pulse1 = 0.5 + 0.5 * Math.sin(t * 0.8);
      const pulse2 = 0.5 + 0.5 * Math.sin(t * 1.3 + 1);
      const pulse3 = 0.5 + 0.5 * Math.sin(t * 0.5 + 2);

      // Deep outer glow
      const outerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.6);
      outerGlow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.05 + pulse3 * 0.05})`);
      outerGlow.addColorStop(1, "transparent");
      ctx.fillStyle = outerGlow;
      ctx.fillRect(0, 0, w, h);

      // Main forge glow - orange/red core
      const mainRadius = Math.min(w, h) * (0.25 + pulse1 * 0.1);
      const mainGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, mainRadius);
      mainGlow.addColorStop(0, `rgba(255, 240, 220, ${0.6 + pulse1 * 0.3})`);
      mainGlow.addColorStop(0.2, `rgba(${Math.min(255, r + 50)}, ${Math.floor(g * 0.7)}, ${Math.floor(b * 0.3)}, ${0.5 + pulse1 * 0.2})`);
      mainGlow.addColorStop(0.5, `rgba(${r}, ${Math.floor(g * 0.5)}, ${Math.floor(b * 0.2)}, ${0.3 + pulse2 * 0.15})`);
      mainGlow.addColorStop(0.8, `rgba(${Math.floor(r * 0.6)}, ${Math.floor(g * 0.2)}, ${Math.floor(b * 0.1)}, ${0.1 + pulse3 * 0.05})`);
      mainGlow.addColorStop(1, "transparent");
      ctx.fillStyle = mainGlow;
      ctx.fillRect(0, 0, w, h);

      // Hot white center spot
      const hotRadius = Math.min(w, h) * (0.04 + pulse2 * 0.03);
      const hotSpot = ctx.createRadialGradient(cx, cy, 0, cx, cy, hotRadius);
      hotSpot.addColorStop(0, `rgba(255, 255, 255, ${0.7 + pulse2 * 0.3})`);
      hotSpot.addColorStop(0.5, `rgba(255, 200, 150, ${0.3 + pulse1 * 0.2})`);
      hotSpot.addColorStop(1, "transparent");
      ctx.fillStyle = hotSpot;
      ctx.fillRect(0, 0, w, h);

      // Sparks - small bright dots around the forge
      const sparkCount = 12;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (i / sparkCount) * Math.PI * 2 + t * 0.3;
        const dist = Math.min(w, h) * (0.15 + 0.08 * Math.sin(t * 2 + i * 1.7));
        const sx = cx + Math.cos(angle) * dist;
        const sy = cy + Math.sin(angle) * dist;
        const sparkAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 3 + i * 2.1));

        ctx.beginPath();
        ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 150, ${sparkAlpha})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawFrame(0);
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
