"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
  useInView,
} from "framer-motion";
import EventCard from "./EventCard";
import EventFocus from "./EventFocus";
import HelixCard from "./HelixCard";
import EventTether from "./EventTether";
import LateralTether from "./LateralTether";
import type { Era, HistoricalEvent } from "@/data/eras";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useFrameBudget } from "@/hooks/useFrameBudget";
import { relatedTagPairs } from "@/lib/event-tags";

interface EraSectionProps {
  era: Era;
  searchQuery?: string;
}

// The finalized design keeps 10 event cards per era. All events remain in the
// data files; we simply feature the first ten here.
const CARDS_PER_ERA = 10;

interface TetherTier {
  enabled: boolean;
  scale: number;
}

// Responsive tether tiers (spec §7): hidden < 768, faint 768–1024, half-glow
// 1024–1280, full > 1280. Computed once per section, not per card.
function useTetherTier(): TetherTier {
  const [tier, setTier] = useState<TetherTier>({ enabled: false, scale: 1 });
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 768) setTier({ enabled: false, scale: 1 });
      else if (w < 1024) setTier({ enabled: true, scale: 0.3 });
      else if (w < 1280) setTier({ enabled: true, scale: 0.5 });
      else setTier({ enabled: true, scale: 1 });
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);
  return tier;
}

