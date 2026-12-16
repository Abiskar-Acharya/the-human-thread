"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Era } from "@/data/eras";
import { isFeatured } from "@/lib/featured";
import { getEvent, type EventRef } from "@/lib/connections";
import { ERA_DEEP_TIME } from "@/lib/deep-time";
import { triggerHaptic } from "@/lib/haptics";
import { jumpToEvent, useThread } from "@/lib/thread-store";
import { jumpToEra } from "./ThreadToc";

// With 10 curated events per era (130 total), every event gets a generous,
// touch-friendly slot so scrubbing feels crisp, airy, and tactile on phones.
const SLOT = 24;
const ERA_PAD = 26;
const TRACK_EDGE_PAD = 180;

interface TickStop {
  eraId: number;
  index: number;
  x: number;
  date: string;
  title: string;
  eraNumber: string;
  eraName: string;
  accent: string;
  eraTotal: number;
}

interface Layout {
  eraX: Map<number, number>;
  stops: TickStop[];
  width: number;
}

function layoutFor(eras: Era[]): Layout {
  const eraX = new Map<number, number>();
  const stops: TickStop[] = [];
  let x = TRACK_EDGE_PAD;
  for (const era of eras) {
    eraX.set(era.id, x);
    era.events.forEach((ev, index) => {
      stops.push({
        eraId: era.id,
        index,
        x: x + ERA_PAD / 2 + index * SLOT + SLOT / 2,
        date: ev.date,
        title: ev.title,
        eraNumber: era.number,
        eraName: era.name,
        accent: era.accent,
        eraTotal: era.events.length,
      });
    });
    x += ERA_PAD + era.events.length * SLOT;
  }
  return { eraX, stops, width: x + TRACK_EDGE_PAD };
}

function nearestStop(stops: TickStop[], targetX: number): TickStop | null {
  if (stops.length === 0) return null;
  let lo = 0;
  let hi = stops.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (stops[mid].x < targetX) lo = mid + 1;
    else hi = mid;
  }
  const cand = stops[lo];
  const prev = lo > 0 ? stops[lo - 1] : null;
  if (prev && Math.abs(prev.x - targetX) < Math.abs(cand.x - targetX)) {
    return prev;
  }
  return cand;
}

const tickX = (layout: Layout, eraId: number, index: number) =>
  (layout.eraX.get(eraId) ?? TRACK_EDGE_PAD) + ERA_PAD / 2 + index * SLOT + SLOT / 2;

const SHORT_LABEL: Record<number, string> = {
  1: "Origins",
  2: "Early Humans",
  3: "Hunter-Gatherers",
  4: "Agriculture",
  5: "Ancient Civs",
  6: "Classical",
  7: "Medieval",
  8: "Early Modern",
  9: "Revolutions",
  10: "World Wars",
  11: "Cold War",
  12: "Digital Age",
  13: "Present Day",
};

