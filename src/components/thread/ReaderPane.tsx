"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { memo } from "react";
import { motion } from "framer-motion";
import type { Era } from "@/data/eras";
import { getEvent, inboundConnections, stepEvent, type EventRef } from "@/lib/connections";
import { closePane, eventDomId, openReading, useThread } from "@/lib/thread-store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { fade } from "@/lib/motion";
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
    ...inbound.map((c) => ({ ref: { eraId: c.eraId, index: c.index }, label: c.label, dir: "Grew out of" })),
  ];

  return (
    <article className="rp-article" aria-labelledby="rp-title">
      <div className="rp-visual">
        <EventVisual era={era} event={event} sizes="420px" pauseOnScroll={false} />
      </div>
      {event.imageCredit && <p className="rp-credit">{event.imageCredit}</p>}
      <div className="rp-text">
        <p className="rp-meta">
          <span className="rp-date">{event.date}</span>
          <span>
            Era {era.number} · {era.name}
          </span>
        </p>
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
            {links.map(({ ref, label, dir }) => {
              const t = getEvent(ref);
              if (!t) return null;
              return (
                <button
                  key={`${dir}-${ref.eraId}:${ref.index}`}
                  type="button"
                  className="rp-link"
                  style={{ "--event-accent": t.era.accent } as CSSProperties}
                  onClick={() => openReading(ref)}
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
  return (
    <article className="rp-article rp-intro" aria-labelledby="rp-title">
      <div className="rp-text">
        <p className="rp-meta">
          <span className="rp-date">Era {era.number}</span>
          <span>{era.period}</span>
        </p>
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
        <p className="rp-hint">Choose any card to read it here.</p>
      </div>
    </article>
  );
}

const stepLabel = (ref: EventRef | null) => {
  const hit = ref && getEvent(ref);
  return hit ? hit.event.title.split(":")[0] : "";
};

/**
 * Right pane: stays mounted. Opening an event swaps its contents with a short
 * crossfade and never scrolls the card stream. Arrow keys step through the
 * whole thread (crossing eras); Escape collapses the pane.
 */
function ReaderPane({ eras }: { eras: Era[] }) {
  const reduced = useReducedMotion();
  const reading = useThread((s) => s.reading);
  const paneOpen = useThread((s) => s.paneOpen);
  const activeEra = useThread((s) => s.active.eraId);
  const scrollRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLElement>(null);
  const era = eras.find((e) => e.id === (reading?.eraId ?? activeEra)) ?? eras[0];
  const prev = reading ? stepEvent(reading, -1) : null;
  const next = reading ? stepEvent(reading, 1) : null;
  const key = reading ? `${reading.eraId}:${reading.index}` : `era-${era.id}`;

  // Mark the card being read, without re-rendering the stream.
  useEffect(() => {
    if (!reading || !paneOpen) return;
    const el = document.getElementById(eventDomId(reading));
    el?.setAttribute("data-reading", "true");
    return () => el?.removeAttribute("data-reading");
  }, [reading, paneOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [key]);

  // Collapsed pane leaves the tab order and the accessibility tree entirely.
  useEffect(() => {
    if (paneRef.current) paneRef.current.inert = !paneOpen;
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
          openReading(to);
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [paneOpen, reading, prev, next]);

  return (
    <aside
      ref={paneRef}
      className="rp"
      data-open={paneOpen}
      aria-label="Reading pane"
      style={{ "--event-accent": era.accent } as CSSProperties}
    >
      <div className="rp-bar">
        <span className="rp-bar-label">{reading ? "Reading" : "About this era"}</span>
        <button type="button" className="rp-close" onClick={closePane} aria-label="Close reading pane">
          <span aria-hidden>×</span>
        </button>
      </div>
      <div ref={scrollRef} className="rp-scroll">
        {/* New content replaces the old at once and fades in; nothing waits
            on an exit animation. */}
        <motion.div key={key} {...fade(reduced)}>
          {reading ? <EventBody current={reading} /> : <EraIntro era={era} />}
        </motion.div>
      </div>
      {reading && (
        <nav className="rp-nav" aria-label="Step through events">
          <button type="button" className="rp-step" disabled={!prev} onClick={() => prev && openReading(prev)}>
            <span aria-hidden className="rp-step-arrow">←</span>
            <span className="rp-step-title">{stepLabel(prev)}</span>
          </button>
          <button type="button" className="rp-step rp-step--next" disabled={!next} onClick={() => next && openReading(next)}>
            <span className="rp-step-title">{stepLabel(next)}</span>
            <span aria-hidden className="rp-step-arrow">→</span>
          </button>
        </nav>
      )}
    </aside>
  );
}

export default memo(ReaderPane);
