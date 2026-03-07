"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Era } from "@/data/eras";

interface DeepTimeScaleProps {
  eras: Era[];
}

// Maps era IDs to approximate years before present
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
            setActiveEra(id);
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

  // Use log scale since 99%+ of the timeline is prehistory
  const totalLog = Math.log10(7000000);
  const currentLog = Math.log10(eraYearsBP[activeEra] || 1);
  const position = 1 - currentLog / totalLog;

  const currentEra = eras.find((e) => e.id === activeEra);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2"
    >
      {/* Time label */}
      <div className="font-mono text-[9px] tracking-wider text-parchment-dim/40 -rotate-90 origin-center whitespace-nowrap mb-4">
        DEEP TIME
      </div>

      {/* Scale bar */}
      <div className="relative w-[3px] h-48 bg-ink-light rounded-full overflow-hidden">
        {/* Progress fill */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 rounded-full"
          animate={{ height: `${position * 100}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundColor: currentEra?.accent ?? "#d4a574",
          }}
        />

        {/* Marker dot */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border"
          animate={{ bottom: `${position * 100}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundColor: currentEra?.accent ?? "#d4a574",
            borderColor: currentEra?.accent ?? "#d4a574",
            boxShadow: `0 0 8px ${currentEra?.accent ?? "#d4a574"}40`,
            "--glow-color": `${currentEra?.accent ?? "#d4a574"}50`,
            animation: "glowPulse 2s ease-in-out infinite",
          } as React.CSSProperties}
        />
      </div>

      {/* Labels */}
      <div className="font-mono text-[8px] text-parchment-dim/30 text-center">
        <div>7M YA</div>
      </div>
      <div
        className="font-mono text-[9px] text-center"
        style={{ color: `${currentEra?.accent ?? "#d4a574"}80` }}
      >
        {currentEra?.number}
      </div>
    </motion.div>
  );
}
