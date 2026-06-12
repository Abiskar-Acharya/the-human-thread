"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

interface Block {
  x: number;
  y: number;
  w: number;
  h: number;
  appearAt: number; // 0..1 along the build cycle
}

// A stepped ziggurat / pyramid silhouette laid out as courses of blocks.
// Built in viewBox space 0..100 x, 0..100 y (y down), drawn bottom-up.
function buildBlocks(): Block[] {
  const blocks: Block[] = [];
  const courses = 7;
  const baseY = 92;
  const courseH = 9;
  const total = courses; // for appear timing
  for (let c = 0; c < courses; c++) {
    const halfWidth = 42 - c * 5; // narrows as it rises
    const left = 50 - halfWidth;
    const right = 50 + halfWidth;
    const span = right - left;
    const count = Math.max(1, Math.round(span / 10));
    const bw = span / count;
    const y = baseY - c * courseH;
    for (let i = 0; i < count; i++) {
      blocks.push({
        x: left + i * bw,
        y: y - courseH,
        w: bw,
        h: courseH,
        appearAt: (c + i / count) / total,
      });
    }
  }
  return blocks;
}

const BLOCKS = buildBlocks();

export default function ArchitectureAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const startRef = useRef<number>(0);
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
    const sat = Math.max(35, Math.min(s, 85));
    const sx = (v: number) => (v / 100) * W;
    const sy = (v: number) => (v / 100) * H;

    const drawBlock = (b: Block, fill: number, edge: number) => {
      const x = sx(b.x) + 1;
      const y = sy(b.y) + 1;
      const w = sx(b.x + b.w) - sx(b.x) - 2;
      const h = sy(b.y + b.h) - sy(b.y) - 2;
      ctx.fillStyle = `hsla(${hue}, ${sat}%, 55%, ${fill})`;
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 70%, ${edge})`;
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, w, h);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      // build phase 0..0.7, shimmer/hold 0.7..1
      const build = Math.min(t / 0.7, 1);

      // scaffolding lines fading in during build, out near completion
      const scaffoldAlpha = Math.sin(Math.min(build, 1) * Math.PI) * 0.3;
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 75%, ${scaffoldAlpha})`;
      ctx.lineWidth = 0.75;
      for (let gx = 12; gx <= 88; gx += 12) {
        ctx.beginPath();
        ctx.moveTo(sx(gx), sy(94));
        ctx.lineTo(sx(gx), sy(20));
        ctx.stroke();
      }

      for (const b of BLOCKS) {
        const local = (build - b.appearAt) / 0.12;
        if (local <= 0) continue;
        const settle = Math.min(local, 1);
        const rise = (1 - settle) * sy(6);
        const baseFill = 0.55 + settle * 0.2;
        // completed-monument shimmer sweeping across after build
        let shimmer = 0;
        if (t > 0.7) {
          const sweep = ((t - 0.7) / 0.3) * 1.4 - 0.2;
          const d = Math.abs(b.x / 100 - sweep);
          shimmer = Math.max(0, 0.35 - d * 1.2);
        }
        const saved = b.y;
        b.y = saved + rise / (H / 100);
        drawBlock(b, Math.min(baseFill + shimmer, 0.95), 0.5 * settle + shimmer);
        b.y = saved;
      }

      // ground line
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 60%, 0.4)`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(sx(4), sy(92.5));
      ctx.lineTo(sx(96), sy(92.5));
      ctx.stroke();
    };

    if (reducedMotion) {
      drawFrame(0.85); // static completed monument
      return;
    }

    const CYCLE = 5200;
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
