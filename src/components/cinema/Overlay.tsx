"use client";

import { AnimatePresence, motion } from "framer-motion";
import { STAGES } from "@/lib/cinema/stages";
import { triggerHaptic } from "@/lib/haptics";

interface OverlayProps {
  activeStageIndex: number;
  isPinned: boolean;
  hasScrolled: boolean;
  reducedMotion: boolean;
  onJumpToStage: (stageIndex: number) => void;
  onSkipFilm: () => void;
}

export default function Overlay({
  activeStageIndex,
  isPinned,
  hasScrolled,
  reducedMotion,
  onJumpToStage,
  onSkipFilm,
}: OverlayProps) {
  const stage = STAGES[activeStageIndex] ?? STAGES[0];
  const progressRatio = activeStageIndex / Math.max(1, STAGES.length - 1);

  return (
    <div className="cin-overlay" data-pinned={isPinned ? "true" : "false"}>
      {/* 2.39:1 Letterbox bars */}
      <div className="cin-letterbox cin-letterbox-top" aria-hidden={false}>
        <div className="cin-topbar">
          <span className="cin-eyebrow font-mono">
            <span
              className="cin-eyebrow-dot"
              style={{ backgroundColor: stage.accent }}
              aria-hidden
            />
            The Human Thread · 7,000,000 Years
          </span>

          <button
            type="button"
            className="cin-skip font-mono"
            onClick={() => {
              triggerHaptic("tap");
              onSkipFilm();
            }}
            aria-label="Skip film and jump to timeline"
          >
            Skip film ↓
          </button>
        </div>
      </div>

      {/* Bottom-left cinematic caption (fades per stage) */}
      <div className="cin-caption-wrap" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.eraId}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="cin-caption"
          >
            <div className="cin-caption-meta font-mono">
              <span style={{ color: stage.accent }}>ERA {stage.number}</span>
              <span className="cin-sep" aria-hidden>·</span>
              <span>{stage.yearRange}</span>
              <span className="cin-sep cin-hide-sm" aria-hidden>·</span>
              <span className="cin-hide-sm">{stage.figureLabel}</span>
            </div>
            <h2 className="cin-caption-title font-heading">{stage.name}</h2>
            <p className="cin-caption-tagline">{stage.tagline}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle scroll / keyboard cue before the user starts walking */}
      {!reducedMotion && (
        <div
          className="cin-scroll-cue font-mono"
          data-hidden={hasScrolled ? "true" : "false"}
          aria-hidden
        >
          <span>Scroll to walk · Click walker or landmark</span>
          <span className="cin-hide-sm">← / → to step · Enter to open</span>
        </div>
      )}

      {/* Right vertical progress rail (13 era ticks) */}
      <nav className="cin-rail" aria-label="Film chapters">
        <div className="cin-rail-track" aria-hidden>
          <div
            className="cin-rail-fill"
            style={{
              height: `${progressRatio * 100}%`,
              backgroundColor: stage.accent,
            }}
          />
        </div>
        {STAGES.map((s, idx) => {
          const isActive = idx === activeStageIndex;
          const isPassed = idx <= activeStageIndex;
          return (
            <button
              key={s.eraId}
              type="button"
              className="cin-rail-tick"
              data-active={isActive ? "true" : "false"}
              data-passed={isPassed ? "true" : "false"}
              style={{ "--cin-accent": s.accent } as React.CSSProperties}
              aria-label={`Jump to era ${s.eraId}: ${s.name}`}
              aria-current={isActive ? "step" : undefined}
              onClick={() => {
                triggerHaptic("tick");
                onJumpToStage(idx);
              }}
            >
              <span className="cin-rail-dot" />
            </button>
          );
        })}
      </nav>

      {/* Bottom letterbox bar backdrop */}
      <div className="cin-letterbox cin-letterbox-bottom" aria-hidden />
    </div>
  );
}
