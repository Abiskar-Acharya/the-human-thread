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
import EraArchitecture from "./chapter/EraArchitecture";

const ContextualAnimation = dynamic(
  () => import("./animations/ContextualAnimation"),
  { ssr: false }
);

interface EraChapterProps {
  era: Era;
}

// Pinned cinematic chapter opener. The section is 170vh tall with a sticky
// 100vh scene inside — one deliberate move per chapter: the era number
// resolves out of a blur, the title rises through a mask, the stats land
// as the biggest type on screen, then everything releases upward.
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

  // Giant era number: resolves from oversized blur into a sharp watermark,
  // then drifts away — the "startframe → endframe" move.
  const numberScale = useTransform(progress, [0, 0.45, 1], [1.6, 1, 0.9]);
  const numberOpacity = useTransform(
    progress,
    [0, 0.25, 0.75, 1],
    [0, 0.22, 0.2, 0]
  );
  const numberY = useTransform(progress, [0, 1], ["10%", "-14%"]);
  const numberBlur = useTransform(progress, [0, 0.4, 1], [18, 0, 4]);
  const numberFilter = useTransform(numberBlur, (b) => `blur(${b.toFixed(1)}px)`);

  // Chapter eyebrow + period: letter-spacing settles as the chapter locks in
  const eyebrowOpacity = useTransform(progress, [0.06, 0.2, 0.8, 0.98], [0, 1, 1, 0]);
  const periodTracking = useTransform(progress, [0.05, 0.5], ["0.55em", "0.18em"]);

  // Title: rises through a hard mask, holds, releases
  const titleMaskY = useTransform(progress, [0.1, 0.32], ["110%", "0%"]);
  const titleOpacity = useTransform(progress, [0.1, 0.28, 0.8, 0.98], [0, 1, 1, 0]);
  const titleY = useTransform(progress, [0, 1], [24, -24]);

  // Tagline + rule
  const taglineOpacity = useTransform(progress, [0.3, 0.48, 0.8, 0.98], [0, 1, 1, 0]);
  const ruleScaleX = useTransform(progress, [0.2, 0.6], [0, 1]);

  // Stat strip: lands late, biggest type of the scene
  const statsOpacity = useTransform(progress, [0.45, 0.62, 0.85, 0.98], [0, 1, 1, 0]);
  const statsY = useTransform(progress, [0.45, 0.62], [40, 0]);

  // Accent wash + backdrop scene
  const washOpacity = useTransform(progress, [0, 0.35, 0.8, 1], [0, 1, 1, 0]);
  const sceneOpacity = useTransform(progress, [0.05, 0.35, 0.8, 1], [0, 0.5, 0.5, 0]);
  const sceneScale = useTransform(progress, [0, 1], [1.12, 1]);

  const sceneType = ERA_DEFAULT[era.id] ?? "fire";

  // Reduced motion: one static, non-pinned screen — no scrubbing. The
  // architecture motif renders in its final drawn state, no draw-in.
  if (reducedMotion) {
    return (
      <section
        ref={sectionRef}
        aria-label={`Era ${era.number}: ${era.name}`}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {inView && <EraArchitecture eraId={era.id} accent={era.accent} />}
        <ChapterContent era={era} />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label={`Era ${era.number}: ${era.name}`}
      className="relative h-[170vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* Accent wash */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: washOpacity,
            background: `radial-gradient(ellipse 90% 70% at 50% 55%, ${era.accent}1c 0%, ${era.accent}08 45%, transparent 75%)`,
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

        {/* Era-specific architectural line motif — behind the title, above
            the wash. Mounted only while the chapter is near the viewport. */}
        {inView && (
          <EraArchitecture eraId={era.id} accent={era.accent} progress={progress} />
        )}

        {/* Giant translucent era number — resolves out of a blur */}
        <motion.span
          className="absolute font-heading font-bold select-none pointer-events-none leading-none will-change-transform"
          style={{
            fontSize: "clamp(10rem, 30vw, 26rem)",
            color: era.accent,
            scale: numberScale,
            opacity: numberOpacity,
            y: numberY,
            filter: numberFilter,
          }}
          aria-hidden="true"
        >
          {era.number}
        </motion.span>

        {/* Foreground typography */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <motion.span
            className="font-mono text-[10px] uppercase tracking-[0.4em] mb-3 text-parchment-dim/70"
            style={{ opacity: eyebrowOpacity }}
          >
            Chapter {era.number}
          </motion.span>

          <motion.span
            className="font-mono text-[11px] uppercase mb-6"
            style={{
              color: era.accent,
              letterSpacing: periodTracking,
              opacity: eyebrowOpacity,
            }}
          >
            {era.period}
          </motion.span>

          {/* Title rises through a hard mask */}
          <motion.div className="overflow-hidden mb-5" style={{ y: titleY }}>
            <motion.h2
              className="font-heading italic text-4xl md:text-6xl lg:text-8xl leading-[1.1] pb-[0.1em]"
              style={{ color: era.accent, opacity: titleOpacity, y: titleMaskY }}
            >
              {era.name}
            </motion.h2>
          </motion.div>

          <motion.div
            className="h-[2px] w-40 md:w-64 mb-6 origin-center"
            style={{ backgroundColor: era.accent, scaleX: ruleScaleX, opacity: titleOpacity }}
          />

          <motion.p
            className="max-w-xl text-base md:text-lg italic text-parchment-dim leading-relaxed mb-12"
            style={{ opacity: taglineOpacity }}
          >
            &ldquo;{era.tagline}&rdquo;
          </motion.p>

          {/* Stat strip — numbers as the biggest type, Apple style */}
          <motion.div
            className="flex flex-wrap items-start justify-center gap-10 md:gap-16"
            style={{ opacity: statsOpacity, y: statsY }}
          >
            {era.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1.5">
                <span
                  className="font-mono text-3xl md:text-5xl font-semibold tabular-nums leading-none"
                  style={{ color: era.accent }}
                >
                  {stat.value}
                </span>
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-parchment-dim/60">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Static variant shared by the reduced-motion path
function ChapterContent({ era }: { era: Era }) {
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
        style={{ fontSize: "clamp(8rem, 24vw, 20rem)", color: era.accent }}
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
          className="font-heading italic text-4xl md:text-6xl lg:text-7xl mb-5"
          style={{ color: era.accent }}
        >
          {era.name}
        </h2>
        <div className="h-[2px] w-40 md:w-64 mb-6" style={{ backgroundColor: era.accent }} />
        <p className="max-w-xl text-base md:text-lg italic text-parchment-dim leading-relaxed mb-10">
          &ldquo;{era.tagline}&rdquo;
        </p>
        <div className="flex flex-wrap items-start justify-center gap-10 md:gap-16">
          {era.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1.5">
              <span
                className="font-mono text-3xl md:text-5xl font-semibold tabular-nums leading-none"
                style={{ color: era.accent }}
              >
                {stat.value}
              </span>
              <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-parchment-dim/60">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
