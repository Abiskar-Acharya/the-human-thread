"use client";

import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import type { Era } from "@/data/eras";
import { ERA_DEEP_TIME } from "@/lib/deep-time";
import { isFeatured } from "@/lib/featured";
import { eventDomId, openEraIntro, openReading, setActive, useThread } from "@/lib/thread-store";
import StreamCard from "./StreamCard";

function EraBlock({ era, first }: { era: Era; first: boolean }) {
  const open = useCallback((index: number) => openReading({ eraId: era.id, index }), [era.id]);
  const openIntro = useCallback(() => {
    setActive({ eraId: era.id, index: 0 });
    openEraIntro();
  }, [era.id]);
  const deepTime = ERA_DEEP_TIME[era.id];

  return (
    <section
      id={`era-${era.id}`}
      className="s-era"
      style={{ "--event-accent": era.accent } as CSSProperties}
      aria-labelledby={`era-title-${era.id}`}
    >
      <header className="s-era-head">
        {/* Massive translucent editorial era numeral */}
        <span className="s-era-watermark" aria-hidden>
          {era.number}
        </span>

        <div className="s-era-meta-row">
          <p className="s-era-kicker">
            Era {era.number} · {era.period}
          </p>
          <button
            type="button"
            className="s-era-intro-btn"
            onClick={openIntro}
            aria-label={`Read introduction to Era ${era.number}: ${era.name}`}
          >
            Era overview
          </button>
        </div>
        <h2 id={`era-title-${era.id}`} className="s-era-title">
          {era.name}
        </h2>
        <p className="s-era-tagline">{era.tagline}</p>

        {/* Deep-time scale & key era metrics ribbon */}
        {deepTime && (
          <div className="s-era-depth-bar">
            <span className="s-era-depth-pill">
              <span className="s-era-depth-dot" aria-hidden />
              <span>{deepTime.spanLabel}</span>
            </span>
            <div className="s-era-mini-stats">
              {era.stats.slice(0, 3).map((stat) => (
                <span key={stat.label} className="s-era-mini-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="s-era-rule" aria-hidden>
          <span className="s-era-rule-count">{era.events.length} defining moments in sequence</span>
          <span className="s-era-rule-line" />
        </div>
      </header>

      <div className="s-grid">
        {era.events.map((event, index) => (
          <StreamCard
            key={`${era.id}-${index}`}
            era={era}
            event={event}
            index={index}
            total={era.events.length}
            featured={isFeatured(era.id, index)}
            priority={first && index < 2}
            onOpen={open}
          />
        ))}
      </div>
    </section>
  );
}

/**
 * Mobile-first chronological card stream: 13 eras × 10 curated events (130 total).
 * Tracks the active card crossing the upper-third reading line so the top bar,
 * luminous thread spine, desktop TOC, and tactile bottom crown scrubber stay in sync,
 * firing subtle haptic detents during active touch scrolling.
 */
export default function ThreadStream({ eras }: { eras: Era[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const active = useThread((s) => s.active);
  const userInteracted = useRef(false);

  // Mark active card directly via data attribute (zero React re-renders of 130 cards).
  useEffect(() => {
    const el = document.getElementById(eventDomId(active));
    el?.setAttribute("data-active", "true");
    return () => el?.removeAttribute("data-active");
  }, [active]);

  useEffect(() => {
    const onInteract = () => {
      userInteracted.current = true;
    };
    window.addEventListener("touchmove", onInteract, { passive: true, once: true });
    window.addEventListener("wheel", onInteract, { passive: true, once: true });
    return () => {
      window.removeEventListener("touchmove", onInteract);
      window.removeEventListener("wheel", onInteract);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        let best: { y: number; x: number; id: string } | null = null;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = (e.target as HTMLElement).dataset.event;
          if (!id) continue;
          const rect = e.boundingClientRect;
          if (!best || rect.top < best.y || (Math.abs(rect.top - best.y) < 12 && rect.left < best.x)) {
            best = { y: rect.top, x: rect.left, id };
          }
        }
        if (best) {
          const [eraId, index] = best.id.split(":").map(Number);
          const isMobile = window.innerWidth < 1024;
          setActive({ eraId, index }, { haptic: isMobile && userInteracted.current });
        }
      },
      { rootMargin: "-24% 0px -64% 0px" }
    );

    root.querySelectorAll(".s-card").forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="s-stream">
      {eras.map((era, i) => (
        <EraBlock key={era.id} era={era} first={i === 0} />
      ))}
    </div>
  );
}
