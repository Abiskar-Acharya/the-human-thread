"use client";

import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { motion, type Variants } from "framer-motion";
import dynamic from "next/dynamic";
import type { Era, HistoricalEvent } from "@/data/eras";
import { scrollToElement, getLenis } from "@/lib/smooth-scroll";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getEventTags } from "@/lib/event-tags";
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

const revealItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: TRAVEL_EASE },
  },
};

interface EventFocusProps {
  event: HistoricalEvent;
  era: Era;
  accent: string;
  /** Bounding rect of the originating card, measured at click time. */
  originRect: DOMRect;
  onClose: () => void;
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
  event,
  era,
  accent,
  originRect,
  onClose,
}: EventFocusProps) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const tags = getEventTags(era.id, event);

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
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])'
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
  }, [onClose]);

  // Reduced motion: no travel — the panel crossfades in place at its final
  // position; otherwise it FLIPs from the originating card's rect.
  const panelStyle: CSSProperties & { "--event-accent": string } = {
    "--event-accent": accent,
    ...(reduced
      ? { top: target.top, left: target.left, width: target.width }
      : {}),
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
            : {
                top: originRect.top,
                left: originRect.left,
                width: originRect.width,
                height: originRect.height,
              }
        }
        animate={
          reduced
            ? { opacity: 1, transition: { duration: 0.01 } }
            : {
                top: target.top,
                left: target.left,
                width: target.width,
                height: "auto",
                transition: { duration: 0.52, ease: TRAVEL_EASE },
              }
        }
        exit={
          reduced
            ? { opacity: 0, transition: { duration: 0.01 } }
            : {
                top: originRect.top,
                left: originRect.left,
                width: originRect.width,
                height: originRect.height,
                transition: { duration: 0.4, ease: RETURN_EASE },
              }
        }
      >
        {/* Close control — outside the scroll container so it never scrolls away */}
        <button onClick={onClose} aria-label="Close reading view" className="focus-close">
          ×
        </button>

        <div className="focus-panel-scroll" data-lenis-prevent>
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
            variants={reduced ? undefined : revealContainer}
            initial={reduced ? false : "hidden"}
            animate={reduced ? undefined : "visible"}
          >
            <motion.div variants={revealItem} className="flex flex-wrap gap-1.5 mb-4">
              {tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.h3
              variants={revealItem}
              className="font-heading italic text-2xl md:text-3xl leading-snug mb-5 text-parchment"
            >
              {event.title}
            </motion.h3>

            <motion.p
              variants={revealItem}
              className="text-[15px] leading-[1.6] text-parchment/85 mb-6"
            >
              {event.detail}
            </motion.p>

            {event.image && (
              <motion.div variants={revealItem}>
                <EventPhoto event={event} />
              </motion.div>
            )}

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

            {/* Connected Events */}
            {event.connections && event.connections.length > 0 && (
              <motion.div
                variants={revealItem}
                className="mt-5 pt-4 border-t border-parchment/8"
              >
                <p className="font-mono text-[10px] tracking-wider uppercase text-parchment-dim/40 mb-2">
                  Connected Events
                </p>
                <div className="flex flex-col gap-1.5">
                  {event.connections.map((conn, ci) => (
                    <button
                      key={ci}
                      onClick={() => {
                        onClose();
                        const section = document.getElementById(`era-${conn.targetEraId}`);
                        if (section) scrollToElement(section);
                      }}
                      className="flex items-center gap-2 text-xs text-parchment-dim/60 hover:text-parchment transition-colors duration-200 group/conn"
                    >
                      <span
                        className="w-4 h-px shrink-0 transition-all duration-200 group-hover/conn:w-6"
                        style={{ backgroundColor: accent }}
                      />
                      <span className="font-mono text-[10px]" style={{ color: accent }}>
                        Era {String(conn.targetEraId).padStart(2, "0")}
                      </span>
                      <span>{conn.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </>,
    document.body
  );
}
