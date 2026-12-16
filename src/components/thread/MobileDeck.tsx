"use client";

import { memo, useEffect, useMemo, useRef, type CSSProperties } from "react";
import type { Era, HistoricalEvent } from "@/data/eras";
import { ERA_DEEP_TIME } from "@/lib/deep-time";
import { openEraIntro, openReading, setActive, useThread } from "@/lib/thread-store";
import { EventVisual } from "./StreamCard";

interface FlatMoment {
  era: Era;
  event: HistoricalEvent;
  index: number;
  globalIdx: number;
}

const DeckSlide = memo(function DeckSlide({
  item,
  totalGlobal,
  isFirst,
}: {
  item: FlatMoment;
  totalGlobal: number;
  isFirst: boolean;
}) {
  const { era, event, index, globalIdx } = item;
  const stepNum = String(index + 1).padStart(2, "0");
  const totalNum = String(era.events.length).padStart(2, "0");
  const deepTime = ERA_DEEP_TIME[era.id];
  const connectionCount = event.connections?.length ?? 0;
  const teaserFact = event.facts[0];

  return (
    <article
      id={`deck-${era.id}-${index}`}
      data-deck-event={`${era.id}:${index}`}
      className="dk-slide"
      style={{ "--event-accent": era.accent } as CSSProperties}
    >
      <div className="dk-card">
        <div className="dk-visual">
          <EventVisual era={era} event={event} priority={isFirst} sizes="100vw" />
          <div className="dk-vignette" aria-hidden />

          <div className="dk-top-row">
            <button
              type="button"
              className="dk-era-chip"
              onClick={() => {
                setActive({ eraId: era.id, index });
                openEraIntro();
              }}
            >
              <span className="dk-era-dot" aria-hidden />
              <span>
                Era {era.number} · {era.name}
              </span>
            </button>
            <span className="dk-counter">
              {stepNum}/{totalNum}
            </span>
          </div>

          <span className="dk-watermark" aria-hidden>
            {era.number}
          </span>
        </div>

        <div className="dk-content">
          <div className="dk-meta-line">
            <span className="dk-date">{event.date}</span>
            {deepTime && <span className="dk-depth">{deepTime.spanLabel}</span>}
          </div>

          <h2 className="dk-title">{event.title}</h2>
          <p className="dk-brief">{event.brief}</p>

          {teaserFact && (
            <p className="dk-fact">
              <span className="dk-fact-mark" aria-hidden>
                ✦
              </span>
              <span>{teaserFact}</span>
            </p>
          )}

          <div className="dk-actions">
            <button
              type="button"
              className="dk-read-btn"
              onClick={() => openReading({ eraId: era.id, index })}
            >
              <span>Read the full story</span>
              <span aria-hidden>→</span>
            </button>

            {connectionCount > 0 && (
              <button
                type="button"
                className="dk-conn-btn"
                onClick={() => openReading({ eraId: era.id, index })}
                aria-label={`${connectionCount} connected moments across eras`}
              >
                ↗ {connectionCount} {connectionCount === 1 ? "thread" : "threads"}
              </button>
            )}
          </div>

          <div className="dk-foot-hint" aria-hidden>
            <span className="dk-ordinal">
              {globalIdx + 1} / {totalGlobal}
            </span>
            <span>{isFirst ? "Swipe up for next moment ↑" : "Swipe to travel through time"}</span>
          </div>
        </div>
      </div>
    </article>
  );
});

/**
 * Full-bleed vertical snap-scroll exhibition deck for mobile (< 1024px).
 * Each flick snaps cleanly to the next defining moment with a tactile haptic
 * detent (and a deeper double-pulse when crossing into a new era).
 */
export default function MobileDeck({ eras }: { eras: Era[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useThread((s) => s.active);
  const mountedScroll = useRef(false);
  const readyForHaptic = useRef(false);

  const items = useMemo<FlatMoment[]>(() => {
    const out: FlatMoment[] = [];
    let globalIdx = 0;
    for (const era of eras) {
      era.events.forEach((event, index) => {
        out.push({ era, event, index, globalIdx: globalIdx++ });
      });
    }
    return out;
  }, [eras]);

  // On mount, align the deck to the currently active moment without jarring jump.
  useEffect(() => {
    if (mountedScroll.current) return;
    mountedScroll.current = true;
    const el = document.getElementById(`deck-${active.eraId}-${active.index}`);
    if (el) {
      el.scrollIntoView({ behavior: "auto", block: "start" });
    }
    const t = window.setTimeout(() => {
      readyForHaptic.current = true;
    }, 320);
    return () => window.clearTimeout(t);
  }, [active.eraId, active.index]);

  // Observe which full-bleed slide snaps into view and trigger tactile detents.
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        let best: { ratio: number; id: string } | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = (entry.target as HTMLElement).dataset.deckEvent;
          if (!id) continue;
          if (!best || entry.intersectionRatio > best.ratio) {
            best = { ratio: entry.intersectionRatio, id };
          }
        }
        if (best && best.ratio >= 0.52) {
          const [eraId, index] = best.id.split(":").map(Number);
          setActive({ eraId, index }, { haptic: readyForHaptic.current });
        }
      },
      { root, threshold: [0.55, 0.75] }
    );

    root.querySelectorAll(".dk-slide").forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="dk-stage" aria-label="Full-screen timeline deck">
      {items.map((item) => (
        <DeckSlide
          key={`${item.era.id}-${item.index}`}
          item={item}
          totalGlobal={items.length}
          isFirst={item.globalIdx === 0}
        />
      ))}
    </div>
  );
}
