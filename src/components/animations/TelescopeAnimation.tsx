"use client";

import { useRef, useEffect, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AnimationProps } from "./ContextualAnimation";

interface Star {
  x: number;
  y: number;
  size: number;
  brightness: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  isBright: boolean;
}

function hexToRGB(hex: string): { r: number; g: number; b: number } {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

export default function TelescopeAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const starsRef = useRef<Star[]>([]);
  const reducedMotion = useReducedMotion();

  const initStars = useCallback((w: number, h: number) => {
    const stars: Star[] = [];
    // Background stars
    for (let i = 0; i < 80; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 0.5 + Math.random() * 1.5,
        brightness: 0.3 + Math.random() * 0.5,
        twinkleSpeed: 0.5 + Math.random() * 2,
        twinkleOffset: Math.random() * Math.PI * 2,
        isBright: false,
      });
    }
    // Bright feature stars
    for (let i = 0; i < 6; i++) {
      stars.push({
        x: w * 0.15 + Math.random() * w * 0.7,
        y: h * 0.15 + Math.random() * h * 0.7,
        size: 2 + Math.random() * 2,
        brightness: 0.7 + Math.random() * 0.3,
        twinkleSpeed: 0.3 + Math.random() * 1,
        twinkleOffset: Math.random() * Math.PI * 2,
        isBright: true,
      });
    }
    starsRef.current = stars;
  }, []);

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
    const { r, g, b } = hexToRGB(accent);

    initStars(w, h);

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Draw stars
      for (const star of starsRef.current) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * star.twinkleSpeed + star.twinkleOffset);
        const alpha = star.brightness * twinkle;

        if (star.isBright) {
          // Bright star glow
          const glowR = star.size * 4;
          const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, glowR);
          glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.4})`);
          glow.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${alpha * 0.1})`);
          glow.addColorStop(1, "transparent");
          ctx.fillStyle = glow;
          ctx.fillRect(star.x - glowR, star.y - glowR, glowR * 2, glowR * 2);

          // Cross flare on bright stars
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.3})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(star.x - star.size * 3, star.y);
          ctx.lineTo(star.x + star.size * 3, star.y);
          ctx.moveTo(star.x, star.y - star.size * 3);
          ctx.lineTo(star.x, star.y + star.size * 3);
          ctx.stroke();
        }

        // Star dot
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * (star.isBright ? 1 : twinkle * 0.5 + 0.5), 0, Math.PI * 2);
        const starR = star.isBright ? Math.min(255, r + 80) : 200;
        const starG = star.isBright ? Math.min(255, g + 80) : 200;
        const starB = star.isBright ? Math.min(255, b + 80) : 220;
        ctx.fillStyle = `rgba(${starR}, ${starG}, ${starB}, ${alpha})`;
        ctx.fill();
      }

      // Lens flare effect - a faint circular rainbow near center
      const flarePulse = 0.3 + 0.3 * Math.sin(t * 0.4);
      const flareGrad = ctx.createRadialGradient(
        w * 0.55, h * 0.45, w * 0.02,
        w * 0.55, h * 0.45, w * 0.15
      );
      flareGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${flarePulse * 0.08})`);
      flareGrad.addColorStop(0.5, `rgba(${Math.min(255, r + 30)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 60)}, ${flarePulse * 0.04})`);
      flareGrad.addColorStop(1, "transparent");
      ctx.fillStyle = flareGrad;
      ctx.beginPath();
      ctx.arc(w * 0.55, h * 0.45, w * 0.15, 0, Math.PI * 2);
      ctx.fill();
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
  }, [accent, isPlaying, reducedMotion, initStars]);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
