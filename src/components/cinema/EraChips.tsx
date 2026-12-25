"use client";

import { useEffect, useRef } from "react";
import { STAGES } from "@/lib/cinema/stages";
import { triggerHaptic } from "@/lib/haptics";

interface EraChipsProps {
  activeStageIndex: number;
  onScrubStage: (stageIndex: number) => void;
  onOpenEra: (eraId: number) => void;
}

export default function EraChips({
  activeStageIndex,
  onScrubStage,
  onOpenEra,
}: EraChipsProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  // Keep active chip scrolled into view inside the mobile horizontal strip
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const active = row.querySelector<HTMLButtonElement>('[data-active="true"]');
    if (!active) return;
    const rowRect = row.getBoundingClientRect();
    const btnRect = active.getBoundingClientRect();
    if (btnRect.left < rowRect.left || btnRect.right > rowRect.right) {
      active.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeStageIndex]);

  return (
    <div className="cin-chips-wrap">
      <div
        ref={rowRef}
        className="cin-chips no-scrollbar"
        role="group"
        aria-label="Eras in the film"
      >
        {STAGES.map((stage, idx) => {
          const isActive = idx === activeStageIndex;
          return (
            <button
              key={stage.eraId}
              type="button"
              className="cin-chip font-mono"
              data-active={isActive ? "true" : "false"}
              style={{ "--cin-accent": stage.accent } as React.CSSProperties}
              aria-label={`Open era ${stage.eraId}: ${stage.name}`}
              aria-current={isActive ? "step" : undefined}
              onClick={() => {
                if (isActive) {
                  triggerHaptic("tap");
                  onOpenEra(stage.eraId);
                } else {
                  triggerHaptic("tick");
                  onScrubStage(idx);
                }
              }}
            >
              <span className="cin-chip-num">{stage.number}</span>
              <span className="cin-chip-name">{stage.name}</span>
              {isActive && (
                <span className="cin-chip-open" aria-hidden>
                  Open ↗
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
