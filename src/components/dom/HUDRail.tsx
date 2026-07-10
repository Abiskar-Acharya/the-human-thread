"use client";

import { useRef } from "react";
import { useScrollRaf } from "@/lib/scroll";
import { sectionAt } from "@/lib/journey";
import { eras } from "@/lib/data/eras";

/**
 * The telemetry rail — right edge. A thin progress fill plus era label
 * and percentage. Bar updates every frame (transform-only); text
 * updates throttled to ~8Hz to avoid layout thrash.
 */
export default function HUDRail() {
  const fillRef = useRef<HTMLDivElement>(null);
  const eraRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const lastText = useRef(0);
  const lastEraId = useRef<string>("");

  useScrollRaf((p) => {
    if (fillRef.current) {
      fillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
    }

    const now = performance.now();
    if (now - lastText.current < 120) return;
    lastText.current = now;

    if (pctRef.current) pctRef.current.textContent = `${Math.round(p * 100)}%`;

    const section = sectionAt(p);
    if (section.id !== lastEraId.current && eraRef.current) {
      lastEraId.current = section.id;
      if (section.eraId != null) {
        const era = eras.find((e) => e.id === section.eraId);
        eraRef.current.textContent = era ? `${era.number} · ${era.name}` : "";
      } else {
        eraRef.current.textContent = section.id === "hero" ? "The Beginning" : "The Present";
      }
    }
  });

  return (
    <div
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col items-center gap-4 pointer-events-none"
      aria-hidden
    >
      <span
        ref={pctRef}
        className="font-mono text-[9px] tracking-widest text-parchment-dim/70 tabular-nums"
      >
        0%
      </span>

      <div className="relative h-44 w-[2px] rounded-full bg-white/8 overflow-hidden">
        <div
          ref={fillRef}
          className="absolute inset-0 origin-top rounded-full"
          style={{
            background: "linear-gradient(to bottom, #b8864f, #8878b0, #7a4ab0)",
            transform: "scaleY(0)",
          }}
        />
      </div>

      <span
        ref={eraRef}
        className="font-mono text-[9px] tracking-[0.25em] uppercase text-parchment-dim/70 [writing-mode:vertical-rl] max-h-40 overflow-hidden"
      >
        The Beginning
      </span>
    </div>
  );
}
