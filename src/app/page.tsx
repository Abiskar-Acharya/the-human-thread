"use client";

import dynamic from "next/dynamic";
import { useScrollDriver, useScrollRaf } from "@/lib/scroll";
import { sectionAt, TOTAL_PAGES } from "@/lib/journey";
import { useReducedMotion } from "@/lib/reduced-motion";
import { updateAudio } from "@/lib/audio";
import { eras } from "@/lib/data/eras";
import { EVENTS_PER_ERA } from "@/lib/nodes";
import HeroOverlay from "@/components/dom/HeroOverlay";
import EraOverlay from "@/components/dom/EraOverlay";
import EventNodes from "@/components/dom/EventNodes";
import EventPanel from "@/components/dom/EventPanel";
import HUDRail from "@/components/dom/HUDRail";
import Navbar from "@/components/dom/Navbar";
import SearchBar from "@/components/dom/SearchBar";
import ImpactFlash from "@/components/dom/ImpactFlash";
import Loader from "@/components/dom/Loader";

// The Canvas ships only to browsers that will run it.
const Scene = dynamic(() => import("@/components/canvas/Scene"), { ssr: false });

/** Feeds the audio engine from the single scroll loop. */
function AudioConductor() {
  useScrollRaf((p, v) => {
    updateAudio(sectionAt(p).id, v);
  });
  return null;
}

/**
 * The semantic timeline. Screen readers and search engines read this;
 * under prefers-reduced-motion it IS the site — a clean, readable
 * long-form document with every era and featured event.
 */
function SemanticArticle({ visible }: { visible: boolean }) {
  return (
    <article className={visible ? "reduced-article relative z-10" : "sr-only"}>
      <h1>The Human Thread</h1>
      <p>
        Seven million years of human history across thirteen eras — from the
        first upright steps in Miocene Africa to the present day.
      </p>
      {eras.map((era) => (
        <section key={era.id} aria-labelledby={`era-h-${era.id}`}>
          <h2 id={`era-h-${era.id}`} style={{ color: era.accent }}>
            Era {era.number} — {era.name}
          </h2>
          <p className="era-period">{era.period}</p>
          <p>{era.narrative}</p>
          {era.events.slice(0, EVENTS_PER_ERA).map((event, i) => (
            <div key={i}>
              <h3>
                {event.title} <span className="era-period">({event.date})</span>
              </h3>
              <p>{event.detail}</p>
              <p className="event-source">{event.source}</p>
            </div>
          ))}
        </section>
      ))}
    </article>
  );
}

export default function Home() {
  const reduced = useReducedMotion();
  useScrollDriver(!reduced);

  if (reduced) {
    // Reduced motion: no canvas, no smooth scroll, no shader — the
    // semantic article is the experience.
    return (
      <main>
        <SemanticArticle visible />
      </main>
    );
  }

  return (
    <main>
      {/* The scroll runway — the only thing with height */}
      <div style={{ height: `${TOTAL_PAGES * 100}vh` }} aria-hidden />

      {/* The weave */}
      <Scene />

      {/* DOM overlays */}
      <Navbar />
      <HeroOverlay />
      <EraOverlay />
      <EventNodes />
      <EventPanel />
      <HUDRail />
      <ImpactFlash />
      <SearchBar />
      <AudioConductor />
      <Loader />

      <div className="noise-overlay" aria-hidden />

      {/* Real content for machines and screen readers */}
      <SemanticArticle visible={false} />
    </main>
  );
}
