"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

interface Flake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  life: number;
  maxLife: number;
}

// Flint core outline (an irregular angular cobble) in viewbox units.
const CORE = [
  [-32, 14], [-36, -8], [-22, -24], [2, -28],
  [24, -20], [34, 2], [26, 22], [4, 28], [-18, 24],
];

export default function StoneToolsAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const flakesRef = useRef<Flake[]>([]);
  const reducedMotion = useReducedMotion();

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
    const cx = w * 0.5;
    const cy = h * 0.62;
    const { h: hue } = hexToHSL(accent);

    const drawScene = (strike: number, sharpness: number) => {
      ctx.clearRect(0, 0, w, h);

      // Ground / knapping surface line
      ctx.strokeStyle = `hsla(${hue}, 40%, 55%, 0.3)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy + 32);
      ctx.lineTo(w, cy + 32);
      ctx.stroke();

      // Flint core
      ctx.beginPath();
      CORE.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(cx + px, cy + py);
        else ctx.lineTo(cx + px, cy + py);
      });
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, 35%, 45%, 0.65)`;
      ctx.fill();
      ctx.strokeStyle = `hsla(${hue}, 50%, 60%, 0.85)`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Sharpening worked edge (right flank), brightens with sharpness
      ctx.beginPath();
      ctx.moveTo(cx + 34, cy + 2);
      ctx.lineTo(cx + 26, cy + 22);
      ctx.lineTo(cx + 4, cy + 28);
      ctx.strokeStyle = `hsla(${hue}, 80%, 65%, ${0.3 + sharpness * 0.55})`;
      ctx.lineWidth = 2 + sharpness * 1.5;
      ctx.stroke();

      // Hammerstone descending toward the core on each strike
      const dip = Math.max(0, Math.sin(strike * Math.PI));
      const hammX = cx - 30;
      const hammY = cy - 50 + dip * 26;
      ctx.beginPath();
      ctx.ellipse(hammX, hammY, 17, 14, -0.3, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, 30%, 50%, 0.8)`;
      ctx.fill();
      ctx.strokeStyle = `hsla(${hue}, 55%, 65%, 0.9)`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Impact spark at contact
      if (dip > 0.85) {
        ctx.beginPath();
        ctx.arc(cx - 18, cy - 14, 3 + (dip - 0.85) * 30, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 90%, 70%, ${(dip - 0.85) * 4})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawScene(0, 0.8);
      return;
    }

    let t = 0;
    const period = 90; // frames per strike
    flakesRef.current = [];

    const animate = () => {
      if (!isPlaying) return;
      t++;
      const phase = (t % period) / period;
      const sharpness = Math.min(1, (t / period) * 0.18);

      // On contact, spawn flakes chipping off the worked edge
      if (t % period === Math.floor(period * 0.5)) {
        for (let i = 0; i < 5; i++) {
          flakesRef.current.push({
            x: cx - 14, y: cy - 12,
            vx: 1 + Math.random() * 2.5,
            vy: -1 - Math.random() * 1.5,
            rot: Math.random() * Math.PI,
            vr: (Math.random() - 0.5) * 0.4,
            size: 3 + Math.random() * 4,
            life: 0, maxLife: 50 + Math.random() * 30,
          });
        }
      }

      const strike = phase < 0.5 ? phase * 2 : 0;
      drawScene(strike, sharpness);

      for (let i = flakesRef.current.length - 1; i >= 0; i--) {
        const f = flakesRef.current[i];
        f.life++;
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.16; // gravity
        f.rot += f.vr;
        if (f.life >= f.maxLife) {
          flakesRef.current.splice(i, 1);
          continue;
        }
        const alpha = 1 - f.life / f.maxLife;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.beginPath();
        ctx.moveTo(-f.size, f.size * 0.5);
        ctx.lineTo(f.size, 0);
        ctx.lineTo(-f.size * 0.3, -f.size);
        ctx.closePath();
        ctx.fillStyle = `hsla(${hue}, 55%, 60%, ${alpha * 0.85})`;
        ctx.fill();
        ctx.restore();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [accent, isPlaying, reducedMotion]);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