// Mount-once virtualization: rows render a fixed-height placeholder until
// they approach the viewport, then mount for good. Keeps the initial DOM at
// a fraction of 500+ full cards without scroll-up jank.
function LazyRow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "800px 0px", once: true });
  return (
    <div ref={ref} className="era-section-skeleton">
      {inView ? children : <div className="tether-skeleton-row" aria-hidden="true" />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  A single timeline row: the orbiting card + its tether to the spine */
/*  (hooks can't run inside a map, so each row is its own component).   */
/* ------------------------------------------------------------------ */
function TimelineRow({
  event,
  era,
  index,
  isFocused,
  onOpen,
  searchQuery,
  tetherEnabled,
  tetherScale,
  registerAnchor,
}: {
  event: HistoricalEvent;
  era: Era;
  index: number;
  isFocused: boolean;
  onOpen: (index: number, rect: DOMRect, origin: HTMLElement | null) => void;
  searchQuery?: string;
  tetherEnabled: boolean;
  tetherScale: number;
  registerAnchor: (index: number, ref: React.RefObject<HTMLDivElement>) => void;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const near = useInView(anchorRef, { margin: "400px 0px" });

  useEffect(() => {
    registerAnchor(index, anchorRef);
  }, [index, registerAnchor]);

  const active = hovered || isFocused;

  return (
    <div
      ref={anchorRef}
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <HelixCard index={index}>
        <div
          className="w-full max-w-[420px] mx-auto rounded-[18px] tether-card-glow"
          data-active={active ? "true" : "false"}
          style={{ "--event-accent": era.accent } as React.CSSProperties}
        >
          <EventCard
            event={event}
            era={era}
            accent={era.accent}
            isFocused={isFocused}
            onOpen={(rect) =>
              onOpen(index, rect, anchorRef.current?.querySelector(".timeline-card") ?? null)
            }
            index={index}
            searchQuery={searchQuery}
          />
        </div>
      </HelixCard>

      {tetherEnabled && near && (
        <EventTether
          anchorRef={anchorRef}
          accent={era.accent}
          index={index}
          isExpanded={isFocused}
          isHovered={hovered}
          opacityScale={tetherScale}
        />
      )}
    </div>
  );
}

export default function EraSection({ era, searchQuery }: EraSectionProps) {
  // Focus reading mode: which event is promoted into the reading panel,
  // where it came from (rect for the FLIP travel) and the element to return
  // keyboard focus to. `panelOpen` drives AnimatePresence; `focus` clears
  // only after the exit travel completes so the slot card stays hidden
  // underneath the returning panel.
  const [focus, setFocus] = useState<{
    index: number;
    rect: DOMRect;
    origin: HTMLElement | null;
  } | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const tier = useTetherTier();
  const degraded = useFrameBudget();
  const tetherScale = tier.scale * (degraded ? 0.5 : 1);

  // Anchor registry — lateral tethers need two rows' stable wrappers. Rows
  // register their ref by index on mount.
  const anchorsRef = useRef<Map<number, React.RefObject<HTMLDivElement>>>(new Map());
  const [anchorsReady, setAnchorsReady] = useState(0);
  const registerAnchor = useRef((index: number, ref: React.RefObject<HTMLDivElement>) => {
    anchorsRef.current.set(index, ref);
    setAnchorsReady((n) => n + 1);
  }).current;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // Velocity skew: the timeline leans slightly with scroll speed and springs
  // back at rest — the motion follows your hand instead of trailing it.
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 280,
    damping: 50,
  });
  const velocitySkew = useTransform(
    smoothVelocity,
    [-2500, 0, 2500],
    reducedMotion ? [0, 0, 0] : [-1.2, 0, 1.2]
  );

  const featuredEvents = era.events.slice(0, CARDS_PER_ERA);
  const filteredEvents = searchQuery
    ? featuredEvents.filter(
        (event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.brief.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.detail.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : featuredEvents;

  if (searchQuery && filteredEvents.length === 0) return null;

  // Semantically related same-era pairs (shared tag from TAG_TETHER_PAIRS).
  const lateralPairs = tier.enabled ? relatedTagPairs(era.id, filteredEvents) : [];

  return (
    <section
      ref={sectionRef}
      id={`era-${era.id}`}
      data-accent={era.accent}
      className="relative"
    >
      {/* ============================================================= */}
      {/*  3-COLUMN ZIGZAG GRID: Sidebar | Timeline | Spacer            */}
      {/* ============================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_80px] max-w-content mx-auto">

        {/* ─── LEFT COLUMN: Sticky Era Sidebar ─── */}
        <div className="hidden lg:block">
          <div className="era-sidebar">
            <div className="relative w-full">
              {/* Watermark era number */}
              <motion.span
                style={{ y: watermarkY, color: era.accent }}
                className="era-watermark"
              >
                {era.number}
              </motion.span>

              {/* Era info */}
              <div className="relative z-10">
                {/* Period badge */}
                <span
                  className="inline-block font-mono text-[10px] tracking-widest uppercase mb-3 px-2 py-0.5 rounded-sm border"
                  style={{
                    borderColor: `${era.accent}30`,
                    color: era.accent,
                  }}
                >
                  {era.period}
                </span>

                {/* Era title */}
                <h2
                  className="font-heading text-era-title italic mb-2"
                  style={{ color: era.accent }}
                >
                  {era.name}
                </h2>

                {/* Accent line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-[2px] w-12 origin-left mb-4"
                  style={{ backgroundColor: era.accent }}
                />

                {/* Tagline */}
                <p className="text-sm italic text-parchment-dim mb-4 leading-relaxed">
                  &ldquo;{era.tagline}&rdquo;
                </p>

                {/* Narrative */}
                <p className="text-xs leading-relaxed text-parchment/60 mb-6 text-justify hyphens-auto">
                  {era.narrative}
                </p>

                {/* Stats */}
                <div className="space-y-2">
                  {era.stats.map((stat) => (
                    <div key={stat.label} className="flex items-baseline gap-2">
                      <span
                        className="font-mono text-sm font-semibold"
                        style={{ color: era.accent }}
                      >
                        {stat.value}
                      </span>
                      <span className="font-mono text-[9px] tracking-wide uppercase text-parchment-dim/50">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── CENTER COLUMN: Zigzag Timeline ─── */}
        <div className="relative px-4 lg:px-8 py-16 lg:py-24">
          {/* Mobile-only era header (shown when sidebar is hidden) */}
          <div className="lg:hidden mb-12">
            <span
              className="inline-block font-mono text-[10px] tracking-widest uppercase mb-2 px-2 py-0.5 rounded-sm border"
              style={{ borderColor: `${era.accent}30`, color: era.accent }}
            >
              Era {era.number} &middot; {era.period}
            </span>
            <h2
              className="font-heading text-2xl italic mb-2"
              style={{ color: era.accent }}
            >
              {era.name}
            </h2>
            <p className="text-sm italic text-parchment-dim mb-3">
              &ldquo;{era.tagline}&rdquo;
            </p>
            <p className="text-xs leading-relaxed text-parchment/60 text-justify hyphens-auto">
              {era.narrative}
            </p>
          </div>

          {/* Central "thread" — the helix spine cards orbit around */}
          <div
            className="timeline-line hidden lg:block"
            style={{
              background: `linear-gradient(to bottom, transparent, ${era.accent}22 12%, ${era.accent}22 88%, transparent)`,
            }}
          />

          {/* ─── DNA HELIX / COVERFLOW EVENTS ─── */}
          <motion.div
            className="relative flex flex-col items-center gap-16 lg:gap-28"
            style={{ skewY: velocitySkew }}
          >
            {filteredEvents.map((event, index) => (
              <LazyRow key={`${era.id}-${index}`}>
                <TimelineRow
                  event={event}
                  era={era}
                  index={index}
                  isFocused={focus?.index === index}
                  onOpen={(i, rect, origin) => {
                    setFocus({ index: i, rect, origin });
                    setPanelOpen(true);
                  }}
                  searchQuery={searchQuery}
                  tetherEnabled={tier.enabled}
                  tetherScale={tetherScale}
                  registerAnchor={registerAnchor}
                />
              </LazyRow>
            ))}
          </motion.div>

          {/* Focus reading mode — portal-rendered panel + scrim */}
          <AnimatePresence
            onExitComplete={() => {
              focus?.origin?.focus();
              setFocus(null);
            }}
          >
            {panelOpen && focus && (
              <EventFocus
                key={`focus-${era.id}-${focus.index}`}
                event={filteredEvents[focus.index]}
                era={era}
                accent={era.accent}
                originRect={focus.rect}
                onClose={() => setPanelOpen(false)}
              />
            )}
          </AnimatePresence>

          {/* Lateral tethers between semantically related events in this era */}
          {lateralPairs.map((pair) => {
            const a = anchorsRef.current.get(pair.a);
            const b = anchorsRef.current.get(pair.b);
            if (!a || !b) return null;
            return (
              <LateralTether
                key={`lat-${era.id}-${pair.a}-${pair.b}-${anchorsReady > 0 ? "r" : "u"}`}
                anchorA={a}
                anchorB={b}
                accent={era.accent}
                opacityScale={tetherScale}
              />
            );
          })}
        </div>

        {/* ─── RIGHT COLUMN: Spacer for dot nav overlay ─── */}
        <div className="hidden lg:block" />
      </div>

      {/* Era divider */}
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-4 py-4">
          <div
            className="flex-1 h-px"
            style={{ background: `linear-gradient(to right, ${era.accent}15, transparent)` }}
          />
          <span className="font-mono text-[10px] tracking-widest" style={{ color: `${era.accent}30` }}>
            {"///"}
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: `linear-gradient(to left, ${era.accent}15, transparent)` }}
          />
        </div>
      </div>
    </section>
  );
}
