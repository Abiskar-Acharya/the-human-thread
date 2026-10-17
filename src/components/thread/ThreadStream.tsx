"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { Era } from "@/data/eras";
import { isFeatured } from "@/lib/featured";
import { openReading, setActive } from "@/lib/thread-store";
import StreamCard from "./StreamCard";

// Card geometry is fixed so an era's height can be computed without
// rendering it; off-screen eras are height placeholders.
export const CARD_H = 328;
export const GAP = 16;
const MIN_CARD_W = 260;
const HEADER_H = 208;
const MOUNT_MARGIN = 1400; // px beyond the viewport at which an era mounts

const columnsFor = (width: number) => Math.max(1, Math.floor((width + GAP) / (MIN_CARD_W + GAP)));

/** Rows the CSS grid will use: featured cards span two columns, no dense packing. */
function rowsFor(era: Era, cols: number): number {
  let row = 0;
  let col = 0;
  era.events.forEach((_, i) => {
    const span = cols >= 2 && isFeatured(era.id, i) ? 2 : 1;
    if (col + span > cols) {
      row++;
      col = 0;
    }
    col += span;
  });
  return col > 0 ? row + 1 : row;
}

const eraHeight = (era: Era, cols: number) => {
  const rows = rowsFor(era, cols);
  return HEADER_H + rows * CARD_H + Math.max(0, rows - 1) * GAP;
};

function EraBlock({ era, cols, first }: { era: Era; cols: number; first: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(first);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), {
      rootMargin: `${MOUNT_MARGIN}px 0px`,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const open = useCallback((index: number) => openReading({ eraId: era.id, index }), [era.id]);
  const height = eraHeight(era, cols);

  return (
    <section
      ref={ref}
      id={`era-${era.id}`}
      className="s-era"
      style={{ "--event-accent": era.accent, height } as CSSProperties}
      aria-labelledby={`era-title-${era.id}`}
    >
      <header className="s-era-head">
        <p className="s-era-kicker">
          Era {era.number} · {era.period}
        </p>
        <h2 id={`era-title-${era.id}`} className="s-era-title">
          {era.name}
        </h2>
        <p className="s-era-tagline">{era.tagline}</p>
      </header>
      {near && (
        <div className="s-grid" style={{ "--cols": cols } as CSSProperties}>
          {era.events.map((event, index) => (
            <StreamCard
              key={index}
              era={era}
              event={event}
              index={index}
              featured={cols >= 2 && isFeatured(era.id, index)}
              priority={first && index < 4}
              onOpen={open}
            />
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * The centre pane: every event of every era as a card, chronological. Only
 * eras near the viewport have their cards mounted. A single observer watches
 * a thin reading line ~25% down the viewport and reports the card crossing
 * it as the active event (drives the TOC highlight and the ruler).
 */
export default function ThreadStream({ eras }: { eras: Era[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(2);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setCols(columnsFor(entry.contentRect.width)));
    ro.observe(el);
    setCols(columnsFor(el.clientWidth));
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        // The leftmost card on the line wins.
        let best: { x: number; id: string } | null = null;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = (e.target as HTMLElement).dataset.event;
          if (!id) continue;
          const x = e.boundingClientRect.left;
          if (!best || x < best.x) best = { x, id };
        }
        if (best) {
          const [eraId, index] = best.id.split(":").map(Number);
          setActive({ eraId, index });
        }
      },
      { rootMargin: "-25% 0px -74% 0px" }
    );
    const watch = (node: Element) => node.matches(".s-card") && io.observe(node);
    root.querySelectorAll(".s-card").forEach(watch);
    // Cards mount and unmount with their era; follow them.
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(".s-card")) io.observe(n);
          n.querySelectorAll?.(".s-card").forEach((c) => io.observe(c));
        });
      }
    });
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="s-stream">
      {eras.map((era, i) => (
        <EraBlock key={era.id} era={era} cols={cols} first={i === 0} />
      ))}
    </div>
  );
}
