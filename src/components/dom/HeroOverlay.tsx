"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { useScrollRaf, applyPanel, envelope } from "@/lib/scroll";
import { eras } from "@/lib/data/eras";

/**
 * The opening statement. Mount animation via motion; scroll-fade via
 * the envelope (visible p ∈ [0, 0.07], gone before era 1 arrives).
 */
export default function HeroOverlay() {
  const ref = useRef<HTMLDivElement>(null);
  const lastAlpha = useRef(-1);

  useScrollRaf((p) => {
    const alpha = envelope(p, -0.01, 0.0, 0.04, 0.07);
    applyPanel(ref.current, lastAlpha, alpha, (a) => `translateY(${(1 - a) * -30}px)`);
  });

  const totalEvents = eras.reduce((n, e) => n + Math.min(e.events.length, 10), 0);

  return (
    <div
      ref={ref}
      className="overlay-panel inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
      style={{ opacity: 1, visibility: "visible" }}
    >
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="font-mono text-[11px] tracking-[0.5em] uppercase text-parchment-dim mb-6"
      >
        Seven million years
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="font-heading italic text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-8"
      >
        The Human
        <br />
        Thread
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="max-w-md text-parchment-dim text-sm md:text-base leading-relaxed mb-12"
      >
        One continuous fabric of time — every era a colour, every event a knot,
        woven from the first upright steps to this morning.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="flex gap-10 md:gap-16 mb-16"
      >
        {[
          { value: "13", label: "Eras" },
          { value: `${totalEvents}`, label: "Events" },
          { value: "7M", label: "Years" },
        ].map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1">
            <span className="font-mono text-3xl md:text-4xl font-semibold text-parchment">
              {s.value}
            </span>
            <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-parchment-dim/70">
              {s.label}
            </span>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.4, 1] }}
        transition={{ duration: 2.4, delay: 1.6, repeat: Infinity, repeatDelay: 0.5 }}
        className="font-mono text-[10px] tracking-[0.35em] uppercase text-parchment-dim/70"
      >
        Scroll to begin weaving ↓
      </motion.div>
    </div>
  );
}
