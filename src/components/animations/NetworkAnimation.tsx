"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hexToHSL } from "./color";
import type { AnimationProps } from "./ContextualAnimation";

interface Node {
  bx: number;
  by: number;
  x: number;
  y: number;
  driftPhase: number;
  flare: number;
}

interface Edge {
  a: number;
  b: number;
  dist: number;
}

interface Packet {
  edge: number;
  t: number;
  speed: number;
  dir: number;
}

export default function NetworkAnimation({ accent, isPlaying }: AnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);
  const edgesRef = useRef<Edge[]>([]);
  const packetsRef = useRef<Packet[]>([]);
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

    // Deterministic scatter of nodes
    const seed = 1337;
    const rand = (n: number) => {
      const x = Math.sin(seed * (n + 1) * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };
    const COUNT = 16;
    nodesRef.current = [];
    for (let i = 0; i < COUNT; i++) {
      const bx = w * (0.1 + rand(i) * 0.8);
      const by = h * (0.12 + rand(i + 100) * 0.76);
      nodesRef.current.push({ bx, by, x: bx, y: by, driftPhase: rand(i + 50) * Math.PI * 2, flare: 0 });
    }

    // Connect near nodes into a graph
    const LINK = Math.min(w, h) * 0.55;
    edgesRef.current = [];
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx = nodesRef.current[i].bx - nodesRef.current[j].bx;
        const dy = nodesRef.current[i].by - nodesRef.current[j].by;
        const d = Math.hypot(dx, dy);
        if (d < LINK) edgesRef.current.push({ a: i, b: j, dist: d });
      }
    }
    packetsRef.current = [];

    const nodePos = (i: number) => nodesRef.current[i];

    const spawnPacket = () => {
      if (edgesRef.current.length === 0) return;
      const e = Math.floor(Math.random() * edgesRef.current.length);
      packetsRef.current.push({
        edge: e,
        t: 0,
        speed: 0.012 + Math.random() * 0.02,
        dir: Math.random() < 0.5 ? 1 : -1,
      });
    };

    const drawGraph = (t: number, animated: boolean) => {
      ctx.clearRect(0, 0, w, h);

      // drift nodes
      for (const n of nodesRef.current) {
        if (animated) {
          n.x = n.bx + Math.sin(t * 0.5 + n.driftPhase) * 4;
          n.y = n.by + Math.cos(t * 0.4 + n.driftPhase) * 4;
          n.flare *= 0.92;
        }
      }

      // edges, progressively appearing as the network "grows"
      const grow = animated ? Math.min(1, t * 0.18) : 1;
      const shown = Math.floor(edgesRef.current.length * grow);
      for (let i = 0; i < shown; i++) {
        const e = edgesRef.current[i];
        const na = nodePos(e.a);
        const nb = nodePos(e.b);
        const fade = 1 - e.dist / LINK;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.lineWidth = 1;
        ctx.strokeStyle = `hsla(${hue}, 55%, 55%, ${0.12 + fade * 0.25})`;
        ctx.stroke();
      }

      // packets travelling along edges
      if (animated) {
        for (let i = packetsRef.current.length - 1; i >= 0; i--) {
          const pk = packetsRef.current[i];
          if (pk.edge >= shown) continue;
          pk.t += pk.speed;
          const e = edgesRef.current[pk.edge];
          const na = nodePos(e.a);
          const nb = nodePos(e.b);
          const tt = pk.dir === 1 ? pk.t : 1 - pk.t;
          const px = na.x + (nb.x - na.x) * tt;
          const py = na.y + (nb.y - na.y) * tt;
          ctx.beginPath();
          ctx.arc(px, py, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${hue}, 80%, 65%, 0.95)`;
          ctx.fill();
          if (pk.t >= 1) {
            nodesRef.current[pk.dir === 1 ? e.b : e.a].flare = 1;
            packetsRef.current.splice(i, 1);
          }
        }
        if (packetsRef.current.length < 10 && Math.random() < 0.14) spawnPacket();
      }

      // nodes
      for (const n of nodesRef.current) {
        const flare = animated ? n.flare : 0;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 3 + flare * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 60%, ${52 + flare * 18}%, ${0.65 + flare * 0.3})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawGraph(0, false);
      return;
    }

    const animate = () => {
      if (!isPlaying) return;
      timeRef.current += 0.016;
      drawGraph(timeRef.current, true);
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
