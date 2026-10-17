"use client";

import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import dynamic from "next/dynamic";
import type { Era, HistoricalEvent } from "@/data/eras";
import { getLenis } from "@/lib/smooth-scroll";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getEventTags } from "@/lib/event-tags";
import {
  getEvent,
  inboundConnections,
  stepEvent,
  type EventRef,
} from "@/lib/connections";
import { CardHero, EventPhoto } from "./EventCard";

const ArtifactViewer = dynamic(() => import("./three/ArtifactViewer"), {
  ssr: false,
  loading: () => (
    <div className="h-48 flex items-center justify-center bg-void/50">
      <span className="font-mono text-xs text-parchment-dim/40 animate-pulse">Loading 3D...</span>
    </div>
  ),
});

/* Motion vocabulary (§4 of the brief) */
const TRAVEL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]; // expo-out
const RETURN_EASE: [number, number, number, number] = [0.7, 0, 0.84, 0]; // expo-in
const SCRIM_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1]; // quart-out

const revealContainer: Variants = {
  hidden: {},
  // Content starts +140ms after the 520ms travel settles.
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.66 } },
};

// Stepping between events: the panel stays put, only its contents turn over.
const turnContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } },
};

const revealItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: TRAVEL_EASE },
  },
};

interface EventFocusProps {
  current: EventRef;
  event: HistoricalEvent;
  era: Era;
  /**
   * Bounding rect of the originating card, measured at click time. Null when
   * opened from elsewhere or once the reader has stepped to another event —
   * the panel then fades in/out in place instead of travelling.
   */
  originRect: DOMRect | null;
  onNavigate: (ref: EventRef) => void;
  onClose: () => void;
}

function shortDate(ref: EventRef | null) {
  const hit = ref && getEvent(ref);
  return hit ? hit.event.date : "";
}

function shortTitle(ref: EventRef | null) {
  const hit = ref && getEvent(ref);
  return hit ? hit.event.title.split(":")[0] : "";
}

/**
 * EventFocus — the reading mode. The clicked card travels from its timeline
 * slot to a calm, centered panel; the rest of the page dims behind a scrim.
 * The blur lives on the SCRIM, never on the reading surface.
 *
 * Rendered through a portal to <body>: the timeline column carries a live
 * skewY transform, which would turn position:fixed into position:absolute
 * for any descendant.
 */
