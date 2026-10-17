"use client";

import { memo, useEffect, useRef, type CSSProperties } from "react";
import type { Era } from "@/data/eras";
import { isFeatured } from "@/lib/featured";
import { jumpToEvent, sameRef, useThread } from "@/lib/thread-store";
import ThemeToggle from "../ThemeToggle";

function jumpToEra(eraId: number) {
  const el = document.getElementById(`era-${eraId}`);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
}

/** 13 era buttons; the active era is filled. Shared by the TOC and the mobile bar. */
export const EraPicker = memo(function EraPicker({ eras, activeEra }: { eras: Era[]; activeEra: number }) {
  const ref = useRef<HTMLDivElement>(null);
  // In the narrow-screen chip bar (a horizontal scroller) keep the active era centred.
  useEffect(() => {
    const bar = ref.current;
    if (!bar || bar.scrollWidth <= bar.clientWidth) return;
    const chip = bar.querySelector<HTMLElement>('[data-active="true"]');
    if (chip) bar.scrollTo({ left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [activeEra]);
  return (
    <div ref={ref} className="toc-eras" role="navigation" aria-label="Eras">
      {eras.map((era) => (
        <button
          key={era.id}
          type="button"
          className="toc-era"
          data-active={era.id === activeEra}
          aria-current={era.id === activeEra ? "true" : undefined}
          aria-label={`Era ${era.number}: ${era.name}`}
          title={era.name}
          style={{ "--event-accent": era.accent } as CSSProperties}
          onClick={() => jumpToEra(era.id)}
        >
          {era.number}
        </button>
      ))}
    </div>
  );
});

const EventList = memo(function EventList({ era }: { era: Era }) {
  const listRef = useRef<HTMLOListElement>(null);
  const active = useThread((s) => s.active);
  const reading = useThread((s) => s.reading);
  const hovering = useRef(false);

  // Keep the active row in view inside the list without moving the page.
  useEffect(() => {
    if (hovering.current || active.eraId !== era.id) return;
    const list = listRef.current;
    const row = list?.querySelector<HTMLElement>(`[data-index="${active.index}"]`);
    if (!list || !row) return;
    const top = row.offsetTop - list.clientHeight * 0.3;
    list.scrollTo({ top, behavior: "smooth" });
  }, [active, era.id]);

  return (
    <ol
      ref={listRef}
      className="toc-list"
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      {era.events.map((event, index) => {
        const ref = { eraId: era.id, index };
        return (
          <li key={index}>
            <button
              type="button"
              className="toc-row"
              data-index={index}
              data-active={sameRef(active, ref)}
              data-reading={sameRef(reading, ref)}
              data-featured={isFeatured(era.id, index)}
              onClick={() => jumpToEvent(ref)}
            >
              <span className="toc-row-date">{event.date}</span>
              <span className="toc-row-title">{event.title}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
});

/**
 * Left pane: era picker + the active era's events. Follows the card stream;
 * clicking a row moves the stream, never the reading pane.
 */
function ThreadToc({ eras }: { eras: Era[] }) {
  const activeEra = useThread((s) => s.active.eraId);
  const shown = eras.find((e) => e.id === activeEra) ?? eras[0];

  return (
    <nav className="toc" aria-label="Table of contents" style={{ "--event-accent": shown.accent } as CSSProperties}>
      <div className="toc-head">
        <a href="#top" className="toc-brand">
          The Human Thread
        </a>
        <ThemeToggle inline />
      </div>
      <EraPicker eras={eras} activeEra={activeEra} />
      <div className="toc-era-name">
        <span className="toc-era-num">Era {shown.number}</span>
        <span className="toc-era-title">{shown.name}</span>
        <span className="toc-era-count">{shown.events.length} events</span>
      </div>
      <EventList key={shown.id} era={shown} />
    </nav>
  );
}

export default memo(ThreadToc);
