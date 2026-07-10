"use client";

import { useRef } from "react";
import { useScrollRaf, applyPanel, envelope } from "@/lib/scroll";
import { SECTIONS } from "@/lib/journey";
import { eras } from "@/lib/data/eras";
import type { Era } from "@/lib/data/types";

/**
 * The 13 era text panels. All mounted once; each fades by its own
 * envelope over the era's scroll range, positioned left of centre so
 * the era object (right) and knots (centre) stay clear. All updates
 * are direct style writes — zero re-renders while scrolling.
 */

function EraPanel({ era, range }: { era: Era; range: [number, number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const lastAlpha = useRef(-1);
  const [a, b] = range;
  const w = b - a;

  useScrollRaf((p) => {
    const alpha = envelope(p, a + w * 0.02, a + w * 0.22, b - w * 0.22, b - w * 0.02);
    applyPanel(ref.current, lastAlpha, alpha, (al) => `translateX(${(1 - al) * -36}px)`);
  });

  return (
    <div
      ref={ref}
      className="overlay-panel left-6 md:left-14 lg:left-20 top-1/2 -translate-y-1/2 z-10 max-w-[21rem] lg:max-w-sm"
    >
      <span
        className="font-mono text-[10px] tracking-[0.35em] uppercase"
        style={{ color: era.accent }}
      >
        Era {era.number} · {era.period}
      </span>

      <h2
        className="font-heading italic text-4xl lg:text-5xl leading-[1.1] mt-3 mb-4"
        style={{ color: era.accent }}
      >
        {era.name}
      </h2>

      <p className="text-sm italic text-parchment-dim leading-relaxed mb-4">
        &ldquo;{era.tagline}&rdquo;
      </p>

      <p className="text-[13px] leading-relaxed text-parchment/70 mb-6 hidden md:block">
        {era.narrative}
      </p>

      <div className="flex gap-6">
        {era.stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-0.5">
            <span className="font-mono text-base font-semibold" style={{ color: era.accent }}>
              {s.value}
            </span>
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-parchment-dim/60">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EraOverlay() {
  return (
    <>
      {SECTIONS.filter((s) => s.eraId != null).map((s) => {
        const era = eras.find((e) => e.id === s.eraId);
        if (!era) return null;
        return <EraPanel key={s.id} era={era} range={s.range} />;
      })}
    </>
  );
}
