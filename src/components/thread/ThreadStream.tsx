"use client";

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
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
const MOUNT_MARGIN = 900; // px beyond the viewport at which a row block mounts

const ROWS_PER_BLOCK = 2;

const columnsFor = (width: number) => Math.max(1, Math.floor((width + GAP) / (MIN_CARD_W + GAP)));

interface RowBlockSpec {
  start: number; // first event index
  end: number; // one past the last
  rows: number;
}

/**
 * Splits an era into blocks of whole grid rows, replaying CSS grid's
 * auto-placement (featured cards span two columns, no dense packing). Each
 * block starts on a fresh row, so rendering the blocks as separate grids
 * places every card exactly where one big grid would.
 */
function blocksFor(era: Era, cols: number): RowBlockSpec[] {
  const blocks: RowBlockSpec[] = [];
  let row = 0;
  let col = 0;
  let blockStartRow = 0;
  let blockStart = 0;
  era.events.forEach((_, i) => {
    const span = cols >= 2 && isFeatured(era.id, i) ? 2 : 1;
    if (col + span > cols) {
      row++;
      col = 0;
    }
    if (row - blockStartRow >= ROWS_PER_BLOCK) {
      blocks.push({ start: blockStart, end: i, rows: row - blockStartRow });
      blockStart = i;
      blockStartRow = row;
    }
    col += span;
  });
  blocks.push({ start: blockStart, end: era.events.length, rows: row - blockStartRow + 1 });
  return blocks;
}

const rowsHeight = (rows: number) => rows * CARD_H + Math.max(0, rows - 1) * GAP;

function RowBlock({ era, spec, cols, eager, onOpen }: { era: Era; spec: RowBlockSpec; cols: number; eager: boolean; onOpen: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(eager);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), {
      rootMargin: `${MOUNT_MARGIN}px 0px`,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cards = [];
  if (near) {
    for (let index = spec.start; index < spec.end; index++) {
      cards.push(
        <StreamCard
          key={index}
          era={era}
          event={era.events[index]}
          index={index}
          featured={cols >= 2 && isFeatured(era.id, index)}
          priority={eager && index < 4}
          onOpen={onOpen}
        />
      );
    }
  }
  return (
    <div ref={ref} className="s-grid" style={{ "--cols": cols, height: rowsHeight(spec.rows) } as CSSProperties}>
      {cards}
    </div>
  );
}

const EraBlock = memo(function EraBlock({ era, cols, first }: { era: Era; cols: number; first: boolean }) {
  const open = useCallback((index: number) => openReading({ eraId: era.id, index }), [era.id]);
  const blocks = useMemo(() => blocksFor(era, cols), [era, cols]);
  const rows = blocks.reduce((n, b) => n + b.rows, 0);
  // Blocks are separated by GAP, the same as rows inside a block, so the
  // whole era is one continuous run of rows.
  const height = HEADER_H + rowsHeight(rows);

  return (
    <section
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
      <div className="s-blocks">
        {blocks.map((spec, i) => (
          <RowBlock key={`${cols}-${spec.start}`} era={era} spec={spec} cols={cols} eager={first && i < 2} onOpen={open} />
        ))}
      </div>
    </section>
  );
});

/**
 * The centre pane: every event of every era as a card, chronological. Only
 * eras near the viewport have their cards mounted. A single observer watches
 * a thin reading line ~25% down the viewport and reports the card crossing
 * it as the active event (drives the TOC highlight and the ruler).
 */
function ThreadStream({ eras }: { eras: Era[] }) {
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

export default memo(ThreadStream);
