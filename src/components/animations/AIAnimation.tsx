"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

interface Conn {
  from: { x: number; y: number };
  to: { x: number; y: number };
  weight: number;
}

interface Wave {
  pos: number;
  speed: number;
  intensity: number;
}

export default function AIAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const wavesRef = useRef<Wave[]>([]);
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

    // Layered neural net: input(3) -> hidden(4) -> hidden(4) -> output(1)
    const layerSizes = [3, 4, 4, 1];
    const layerX = layerSizes.map((_, i) => w * (0.16 + (i / (layerSizes.length - 1)) * 0.68));
    const layers: { x: number; y: number }[][] = layerSizes.map((count, li) => {
      const arr: { x: number; y: number }[] = [];
      for (let n = 0; n < count; n++) {
        const y = h * ((n + 1) / (count + 1));
        arr.push({ x: layerX[li], y });
      }
      return arr;
    });

    // build connections layer-to-layer with stable pseudo-random weights
    const conns: Conn[] = [];
    let seed = 7;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let li = 0; li < layers.length - 1; li++) {
      for (const from of layers[li]) {
        for (const to of layers[li + 1]) {
          conns.push({ from, to, weight: 0.3 + rand() * 0.7 });
        }
      }
    }

    wavesRef.current = [{ pos: 0, speed: 0.2, intensity: 1 }];

    // map an x-position to the 0..1 progress across the network span
    const spanL = layerX[0];
    const spanR = layerX[layerX.length - 1];
    const progAt = (x: number) => (x - spanL) / (spanR - spanL);

    const draw = (t: number, animated: boolean) => {
      ctx.clearRect(0, 0, w, h);

      // waves sweeping left-to-right
      if (animated) {
        for (let i = wavesRef.current.length - 1; i >= 0; i--) {
          const wv = wavesRef.current[i];
          wv.pos += wv.speed * 0.016;
          if (wv.pos > 1.3) wavesRef.current.splice(i, 1);
        }
        if (wavesRef.current.length < 3 && Math.random() < 0.012) {
          wavesRef.current.push({ pos: 0, speed: 0.18 + Math.random() * 0.16, intensity: 0.6 + Math.random() * 0.4 });
        }
      }

      // connections, lit by passing waves
      for (const c of conns) {
        const mid = (progAt(c.from.x) + progAt(c.to.x)) / 2;
        let pulse = 0;
        if (animated) {
          for (const wv of wavesRef.current) {
            const d = Math.abs(wv.pos - mid);
            if (d < 0.16) pulse = Math.max(pulse, (1 - d / 0.16) * wv.intensity);
          }
        }
        ctx.beginPath();
        ctx.moveTo(c.from.x, c.from.y);
        ctx.lineTo(c.to.x, c.to.y);
        ctx.lineWidth = 0.8 + pulse * 1.6;
        const base = 0.1 + c.weight * 0.12;
        ctx.strokeStyle = `hsla(${hue}, ${50 + pulse * 25}%, ${55 + pulse * 15}%, ${base + pulse * 0.6})`;
        ctx.stroke();
      }

      // nodes, flaring as a wave reaches their column
      layers.forEach((layer, li) => {
        const colProg = progAt(layerX[li]);
        let act = 0;
        if (animated) {
          for (const wv of wavesRef.current) {
            const d = Math.abs(wv.pos - colProg);
            if (d < 0.1) act = Math.max(act, (1 - d / 0.1) * wv.intensity);
          }
        }
        const isOutput = li === layers.length - 1;
        for (const node of layer) {
          const r = (isOutput ? 6 : 4) + act * (isOutput ? 5 : 2.5);
          if (isOutput && act > 0.05) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, r + 6 * act, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${hue}, 70%, 60%, ${act * 0.25})`;
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${hue}, ${55 + act * 25}%, ${52 + act * 18}%, ${0.6 + act * 0.35})`;
          ctx.fill();
        }
      });
    };

    if (reducedMotion) {
      // static contemplative frame with output softly bloomed
      wavesRef.current = [{ pos: 1, speed: 0, intensity: 0.5 }];
      draw(0, false);
      const out = layers[layers.length - 1][0];
      ctx.beginPath();
      ctx.arc(out.x, out.y, 12, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, 70%, 60%, 0.18)`;
      ctx.fill();
      return;
    }

    const animate = () => {
      if (!isPlaying) return;
      timeRef.current += 0.016;
      draw(timeRef.current, true);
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
