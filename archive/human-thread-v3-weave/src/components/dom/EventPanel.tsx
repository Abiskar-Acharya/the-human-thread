"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useUIStore } from "@/lib/store";
import { eras } from "@/lib/data/eras";

/**
 * The reading panel — slides in from the right of the thread when a
 * knot is opened. Date, title, brief, full detail, accent-marked facts,
 * quiet mono source. Esc / scrim / close all dismiss.
 */
export default function EventPanel() {
  const selected = useUIStore((s) => s.selectedEvent);
  const selectEvent = useUIStore((s) => s.selectEvent);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selected) return;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") selectEvent(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected, selectEvent]);

  const era = selected ? eras.find((e) => e.id === selected.eraId) : null;
  const accent = era?.accent ?? "#b8864f";

  return (
    <AnimatePresence>
      {selected && era && (
        <>
          {/* Scrim */}
          <motion.div
            className="fixed inset-0 z-30"
            style={{ background: "rgb(0 0 0 / 0.55)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.32, ease: [0.25, 1, 0.5, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.26, ease: [0.25, 1, 0.5, 1] } }}
            onClick={() => selectEvent(null)}
            aria-hidden
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={selected.event.title}
            tabIndex={-1}
            className="fixed right-0 top-0 bottom-0 z-40 w-full max-w-[420px] overflow-y-auto outline-none"
            style={{
              background: "linear-gradient(160deg, #14141e, #0c0c14)",
              borderLeft: `1px solid color-mix(in srgb, ${accent} 35%, transparent)`,
              boxShadow: "-24px 0 80px rgba(0,0,0,0.6)",
            }}
            initial={{ x: "100%" }}
            animate={{ x: 0, transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ x: "100%", transition: { duration: 0.36, ease: [0.7, 0, 0.84, 0] } }}
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-8">
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-md"
                  style={{
                    color: accent,
                    border: `1px solid color-mix(in srgb, ${accent} 30%, transparent)`,
                  }}
                >
                  {selected.event.date}
                </span>
                <button
                  onClick={() => selectEvent(null)}
                  aria-label="Close event details"
                  className="w-9 h-9 flex items-center justify-center rounded-full text-parchment-dim hover:text-parchment transition-colors text-xl leading-none"
                  style={{
                    border: `1px solid color-mix(in srgb, ${accent} 25%, transparent)`,
                  }}
                >
                  ×
                </button>
              </div>

              <span
                className="font-mono text-[9px] tracking-[0.3em] uppercase"
                style={{ color: accent }}
              >
                Era {era.number} · {era.name}
              </span>

              <h3 className="font-heading italic text-2xl leading-snug mt-2 mb-3 text-parchment">
                {selected.event.title}
              </h3>

              <p className="text-sm text-parchment/70 leading-relaxed mb-6">
                {selected.event.brief}
              </p>

              <p className="text-[15px] leading-[1.65] text-parchment/85 mb-8">
                {selected.event.detail}
              </p>

              <div className="space-y-3 mb-8">
                {selected.event.facts.map((fact, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-[0.6em] h-[2px] w-3.5 shrink-0 rounded-full"
                      style={{ background: accent }}
                    />
                    <span className="text-[13px] leading-relaxed text-parchment/80">
                      {String(fact)}
                    </span>
                  </div>
                ))}
              </div>

              <p className="font-mono text-[10.5px] text-parchment-dim/50 leading-relaxed">
                {selected.event.source}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
