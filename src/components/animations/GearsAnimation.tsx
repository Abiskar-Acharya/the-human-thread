"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

// Meshed bronze toothed wheels turning at coupled ratios — an Antikythera-style
// analog computer. One large hand-crank wheel drives the train; a faint pointer
// sweeps a dial.
interface Gear {
  cx: number; // fraction of width
  cy: number; // fraction of height
  teeth: number;
  radius: number; // fraction of min(w,h)
  dir: 1 | -1;
  phase: number; // tooth-meshing offset
}

const GEARS: Gear[] = [
  { cx: 0.34, cy: 0.5, teeth: 18, radius: 0.26, dir: 1, phase: 0 },
  { cx: 0.62, cy: 0.36, teeth: 12, radius: 0.17, dir: -1, phase: 0.5 },
  { cx: 0.66, cy: 0.68, teeth: 9, radius: 0.13, dir: -1, phase: 0.5 },
];

export default function GearsAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const reducedMotion = useReducedMotion();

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
    const base = Math.min(w, h);
    const { h: hue, s: sat } = hexToHSL(accent);

    const drawGear = (g: Gear, rotation: number) => {
      const x = g.cx * w;
      const y = g.cy * h;
      const r = g.radius * base;
      const toothH = r * 0.22;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation * g.dir + g.phase);

      // toothed rim
      ctx.beginPath();
      for (let i = 0; i <= g.teeth; i++) {
        const a0 = (i / g.teeth) * Math.PI * 2;
        const a1 = ((i + 0.5) / g.teeth) * Math.PI * 2;
        const ro = r + toothH;
        ctx.lineTo(Math.cos(a0) * ro, Math.sin(a0) * ro);
        ctx.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
        ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
        ctx.lineTo(Math.cos(a1) * ro, Math.sin(a1) * ro);
      }
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, ${sat}%, 50%, 0.6)`;
      ctx.fill();
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 72%, 0.85)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // hub ring
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 70%, 0.8)`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // spokes
      const spokes = 4;
      for (let i = 0; i < spokes; i++) {
        const a = (i / spokes) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.32, Math.sin(a) * r * 0.32);
        ctx.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92);
        ctx.strokeStyle = `hsla(${hue}, ${sat}%, 66%, 0.6)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawDialAndPointer = (rotation: number) => {
      const x = GEARS[0].cx * w;
      const y = GEARS[0].cy * h;
      const dialR = GEARS[0].radius * base * 0.62;
      // dial arc ticks
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * dialR * 0.85, y + Math.sin(a) * dialR * 0.85);
        ctx.lineTo(x + Math.cos(a) * dialR, y + Math.sin(a) * dialR);
        ctx.strokeStyle = `hsla(${hue}, ${sat}%, 74%, 0.5)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      // pointer
      const pa = -rotation * 0.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(pa) * dialR * 0.9, y + Math.sin(pa) * dialR * 0.9);
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 78%, 0.9)`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    };

    const render = (rotation: number) => {
      ctx.clearRect(0, 0, w, h);
      // Gear speeds inversely proportional to tooth count (meshing ratio).
      for (const g of GEARS) {
        drawGear(g, (rotation * 18) / g.teeth);
      }
      drawDialAndPointer(rotation);
    };

    if (reducedMotion) {
      render(0.3);
      return;
    }

    const animate = () => {
      if (!isPlaying) return;
      timeRef.current += 0.006;
      render(timeRef.current);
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