export default function EventFocus({
  current,
  event,
  era,
  originRect,
  onNavigate,
  onClose,
}: EventFocusProps) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const accent = era.accent;
  const tags = getEventTags(era.id, event);
  const prev = stepEvent(current, -1);
  const next = stepEvent(current, 1);
  const inbound = inboundConnections(current.eraId, current.index);
  const eventKey = `${current.eraId}:${current.index}`;
  // Travel only applies to the panel's first appearance; later steps turn
  // the contents over in place.
  const firstKey = useRef(eventKey);
  const isFirst = firstKey.current === eventKey;
  const travels = !reduced && !!originRect;

  // Each step starts reading from the top.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [eventKey]);

  // Focus geometry, computed once per open (scroll is locked while open).
  const target = useMemo(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(620, vw - 32);
    return {
      width,
      left: Math.round((vw - width) / 2),
      top: Math.round(Math.max(40, vh * 0.07)),
    };
  }, []);

  // Scroll lock: halt Lenis and the native scroller; restore both on close.
  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, []);

  // Focus management: move focus into the dialog, trap Tab, close on Esc.
  useEffect(() => {
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const to = e.key === "ArrowLeft" ? prev : next;
        if (to) {
          e.preventDefault();
          onNavigate(to);
        }
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onNavigate, prev, next]);

  // Reduced motion: no travel — the panel crossfades in place at its final
  // position; otherwise it FLIPs from the originating card's rect.
  const panelStyle: CSSProperties & { "--event-accent": string } = {
    "--event-accent": accent,
    ...(travels ? {} : { top: target.top, left: target.left, width: target.width }),
  };

  return createPortal(
    <>
      {/* Scrim — dims and lightly blurs everything behind the reading card */}
      <motion.div
        className="fixed inset-0 z-[90]"
        style={{
          background: "rgb(0 0 0 / 0.62)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.32, ease: SCRIM_EASE } }}
        exit={{ opacity: 0, transition: { duration: 0.32, ease: SCRIM_EASE } }}
        onClick={onClose}
        aria-hidden
      />

      {/* Reading panel */}
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={event.title}
        tabIndex={-1}
        className="focus-panel fixed z-[95]"
        style={panelStyle}
        initial={
          reduced
            ? { opacity: 0 }
            : originRect
              ? {
                  top: originRect.top,
                  left: originRect.left,
                  width: originRect.width,
                  height: originRect.height,
                }
              : { opacity: 0, y: 18, scale: 0.98 }
        }
        animate={
          reduced
            ? { opacity: 1, transition: { duration: 0.01 } }
            : originRect
              ? {
                  top: target.top,
                  left: target.left,
                  width: target.width,
                  height: "auto",
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.52, ease: TRAVEL_EASE },
                }
              : {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.42, ease: TRAVEL_EASE },
                }
        }
        exit={
          reduced
            ? { opacity: 0, transition: { duration: 0.01 } }
            : originRect
              ? {
                  top: originRect.top,
                  left: originRect.left,
                  width: originRect.width,
                  height: originRect.height,
                  transition: { duration: 0.4, ease: RETURN_EASE },
                }
              : {
                  opacity: 0,
                  y: 14,
                  scale: 0.98,
                  transition: { duration: 0.28, ease: RETURN_EASE },
                }
        }
      >
        {/* Close control — outside the scroll container so it never scrolls away */}
        <button onClick={onClose} aria-label="Close reading view" className="focus-close">
          ×
        </button>

        <div ref={scrollRef} className="focus-panel-scroll" data-lenis-prevent>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={eventKey}
              initial={isFirst ? false : { opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.22 } }}
              exit={{ opacity: 0, transition: { duration: 0.14 } }}
            >
              {/* Hero — same motion archetype the card carries */}
              <div className="relative">
                <CardHero event={event} era={era} accent={accent} isExpanded />
                <span
                  className="absolute top-4 left-4 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium uppercase tracking-[0.08em]"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${accent} 12%, rgb(var(--card-rgb) / 0.88))`,
                    border: `1px solid ${accent}2A`,
                    color: accent,
                  }}
                >
                  {event.date}
                </span>
              </div>

              {/* Reading body */}
              <motion.div
                className="px-6 md:px-9 py-7"
                variants={reduced ? undefined : isFirst && travels ? revealContainer : turnContainer}
                initial={reduced ? false : "hidden"}
                animate={reduced ? undefined : "visible"}
              >
                <motion.p
                  variants={revealItem}
                  className="font-mono text-[10px] tracking-[0.18em] uppercase mb-3"
                  style={{ color: accent }}
                >
                  Era {era.number} · {era.name}
                  <span className="text-parchment-dim/50">
                    {" "}
                    · {current.index + 1} of {era.events.length}
                  </span>
                </motion.p>

                <motion.div variants={revealItem} className="flex flex-wrap gap-1.5 mb-4">
                  {tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </motion.div>

                <motion.h3
                  variants={revealItem}
                  className="font-heading italic text-2xl md:text-3xl leading-snug mb-3 text-parchment"
                >
                  {event.title}
                </motion.h3>

                <motion.p
                  variants={revealItem}
                  className="text-base leading-relaxed text-parchment/70 mb-6"
                >
                  {event.brief}
                </motion.p>

                {event.image && (
                  <motion.div variants={revealItem}>
                    <EventPhoto event={event} />
                  </motion.div>
                )}

                <motion.p
                  variants={revealItem}
                  className="text-[15px] leading-[1.65] text-parchment/85 mb-6"
                >
                  {event.detail}
                </motion.p>

                {event.model3d && (
                  <motion.div
                    variants={revealItem}
                    className="h-56 rounded-lg overflow-hidden mb-5 relative"
                  >
                    <ArtifactViewer
                      modelPath={event.model3d.path}
                      modelName={event.model3d.name}
                      scale={event.model3d.scale}
                      position={event.model3d.position}
                    />
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                      <span className="text-[9px] font-mono text-parchment-dim/40">Drag to rotate</span>
                      <span className="text-[9px] font-mono text-parchment-dim/40">{event.model3d.credit}</span>
                    </div>
                  </motion.div>
                )}

                {/* Facts — accent-marked rows */}
                <div className="mb-6 space-y-3">
                  {event.facts.map((fact, i) => (
                    <motion.div key={i} variants={revealItem} className="flex items-start gap-3">
                      <span aria-hidden className="fact-marker" />
                      <span className="text-sm leading-relaxed text-parchment/85">{fact}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Source */}
                <motion.p
                  variants={revealItem}
                  className="font-mono text-[10.5px] text-parchment-dim/45 leading-relaxed"
                >
                  {event.source}
                </motion.p>

                {/* Threads out of (and into) this event — each opens its event here */}
                {(event.connections?.length || inbound.length > 0) && (
                  <motion.div
                    variants={revealItem}
                    className="mt-5 pt-4 border-t border-parchment/8 space-y-4"
                  >
                    {event.connections && event.connections.length > 0 && (
                      <ThreadList
                        heading="Led to"
                        accent={accent}
                        links={event.connections.map((c) => ({
                          ref: { eraId: c.targetEraId, index: c.targetEventIndex },
                          label: c.label,
                        }))}
                        onNavigate={onNavigate}
                      />
                    )}
                    {inbound.length > 0 && (
                      <ThreadList
                        heading="Grew out of"
                        accent={accent}
                        links={inbound.map((c) => ({
                          ref: { eraId: c.eraId, index: c.index },
                          label: c.label,
                        }))}
                        onNavigate={onNavigate}
                      />
                    )}
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Step through the thread — outside the scroller so it never scrolls away */}
        <nav className="focus-nav" aria-label="Browse events">
          <button
            type="button"
            className="focus-nav-btn"
            onClick={() => prev && onNavigate(prev)}
            disabled={!prev}
            aria-label={prev ? `Previous: ${shortTitle(prev)}` : "No earlier event"}
          >
            <span aria-hidden className="focus-nav-arrow">←</span>
            <span className="focus-nav-text">
              <span className="focus-nav-date">{shortDate(prev)}</span>
              <span className="focus-nav-title">{shortTitle(prev)}</span>
            </span>
          </button>
          <button
            type="button"
            className="focus-nav-btn focus-nav-btn--next"
            onClick={() => next && onNavigate(next)}
            disabled={!next}
            aria-label={next ? `Next: ${shortTitle(next)}` : "No later event"}
          >
            <span className="focus-nav-text">
              <span className="focus-nav-date">{shortDate(next)}</span>
              <span className="focus-nav-title">{shortTitle(next)}</span>
            </span>
            <span aria-hidden className="focus-nav-arrow">→</span>
          </button>
        </nav>
      </motion.div>
    </>,
    document.body
  );
}

function ThreadList({
  heading,
  accent,
  links,
  onNavigate,
}: {
  heading: string;
  accent: string;
  links: { ref: EventRef; label: string }[];
  onNavigate: (ref: EventRef) => void;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-wider uppercase text-parchment-dim/50 mb-2">
        {heading}
      </p>
      <div className="flex flex-col gap-1">
        {links.map(({ ref, label }) => {
          const hit = getEvent(ref);
          if (!hit) return null;
          return (
            <button
              key={`${ref.eraId}:${ref.index}`}
              type="button"
              onClick={() => onNavigate(ref)}
              className="thread-link group/conn"
              style={{ "--event-accent": hit.era.accent } as CSSProperties}
            >
              <span
                aria-hidden
                className="w-4 h-px shrink-0 mt-[0.6em] transition-all duration-200 group-hover/conn:w-6"
                style={{ backgroundColor: accent }}
              />
              <span className="min-w-0">
                <span className="block text-sm text-parchment/85 group-hover/conn:text-parchment">
                  {hit.event.title}
                </span>
                <span className="block font-mono text-[10px] text-parchment-dim/55">
                  <span style={{ color: hit.era.accent }}>
                    Era {hit.era.number} · {hit.event.date}
                  </span>{" "}
                  — {label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
