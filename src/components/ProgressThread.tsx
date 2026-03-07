"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ProgressThreadProps {
  eraAccents: Array<{ id: number; accent: string }>;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function ProgressThread({ eraAccents }: ProgressThreadProps) {
  const { scrollYProgress } = useScroll();
  const [currentAccent, setCurrentAccent] = useState("#d4a574");

  useEffect(() => {
    const sections = document.querySelectorAll("[data-accent]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const accent = (entry.target as HTMLElement).dataset.accent;
            if (accent) setCurrentAccent(accent);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const dotY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="fixed left-6 md:left-10 top-0 bottom-0 z-30 hidden md:flex items-center pointer-events-none">
      {/* The thread line */}
      <div className="relative h-[70vh] w-[2px]">
        <div className="absolute inset-0 bg-parchment/5 rounded-full" />

        {/* Progress fill */}
        <motion.div
          className="absolute top-0 left-0 right-0 rounded-full origin-top"
          style={{
            scaleY: scrollYProgress,
            backgroundColor: currentAccent,
            opacity: 0.3,
            height: "100%",
          }}
        />

        {/* Glowing dot */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
          style={{
            top: dotY,
            backgroundColor: currentAccent,
            boxShadow: `0 0 12px ${currentAccent}60, 0 0 4px ${currentAccent}40`,
          }}
        />
      </div>
    </div>
  );
}
