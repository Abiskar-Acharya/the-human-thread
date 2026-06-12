"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

interface Gear {
  x: number;
  y: number;
  r: number;
  teeth: number;
  speed: number;
  dir: number;
  phase: number;
}

interface Puff {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  size: number;
  drift: number;
}

export default function IndustryAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const puffsRef = useRef<Puff[]>([]);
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
    const { h: hue } = hexToHSL(accent);

    // Three meshing gears at different speeds
    const gears: Gear[] = [
      { x: w * 0.34, y: h * 0.52, r: 30, teeth: 10, speed: 0.6, dir: 1, phase: 0 },
      { x: w * 0.6, y: h * 0.4, r: 20, teeth: 7, speed: -0.86, dir: -1, phase: 0.3 },
      { x: w * 0.58, y: h * 0.72, r: 15, teeth: 6, speed: 1.15, dir: 1, phase: 0.5 },
    ];
    const ventX = w * 0.82;
    const ventY = h * 0.32;

    const drawGear = (g: Gear, rot: number) => {
      const inner = g.r * 0.62;
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(rot);
      ctx.beginPath();
      const step = (Math.PI * 2) / (g.teeth * 2);
      for (let i = 0; i < g.teeth * 2; i++) {
        const rad = i % 2 === 0 ? g.r : g.r * 0.82;
        const a = i * step;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, 55%, 52%, 0.62)`;
      ctx.fill();
      // hub ring
      ctx.beginPath();
      ctx.arc(0, 0, inner, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = `hsla(${hue}, 60%, 60%, 0.85)`;
      ctx.stroke();
      // spokes
      for (let s = 0; s < g.teeth; s++) {
        const a = (s / g.teeth) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (inner * 0.3), Math.sin(a) * (inner * 0.3));
        ctx.lineTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = `hsla(${hue}, 50%, 55%, 0.4)`;
        ctx.stroke();
      }
      ctx.restore();
    };

    // Piston rod driving the main gear's hub crank
    const drawPiston = (rot: number) => {
      const g = gears[0];
      const crankR = g.r * 0.42;
      const cx = g.x + Math.cos(rot) * crankR;
      const cy = g.y + Math.sin(rot) * crankR;
      const anchorX = w * 0.08;
      const anchorY = g.y;
      ctx.beginPath();
      ctx.moveTo(anchorX, anchorY);
      ctx.lineTo(cx, cy);
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.strokeStyle = `hsla(${hue}, 45%, 58%, 0.7)`;
      ctx.stroke();
      // piston head
      ctx.beginPath();
      ctx.arc(anchorX, anchorY, 5, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, 55%, 55%, 0.75)`;
      ctx.fill();
    };

    const drawVent = () => {
      ctx.beginPath();
      ctx.moveTo(ventX - 6, ventY);
      ctx.lineTo(ventX + 6, ventY);
      ctx.lineTo(ventX + 4, ventY + 16);
      ctx.lineTo(ventX - 4, ventY + 16);
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, 50%, 50%, 0.5)`;
      ctx.fill();
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cycle = Math.sin(t * 0.6);
      gears.forEach((g) => drawGear(g, g.phase + t * g.speed));
      drawPiston(gears[0].phase + t * gears[0].speed);
      drawVent();

      // emit a steam puff on each crank top
      if (cycle > 0.985 && puffsRef.current.length < 24) {
        for (let i = 0; i < 3; i++) {
          puffsRef.current.push({
            x: ventX + (Math.random() - 0.5) * 6,
            y: ventY,
            life: 0,
            maxLife: 60 + Math.random() * 40,
            size: 4 + Math.random() * 5,
            drift: (Math.random() - 0.5) * 0.6,
          });
        }
      }
      for (let i = puffsRef.current.length - 1; i >= 0; i--) {
        const p = puffsRef.current[i];
        p.life++;
        p.y -= 0.7;
        p.x += p.drift;
        if (p.life >= p.maxLife) {
          puffsRef.current.splice(i, 1);
          continue;
        }
        const prog = p.life / p.maxLife;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 + prog * 1.6), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 30%, 70%, ${(1 - prog) * 0.5})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      ctx.clearRect(0, 0, w, h);
      gears.forEach((g) => drawGear(g, g.phase));
      drawPiston(gears[0].phase);
      drawVent();
      puffsRef.current = [];
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(ventX, ventY - i * 12 - 6, 5 + i * 2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 30%, 70%, ${0.4 - i * 0.08})`;
        ctx.fill();
      }
      return;
    }

    const animate = () => {
      if (!isPlaying) return;
      timeRef.current += 0.016;
      drawFrame(timeRef.current);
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
