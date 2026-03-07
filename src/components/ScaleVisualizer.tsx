"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const TOTAL_YEARS = 7_000_000;

const timeMarkers = [
  { label: "First Hominids", years: 7_000_000, time: "00:00:00" },
  { label: "First Stone Tools", years: 3_300_000, time: "12:41" },
  { label: "Control of Fire", years: 1_000_000, time: "20:34" },
  { label: "Homo sapiens", years: 300_000, time: "22:58" },
  { label: "Cave Paintings", years: 40_000, time: "23:51" },
  { label: "Agriculture", years: 12_000, time: "23:57:31" },
  { label: "Writing", years: 5_000, time: "23:58:58" },
  { label: "Roman Empire", years: 2_000, time: "23:59:35" },
  { label: "Printing Press", years: 575, time: "23:59:53" },
  { label: "Industrial Revolution", years: 250, time: "23:59:57" },
  { label: "Internet", years: 35, time: "23:59:59.57" },
  { label: "iPhone", years: 19, time: "23:59:59.77" },
  { label: "Now", years: 0, time: "24:00:00" },
];

export default function ScaleVisualizer() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-content mx-auto px-6 md:px-10 py-12"
    >
      <div className="max-w-narrow">
        {/* Header */}
        <h3 className="font-heading text-xl md:text-2xl italic text-parchment mb-2">
          If Human History Were a Single Day
        </h3>
        <p className="text-sm text-parchment-dim/60 mb-8">
          7 million years compressed into 24 hours. Hover to explore.
        </p>

        {/* Timeline bar */}
        <div className="relative">
          {/* The bar itself */}
          <div className="h-3 bg-ink/40 rounded-full relative overflow-hidden">
            {/* Gradient fill */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(to right, #b8864f, #a87a4a, #6b7a4b, #b89030, #8878b0, #4a8898, #3a70b8, #7a4ab0)",
              }}
            />
          </div>

          {/* Markers */}
          <div className="relative mt-2">
            {timeMarkers.map((marker, i) => {
              const position =
                ((TOTAL_YEARS - marker.years) / TOTAL_YEARS) * 100;
              const isHovered = hoveredIndex === i;
              const isLast3 = i >= timeMarkers.length - 3;

              return (
                <div
                  key={marker.label}
                  className="absolute top-0"
                  style={{ left: `${Math.min(position, 99.5)}%` }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Tick mark */}
                  <div
                    className="w-px h-4 transition-all duration-200"
                    style={{
                      backgroundColor: isHovered
                        ? "var(--color-parchment)"
                        : "rgb(var(--parchment-rgb) / 0.2)",
                      height: isHovered ? "24px" : "16px",
                    }}
                  />

                  {/* Tooltip */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isHovered ? 1 : 0,
                      y: isHovered ? 0 : 5,
                      scale: isHovered ? 1 : 0.95,
                    }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-7 whitespace-nowrap pointer-events-none"
                    style={{
                      left: isLast3 ? "auto" : "0",
                      right: isLast3 ? "0" : "auto",
                      transform: isLast3
                        ? "translateX(50%)"
                        : "translateX(-10%)",
                    }}
                  >
                    <div className="bg-parchment text-void text-xs px-3 py-2 rounded-sm shadow-lg">
                      <div className="font-mono text-[10px] opacity-70">
                        {marker.time}
                      </div>
                      <div className="font-semibold">{marker.label}</div>
                      {marker.years > 0 && (
                        <div className="font-mono text-[10px] opacity-50">
                          {marker.years >= 1_000_000
                            ? `${(marker.years / 1_000_000).toFixed(1)}M years ago`
                            : marker.years >= 1_000
                              ? `${(marker.years / 1_000).toFixed(0)}K years ago`
                              : `${marker.years} years ago`}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Punchline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-sm italic text-parchment-dim mt-16 text-center"
        >
          Everything you learned in school fits in the last 27 seconds.
        </motion.p>
      </div>
    </motion.div>
  );
}
