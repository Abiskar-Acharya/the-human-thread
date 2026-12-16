"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Era } from "@/data/eras";
import { DISCOVERY_THREADS } from "@/lib/deep-time";
import { triggerHaptic } from "@/lib/haptics";
import { jumpToEvent, openReading, setSearchOpen, useThread } from "@/lib/thread-store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE } from "@/lib/motion";

interface SearchHit {
  era: Era;
  index: number;
  date: string;
  title: string;
  brief: string;
}

export default function MobileSearchSheet({ eras }: { eras: Era[] }) {
  const open = useThread((s) => s.searchOpen);
  const activeEraId = useThread((s) => s.active.eraId);
  const currentEra = eras.find((e) => e.id === activeEraId) ?? eras[0];
  const reduced = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 140);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const allItems = useMemo<SearchHit[]>(() => {
    const list: SearchHit[] = [];
    for (const era of eras) {
      era.events.forEach((ev, index) => {
        list.push({
          era,
          index,
          date: ev.date,
          title: ev.title,
          brief: ev.brief,
        });
      });
    }
    return list;
  }, [eras]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    return allItems.filter((item) => {
      const ev = item.era.events[item.index];
      const hay = [
        item.title,
        item.date,
        item.brief,
        item.era.name,
        item.era.period,
        ev.detail,
        ...ev.facts,
      ]
        .join(" ")
        .toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [allItems, query]);

  const pickHit = (hit: SearchHit) => {
    triggerHaptic("pulse");
    setSearchOpen(false);
    const ref = { eraId: hit.era.id, index: hit.index };
    jumpToEvent(ref);
    window.setTimeout(() => openReading(ref), 160);
  };

  const surpriseMe = () => {
    const pick = allItems[Math.floor(Math.random() * allItems.length)];
    if (!pick) return;
    pickHit(pick);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="ms-root"
          style={{ "--event-accent": currentEra.accent } as CSSProperties}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE }}
          role="dialog"
          aria-modal="true"
          aria-label="Search the Human Thread"
        >
          <div className="ms-scrim" onClick={() => setSearchOpen(false)} aria-hidden />
          <motion.div
            className="ms-panel"
            initial={reduced ? false : { y: 28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE }}
          >
            <div className="ms-head">
              <div className="ms-input-wrap">
                <svg
                  className="ms-icon"
                  width="16"
                  height="16"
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
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search ancestors, fire, DNA, dates…"
                  className="ms-input"
                  aria-label="Search moments across 7 million years"
                />
                {query && (
                  <button
                    type="button"
                    className="ms-clear"
                    onClick={() => {
                      triggerHaptic("tick");
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
              <button
                type="button"
                className="ms-close"
                onClick={() => setSearchOpen(false)}
              >
                Done
              </button>
            </div>

            <div className="ms-body">
              {!query.trim() ? (
                <div className="ms-discover">
                  <div className="ms-section-head">
                    <span className="ms-kicker">Follow a thread</span>
                    <button
                      type="button"
                      className="ms-surprise"
                      onClick={surpriseMe}
                    >
                      <span aria-hidden>✦</span>
                      <span>Random moment</span>
                    </button>
                  </div>

                  <div className="ms-themes">
                    {DISCOVERY_THREADS.map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        className="ms-theme-card"
                        onClick={() => {
                          triggerHaptic("tap");
                          setQuery(theme.query);
                        }}
                      >
                        <span className="ms-theme-label">{theme.label}</span>
                        <span className="ms-theme-tag">{theme.tagline}</span>
                      </button>
                    ))}
                  </div>

                  <div className="ms-section-head ms-section-head--spaced">
                    <span className="ms-kicker">All 13 eras</span>
                    <span className="ms-count-note">7M years → Present</span>
                  </div>
                  <div className="ms-era-grid">
                    {eras.map((era) => (
                      <button
                        key={era.id}
                        type="button"
                        className="ms-era-chip"
                        style={{ "--event-accent": era.accent } as CSSProperties}
                        onClick={() => {
                          triggerHaptic("era");
                          setSearchOpen(false);
                          jumpToEvent({ eraId: era.id, index: 0 });
                        }}
                      >
                        <span className="ms-era-dot" aria-hidden />
                        <span className="ms-era-num">{era.number}</span>
                        <span className="ms-era-name">{era.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="ms-results-wrap">
                  <p className="ms-match-bar">
                    <span>
                      {results.length} {results.length === 1 ? "moment" : "moments"} found
                    </span>
                    <span className="ms-match-sub">across 130 milestones</span>
                  </p>

                  {results.length === 0 ? (
                    <div className="ms-empty">
                      <p className="ms-empty-title">No threads matched &ldquo;{query}&rdquo;</p>
                      <p className="ms-empty-sub">
                        Try searching for Homo sapiens, Lucy, fire, cave art, DNA, Rome, or fusion.
                      </p>
                    </div>
                  ) : (
                    <ul className="ms-list">
                      {results.map((hit) => (
                        <li key={`${hit.era.id}-${hit.index}`}>
                          <button
                            type="button"
                            className="ms-result"
                            style={{ "--event-accent": hit.era.accent } as CSSProperties}
                            onClick={() => pickHit(hit)}
                          >
                            <span className="ms-result-meta">
                              <span className="ms-result-dot" aria-hidden />
                              <span className="ms-result-date">{hit.date}</span>
                              <span aria-hidden>·</span>
                              <span className="ms-result-era">
                                Era {hit.era.number} {hit.era.name}
                              </span>
                            </span>
                            <span className="ms-result-title">{hit.title}</span>
                            <span className="ms-result-brief">{hit.brief}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
