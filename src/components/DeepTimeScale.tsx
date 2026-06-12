"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Era } from "@/data/eras";

interface DeepTimeScaleProps {
  eras: Era[];
}

// Era start points in years before present. The bar is LINEAR on purpose:
// era 1 alone spans ~96% of it, and everything from the first cities to today
// lives in a sliver at the right edge — that disproportion is the point.
const eraYearsBP: Record<number, number> = {
  1: 7000000,
  2: 300000,
  3: 52000,
  4: 12000,
  5: 5000,
  6: 2800,
  7: 1500,
  8: 600,
  9: 275,
  10: 125,
  11: 75,
  12: 35,
  13: 5,
};

const TOTAL_YEARS = 7000000;

function formatYearsBP(years: number): string {
  if (years >= 1000000) return `${(years / 1000000).toFixed(1).replace(/\.0$/, "")}M years ago`;
  if (years >= 1000) return `${Math.round(years / 1000)},000 years ago`;
  return `${years} years ago`;
}

export default function DeepTimeScale({ eras }: DeepTimeScaleProps) {
  const [activeEra, setActiveEra] = useState(1);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number(entry.target.id.replace("era-", ""));
            if (!isNaN(id)) setActiveEra(id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    eras.forEach((era) => {
      const el = document.getElementById(`era-${era.id}`);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [eras]);

  const currentEra = eras.find((e) => e.id === activeEra);
  const accent = currentEra?.accent ?? "#d4a574";
  const yearsBP = eraYearsBP[activeEra] ?? TOTAL_YEARS;
  const position = 1 - yearsBP / TOTAL_YEARS; // linear: era 2 already sits at 95.7%

  // Recorded history (era 5 → today) as a fraction of the bar: ~0.07%
  const recordedStart = 1 - (eraYearsBP[5] ?? 5000) / TOTAL_YEARS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 16 }}
      transition={{ duration: 0.4 }}
      className="fixed bottom-0 inset-x-0 z-30 pointer-events-none"
      aria-hidden={!isVisible}
    >
      <div className="bg-void/85 backdrop-blur-sm border-t border-parchment/8 px-4 md:px-8 pt-2 pb-2.5">
        <div className="max-w-content mx-auto">
          {/* Labels row */}
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-parchment-dim/50">
              Deep Time &middot; 7,000,000 years
            </span>
            <span className="font-mono text-[10px]" style={{ color: accent }}>
              <span className="hidden md:inline">
                Era {currentEra?.number} &middot; {currentEra?.name} &middot;{" "}
              </span>
              {formatYearsBP(yearsBP)}
            </span>
          </div>

          {/* The linear bar */}
          <div className="relative h-[6px] rounded-full bg-ink-light overflow-visible">
            {/* Elapsed fill up to the current era */}
            <motion.div
              className="absolute left-0 top-0 bottom-0 rounded-full"
              animate={{ width: `${Math.max(position * 100, 0.5)}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ backgroundColor: `${accent}50` }}
            />

            {/* Recorded history sliver — all of it */}
            <div
              className="absolute top-0 bottom-0 rounded-r-full"
              style={{
                left: `${recordedStart * 100}%`,
                right: 0,
                backgroundColor: accent,
                opacity: 0.9,
              }}
            />

            {/* Position marker */}
            <motion.div
              className="absolute top-1/2 w-3 h-3 rounded-full border-2 -translate-y-1/2 -translate-x-1/2"
              animate={{ left: `${position * 100}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: accent,
                borderColor: "var(--color-void)",
                boxShadow: `0 0 10px ${accent}80`,
              }}
            />
          </div>

          {/* Scale annotations */}
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-mono text-[8px] text-parchment-dim/35">7M YA</span>
            <span className="hidden md:block font-mono text-[8px] text-parchment-dim/45">
              ← 99.9% of our story is prehistory &middot; everything since the first cities fits in the sliver →
            </span>
            <span className="font-mono text-[8px] text-parchment-dim/35">TODAY</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
