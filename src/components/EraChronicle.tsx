"use client";

import { useMemo, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Era } from "@/data/eras";
import { getEventTags } from "@/lib/event-tags";
import { useEventFocus } from "./EventFocusProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollToElement } from "@/lib/smooth-scroll";

// Rows visible before the reader asks for the whole era.
const PREVIEW_ROWS = 8;
const MAX_FILTERS = 6;

interface EraChronicleProps {
  era: Era;
  /** Indices already headlining the helix above — marked, not hidden. */
  featured: number[];
}

/**
 * The full record of an era: every event, in chronological order, as a
 * compact ledger strung on the era's thread. The helix above tells the era
 * in ten beats; this is where the other seventy live. Rows open the same
 * reading panel as the cards.
 */
export default function EraChronicle({ era, featured }: EraChronicleProps) {
  const { focused, open } = useEventFocus();
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const featuredSet = useMemo(() => new Set(featured), [featured]);

  // Tags per event, plus the era's most common themes as filters. The era's
  // own lead tag is on every event, so it can't narrow anything.
  const { tagsByIndex, filters } = useMemo(() => {
    const tagsByIndex = era.events.map((e) => getEventTags(era.id, e));
    const counts = new Map<string, number>();
    for (const tags of tagsByIndex) {
      for (const t of tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    }
    const total = era.events.length;
    const filters = Array.from(counts.entries())
      .filter(([, n]) => n >= 3 && n < total)
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_FILTERS)
      .map(([tag, n]) => ({ tag, n }));
    return { tagsByIndex, filters };
  }, [era]);

  const matching = era.events
    .map((event, index) => ({ event, index }))
    .filter(({ index }) => !filter || tagsByIndex[index].includes(filter));
  const collapsed = !expanded && !filter && matching.length > PREVIEW_ROWS + 2;
  const rows = collapsed ? matching.slice(0, PREVIEW_ROWS) : matching;

  const first = era.events[0]?.date;
  const last = era.events[era.events.length - 1]?.date;

  return (
    <section
      className="chronicle"
      style={{ "--event-accent": era.accent } as CSSProperties}
      aria-labelledby={`chronicle-${era.id}`}
    >
      <header ref={headerRef} className="mb-7">
        <p className="font-mono text-[10px] tracking-[0.28em] uppercase mb-2" style={{ color: era.accent }}>
          The full record
        </p>
        <h3 id={`chronicle-${era.id}`} className="font-heading italic text-2xl md:text-3xl text-parchment mb-2">
          Every moment of {era.name}
        </h3>
        <p className="text-sm text-parchment-dim">
          {era.events.length} events, {first} to {last}. The {featured.length} above are the headline
          beats; here is the whole thread.
        </p>
      </header>

      {filters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter by theme">
          <button
            type="button"
            className="chronicle-filter"
            data-active={filter === null}
            aria-pressed={filter === null}
            onClick={() => setFilter(null)}
          >
            All <span className="opacity-50">{era.events.length}</span>
          </button>
          {filters.map(({ tag, n }) => (
            <button
              key={tag}
              type="button"
              className="chronicle-filter"
              data-active={filter === tag}
              aria-pressed={filter === tag}
              onClick={() => setFilter(filter === tag ? null : tag)}
            >
              {tag.toLowerCase()} <span className="opacity-50">{n}</span>
            </button>
          ))}
        </div>
      )}

      <div className="relative" data-collapsed={collapsed}>
        <ol className="chronicle-list">
          <AnimatePresence initial={false}>
            {rows.map(({ event, index }) => {
              const isFeatured = featuredSet.has(index);
              const isOpen = focused?.eraId === era.id && focused.index === index;
              return (
                <motion.li
                  key={index}
                  layout={reduced ? false : "position"}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
                >
                  <button
                    type="button"
                    className="chronicle-row"
                    data-event={`${era.id}:${index}`}
                    data-featured={isFeatured}
                    data-open={isOpen}
                    aria-haspopup="dialog"
                    onClick={(e) => open({ eraId: era.id, index }, e.currentTarget.getBoundingClientRect(), e.currentTarget)}
                  >
                    <span className="chronicle-date">{event.date}</span>
                    <span aria-hidden className="chronicle-bead" />
                    <span className="chronicle-body">
                      <span className="chronicle-title">
                        {event.title}
                        {isFeatured && <span className="chronicle-badge">Featured</span>}
                      </span>
                      <span className="chronicle-brief">{event.brief}</span>
                    </span>
                    {event.image ? (
                      <span className="chronicle-thumb">
                        <Image
                          src={event.image}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover"
                          loading="lazy"
                        />
                      </span>
                    ) : (
                      <span aria-hidden className="chronicle-arrow">→</span>
                    )}
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
        {collapsed && <div aria-hidden className="chronicle-fade" />}
      </div>

      {!filter && matching.length > PREVIEW_ROWS + 2 && (
        <div className="flex justify-center mt-4">
          <button
            type="button"
            className="chronicle-more"
            aria-expanded={!collapsed}
            onClick={() => {
              // Collapsing from deep in a long list would strand the reader
              // far below the era; bring them back to its header.
              if (!collapsed && headerRef.current) scrollToElement(headerRef.current, -120);
              setExpanded(!expanded);
            }}
          >
            {collapsed ? `Show all ${era.events.length} events` : "Show fewer"}
            <span aria-hidden className="chronicle-more-arrow" data-up={!collapsed}>
              ↓
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
