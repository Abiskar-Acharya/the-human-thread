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

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

export default function RocketAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const trailRef = useRef<TrailParticle[]>([]);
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
    const { r, g, b } = hexToRGB(accent);

    // Trajectory curve: starts bottom-left, curves up-right
    // Parametric: t from 0 to 1
    const getPos = (t: number) => {
      const x = w * 0.1 + t * w * 0.75;
      const y = h * 0.85 - t * h * 0.7 - Math.sin(t * Math.PI) * h * 0.15;
      return { x, y };
    };

    // Angle at point t
    const getAngle = (t: number) => {
      const dt = 0.001;
      const p1 = getPos(t);
      const p2 = getPos(Math.min(1, t + dt));
      return Math.atan2(p2.y - p1.y, p2.x - p1.x);
    };

    const drawRocket = (x: number, y: number, angle: number, scale: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      // Rocket body
      ctx.beginPath();
      ctx.moveTo(12, 0);        // Nose
      ctx.lineTo(4, -4);        // Top
      ctx.lineTo(-8, -4);       // Back top
      ctx.lineTo(-10, -2);      // Fin top
      ctx.lineTo(-10, 2);       // Fin bottom
      ctx.lineTo(-8, 4);        // Back bottom
      ctx.lineTo(4, 4);         // Bottom
      ctx.closePath();
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.8)`;
      ctx.fill();

      // Window
      ctx.beginPath();
      ctx.arc(4, 0, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, 0.7)`;
      ctx.fill();

      // Top fin
      ctx.beginPath();
      ctx.moveTo(-6, -4);
      ctx.lineTo(-10, -8);
      ctx.lineTo(-10, -4);
      ctx.closePath();
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.5)`;
      ctx.fill();

      // Bottom fin
      ctx.beginPath();
      ctx.moveTo(-6, 4);
      ctx.lineTo(-10, 8);
      ctx.lineTo(-10, 4);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Star background (static dots)
      const starSeed = 42;
      for (let i = 0; i < 30; i++) {
        const sx = ((starSeed * (i + 1) * 7.3) % w);
        const sy = ((starSeed * (i + 1) * 13.7) % h);
        const salpha = 0.1 + 0.1 * Math.sin(t * 1.5 + i);
        ctx.beginPath();
        ctx.arc(sx, sy, 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 200, 220, ${salpha})`;
        ctx.fill();
      }

      // Rocket position along trajectory (loops)
      const cycleT = (t * 0.08) % 1;
      const pos = getPos(cycleT);
      const angle = getAngle(cycleT);

      // Draw trajectory path (faint dotted line)
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const pt = i / 50;
        const p = getPos(pt);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.12)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Spawn flame trail particles
      const flameAngle = angle + Math.PI; // behind the rocket
      for (let i = 0; i < 3; i++) {
        const spread = (Math.random() - 0.5) * 0.8;
        trailRef.current.push({
          x: pos.x + Math.cos(flameAngle) * 10,
          y: pos.y + Math.sin(flameAngle) * 10,
          vx: Math.cos(flameAngle + spread) * (2 + Math.random() * 3),
          vy: Math.sin(flameAngle + spread) * (2 + Math.random() * 3) + 0.5,
          life: 0,
          maxLife: 15 + Math.random() * 20,
          size: 1.5 + Math.random() * 2,
        });
      }

      // Update and draw trail particles
      for (let i = trailRef.current.length - 1; i >= 0; i--) {
        const p = trailRef.current[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.vy *= 0.95;

        if (p.life >= p.maxLife) {
          trailRef.current.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * 0.6;

        // Flame glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 + progress), 0, Math.PI * 2);
        const flameR = Math.min(255, r + 80);
        const flameG = Math.max(0, g - progress * 50);
        const flameB = Math.max(0, b - progress * 80);
        ctx.fillStyle = `rgba(${flameR}, ${flameG}, ${flameB}, ${alpha})`;
        ctx.fill();
      }

      // Keep trail array manageable
      if (trailRef.current.length > 200) {
        trailRef.current = trailRef.current.slice(-150);
      }

      // Draw rocket
      drawRocket(pos.x, pos.y, angle, 1.5);

      // Ground / launch pad (subtle)
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.1)`;
      ctx.fillRect(w * 0.05, h * 0.88, w * 0.12, 2);
    };

    if (reducedMotion) {
      // Static: draw rocket at midpoint of trajectory
      const pos = getPos(0.5);
      const angle = getAngle(0.5);
      ctx.clearRect(0, 0, w, h);

      // Trajectory
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const pt = i / 50;
        const p = getPos(pt);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.2)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      drawRocket(pos.x, pos.y, angle, 1.5);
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
