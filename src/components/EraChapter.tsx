"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";
import dynamic from "next/dynamic";
import type { Era } from "@/data/eras";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ERA_DEFAULT } from "@/lib/motion-category";

const ContextualAnimation = dynamic(
  () => import("./animations/ContextualAnimation"),
  { ssr: false }
);

interface EraChapterProps {
  era: Era;
}

// Full-viewport pinned chapter intro between eras. The section is 200vh tall
// with a sticky 100vh scene inside, so the user scrubs the typography with
// ~one screen of scroll before the era's timeline begins.
export default function EraChapter({ era }: EraChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(sectionRef, { margin: "200px 0px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  // Giant era number: drifts up and tightens as you scrub through
  const numberScale = useTransform(progress, [0, 0.5, 1], [1.25, 1, 0.92]);
  const numberOpacity = useTransform(progress, [0, 0.2, 0.75, 1], [0, 0.16, 0.16, 0]);
  const numberY = useTransform(progress, [0, 1], ["8%", "-12%"]);

  // Title + period: fade in, hold, release
  const titleOpacity = useTransform(progress, [0.08, 0.3, 0.78, 0.98], [0, 1, 1, 0]);
  const titleY = useTransform(progress, [0, 1], [48, -32]);
  const periodTracking = useTransform(progress, [0.05, 0.5], ["0.55em", "0.18em"]);
  const taglineOpacity = useTransform(progress, [0.22, 0.42, 0.78, 0.98], [0, 1, 1, 0]);

  // Accent wash + backdrop scene
  const washOpacity = useTransform(progress, [0, 0.35, 0.8, 1], [0, 1, 1, 0]);
  const sceneOpacity = useTransform(progress, [0.05, 0.35, 0.8, 1], [0, 0.45, 0.45, 0]);
  const sceneScale = useTransform(progress, [0, 1], [1.08, 1]);

  // Progress rule that draws across as you scrub
  const ruleScaleX = useTransform(progress, [0.15, 0.85], [0, 1]);

  const sceneType = ERA_DEFAULT[era.id] ?? "fire";

  // Reduced motion: one static, non-pinned screen — no scrubbing
  if (reducedMotion) {
    return (
      <section
        ref={sectionRef}
        aria-label={`Era ${era.number}: ${era.name}`}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <ChapterContent era={era} static />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label={`Era ${era.number}: ${era.name}`}
      className="relative h-[200vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* Accent wash */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: washOpacity,
            background: `radial-gradient(ellipse 90% 70% at 50% 55%, ${era.accent}14 0%, ${era.accent}06 45%, transparent 75%)`,
          }}
        />

        {/* Signature motion scene backdrop */}
        <motion.div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[55vh] max-w-4xl mx-auto"
          style={{ opacity: sceneOpacity, scale: sceneScale }}
          aria-hidden="true"
        >
          {inView && (
            <ContextualAnimation type={sceneType} accent={era.accent} isPlaying={inView} />
          )}
        </motion.div>

        {/* Giant translucent era number */}
        <motion.span
          className="absolute font-heading font-bold select-none pointer-events-none leading-none"
          style={{
            fontSize: "clamp(12rem, 38vw, 34rem)",
            color: era.accent,
            scale: numberScale,
            opacity: numberOpacity,
            y: numberY,
          }}
          aria-hidden="true"
        >
          {era.number}
        </motion.span>

        {/* Foreground typography */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <motion.span
            className="font-mono text-[11px] uppercase mb-6"
            style={{
              color: era.accent,
              letterSpacing: periodTracking,
              opacity: titleOpacity,
            }}
          >
            {era.period}
          </motion.span>

          <motion.h2
            className="font-heading italic text-5xl md:text-7xl lg:text-8xl mb-6"
            style={{ color: era.accent, opacity: titleOpacity, y: titleY }}
          >
            {era.name}
          </motion.h2>

          <motion.div
            className="h-[2px] w-40 md:w-64 mb-6 origin-center"
            style={{ backgroundColor: era.accent, scaleX: ruleScaleX, opacity: titleOpacity }}
          />

          <motion.p
            className="max-w-xl text-base md:text-lg italic text-parchment-dim leading-relaxed"
            style={{ opacity: taglineOpacity }}
          >
            &ldquo;{era.tagline}&rdquo;
          </motion.p>
        </div>
      </div>
    </section>
  );
}

// Static variant shared by the reduced-motion path
function ChapterContent({ era }: { era: Era; static?: boolean }) {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 90% 70% at 50% 55%, ${era.accent}14 0%, transparent 75%)`,
        }}
      />
      <span
        className="absolute font-heading font-bold select-none pointer-events-none leading-none opacity-[0.14]"
        style={{ fontSize: "clamp(12rem, 38vw, 34rem)", color: era.accent }}
        aria-hidden="true"
      >
        {era.number}
      </span>
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <span
          className="font-mono text-[11px] tracking-[0.4em] uppercase mb-6"
          style={{ color: era.accent }}
        >
          {era.period}
        </span>
        <h2
          className="font-heading italic text-5xl md:text-7xl lg:text-8xl mb-6"
          style={{ color: era.accent }}
        >
          {era.name}
        </h2>
        <div className="h-[2px] w-40 md:w-64 mb-6" style={{ backgroundColor: era.accent }} />
        <p className="max-w-xl text-base md:text-lg italic text-parchment-dim leading-relaxed">
          &ldquo;{era.tagline}&rdquo;
        </p>
      </div>
    </>
  );
}
