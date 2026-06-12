"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
  useInView,
} from "framer-motion";
import EventCard from "./EventCard";
import type { Era } from "@/data/eras";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface EraSectionProps {
  era: Era;
  searchQuery?: string;
}

// Mount-once virtualization: rows render a fixed-height placeholder until
// they approach the viewport, then mount for good. Keeps the initial DOM at
// a fraction of 500+ full cards without scroll-up jank.
function LazyRow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "800px 0px", once: true });
  return (
    <div ref={ref}>
      {inView ? children : <div className="min-h-[380px]" aria-hidden="true" />}
    </div>
  );
}

export default function EraSection({ era, searchQuery }: EraSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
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

  const filteredEvents = searchQuery
    ? era.events.filter(
        (event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.brief.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.detail.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : era.events;

  if (searchQuery && filteredEvents.length === 0) return null;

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

          {/* Timeline vertical line */}
          <div
            className="timeline-line hidden lg:block"
            style={{ backgroundColor: era.accent, opacity: 0.15 }}
          />

          {/* ─── ZIGZAG EVENTS ─── */}
          <motion.div
            className="space-y-8 lg:space-y-12"
            style={{ skewY: velocitySkew }}
          >
            {filteredEvents.map((event, index) => {
              const isLeft = index % 2 === 0;

              return (
                <LazyRow key={`${era.id}-${index}`}>
                <div
                  className="relative flex flex-col lg:flex-row items-start lg:items-center"
                >
                  {/* ── Left side ── */}
                  <div className={`hidden lg:flex flex-1 ${isLeft ? "justify-end pr-10" : "justify-end"}`}>
                    {isLeft && (
                      <EventCard
                        event={event}
                        era={era}
                        accent={era.accent}
                        isExpanded={expandedIndex === index}
                        onToggle={() => setExpandedIndex(expandedIndex === index ? null : index)}
                        index={index}
                        side="left"
                        searchQuery={searchQuery}
                      />
                    )}
                  </div>

                  {/* ── Timeline dot ── */}
                  <div className="hidden lg:flex flex-col items-center shrink-0 w-[24px]">
                    <div
                      className="timeline-dot"
                      style={{
                        borderColor: era.accent,
                        backgroundColor: expandedIndex === index ? era.accent : "var(--color-card)",
                      }}
                    />
                  </div>

                  {/* ── Right side ── */}
                  <div className={`hidden lg:flex flex-1 ${!isLeft ? "justify-start pl-10" : "justify-start"}`}>
                    {!isLeft && (
                      <EventCard
                        event={event}
                        era={era}
                        accent={era.accent}
                        isExpanded={expandedIndex === index}
                        onToggle={() => setExpandedIndex(expandedIndex === index ? null : index)}
                        index={index}
                        side="right"
                        searchQuery={searchQuery}
                      />
                    )}
                  </div>

                  {/* ── Mobile: single column with left timeline ── */}
                  <div className="lg:hidden flex items-start gap-4 w-full">
                    {/* Mobile timeline dot + line */}
                    <div className="flex flex-col items-center shrink-0 pt-6">
                      <div
                        className="w-3 h-3 rounded-full border-2 shrink-0"
                        style={{
                          borderColor: era.accent,
                          backgroundColor: expandedIndex === index ? era.accent : "var(--color-card)",
                        }}
                      />
                      {index < filteredEvents.length - 1 && (
                        <div
                          className="w-[2px] flex-1 min-h-[40px] mt-2"
                          style={{ backgroundColor: era.accent, opacity: 0.15 }}
                        />
                      )}
                    </div>

                    {/* Mobile card */}
                    <div className="flex-1 min-w-0">
                      <EventCard
                        event={event}
                        era={era}
                        accent={era.accent}
                        isExpanded={expandedIndex === index}
                        onToggle={() => setExpandedIndex(expandedIndex === index ? null : index)}
                        index={index}
                        side="right"
                        searchQuery={searchQuery}
                      />
                    </div>
                  </div>
                </div>
                </LazyRow>
              );
            })}
          </motion.div>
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
