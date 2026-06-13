"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import StarField from "./StarField";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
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
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* Overline */}
        <motion.p
          variants={itemVariants}
          className="font-mono text-xs tracking-[0.35em] uppercase text-parchment-dim mb-8"
        >
          An Interactive Timeline
        </motion.p>

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          className="font-heading text-hero-title italic tracking-tight text-parchment mb-6"
        >
          The Human Thread
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-parchment-dim font-light max-w-lg mb-16"
        >
          Seven Million Years of Human History
        </motion.p>

        {/* Stat counters */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {[
            { target: 13, suffix: "", label: "Eras" },
            { target: 1000, suffix: "+", label: "Events" },
            { target: 7000000, suffix: "", label: "Years" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <span className="font-mono text-2xl md:text-3xl font-semibold text-parchment">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  duration={stat.target > 1000 ? 2500 : 1500}
                />
              </span>
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-parchment-dim">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-3 z-10"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-parchment-dim">
          Scroll to explore
        </span>
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="animate-chevron-bounce text-parchment-dim"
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

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent z-10" />
    </section>
  );
}
