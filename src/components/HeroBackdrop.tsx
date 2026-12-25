"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Silent, seamlessly-looping hero films for The Human Thread.
 * Four 16-second chapters of deep time (origins → monument → knowledge → thread),
 * generated as bespoke 3D dioramas and animated with slow camera breath + drifting
 * particles. Only rendered in dark mode; falls back to the poster frame when
 * the visitor prefers reduced motion.
 */

interface HeroShot {
  id: string;
  title: string;
  alt: string;
}

const SHOTS: HeroShot[] = [
  {
    id: "origins",
    title: "Origins — deep time and fire",
    alt: "A tactile 3D miniature of a fractured basalt outcrop and a glowing stone-ringed hearth, embers drifting into the dark.",
  },
  {
    id: "monument",
    title: "Monument — the first civilisations",
    alt: "A miniature stepped sandstone ziggurat beside a dark still canal, lit in burnished gold.",
  },
  {
    id: "knowledge",
    title: "Knowledge — the classical turn",
    alt: "A brass armillary sphere with rolled parchment scrolls and a glass lens under violet-slate light.",
  },
  {
    id: "thread",
    title: "Thread — the present and beyond",
    alt: "A glowing woven optical-fibre lattice and titanium nodes rising from an obsidian plinth in blue-violet light.",
  },
];

/** Duration of each loop — the render is 16s (8s push-in, 8s mirrored pull-out). */
const HOLD_MS = 16000;
const FADE_MS = 1800;

export default function HeroBackdrop() {
  const reducedMotion = useReducedMotion();
  const [isDark, setIsDark] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const play = useCallback((index: number) => {
    const v = videoRefs.current[index];
    if (!v) return;
    const attempt = v.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
  }, []);

  // The theme toggle flips the `dark` class on <html>; mirror it here.
  useEffect(() => {
    const html = document.documentElement;
    const sync = () => setIsDark(html.classList.contains("dark"));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  // Pause everything when the hero scrolls out of view or the tab is hidden.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isDark]);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Drive playback: only the active shot plays, and only while visible + dark + motion allowed.
  useEffect(() => {
    const shouldPlay = isDark && inView && tabVisible && !reducedMotion;
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (shouldPlay && i === active) {
        play(i);
      } else {
        v.pause();
      }
    });
  }, [active, inView, tabVisible, isDark, reducedMotion, play]);

  // Rotate chapters on the loop cadence.
  useEffect(() => {
    if (reducedMotion || !isDark) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SHOTS.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, isDark]);

  // Light theme keeps the paper-white canvas: no video.
  if (!isDark) return null;

  if (reducedMotion) {
    const shot = SHOTS[active];
    return (
      <div
        ref={sectionRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/videos/hero/${shot.id}-poster.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/25 to-void" />
      </div>
    );
  }

  return (
    <div
      ref={sectionRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {SHOTS.map((shot, i) => (
        <video
          key={shot.id}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          className="absolute inset-0 h-full w-full object-cover transition-opacity ease-in-out"
          style={{
            opacity: i === active ? 0.92 : 0,
            transitionDuration: `${FADE_MS}ms`,
          }}
          src={`/videos/hero/${shot.id}-loop.mp4`}
          poster={`/videos/hero/${shot.id}-poster.jpg`}
          muted
          loop
          playsInline
          preload={i === 0 ? "auto" : "metadata"}
          disablePictureInPicture
          tabIndex={-1}
        />
      ))}

      {/* Keep the headline zone calm and the edges fading into the void */}
      <div className="absolute inset-0 bg-gradient-to-b from-void/85 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 62% at 50% 46%, transparent 38%, rgba(6,6,11,0.62) 100%)",
        }}
      />
    </div>
  );
}
