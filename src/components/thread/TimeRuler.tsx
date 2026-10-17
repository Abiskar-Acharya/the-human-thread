"use client";

import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Era } from "@/data/eras";
import { isFeatured } from "@/lib/featured";
import { getEvent } from "@/lib/connections";
import { jumpToEvent, useThread } from "@/lib/thread-store";

// Each event gets a fixed slot, so every era reads at the density of its
// stories rather than its years (a linear year scale would squeeze ten
// eras into the last pixel).
const SLOT = 12;
const ERA_PAD = 28;
// A date label every N events; never inside the era-name label.
const LABEL_EVERY = 16;

interface Layout {
  eraX: Map<number, number>;
  width: number;
}

function layoutFor(eras: Era[]): Layout {
  const eraX = new Map<number, number>();
  let x = 0;
  for (const era of eras) {
    eraX.set(era.id, x);
    x += ERA_PAD + era.events.length * SLOT;
  }
  return { eraX, width: x };
}

const tickX = (layout: Layout, eraId: number, index: number) =>
  (layout.eraX.get(eraId) ?? 0) + ERA_PAD + index * SLOT + SLOT / 2;

/** The static track: era segments, labels and one tick per event. Never re-renders on scroll. */
const Track = memo(function Track({ eras, layout }: { eras: Era[]; layout: Layout }) {
  return (
    <div className="tr-track" style={{ width: layout.width }}>
      {eras.map((era) => {
        const x0 = layout.eraX.get(era.id)!;
        return (
          <div
            key={era.id}
            className="tr-era"
            style={{ left: x0, width: ERA_PAD + era.events.length * SLOT, "--event-accent": era.accent } as CSSProperties}
          >
            <span className="tr-era-label">
              <span className="tr-era-num">{era.number}</span> {era.name}
            </span>
            {era.events.map((event, i) => (
              <span key={i}>
                {i >= LABEL_EVERY && i % LABEL_EVERY === 0 && (
                  <span className="tr-date" style={{ left: ERA_PAD + i * SLOT }}>
                    {event.date}
                  </span>
                )}
                <button
                  type="button"
                  className="tr-tick"
                  data-featured={isFeatured(era.id, i)}
                  style={{ left: ERA_PAD + i * SLOT }}
                  aria-label={`${event.date}: ${event.title}`}
                  data-tip={`${event.date} · ${event.title}`}
                  onClick={() => jumpToEvent({ eraId: era.id, index: i })}
                  tabIndex={-1}
                />
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
});

/**
 * Bottom ruler: a horizontally scrollable track of every event, era by era.
 * It follows the card stream (the playhead sits on the active event and the
 * track glides to keep it centred) until the reader scrolls or drags it
 * themselves; clicking a tick moves the stream there.
 */
function TimeRuler({ eras }: { eras: Era[] }) {
  const layout = useMemo(() => layoutFor(eras), [eras]);
  const active = useThread((s) => s.active);
  const scroller = useRef<HTMLDivElement>(null);
  const userUntil = useRef(0);
  const [tip, setTip] = useState<{ x: number; text: string } | null>(null);
  const hit = getEvent(active);
  const x = tickX(layout, active.eraId, active.index);

  // Follow: centre the playhead, unless the reader moved the track recently.
  useEffect(() => {
    const el = scroller.current;
    if (!el || Date.now() < userUntil.current) return;
    el.scrollTo({ left: x - el.clientWidth / 2, behavior: "smooth" });
  }, [x]);

  // A vertical wheel over the ruler scrolls it sideways; the page never moves.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) {
        userUntil.current = Date.now() + 2500;
        return;
      }
      e.preventDefault();
      userUntil.current = Date.now() + 2500;
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // Drag to scrub.
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const dragged = useRef(false);

  return (
    <div
      className="tr"
      role="region"
      aria-label="Timeline ruler"
      style={{ "--event-accent": hit?.era.accent } as CSSProperties}
    >
      <div className="tr-now" aria-live="polite">
        <span className="tr-now-date">{hit?.event.date}</span>
        <span className="tr-now-era">
          Era {hit?.era.number} · {hit?.era.name}
        </span>
      </div>
      <div
        ref={scroller}
        className="tr-scroll"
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
              userUntil.current = Date.now() + 2500;
              scroller.current!.scrollLeft = d.left - dx;
            }
            return;
          }
          const t = (e.target as HTMLElement).dataset.tip;
          const box = scroller.current!.parentElement!.getBoundingClientRect();
          setTip(t ? { x: e.clientX - box.left, text: t } : null);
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
          // A drag that ends on a tick is a scrub, not a jump.
          if (dragged.current) {
            dragged.current = false;
            e.stopPropagation();
          }
        }}
        onTouchStart={() => (userUntil.current = Date.now() + 2500)}
      >
        <Track eras={eras} layout={layout} />
        <span className="tr-playhead" style={{ transform: `translateX(${x}px)` }} aria-hidden />
      </div>
      {tip && (
        <span className="tr-tip" style={{ transform: `translateX(${tip.x}px)` }} aria-hidden>
          {tip.text}
        </span>
      )}
    </div>
  );
}

export default memo(TimeRuler);