const Track = memo(function Track({
  eras,
  layout,
  activeEraId,
  activeIndex,
  onTickClick,
}: {
  eras: Era[];
  layout: Layout;
  activeEraId: number;
  activeIndex: number;
  onTickClick: (ref: EventRef) => void;
}) {
  return (
    <div className="tr-track" style={{ width: layout.width }}>
      {eras.map((era) => {
        const x0 = layout.eraX.get(era.id)!;
        const segW = ERA_PAD + era.events.length * SLOT;
        const isEraActive = era.id === activeEraId;

        return (
          <div
            key={era.id}
            className="tr-era"
            data-active={isEraActive}
            style={{ left: x0, width: segW, "--event-accent": era.accent } as CSSProperties}
          >
            <button
              type="button"
              className="tr-era-label"
              onClick={() => jumpToEra(era.id)}
              tabIndex={-1}
            >
              <span className="tr-era-num">{era.number}</span>
              <span>{SHORT_LABEL[era.id] ?? era.name}</span>
            </button>

            <div className="tr-ticks">
              {era.events.map((event, i) => {
                const isActive = isEraActive && i === activeIndex;
                return (
                  <button
                    key={i}
                    type="button"
                    className="tr-tick"
                    data-featured={isFeatured(era.id, i)}
                    data-active={isActive}
                    style={{ left: ERA_PAD / 2 + i * SLOT }}
                    aria-label={`${event.date}: ${event.title}`}
                    data-tip={`${event.date} · ${event.title}`}
                    onClick={() => onTickClick({ eraId: era.id, index: i })}
                    tabIndex={-1}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
});

/**
 * Tactile Crown Timeline Scrubber:
 * - Precision center-needle scrubbing on touch devices: dragging the track
 *   slides ticks past the luminous center reticle with real-time haptic
 *   detents per moment, deeper double-pulses on Era crossings, and a floating
 *   preview loupe showing Date, Title, and Deep Time scale.
 * - Release-to-land glides straight to the selected moment across all layouts.
 * - Preserves pointer drag, vertical wheel scrubbing, and hover tips on desktop.
 */
export default function TimeRuler({ eras }: { eras: Era[] }) {
  const layout = useMemo(() => layoutFor(eras), [eras]);
  const active = useThread((s) => s.active);
  const scroller = useRef<HTMLDivElement>(null);
  const userUntil = useRef(0);
  const isTouchScrubbing = useRef(false);
  const settleTimer = useRef<number | null>(null);
  const lastScrubStop = useRef<TickStop | null>(null);

  const [tip, setTip] = useState<{ x: number; text: string } | null>(null);
  const [scrubPreview, setScrubPreview] = useState<TickStop | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  const displayRef: EventRef = scrubPreview
    ? { eraId: scrubPreview.eraId, index: scrubPreview.index }
    : active;
  const hit = getEvent(displayRef);
  const eraPos = eras.findIndex((e) => e.id === displayRef.eraId);
  const prevEra = eraPos > 0 ? eras[eraPos - 1] : null;
  const nextEra = eraPos >= 0 && eraPos < eras.length - 1 ? eras[eraPos + 1] : null;
  const x = tickX(layout, displayRef.eraId, displayRef.index);

  // Smoothly centre the playhead unless the reader interacted with the track recently.
  useEffect(() => {
    const el = scroller.current;
    if (!el || Date.now() < userUntil.current || isTouchScrubbing.current) return;
    el.scrollTo({ left: Math.max(0, x - el.clientWidth / 2), behavior: "smooth" });
  }, [x]);

  // Clean up settle timer on unmount.
  useEffect(() => {
    return () => {
      if (settleTimer.current) window.clearTimeout(settleTimer.current);
    };
  }, []);

  // Vertical mouse wheel over the scrubber scrolls it sideways cleanly.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) {
        userUntil.current = Date.now() + 2600;
        return;
      }
      e.preventDefault();
      userUntil.current = Date.now() + 2600;
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const commitScrub = useCallback(() => {
    const target = lastScrubStop.current;
    isTouchScrubbing.current = false;
    setScrubPreview(null);
    if (!target) return;
    lastScrubStop.current = null;
    triggerHaptic("snap");
    // Align the ruler cleanly to the snapped tick and jump the timeline there.
    const el = scroller.current;
    if (el) {
      el.scrollTo({ left: Math.max(0, target.x - el.clientWidth / 2), behavior: "smooth" });
    }
    jumpToEvent({ eraId: target.eraId, index: target.index }, "smooth");
  }, []);

  const handleTrackScroll = useCallback(() => {
    if (!isTouchScrubbing.current) return;
    const el = scroller.current;
    if (!el) return;

    userUntil.current = Date.now() + 1800;
    const centerX = el.scrollLeft + el.clientWidth / 2;
    const stop = nearestStop(layout.stops, centerX);
    if (!stop) return;

    const prev = lastScrubStop.current;
    if (!prev || prev.eraId !== stop.eraId || prev.index !== stop.index) {
      const eraChanged = prev !== null && prev.eraId !== stop.eraId;
      triggerHaptic(eraChanged ? "era" : "tick");
      lastScrubStop.current = stop;
      setScrubPreview(stop);
      setPulseKey((k) => k + 1);
    }

    if (settleTimer.current) window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      if (isTouchScrubbing.current) {
        commitScrub();
      }
    }, 180);
  }, [commitScrub, layout.stops]);

  const handleTickClick = useCallback((ref: EventRef) => {
    triggerHaptic("detent");
    isTouchScrubbing.current = false;
    setScrubPreview(null);
    lastScrubStop.current = null;
    jumpToEvent(ref);
  }, []);

  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const dragged = useRef(false);

  const stepLabel = hit
    ? `${String(displayRef.index + 1).padStart(2, "0")}/${String(hit.era.events.length).padStart(2, "0")}`
    : "01/10";
  const deepTime = ERA_DEEP_TIME[displayRef.eraId];

  return (
    <div
      className="tr"
      data-scrubbing={scrubPreview !== null}
      role="region"
      aria-label="Timeline scrubber"
      style={{ "--event-accent": hit?.era.accent } as CSSProperties}
    >
      {/* Floating Tactile Scrub Loupe — appears right above the thumb while dragging */}
      {scrubPreview && (
        <div className="tr-loupe" role="status" aria-live="polite">
          <div className="tr-loupe-top">
            <span className="tr-loupe-dot" aria-hidden />
            <span className="tr-loupe-date">{scrubPreview.date}</span>
            <span className="tr-loupe-sep" aria-hidden>
              ·
            </span>
            <span className="tr-loupe-era">
              Era {scrubPreview.eraNumber} {scrubPreview.eraName}
            </span>
          </div>
          <p className="tr-loupe-title">{scrubPreview.title}</p>
          {deepTime && (
            <span className="tr-loupe-depth">{deepTime.spanLabel} · release to jump</span>
          )}
        </div>
      )}

      <div className="tr-head">
        <div className="tr-now" aria-live="polite">
          <span
            key={pulseKey}
            className="tr-now-dot"
            data-pulse={scrubPreview !== null}
            aria-hidden
          />
          <span className="tr-now-date">{hit?.event.date}</span>
          <span className="tr-now-sep" aria-hidden>
            ·
          </span>
          <span className="tr-now-era">
            {hit?.era.number} {hit?.era.name}
          </span>
        </div>

        <div className="tr-controls">
          <span className="tr-step-count" aria-label={`Moment ${stepLabel}`}>
            {stepLabel}
          </span>
          <button
            type="button"
            className="tr-era-btn"
            disabled={!prevEra}
            onClick={() => prevEra && jumpToEra(prevEra.id)}
            aria-label={prevEra ? `Previous era: ${prevEra.name}` : "No previous era"}
          >
            ‹
          </button>
          <button
            type="button"
            className="tr-era-btn"
            disabled={!nextEra}
            onClick={() => nextEra && jumpToEra(nextEra.id)}
            aria-label={nextEra ? `Next era: ${nextEra.name}` : "No next era"}
          >
            ›
          </button>
        </div>
      </div>

      <div className="tr-track-stage">
        {/* Precision center crown reticle visible during touch scrubbing */}
        <span className="tr-center-reticle" data-active={scrubPreview !== null} aria-hidden />

        <div
          ref={scroller}
          className="tr-scroll"
          onScroll={handleTrackScroll}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            drag.current = { x: e.clientX, left: scroller.current!.scrollLeft, moved: false };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (d) {
              const dx = e.clientX - d.x;
              if (Math.abs(dx) > 3) d.moved = true;
              if (d.moved) {
                userUntil.current = Date.now() + 2600;
                scroller.current!.scrollLeft = d.left - dx;
              }
              return;
            }
            if (e.pointerType !== "mouse") return;
            const t = (e.target as HTMLElement).dataset.tip;
            const box = scroller.current!.parentElement!.parentElement!.getBoundingClientRect();
            setTip(
              t
                ? { x: Math.min(Math.max(e.clientX - box.left, 24), box.width - 24), text: t }
                : null
            );
          }}
          onPointerLeave={() => {
            drag.current = null;
            setTip(null);
          }}
          onPointerUp={() => {
            dragged.current = !!drag.current?.moved;
            drag.current = null;
          }}
          onClickCapture={(e) => {
            if (dragged.current) {
              dragged.current = false;
              e.stopPropagation();
            }
          }}
          onTouchStart={() => {
            userUntil.current = Date.now() + 3000;
            isTouchScrubbing.current = true;
            if (settleTimer.current) window.clearTimeout(settleTimer.current);
          }}
          onTouchEnd={() => {
            if (settleTimer.current) window.clearTimeout(settleTimer.current);
            // Allow brief inertia to finish before committing the jump.
            settleTimer.current = window.setTimeout(() => {
              if (isTouchScrubbing.current) {
                commitScrub();
              }
            }, 190);
          }}
        >
          <Track
            eras={eras}
            layout={layout}
            activeEraId={displayRef.eraId}
            activeIndex={displayRef.index}
            onTickClick={handleTickClick}
          />
          <span
            className="tr-playhead"
            style={{ transform: `translateX(${x}px)` }}
            aria-hidden
          />
        </div>
      </div>

      {tip && !scrubPreview && (
        <span className="tr-tip" style={{ left: tip.x }} aria-hidden>
          {tip.text}
        </span>
      )}
    </div>
  );
}
