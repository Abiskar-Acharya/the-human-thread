"use client";

import { useRef, useEffect, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

// A Plinian eruption: an ash-and-pumice plume jets up from a mountain, curves to
// lateral drift, then descends as falling ash that gradually buries a faint town
// outline at the base.
interface Ash {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  light: number; // lightness
}

export default function EruptionAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Ash[]>([]);
  const reducedMotion = useReducedMotion();

  const spawn = useCallback(
    (w: number, h: number): Ash => {
      const ventX = w * 0.5 + (Math.random() - 0.5) * w * 0.05;
      const ventY = h * 0.55; // mountain summit
      return {
        x: ventX,
        y: ventY,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(2 + Math.random() * 2.5),
        life: 0,
        maxLife: 110 + Math.random() * 80,
        size: 2 + Math.random() * 4,
        light: 38 + Math.random() * 34,
      };
    },
    []
  );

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
    const { h: hue, s: sat } = hexToHSL(accent);

    const summitY = h * 0.55;

    const drawMountain = () => {
      ctx.beginPath();
      ctx.moveTo(w * 0.18, h * 0.92);
      ctx.lineTo(w * 0.42, summitY);
      ctx.lineTo(w * 0.5, summitY - h * 0.02);
      ctx.lineTo(w * 0.58, summitY);
      ctx.lineTo(w * 0.82, h * 0.92);
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, ${sat}%, 42%, 0.55)`;
      ctx.fill();
      ctx.strokeStyle = `hsla(${hue}, ${sat}%, 68%, 0.6)`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const drawTown = (bury: number) => {
      // low roofline silhouette at the base, increasingly buried by ash mass.
      const baseY = h * 0.92;
      const roofs = [
        [0.2, 0.05],
        [0.27, 0.07],
        [0.36, 0.045],
        [0.62, 0.06],
        [0.7, 0.08],
        [0.78, 0.05],
      ];
      ctx.fillStyle = `hsla(${hue}, ${sat}%, 60%, 0.5)`;
      for (const [fx, fhgt] of roofs) {
        const bw = w * 0.05;
        const bh = h * fhgt;
        ctx.fillRect(fx * w, baseY - bh, bw, bh);
      }
      // accumulating ash blanket
      const ashH = h * 0.04 + bury * h * 0.06;
      const grad = ctx.createLinearGradient(0, baseY - ashH, 0, baseY);
      grad.addColorStop(0, `hsla(${hue}, ${sat}%, 55%, 0)`);
      grad.addColorStop(1, `hsla(${hue}, ${sat}%, 50%, 0.6)`);
      ctx.fillStyle = grad;
      ctx.fillRect(w * 0.12, baseY - ashH, w * 0.76, ashH);
    };

    const drawAsh = (p: Ash) => {
      const progress = p.life / p.maxLife;
      const alpha = (1 - progress * 0.6) * 0.7;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, ${sat}%, ${p.light}%, ${alpha})`;
      ctx.fill();
    };

    if (reducedMotion) {
      ctx.clearRect(0, 0, w, h);
      drawMountain();
      // static plume column
      particlesRef.current = [];
      for (let i = 0; i < 60; i++) {
        const t = i / 60;
        particlesRef.current.push({
          x: w * 0.5 + (Math.random() - 0.5) * w * (0.06 + t * 0.3),
          y: summitY - t * h * 0.48,
          vx: 0,
          vy: 0,
          life: t * 60,
          maxLife: 120,
          size: 2 + t * 4,
          light: 40 + Math.random() * 30,
        });
      }
      for (const p of particlesRef.current) drawAsh(p);
      drawTown(0.4);
      return;
    }

    particlesRef.current = [];

    const animate = () => {
      if (!isPlaying) return;
      ctx.clearRect(0, 0, w, h);
      drawMountain();

      // spawn fresh plume jet
      for (let i = 0; i < 3; i++) particlesRef.current.push(spawn(w, h));

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.life++;
        const progress = p.life / p.maxLife;
        // upward jet decelerates, then gravity + lateral drift take over (falls)
        p.vy += 0.045;
        p.vx += (Math.sin(p.life * 0.05) * 0.1 + (progress > 0.4 ? (p.x < w * 0.5 ? -0.04 : 0.04) : 0));
        p.x += p.vx;
        p.y += p.vy;
        p.size += 0.04;

        if (p.life >= p.maxLife || p.y > h * 0.92) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        drawAsh(p);
      }

      if (particlesRef.current.length > 600) {
        particlesRef.current = particlesRef.current.slice(-450);
      }

      drawTown(0.5);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animRef.current);
  }, [accent, isPlaying, reducedMotion, spawn]);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
