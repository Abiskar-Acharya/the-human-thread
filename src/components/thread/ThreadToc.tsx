"use client";

import { memo, useEffect, useRef, type CSSProperties } from "react";
import type { Era } from "@/data/eras";
import { isFeatured } from "@/lib/featured";
import { triggerHaptic } from "@/lib/haptics";
import {
  jumpToEvent,
  openEraIntro,
  sameRef,
  setMobileLayout,
  setSearchOpen,
  toggleHaptics,
  useThread,
  type MobileLayout,
} from "@/lib/thread-store";
import ThemeToggle from "../ThemeToggle";

const SHORT_ERA_NAMES: Record<number, string> = {
  1: "Origins",
  2: "Early Humans",
  3: "Foragers",
  4: "Farming",
  5: "Ancient",
  6: "Classical",
  7: "Medieval",
  8: "Early Modern",
  9: "Revolutions",
  10: "World Wars",
  11: "Cold War",
  12: "Digital",
  13: "Present",
};

const MOBILE_LAYOUTS: { id: MobileLayout; label: string; hint: string }[] = [
  { id: "thread", label: "Thread", hint: "Spine timeline" },
  { id: "deck", label: "Deck", hint: "Full-bleed snap cards" },
  { id: "atlas", label: "Atlas", hint: "2-column visual mosaic" },
];

export function jumpToEra(eraId: number) {
  triggerHaptic("era");
  // In mobile Deck mode, jump directly to that era's first snap card.
  const deckEl = document.getElementById(`deck-${eraId}-0`);
  if (deckEl && deckEl.offsetParent !== null) {
    deckEl.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const el = document.getElementById(`era-${eraId}`);
  if (!el) return;
  const offset = window.innerWidth < 1024 ? 136 : 16;
  window.scrollTo({
    top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset),
    behavior: "smooth",
  });
}

/**
 * Mobile & tablet sticky top navigation bar (< 1024px):
 * - Brand + Search + Haptics toggle + Theme toggle
 * - Tactile 3-mode mobile layout switcher (`Thread` | `Deck` | `Atlas`) + Era intro button
 * - Scrollbar-free horizontal snap pill strip for all 13 eras
 * - Live journey progress hairline along the bottom edge
 */
export const MobileTopBar = memo(function MobileTopBar({
  eras,
  activeEra,
}: {
  eras: Era[];
  activeEra: Era;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const active = useThread((s) => s.active);
  const mobileLayout = useThread((s) => s.mobileLayout);
  const hapticsEnabled = useThread((s) => s.hapticsEnabled);

  useEffect(() => {
    const strip = stripRef.current;
    const pill = strip?.querySelector<HTMLElement>(`[data-era-id="${activeEra.id}"]`);
    if (!strip || !pill) return;
    const left = pill.offsetLeft - strip.clientWidth / 2 + pill.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeEra.id]);

  // Overall progress across all 130 curated moments (0..100%).
  const totalEvents = eras.reduce((sum, e) => sum + e.events.length, 0);
  let currentOrdinal = 0;
  for (const e of eras) {
    if (e.id === active.eraId) {
      currentOrdinal += active.index;
      break;
    }
    currentOrdinal += e.events.length;
  }
  const progressPct = totalEvents > 1 ? (currentOrdinal / (totalEvents - 1)) * 100 : 0;

  return (
    <div className="m-bar" style={{ "--event-accent": activeEra.accent } as CSSProperties}>
      <div className="m-bar-top">
        <a
          href="#top"
          className="m-bar-brand"
          onClick={() => triggerHaptic("tap")}
        >
          The Human Thread
        </a>

        <div className="m-bar-actions">
          <button
            type="button"
            className="m-bar-icon-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Search moments and threads"
            title="Search"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <button
            type="button"
            className="m-bar-icon-btn"
            data-on={hapticsEnabled}
            onClick={toggleHaptics}
            aria-label={hapticsEnabled ? "Tactile vibration on — tap to mute" : "Tactile vibration off — tap to enable"}
            aria-pressed={hapticsEnabled}
            title={hapticsEnabled ? "Haptics On" : "Haptics Off"}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <rect x="7" y="4" width="10" height="16" rx="2" />
              {hapticsEnabled ? (
                <>
                  <path d="M3.5 8.5v7" />
                  <path d="M20.5 8.5v7" />
                </>
              ) : (
                <path d="M3 3l18 18" />
              )}
            </svg>
          </button>

          <ThemeToggle inline />
        </div>
      </div>

      {/* Tactile view-mode switcher + active Era overview pill */}
      <div className="m-bar-sub">
        <div className="m-mode-seg" role="tablist" aria-label="Mobile layout style">
          {MOBILE_LAYOUTS.map((mode) => {
            const selected = mobileLayout === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={selected}
                data-active={selected}
                className="m-mode-btn"
                title={mode.hint}
                onClick={() => setMobileLayout(mode.id)}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="m-bar-intro"
          onClick={openEraIntro}
          aria-label={`About Era ${activeEra.number}: ${activeEra.name}`}
        >
          <span className="m-bar-dot" aria-hidden />
          <span>Era {activeEra.number}</span>
        </button>
      </div>

      <div ref={stripRef} className="m-bar-pills" role="navigation" aria-label="Jump to era">
        {eras.map((era) => {
          const isCurrent = era.id === activeEra.id;
          return (
            <button
              key={era.id}
              type="button"
              data-era-id={era.id}
              data-active={isCurrent}
              aria-current={isCurrent ? "true" : undefined}
              className="m-pill"
              style={{ "--event-accent": era.accent } as CSSProperties}
              onClick={() => jumpToEra(era.id)}
            >
              <span className="m-pill-num">{era.number}</span>
              <span className="m-pill-name">{SHORT_ERA_NAMES[era.id] ?? era.name}</span>
            </button>
          );
        })}
      </div>

      <div className="m-bar-progress" aria-hidden>
        <span
          className="m-bar-progress-fill"
          style={{ transform: `scaleX(${Math.max(0.015, progressPct / 100)})` }}
        />
      </div>
    </div>
  );
});

/** Desktop era grid buttons (>= 1024px). */
export const EraPicker = memo(function EraPicker({
  eras,
  activeEra,
}: {
  eras: Era[];
  activeEra: number;
}) {
  return (
    <div className="toc-eras" role="navigation" aria-label="Eras">
      {eras.map((era) => (
        <button
          key={era.id}
          type="button"
          className="toc-era"
          data-active={era.id === activeEra}
          aria-current={era.id === activeEra ? "true" : undefined}
          aria-label={`Era ${era.number}: ${era.name}`}
          title={`${era.number} · ${era.name}`}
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
              <span className="toc-row-meta">
                <span className="toc-row-num">{String(index + 1).padStart(2, "0")}</span>
                <span className="toc-row-date">{event.date}</span>
              </span>
              <span className="toc-row-title">{event.title}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
});

/**
 * Desktop left pane (>= 1024px): era picker + the active era's 10-event sequence.
 */
export default function ThreadToc({ eras }: { eras: Era[] }) {
  const activeEra = useThread((s) => s.active.eraId);
  const shown = eras.find((e) => e.id === activeEra) ?? eras[0];

  return (
    <nav
      className="toc"
      aria-label="Table of contents"
      style={{ "--event-accent": shown.accent } as CSSProperties}
    >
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
        <span className="toc-era-count">{shown.events.length} moments · {shown.period}</span>
      </div>
      <EventList key={shown.id} era={shown} />
    </nav>
  );
}
