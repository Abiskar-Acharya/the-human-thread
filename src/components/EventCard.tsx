"use client";

import { type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Era, HistoricalEvent } from "@/data/eras";
import { scrollToElement } from "@/lib/smooth-scroll";

const ContextualAnimation = dynamic(
  () => import("./animations/ContextualAnimation"),
  { ssr: false }
);

const ArtifactViewer = dynamic(
  () => import("./three/ArtifactViewer"),
  {
    ssr: false,
    loading: () => (
      <div className="h-48 flex items-center justify-center bg-void/50">
        <span className="font-mono text-xs text-parchment-dim/40 animate-pulse">Loading 3D...</span>
      </div>
    ),
  }
);

/* ------------------------------------------------------------------ */
/*  Tag derivation — generates contextual tags from event content     */
/* ------------------------------------------------------------------ */
const ERA_TAGS: Record<number, string[]> = {
  1: ["ORIGINS", "EVOLUTION"],
  2: ["EARLY HUMANS", "SURVIVAL"],
  3: ["MIGRATION", "CULTURE"],
  4: ["AGRICULTURE", "SETTLEMENT"],
  5: ["CIVILIZATION", "BRONZE AGE"],
  6: ["CLASSICAL", "EMPIRE"],
  7: ["MEDIEVAL", "FAITH"],
  8: ["EXPLORATION", "RENAISSANCE"],
  9: ["REVOLUTION", "INDUSTRY"],
  10: ["WORLD WAR", "CONFLICT"],
  11: ["COLD WAR", "SPACE"],
  12: ["DIGITAL", "TECHNOLOGY"],
  13: ["PRESENT", "AI"],
};

const KEYWORD_TAGS: [RegExp, string][] = [
  [/\bafrica\b/i, "AFRICA"],
  [/\basia|china|india|japan|korea\b/i, "ASIA"],
  [/\beurope|rome|greece|britain|france|germany\b/i, "EUROPE"],
  [/\bamerica|americas\b/i, "AMERICAS"],
  [/\bmiddle east|mesopotamia|egypt|persia\b/i, "MIDDLE EAST"],
  [/\bwriting|language|script|alphabet\b/i, "LANGUAGE"],
  [/\bwar|battle|conquest|military\b/i, "CONFLICT"],
  [/\bart|painting|sculpture|music\b/i, "ART"],
  [/\bscien|discover|theory|physics|math\b/i, "SCIENCE"],
  [/\btrade|econom|commerce|merchant\b/i, "TRADE"],
  [/\breligion|temple|church|mosque|faith\b/i, "RELIGION"],
  [/\btool|technolog|invent|engineer\b/i, "TECHNOLOGY"],
  [/\bfire|stone|bone|flint\b/i, "SURVIVAL"],
  [/\bnavig|sail|ship|voyage|explor\b/i, "EXPLORATION"],
  [/\bdemocra|republic|govern|law|rights\b/i, "GOVERNANCE"],
  [/\bmedicin|health|disease|plague\b/i, "MEDICINE"],
];

