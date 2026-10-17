"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import StarField from "./StarField";
import RevealText from "./RevealText";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { eras } from "@/data/eras";

const TOTAL_EVENTS = eras.reduce((sum, era) => sum + era.events.length, 0);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  // ── Scroll-scrub exit: the hero recedes into the void as you leave it ──
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const exitScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const exitOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const exitY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const exitBlur = useTransform(scrollYProgress, [0, 0.8], [0, 8]);
  const exitFilter = useTransform(exitBlur, (b) => `blur(${b.toFixed(2)}px)`);

  // ── Pointer parallax: the title leans gently toward the cursor ──
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const parallaxX = useSpring(useTransform(pointerX, [-1, 1], [-14, 14]), {
    stiffness: 60,
    damping: 20,
  });
  const parallaxY = useSpring(useTransform(pointerY, [-1, 1], [-10, 10]), {
    stiffness: 60,
    damping: 20,
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reducedMotion) return;
    const { innerWidth, innerHeight } = window;
    pointerX.set((e.clientX / innerWidth) * 2 - 1);
    pointerY.set((e.clientY / innerHeight) * 2 - 1);
  };

  const motionStyle = reducedMotion
    ? {}
    : { scale: exitScale, opacity: exitOpacity, y: exitY, filter: exitFilter };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Interactive star field that follows mouse */}
      <StarField />

      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(212,165,116,0.12) 0%, transparent 70%)",
          zIndex: 2,
        }}
      />

      <motion.div
        style={motionStyle}
        className="relative z-10 flex flex-col items-center text-center will-change-transform"
      >
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-mono text-xs tracking-[0.35em] uppercase text-[color:var(--color-meta)] mb-8"
        >
          An Interactive Timeline
        </motion.p>

        {/* Title — words rise out of a hard mask, leaning toward the cursor */}
        <motion.h1
          style={reducedMotion ? {} : { x: parallaxX, y: parallaxY }}
          className="font-heading text-hero-title italic tracking-tight text-parchment mb-6"
        >
          <RevealText text="The Human Thread" delay={0.45} stagger={0.14} />
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-[color:var(--color-meta)] font-light max-w-lg mb-16"
        >
          Seven Million Years of Human History
        </motion.p>

        {/* Stat counters — the numbers are the biggest type on screen */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-start justify-center gap-10 md:gap-20"
        >
          {[
            { target: 13, suffix: "", label: "Eras" },
            { target: TOTAL_EVENTS, suffix: "", label: "Defining Moments" },
            { target: 7, suffix: "M", label: "Years" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <span className="font-mono text-5xl md:text-7xl font-semibold text-parchment tabular-nums leading-none">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  duration={stat.target > 100 ? 2500 : 1800}
                />
              </span>
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[color:var(--color-meta)]">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={reducedMotion ? {} : { opacity: exitOpacity }}
        className="absolute bottom-10 z-10"
      >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[color:var(--color-meta)]">
          Scroll to explore
        </span>
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="animate-chevron-bounce text-[color:var(--color-meta)]"
        >
          <path
            d="M4 7L10 13L16 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent z-10" />
    </section>
  );
}
