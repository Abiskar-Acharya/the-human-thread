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
import HeroBackdrop from "./HeroBackdrop";
import RevealText from "./RevealText";
import ThemeToggle from "./ThemeToggle";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { curatedEras, TOTAL_CURATED_EVENTS } from "@/lib/curated-eras";
import { triggerHaptic } from "@/lib/haptics";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const exitScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const exitOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const exitY = useTransform(scrollYProgress, [0, 1], [0, -64]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const parallaxX = useSpring(useTransform(pointerX, [-1, 1], [-12, 12]), {
    stiffness: 60,
    damping: 20,
  });
  const parallaxY = useSpring(useTransform(pointerY, [-1, 1], [-8, 8]), {
    stiffness: 60,
    damping: 20,
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const { innerWidth, innerHeight } = window;
    pointerX.set((e.clientX / innerWidth) * 2 - 1);
    pointerY.set((e.clientY / innerHeight) * 2 - 1);
  };

  const motionStyle = reducedMotion
    ? {}
    : { scale: exitScale, opacity: exitOpacity, y: exitY };

  const scrollToThread = () => {
    triggerHaptic("tap");
    const el = document.getElementById("film");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 py-16 sm:px-8"
    >
      {/* Silent looping deep-time film behind the hero (dark mode only) */}
      <HeroBackdrop />

      {/* Mobile-accessible theme switch on the hero canvas */}
      <div className="absolute right-4 top-4 z-20 sm:right-6 sm:top-6">
        <ThemeToggle inline />
      </div>

      <StarField />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 42%, rgba(184,134,79,0.14) 0%, transparent 72%)",
          zIndex: 2,
        }}
      />

      <motion.div
        style={motionStyle}
        className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center will-change-transform"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-5 font-mono text-[11px] uppercase tracking-[0.28em] text-parchment-dim sm:mb-7 sm:text-xs"
        >
          An Interactive Timeline
        </motion.p>

        <motion.h1
          style={reducedMotion ? {} : { x: parallaxX, y: parallaxY }}
          className="font-heading mb-4 text-[2.75rem] italic leading-[1.02] tracking-tight text-parchment sm:mb-6 sm:text-6xl md:text-7xl"
        >
          <RevealText text="The Human Thread" delay={0.35} stagger={0.12} />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 max-w-md text-base font-light text-parchment-dim sm:mb-14 sm:text-lg"
        >
          Seven million years, distilled into 10 defining moments per era.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="grid w-full max-w-sm grid-cols-3 gap-3 border-y border-parchment/10 py-5 sm:max-w-lg sm:gap-8 sm:py-6"
        >
          {[
            { target: curatedEras.length, suffix: "", label: "Eras" },
            { target: TOTAL_CURATED_EVENTS, suffix: "", label: "Moments" },
            { target: 7, suffix: "M", label: "Years" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1.5">
              <span className="font-mono text-3xl font-semibold leading-none tabular-nums text-parchment sm:text-5xl md:text-6xl">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  duration={stat.target > 100 ? 1800 : 1400}
                />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-parchment-dim">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={scrollToThread}
        style={reducedMotion ? {} : { opacity: exitOpacity }}
        className="absolute bottom-7 z-10 flex min-h-[44px] flex-col items-center justify-center gap-2 px-4 text-parchment-dim transition-colors hover:text-parchment active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brown sm:bottom-10"
        aria-label="Scroll to timeline"
      >
        <span
          aria-hidden
          className="h-8 w-px bg-gradient-to-b from-transparent via-brown/70 to-brown"
        />
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="font-mono text-[10px] uppercase tracking-[0.28em]"
        >
          Begin the journey
        </motion.span>
        <motion.svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          className="animate-chevron-bounce"
          aria-hidden
        >
          <path
            d="M4 7L10 13L16 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.button>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[5] h-28 bg-gradient-to-t from-void to-transparent" />
    </section>
  );
}
