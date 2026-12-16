"use client";

import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Era } from "@/data/eras";
import { getEvent, inboundConnections, stepEvent, type EventRef } from "@/lib/connections";
import { ERA_DEEP_TIME } from "@/lib/deep-time";
import { triggerHaptic } from "@/lib/haptics";
import {
  closePane,
  eventDomId,
  openReading,
  popReadingTrail,
  useThread,
} from "@/lib/thread-store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE, DURATION } from "@/lib/motion";
import { EventVisual } from "./StreamCard";

function EventBody({ current }: { current: EventRef }) {
  const hit = getEvent(current)!;
  const { era, event } = hit;
  const inbound = inboundConnections(current.eraId, current.index);
  const links = [
    ...(event.connections ?? []).map((c) => ({
      ref: { eraId: c.targetEraId, index: c.targetEventIndex },
      label: c.label,
      dir: "Led to",
    })),
    ...inbound.map((c) => ({
      ref: { eraId: c.eraId, index: c.index },
      label: c.label,
      dir: "Grew out of",
    })),
  ];

  const stepNum = String(current.index + 1).padStart(2, "0");
  const totalNum = String(era.events.length).padStart(2, "0");
  const deepTime = ERA_DEEP_TIME[era.id];

  return (
    <article className="rp-article" aria-labelledby="rp-title">
      <div className="rp-visual">
        <EventVisual era={era} event={event} sizes="(min-width: 1280px) 420px, 100vw" />
        <div className="rp-visual-fade" aria-hidden />
      </div>
      {event.imageCredit && <p className="rp-credit">{event.imageCredit}</p>}
      <div className="rp-text">
        <p className="rp-meta">
          <span className="rp-date">{event.date}</span>
          <span>
            Era {era.number} · {stepNum}/{totalNum} · {era.name}
          </span>
        </p>
        {deepTime && (
          <p className="rp-depth-chip">
            <span className="rp-depth-dot" aria-hidden />
            <span>{deepTime.spanLabel}</span>
            <span aria-hidden>·</span>
            <span>{deepTime.depthNote}</span>
          </p>
        )}
        <h2 id="rp-title" className="rp-title">
          {event.title}
        </h2>
        <p className="rp-brief">{event.brief}</p>
        <p className="rp-detail">{event.detail}</p>
        <ul className="rp-facts">
          {event.facts.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
        <p className="rp-source">{event.source}</p>
        {links.length > 0 && (
          <div className="rp-links">
            <p className="rp-links-kicker">Follow the human thread</p>
            {links.map(({ ref, label, dir }) => {
              const t = getEvent(ref);
              if (!t) return null;
              return (
                <button
                  key={`${dir}-${ref.eraId}:${ref.index}`}
                  type="button"
                  className="rp-link"
                  style={{ "--event-accent": t.era.accent } as CSSProperties}
                  onClick={() => openReading(ref, { fromConnection: true })}
                >
                  <span className="rp-link-dir">
                    {dir} · {t.event.date}
                  </span>
                  <span className="rp-link-title">{t.event.title}</span>
                  <span className="rp-link-label">{label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

function EraIntro({ era }: { era: Era }) {
  const deepTime = ERA_DEEP_TIME[era.id];
  return (
    <article className="rp-article rp-intro" aria-labelledby="rp-title">
      <div className="rp-text">
        <p className="rp-meta">
          <span className="rp-date">Era {era.number}</span>
          <span>{era.period}</span>
        </p>
        {deepTime && (
          <p className="rp-depth-chip">
            <span className="rp-depth-dot" aria-hidden />
            <span>{deepTime.spanLabel}</span>
            <span aria-hidden>·</span>
            <span>{deepTime.depthNote}</span>
          </p>
        )}
        <h2 id="rp-title" className="rp-title rp-title--era">
          {era.name}
        </h2>
        <p className="rp-brief">{era.tagline}</p>
        <p className="rp-detail">{era.narrative}</p>
        <dl className="rp-stats">
          {era.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="rp-hint">Tap any moment in this era to explore its full story.</p>
      </div>
    </article>
  );
}

const stepLabel = (ref: EventRef | null) => {
  const hit = ref && getEvent(ref);
  return hit ? hit.event.title.split(":")[0] : "";
};

/**
 * Tactile Mobile-First ReaderPane:
 * - Mobile (< 768px): gesture-native bottom sheet with drag-down-to-dismiss,
 *   horizontal swipe-to-step between moments, reading progress hairline, and
 *   cross-era thread breadcrumb ("Back to ...").
 * - Tablet (768–1279px): slide-over right drawer with backdrop scrim.
 * - Desktop (>= 1280px): persistent sticky right column.
 */
export default function ReaderPane({ eras }: { eras: Era[] }) {
  const reduced = useReducedMotion();
  const reading = useThread((s) => s.reading);
  const paneOpen = useThread((s) => s.paneOpen);
  const activeEra = useThread((s) => s.active.eraId);
  const trail = useThread((s) => s.trail);
  const scrollRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLElement>(null);

  const era = eras.find((e) => e.id === (reading?.eraId ?? activeEra)) ?? eras[0];
  const prev = reading ? stepEvent(reading, -1) : null;
  const next = reading ? stepEvent(reading, 1) : null;
  const key = reading ? `${reading.eraId}:${reading.index}` : `era-${era.id}`;

  const [dragY, setDragY] = useState(0);
  const [isDraggingSheet, setIsDraggingSheet] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1 | 0>(0);

  // Touch gesture tracking for drag-down-to-dismiss and horizontal story swipe.
  const gesture = useRef<{
    startX: number;
    startY: number;
    startTime: number;
    mode: "undecided" | "dismiss" | "swipe" | "scroll";
    fromHandle: boolean;
  } | null>(null);

  const backRef = trail.length > 0 ? trail[trail.length - 1] : null;
  const backHit = backRef ? getEvent(backRef) : null;

  useEffect(() => {
    if (!reading || !paneOpen) return;
    const el = document.getElementById(eventDomId(reading));
    el?.setAttribute("data-reading", "true");
    return () => el?.removeAttribute("data-reading");
  }, [reading, paneOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    setReadProgress(0);
  }, [key]);

  useEffect(() => {
    if (!paneOpen) {
      setDragY(0);
      setIsDraggingSheet(false);
    }
  }, [paneOpen]);

  useEffect(() => {
    if (paneRef.current) paneRef.current.inert = !paneOpen;
  }, [paneOpen]);

  // Prevent background page scroll when bottom sheet / drawer is open on smaller viewports.
  useEffect(() => {
    if (!paneOpen || window.matchMedia("(min-width: 1280px)").matches) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [paneOpen]);

  useEffect(() => {
    if (!paneOpen) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /input|textarea|select/i.test(t.tagName))) return;
      if (e.key === "Escape") {
        closePane();
      } else if (reading && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        const to = e.key === "ArrowLeft" ? prev : next;
        if (to) {
          e.preventDefault();
          setSlideDir(e.key === "ArrowLeft" ? -1 : 1);
          openReading(to);
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [paneOpen, reading, prev, next]);

  const handleStep = (target: EventRef | null, dir: 1 | -1) => {
    if (!target) return;
    setSlideDir(dir);
    triggerHaptic("detent");
    openReading(target);
  };

  const onTouchStart = (e: TouchEvent, fromHandle = false) => {
    if (typeof window === "undefined" || window.innerWidth >= 768) return;
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    gesture.current = {
      startX: t.clientX,
      startY: t.clientY,
      startTime: performance.now(),
      mode: fromHandle ? "dismiss" : "undecided",
      fromHandle,
    };
  };

  const onTouchMove = (e: TouchEvent) => {
    const g = gesture.current;
    if (!g || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - g.startX;
    const dy = t.clientY - g.startY;

    if (g.mode === "undecided") {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      const atTop = (scrollRef.current?.scrollTop ?? 0) <= 2;
      if (dy > 10 && Math.abs(dy) > Math.abs(dx) * 1.25 && atTop) {
        g.mode = "dismiss";
      } else if (reading && Math.abs(dx) > Math.abs(dy) * 1.5 && Math.abs(dx) > 16) {
        g.mode = "swipe";
      } else {
        g.mode = "scroll";
      }
    }

    if (g.mode === "dismiss") {
      if (dy > 0) {
        setIsDraggingSheet(true);
        // Subtle rubber-band feel above 240px
        const dampened = dy > 240 ? 240 + (dy - 240) * 0.45 : dy;
        setDragY(dampened);
      } else {
        setDragY(0);
      }
    }
  };

  const onTouchEnd = (e: TouchEvent) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - g.startX;
    const dy = t.clientY - g.startY;
    const dt = Math.max(1, performance.now() - g.startTime);

    if (g.mode === "dismiss") {
      const velocity = dy / dt;
      setIsDraggingSheet(false);
      if (dy > 110 || velocity > 0.55) {
        setDragY(0);
        closePane();
      } else {
        if (dy > 20) triggerHaptic("tick");
        setDragY(0);
      }
      return;
    }

    if (g.mode === "swipe" && reading) {
      if (dx < -64 && next) {
        handleStep(next, 1);
      } else if (dx > 64 && prev) {
        handleStep(prev, -1);
      }
    }
  };

  const handleContentScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setReadProgress(max > 8 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0);
  };

  const scrimOpacity = isDraggingSheet ? Math.max(0.08, 1 - dragY / 380) : undefined;
  const sheetTransform = isDraggingSheet ? `translateY(${dragY}px)` : undefined;

  return (
    <>
      <div
        className="rp-scrim"
        data-open={paneOpen}
        style={scrimOpacity !== undefined ? { opacity: scrimOpacity, transition: "none" } : undefined}
        onClick={closePane}
        aria-hidden
      />
      <aside
        ref={paneRef}
        className="rp"
        data-open={paneOpen}
        data-dragging={isDraggingSheet}
        role="dialog"
        aria-label="Reading pane"
        style={
          {
            "--event-accent": era.accent,
            ...(sheetTransform ? { transform: sheetTransform, transition: "none" } : {}),
          } as CSSProperties
        }
        onTouchStart={(e) => onTouchStart(e, false)}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="rp-handle-wrap"
          onTouchStart={(e) => {
            e.stopPropagation();
            onTouchStart(e, true);
          }}
          aria-hidden
        >
          <span className="rp-handle" />
        </div>

        <div className="rp-bar">
          <div className="rp-bar-left">
            {backHit ? (
              <button
                type="button"
                className="rp-back-chip"
                onClick={popReadingTrail}
              >
                <span aria-hidden>↩</span>
                <span className="rp-back-label">{backHit.event.title.split(":")[0]}</span>
              </button>
            ) : (
              <span className="rp-bar-label">
                {reading ? `Era ${era.number} · Story` : `Era ${era.number} · Overview`}
              </span>
            )}
          </div>

          <button
            type="button"
            className="rp-close"
            onClick={closePane}
            aria-label="Close reading pane"
          >
            <span aria-hidden>×</span>
          </button>
        </div>

        {/* Reading progress hairline */}
        <div className="rp-progress" aria-hidden>
          <span
            className="rp-progress-fill"
            style={{ transform: `scaleX(${readProgress})` }}
          />
        </div>

        <div ref={scrollRef} className="rp-scroll" onScroll={handleContentScroll}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={key}
              initial={
                reduced
                  ? false
                  : { opacity: 0, x: slideDir === 0 ? 0 : slideDir * 24 }
              }
              animate={{
                opacity: 1,
                x: 0,
                transition: { duration: reduced ? 0 : DURATION.open, ease: EASE },
              }}
              exit={{
                opacity: 0,
                x: reduced ? 0 : slideDir === 0 ? 0 : slideDir * -18,
                transition: { duration: reduced ? 0 : DURATION.close, ease: EASE },
              }}
            >
              {reading ? <EventBody current={reading} /> : <EraIntro era={era} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {reading && (
          <nav className="rp-nav" aria-label="Step through events">
            <button
              type="button"
              className="rp-step"
              disabled={!prev}
              onClick={() => handleStep(prev, -1)}
            >
              <span aria-hidden className="rp-step-arrow">
                ←
              </span>
              <span className="rp-step-title">{stepLabel(prev)}</span>
            </button>
            <button
              type="button"
              className="rp-step rp-step--next"
              disabled={!next}
              onClick={() => handleStep(next, 1)}
            >
              <span className="rp-step-title">{stepLabel(next)}</span>
              <span aria-hidden className="rp-step-arrow">
                →
              </span>
            </button>
          </nav>
        )}
      </aside>
    </>
  );
}
