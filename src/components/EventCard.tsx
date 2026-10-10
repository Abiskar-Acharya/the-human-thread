"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Era, HistoricalEvent } from "@/data/eras";
import { deriveMotionCategory } from "@/lib/motion-category";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getEventTags } from "@/lib/event-tags";
import CinematicAnimationFrame from "./animations/CinematicAnimationFrame";

const ContextualAnimation = dynamic(
  () => import("./animations/ContextualAnimation"),
  { ssr: false }
);

const LottieHero = dynamic(() => import("./LottieHero"), { ssr: false });

/* ------------------------------------------------------------------ */
/*  Search text highlighting                                          */
/* ------------------------------------------------------------------ */
function highlightText(text: string, query?: string): ReactNode {
  if (!query || !query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-transparent font-semibold highlight-sweep" style={{ color: "inherit" }}>
        {part}
      </mark>
    ) : (
      part
    )
  );
}

/* ------------------------------------------------------------------ */
/*  Card hero visual — always the event's motion archetype            */
/*  (curated photos live in the reading panel, see EventPhoto)        */
/*  Exported: EventFocus reuses it as the reading panel's hero.       */
/* ------------------------------------------------------------------ */
export function CardHero({
  event,
  era,
  accent,
  isExpanded,
}: {
  event: HistoricalEvent;
  era: Era;
  accent: string;
  isExpanded: boolean;
}) {
  // Viewport gate: mount the animation lazily and only play while near the
  // viewport, so 500+ cards never run 500 animation loops at once.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "300px 0px" });
  const hasMounted = useRef(false);
  if (inView) hasMounted.current = true;

  // Derived motion archetype (explicit event.animation wins inside)
  const category = deriveMotionCategory(era.id, event);
  const archetype = (
    <ContextualAnimation type={category} accent={accent} isPlaying={inView} />
  );
  return (
    <div ref={ref} className="event-visual relative h-48 overflow-hidden">
      {hasMounted.current && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <CinematicAnimationFrame
            accent={accent}
            isPlaying={inView}
            isExpanded={isExpanded}
          >
            {event.animationPath ? (
              <LottieHero
                path={event.animationPath}
                accent={accent}
                isExpanded={isExpanded}
                isPlaying={inView}
                fallback={archetype}
              />
            ) : (
              archetype
            )}
          </CinematicAnimationFrame>
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Curated photo — shown inside the reading panel when available     */
/* ------------------------------------------------------------------ */
export function EventPhoto({ event }: { event: HistoricalEvent }) {
  if (!event.image) return null;
  return (
    <figure className="relative h-52 rounded-lg overflow-hidden mb-4">
      <Image
        src={event.image}
        alt={event.imageAlt || event.title}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 90vw, 420px"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      {event.imageCredit && (
        <figcaption className="absolute bottom-2 right-2 text-[9px] font-mono text-white/70 bg-black/40 px-1.5 py-0.5 rounded backdrop-blur-sm">
          {event.imageCredit}
        </figcaption>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/*  Main EventCard component — zigzag timeline card                   */
/*  Clicking no longer expands in place: the card reports its rect    */
/*  and EraSection promotes it into the EventFocus reading panel.     */
/* ------------------------------------------------------------------ */
interface EventCardProps {
  event: HistoricalEvent;
  era: Era;
  accent: string;
  /** True while this card's content is away in the focus reading panel. */
  isFocused: boolean;
  /** Open the reading panel; receives the card's rect at click time. */
  onOpen: (rect: DOMRect) => void;
  index: number;
  searchQuery?: string;
}

export default function EventCard({
  event,
  era,
  accent,
  isFocused,
  onOpen,
  index,
  searchQuery,
}: EventCardProps) {
  const tags = getEventTags(era.id, event);

  // ── Helical entrance ──────────────────────────────────────────────────
  // Cards spiral in along a partial helix — beads unwinding off the thread —
  // rather than sliding straight up. Scroll-driven per card, alternating
  // strands (phase) like a double helix. Reduced-motion falls back to the
  // original flat fade. The horizontal offset decays to 0 so cards settle
  // dead-centred in the zigzag column (body has overflow-x hidden, so the
  // mid-flight wobble never produces horizontal scroll).
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  // The reading panel travels from this surface's rect, measured at click.
  const surfaceRef = useRef<HTMLDivElement>(null);
  const open = () => {
    if (isFocused) return;
    const rect = surfaceRef.current?.getBoundingClientRect();
    if (rect) onOpen(rect);
  };
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });
  const phase = index % 2 === 0 ? 0 : Math.PI;
  const RADIUS = 46;
  const TURNS = 0.6;
  // Settle at 85% of the scroll journey so the card is EXACTLY flat well
  // before it reaches the reading position (no residual 3D matrix on text).
  const clamp = (v: number) => {
    const t = v / 0.85;
    return t < 0 ? 0 : t > 1 ? 1 : t;
  };

  const hx = useTransform(scrollYProgress, (v) => {
    const t = clamp(v);
    return Math.sin(t * TURNS * Math.PI * 2 + phase) * RADIUS * (1 - t);
  });
  const hy = useTransform(scrollYProgress, (v) => (1 - clamp(v)) * 40);
  const hRotateY = useTransform(
    scrollYProgress,
    (v) => (1 - clamp(v)) * TURNS * 40 * (phase ? -1 : 1)
  );
  const hRotateZ = useTransform(scrollYProgress, (v) => {
    const t = clamp(v);
    return Math.sin(t * TURNS * Math.PI * 2 + phase) * 4 * (1 - t);
  });
  const hScale = useTransform(scrollYProgress, (v) => 0.94 + clamp(v) * 0.06);
  const hOpacity = useTransform(scrollYProgress, (v) => clamp(v / 0.55));
  // Attachment filament: brightest mid-flight, invisible at rest — sells the
  // card sliding off the helix thread onto the page.
  const filament = useTransform(scrollYProgress, (v) => {
    const t = clamp(v);
    return t * (1 - t) * 3.4;
  });

  const helixStyle = reduced
    ? undefined
    : {
        x: hx,
        y: hy,
        rotateY: hRotateY,
        rotateZ: hRotateZ,
        scale: hScale,
        opacity: hOpacity,
        transformPerspective: 700,
      };

  return (
    <motion.article
      ref={cardRef}
      initial={reduced ? { opacity: 0, y: 40 } : false}
      whileInView={reduced ? { opacity: 1, y: 0 } : undefined}
      viewport={reduced ? { once: true, margin: "-60px" } : undefined}
      transition={
        reduced
          ? { type: "spring", stiffness: 90, damping: 18, mass: 0.9, delay: (index % 3) * 0.07 }
          : undefined
      }
      style={helixStyle}
      className="group relative"
    >
      {/* Helix attachment filament — a thin diagonal tether that points back
          toward the global thread while the card is still sliding into place. */}
      {!reduced && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute top-[22%] h-px w-24 origin-center"
          style={{
            ...(phase ? { right: "calc(100% - 14px)" } : { left: "calc(100% - 14px)" }),
            opacity: filament,
            rotate: phase ? -12 : 12,
            background: phase
              ? `linear-gradient(to left, transparent, ${accent}88, ${accent})`
              : `linear-gradient(to right, transparent, ${accent}88, ${accent})`,
            boxShadow: `0 0 10px ${accent}66`,
          }}
        />
      )}
      <div
        ref={surfaceRef}
        className="timeline-card"
        style={{ "--event-accent": accent } as CSSProperties}
        data-focused={isFocused ? "true" : "false"}
        onClick={open}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        }}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-expanded={isFocused}
      >
        {/* Hover/active accent edge along the left flank */}
        <span aria-hidden className="card-edge" />

        {/* Card hero — curated image or motion archetype */}
        <div className="relative">
          <CardHero event={event} era={era} accent={accent} isExpanded={isFocused} />

          {/* Date badge — overlaid top-left */}
          <span
            className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium uppercase tracking-[0.08em] backdrop-blur-sm"
            style={{
              backgroundColor: `color-mix(in srgb, ${accent} 12%, rgb(var(--card-rgb) / 0.88))`,
              border: `1px solid ${accent}2A`,
              color: accent,
            }}
          >
            {event.date}
          </span>
        </div>

        {/* Card content */}
        <div className="p-5">
          {/* Tag pills — accent-keyed via .tag-pill and --event-accent */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>

          {/* Title — the focal point */}
          <h3 className="font-heading italic text-lg md:text-xl leading-snug mb-1.5 text-parchment">
            {highlightText(event.title, searchQuery)}
          </h3>

          {/* Brief — subordinate one-liner */}
          <p className="text-sm leading-relaxed text-parchment/70 line-clamp-2">
            {highlightText(event.brief, searchQuery)}
          </p>

          {/* Open-reading-mode affordance */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-parchment/8">
            <span className="card-hint text-[10px] font-mono uppercase tracking-wider">
              Read the story
            </span>
            <span className="card-hint card-hint-arrow text-sm leading-none" aria-hidden>
              →
            </span>
          </div>
        </div>

        {/* Expanded content */}
      </div>
    </motion.article>
  );
}