function getEventTags(eraId: number, event: HistoricalEvent): string[] {
  const tags: string[] = [];
  const eraTags = ERA_TAGS[eraId] || [];
  if (eraTags[0]) tags.push(eraTags[0]);

  const text = `${event.title} ${event.brief} ${event.detail}`;
  for (const [regex, tag] of KEYWORD_TAGS) {
    if (regex.test(text) && !tags.includes(tag)) {
      tags.push(tag);
      if (tags.length >= 3) break;
    }
  }

  if (tags.length < 2 && eraTags[1] && !tags.includes(eraTags[1])) {
    tags.push(eraTags[1]);
  }

  return tags.slice(0, 3);
}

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
/*  Generate a deterministic seed for fallback images                 */
/* ------------------------------------------------------------------ */
function getEventImageSeed(eraId: number, title: string): number {
  let hash = eraId * 1000;
  for (let i = 0; i < title.length; i++) {
    hash = ((hash << 5) - hash + title.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/* ------------------------------------------------------------------ */
/*  Card hero visual — animation, image, or picsum fallback           */
/* ------------------------------------------------------------------ */
function CardHero({ event, era, accent }: { event: HistoricalEvent; era: Era; accent: string }) {
  // If event has an explicit image
  if (event.image) {
    return (
      <div className="relative h-44 overflow-hidden">
        <Image
          src={event.image}
          alt={event.imageAlt || event.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="420px"
          loading="lazy"
        />
        {event.imageCredit && (
          <span className="absolute bottom-2 right-2 text-[9px] font-mono text-white/60 bg-black/40 px-1.5 py-0.5 rounded backdrop-blur-sm">
            {event.imageCredit}
          </span>
        )}
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
    );
  }

  // If event has a contextual animation
  if (event.animation) {
    return (
      <div className="relative h-44 overflow-hidden" style={{ backgroundColor: `${accent}10` }}>
        <ContextualAnimation
          type={event.animation}
          accent={accent}
          isPlaying={true}
        />
      </div>
    );
  }

  // Fallback: deterministic picsum image
  const seed = getEventImageSeed(era.id, event.title);
  return (
    <div className="relative h-44 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://picsum.photos/seed/${seed}/800/400`}
        alt={event.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      {/* Tinted overlay with era accent */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${accent}40 0%, ${accent}15 40%, transparent 70%)`,
          mixBlendMode: "multiply",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main EventCard component — zigzag timeline card                   */
/* ------------------------------------------------------------------ */
interface EventCardProps {
  event: HistoricalEvent;
  era: Era;
  accent: string;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
  side: "left" | "right";
  searchQuery?: string;
}

export default function EventCard({
  event,
  era,
  accent,
  isExpanded,
  onToggle,
  index,
  side,
  searchQuery,
}: EventCardProps) {
  const tags = getEventTags(era.id, event);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30, x: side === "left" ? -20 : 20 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <div
        className="timeline-card"
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
      >
        {/* Card hero — image/animation/picsum */}
        <div className="relative">
          <CardHero event={event} era={era} accent={accent} />

          {/* Date badge — overlaid top-left */}
          <span
            className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium backdrop-blur-sm"
            style={{
              backgroundColor: "rgba(255,255,255,0.88)",
              color: accent,
            }}
          >
            {event.date}
          </span>
        </div>

        {/* Card content */}
        <div className="p-5">
          {/* Tag pills */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="tag-pill"
                style={{
                  backgroundColor: `${accent}12`,
                  color: accent,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="font-heading text-lg leading-snug mb-1 text-parchment">
            {highlightText(event.title, searchQuery)}
          </h3>

          {/* Brief as subtitle */}
          <p
            className="text-[11px] uppercase tracking-wider font-mono mb-2"
            style={{ color: accent }}
          >
            {highlightText(event.brief, searchQuery)}
          </p>

          {/* Expand hint */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-parchment/8">
            <span className="text-[10px] font-mono uppercase tracking-wider text-parchment-dim/50">
              {isExpanded ? "Click to collapse" : "Read more"}
            </span>
            <motion.span
              animate={{ rotate: isExpanded ? 45 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-parchment-dim/40 text-sm"
            >
              +
            </motion.span>
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="expanded"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 border-t border-parchment/8">
                {/* Full detail text */}
                <p className="text-sm leading-relaxed text-parchment/80 mt-4 mb-4 text-justify hyphens-auto">
                  {highlightText(event.detail, searchQuery)}
                </p>

                {/* 3D model viewer */}
                {event.model3d && (
                  <div className="h-56 rounded-lg overflow-hidden mb-4 relative">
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
                  </div>
                )}

                {/* Fact chips */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {event.facts.map((fact, i) => (
                    <span
                      key={i}
                      className="inline-block text-xs px-3 py-1.5 rounded-full border font-mono"
                      style={{
                        borderColor: `${accent}25`,
                        color: accent,
                        backgroundColor: `${accent}06`,
                      }}
                    >
                      {fact}
                    </span>
                  ))}
                </div>

                {/* Source */}
                <p className="text-[11px] italic text-parchment-dim/50 leading-relaxed">
                  {event.source}
                </p>

                {/* Connected Events */}
                {event.connections && event.connections.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-parchment/8">
                    <p className="font-mono text-[10px] tracking-wider uppercase text-parchment-dim/40 mb-2">
                      Connected Events
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {event.connections.map((conn, ci) => (
                        <button
                          key={ci}
                          onClick={(e) => {
                            e.stopPropagation();
                            const section = document.getElementById(`era-${conn.targetEraId}`);
                            if (section) {
                              scrollToElement(section);
                            }
                          }}
                          className="flex items-center gap-2 text-xs text-parchment-dim/60 hover:text-parchment transition-colors duration-200 group/conn"
                        >
                          <span
                            className="w-4 h-px shrink-0 transition-all duration-200 group-hover/conn:w-6"
                            style={{ backgroundColor: accent }}
                          />
                          <span className="font-mono text-[10px]" style={{ color: `${accent}` }}>
                            Era {String(conn.targetEraId).padStart(2, "0")}
                          </span>
                          <span>{conn.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
