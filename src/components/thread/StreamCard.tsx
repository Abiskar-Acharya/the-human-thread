"use client";

import { memo, useRef, useState, useEffect, type CSSProperties } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import type { Era, HistoricalEvent } from "@/data/eras";
import { deriveMotionCategory } from "@/lib/motion-category";
import { eventDomId } from "@/lib/thread-store";
import { hasBespoke3DVisual } from "@/lib/curated-eras";

const ContextualAnimation = dynamic(() => import("../animations/ContextualAnimation"), {
  ssr: false,
});

/**
 * The event's visual face: bespoke 3D museum diorama artwork (or curated photo)
 * when present, falling back cleanly to the era-keyed motion archetype.
 */
export function EventVisual({
  era,
  event,
  priority = false,
  sizes,
}: {
  era: Era;
  event: HistoricalEvent;
  priority?: boolean;
  sizes: string;
}) {
  if (event.image) {
    const isSvg = event.image.endsWith(".svg");
    return (
      <Image
        src={event.image}
        alt={event.imageAlt || event.title}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={isSvg}
        className="s-card-img object-cover"
      />
    );
  }
  return <MotionVisual era={era} event={event} />;
}

function MotionVisual({ era, event }: { era: Era; event: HistoricalEvent }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: "240px 0px" });
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (near) setMounted(true);
  }, [near]);
  return (
    <div ref={ref} className="absolute inset-0 s-motion" aria-hidden>
      {mounted && (
        <ContextualAnimation
          type={deriveMotionCategory(era.id, event)}
          accent={era.accent}
          isPlaying={near}
        />
      )}
    </div>
  );
}

interface StreamCardProps {
  era: Era;
  event: HistoricalEvent;
  index: number;
  total: number;
  featured: boolean;
  priority: boolean;
  onOpen: (index: number) => void;
}

function StreamCard({ era, event, index, total, featured, priority, onOpen }: StreamCardProps) {
  const is3D = hasBespoke3DVisual(era.id, index);
  const stepNum = String(index + 1).padStart(2, "0");
  const totalNum = String(total).padStart(2, "0");
  const connectionCount = event.connections?.length ?? 0;

  return (
    <article
      id={eventDomId({ eraId: era.id, index })}
      data-event={`${era.id}:${index}`}
      data-featured={featured}
      data-visual={is3D ? "3d" : event.image ? "photo" : "motion"}
      className="s-card"
      style={{ "--event-accent": era.accent } as CSSProperties}
    >
      {/* Luminous Thread spine node (visible in mobile Thread layout) */}
      <span className="s-card-node" aria-hidden>
        <span className="s-card-node-core" />
      </span>

      <button
        type="button"
        className="s-card-hit"
        onClick={() => onOpen(index)}
        aria-haspopup="dialog"
        aria-label={`${event.date} — ${event.title}`}
      >
        <span className="s-card-visual">
          <EventVisual
            era={era}
            event={event}
            priority={priority}
            sizes={
              featured
                ? "(min-width: 1280px) 680px, (min-width: 768px) 90vw, 100vw"
                : "(min-width: 1280px) 340px, (min-width: 768px) 46vw, 100vw"
            }
          />
          <span className="s-card-vignette" aria-hidden />
          <span className="s-card-top">
            <span className="s-card-pill">
              <span className="s-card-dot" aria-hidden />
              <span className="s-card-seq">
                {stepNum}/{totalNum}
              </span>
              <span className="s-card-sep" aria-hidden>
                ·
              </span>
              <span className="s-card-date">{event.date}</span>
            </span>
            {connectionCount > 0 && (
              <span className="s-card-thread-badge" title="Linked across eras">
                ↗ {connectionCount}
              </span>
            )}
          </span>
        </span>

        <span className="s-card-body">
          <span className="s-card-era-tag">
            Era {era.number} · {era.name}
          </span>
          <span className="s-card-title">{event.title}</span>
          <span className="s-card-brief">{event.brief}</span>
          <span className="s-card-foot">
            <span className="s-card-cta">Read the story</span>
            <span className="s-card-arrow" aria-hidden>
              →
            </span>
          </span>
        </span>
      </button>
    </article>
  );
}

export default memo(StreamCard);
