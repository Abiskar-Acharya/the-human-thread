"use client";

import { useEffect, useRef, useCallback } from "react";

interface Star {
  x: number;
  y: number;
  // Drift velocity — always moving
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const starsRef = useRef<Star[]>([]);
  const animRef = useRef<number>(0);
  const dimRef = useRef({ w: 0, h: 0 });

  const initStars = useCallback((width: number, height: number) => {
    const count = Math.floor((width * height) / 2800);
    const stars: Star[] = [];
    for (let i = 0; i < count; i++) {
      // Random drift angle — each star moves in its own direction
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.25 + 0.08;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 1.8 + 0.4,
        opacity: Math.random() * 0.5 + 0.15,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
      });
    }
    starsRef.current = stars;
    dimRef.current = { w: width, h: height };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars(rect.width, rect.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const parent = canvas.parentElement;
    parent?.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      const { w, h } = dimRef.current;
      if (!w) { animRef.current = requestAnimationFrame(animate); return; }

      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const star of starsRef.current) {
        // ── Ambient drift — always flowing ──
        star.x += star.vx;
        star.y += star.vy;

        // Wrap around edges seamlessly
        if (star.x < -10) star.x = w + 10;
        if (star.x > w + 10) star.x = -10;
        if (star.y < -10) star.y = h + 10;
        if (star.y > h + 10) star.y = -10;

        // ── Subtle mouse influence — gentle nudge, not a pull ──
        const dx = mx - star.x;
        const dy = my - star.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influenceRadius = 180;
        const influence = Math.max(0, 1 - dist / influenceRadius);
        // Gently push star towards mouse (very subtle)
        if (dist > 1) {
          star.x += (dx / dist) * influence * 0.6;
          star.y += (dy / dist) * influence * 0.6;
        }

        // ── Twinkle ──
        star.twinklePhase += star.twinkleSpeed;
        const twinkle = (Math.sin(star.twinklePhase) + 1) / 2;
        const baseOpacity = star.opacity * (0.3 + twinkle * 0.7);

        // Slight brightness boost near cursor
        const glowBoost = influence * 0.4;
        const finalOpacity = Math.min(1, baseOpacity + glowBoost);
        const finalSize = star.size + influence * 1.5;

        // ── Draw warm glow halo near mouse ──
        if (influence > 0.15) {
          const grad = ctx.createRadialGradient(
            star.x, star.y, 0,
            star.x, star.y, finalSize * 5
          );
          grad.addColorStop(0, `rgba(212, 165, 116, ${influence * 0.2})`);
          grad.addColorStop(1, "rgba(212, 165, 116, 0)");
          ctx.beginPath();
          ctx.arc(star.x, star.y, finalSize * 5, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // ── Draw star core ──
        ctx.beginPath();
        ctx.arc(star.x, star.y, finalSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 228, 221, ${finalOpacity})`;
        ctx.fill();
      }

      if (running) animRef.current = requestAnimationFrame(animate);
    };

    // Only draw while the hero is on screen.
    let running = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        animRef.current = requestAnimationFrame(animate);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(animRef.current);
      }
    });
    io.observe(canvas);

    return () => {
      io.disconnect();
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", handleMouseMove);
    };
  }, [initStars]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
