"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { eras } from "@/data/eras";

// Parse date strings to approximate years before present (2025)
function parseDateToYearBP(date: string): number {
  const d = date.toLowerCase().trim();

  // Handle "c. X MYA" format
  const myaMatch = d.match(/([\d.]+)\s*mya/i);
  if (myaMatch) return Math.round(parseFloat(myaMatch[1]) * 1_000_000);

  // Handle "c. X,000 years ago" or "X years ago" format
  const yaMatch = d.match(/([\d,]+)\s*years?\s*ago/i);
  if (yaMatch) return parseInt(yaMatch[1].replace(/,/g, ""));

  // Handle "X,000 BCE" format
  const bceMatch = d.match(/([\d,]+)\s*bce/i);
  if (bceMatch) return parseInt(bceMatch[1].replace(/,/g, "")) + 2025;

  // Handle "X CE" or "X AD" format
  const ceMatch = d.match(/([\d,]+)\s*(ce|ad)/i);
  if (ceMatch) return 2025 - parseInt(ceMatch[1].replace(/,/g, ""));

  // Handle "c. X BCE" with the c. prefix
  const cBceMatch = d.match(/c\.\s*([\d,]+)\s*bce/i);
  if (cBceMatch) return parseInt(cBceMatch[1].replace(/,/g, "")) + 2025;

  // Handle "c. X CE"
  const cCeMatch = d.match(/c\.\s*([\d,]+)\s*(ce|ad)/i);
  if (cCeMatch) return 2025 - parseInt(cCeMatch[1].replace(/,/g, ""));

  // Fallback: try to find any number
  const numMatch = d.match(/([\d,]+)/);
  if (numMatch) {
    const num = parseInt(numMatch[1].replace(/,/g, ""));
    // If the number is large, assume BCE
    return num > 2025 ? num : 2025 - num;
  }

  return 0;
}

interface EventOption {
  eraName: string;
  eraId: number;
  eventIndex: number;
  title: string;
  date: string;
  yearBP: number;
}

const presets = [
  {
    name: "Fire to iPhone",
    from: "Control of Fire",
    to: "The iPhone Revolution",
  },
  {
    name: "Writing to Internet",
    from: "The Invention of Writing",
    to: "The World Wide Web",
  },
  {
    name: "Agriculture to Space",
    from: "The Birth of Farming",
    to: "One Small Step",
  },
];

export default function HumanChain() {
  // Build flat list of all events with era context
  const allEvents: EventOption[] = useMemo(() => {
    const events: EventOption[] = [];
    eras.forEach((era) => {
      era.events.forEach((event, idx) => {
        events.push({
          eraName: era.name,
          eraId: era.id,
          eventIndex: idx,
          title: event.title,
          date: event.date,
          yearBP: parseDateToYearBP(event.date),
        });
      });
    });
    return events.sort((a, b) => b.yearBP - a.yearBP);
  }, []);

  const [fromIdx, setFromIdx] = useState<number>(0);
  const [toIdx, setToIdx] = useState<number>(allEvents.length - 1);

  const fromEvent = allEvents[fromIdx];
  const toEvent = allEvents[toIdx];

  const yearsDiff = Math.abs(fromEvent.yearBP - toEvent.yearBP);
  const generations = Math.round(yearsDiff / 25);
  const cappedIcons = Math.min(generations, 80);

  const applyPreset = (preset: (typeof presets)[0]) => {
    const fIdx = allEvents.findIndex((e) =>
      e.title.includes(preset.from.split(" ").slice(-2).join(" "))
    );
    const tIdx = allEvents.findIndex((e) =>
      e.title.includes(preset.to.split(" ").slice(-2).join(" "))
    );
    if (fIdx !== -1) setFromIdx(fIdx);
    if (tIdx !== -1) setToIdx(tIdx);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-content mx-auto px-6 md:px-10 py-12"
    >
      <div className="max-w-narrow">
        <h3 className="font-heading text-xl md:text-2xl italic text-parchment mb-2">
          The Human Chain
        </h3>
        <p className="text-sm text-parchment-dim/60 mb-6">
          How many generations connect two moments in history? Select two events
          to find out.
        </p>

        {/* Preset buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          {presets.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyPreset(preset)}
              className="text-xs font-mono px-3 py-1.5 rounded-full border border-parchment/10 text-parchment-dim hover:border-parchment/30 hover:text-parchment transition-colors duration-200"
            >
              {preset.name}
            </button>
          ))}
        </div>

        {/* Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block font-mono text-[10px] tracking-wider uppercase text-parchment-dim/50 mb-2">
              From
            </label>
            <select
              value={fromIdx}
              onChange={(e) => setFromIdx(Number(e.target.value))}
              className="w-full bg-ink/40 border border-parchment/10 rounded-sm px-3 py-2 text-sm text-parchment font-body focus:outline-none focus:border-parchment/30 cursor-pointer"
            >
              {allEvents.map((ev, i) => (
                <option key={`from-${i}`} value={i}>
                  {ev.date} — {ev.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-mono text-[10px] tracking-wider uppercase text-parchment-dim/50 mb-2">
              To
            </label>
            <select
              value={toIdx}
              onChange={(e) => setToIdx(Number(e.target.value))}
              className="w-full bg-ink/40 border border-parchment/10 rounded-sm px-3 py-2 text-sm text-parchment font-body focus:outline-none focus:border-parchment/30 cursor-pointer"
            >
              {allEvents.map((ev, i) => (
                <option key={`to-${i}`} value={i}>
                  {ev.date} — {ev.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${fromIdx}-${toIdx}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="rounded-sm border border-parchment/10 p-6"
            style={{ backgroundColor: "rgba(184, 134, 79, 0.03)" }}
          >
            <div className="text-center mb-4">
              <span className="font-mono text-3xl md:text-4xl font-bold text-parchment">
                {generations.toLocaleString()}
              </span>
              <span className="block font-mono text-[10px] tracking-wider uppercase text-parchment-dim/60 mt-1">
                Generations (~25 years each)
              </span>
            </div>

            {/* Human icons */}
            <div className="flex flex-wrap justify-center gap-[2px] mb-4">
              {Array.from({ length: cappedIcons }).map((_, i) => (
                <span
                  key={i}
                  className="text-[10px] leading-none opacity-40"
                  style={{ color: "#b8864f" }}
                >
                  &#9679;
                </span>
              ))}
              {generations > 80 && (
                <span className="text-[10px] font-mono text-parchment-dim/40 ml-1">
                  ...and {(generations - 80).toLocaleString()} more
                </span>
              )}
            </div>

            <p className="text-xs text-center text-parchment-dim/50 font-mono">
              {yearsDiff >= 1_000_000
                ? `${(yearsDiff / 1_000_000).toFixed(1)}M`
                : yearsDiff >= 1_000
                  ? `${Math.round(yearsDiff / 1_000)}K`
                  : yearsDiff.toLocaleString()}{" "}
              years apart
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
