"use client";

import { memo, useRef, useState, useEffect, type CSSProperties } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import type { Era, HistoricalEvent } from "@/data/eras";
import { deriveMotionCategory } from "@/lib/motion-category";
import { eventDomId } from "@/lib/thread-store";

const ContextualAnimation = dynamic(() => import("../animations/ContextualAnimation"), {
  ssr: false,
});

/**
 * The event's visual: its curated photo when it has one, otherwise its
 * motion archetype. The animation mounts only once the card nears the
 * viewport and plays only while it is on screen.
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
    return (
      <Image
        src={event.image}
        alt={event.imageAlt || event.title}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }
  return <MotionVisual era={era} event={event} />;
}

function MotionVisual({ era, event }: { era: Era; event: HistoricalEvent }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: "200px 0px" });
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
  featured: boolean;
  priority: boolean;
  onOpen: (index: number) => void;
}

function StreamCard({ era, event, index, featured, priority, onOpen }: StreamCardProps) {
  return (
    <article
      id={eventDomId({ eraId: era.id, index })}
      data-event={`${era.id}:${index}`}
      data-featured={featured}
      className="s-card"
      style={{ "--event-accent": era.accent } as CSSProperties}
    >
      <button type="button" className="s-card-hit" onClick={() => onOpen(index)} aria-haspopup="dialog">
        <span className="s-card-visual">
          <EventVisual
            era={era}
            event={event}
            priority={priority}
            sizes={featured ? "(min-width: 1280px) 640px, 100vw" : "(min-width: 1280px) 320px, 50vw"}
          />
          <span className="s-card-date">{event.date}</span>
        </span>
        <span className="s-card-body">
          <span className="s-card-title">{event.title}</span>
          <span className="s-card-brief">{event.brief}</span>
        </span>
      </button>
    </article>
  );
}

export default memo(StreamCard);
