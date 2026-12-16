"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { curatedEras as eras } from "@/lib/curated-eras";
import { hydrateMobilePrefs, openEraIntro, useThread } from "@/lib/thread-store";
import ThreadToc, { MobileTopBar } from "./ThreadToc";
import ThreadStream from "./ThreadStream";
import MobileDeck from "./MobileDeck";
import MobileSearchSheet from "./MobileSearchSheet";
import ReaderPane from "./ReaderPane";
import TimeRuler from "./TimeRuler";

/**
 * Mobile-first reading shell:
 * - Mobile & Tablet (< 1024px): sticky top bar (brand, search, haptics, theme,
 *   3-mode layout switcher: Thread / Deck / Atlas, horizontal era pills),
 *   luminous thread-spine timeline OR full-bleed snap Deck OR 2-column Atlas,
 *   gesture-driven ReaderPane bottom sheet, and tactile crown TimeRuler.
 * - Desktop (>= 1024px / 1280px): progressively enhances to sticky left Era TOC,
 *   central card stream, and persistent right reading pane.
 */
export default function ThreadShell() {
  const paneOpen = useThread((s) => s.paneOpen);
  const activeEra = useThread((s) => s.active.eraId);
  const mobileLayout = useThread((s) => s.mobileLayout);
  const currentEra = eras.find((e) => e.id === activeEra) ?? eras[0];
  const shellRef = useRef<HTMLDivElement>(null);
  const [inThread, setInThread] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  // Hydrate saved mobile layout & haptics prefs + track viewport breakpoint.
  useEffect(() => {
    hydrateMobilePrefs();
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    if (window.matchMedia("(min-width: 1280px)").matches) openEraIntro();
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Show the bottom time scrubber once the user scrolls into the thread.
  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInThread(e.isIntersecting), {
      rootMargin: "0px 0px -35% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const useDeckStage = isMobileViewport && mobileLayout === "deck";

  // When switching into full-bleed Deck mode on mobile, lock the shell to the top of the viewport.
  useEffect(() => {
    if (!useDeckStage || !shellRef.current) return;
    const top = shellRef.current.getBoundingClientRect().top + window.scrollY;
    if (Math.abs(window.scrollY - top) > 24) {
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, [useDeckStage]);

  return (
    <>
      <div
        ref={shellRef}
        className="shell"
        data-pane={paneOpen ? "open" : "closed"}
        data-mobile-layout={mobileLayout}
        style={{ "--event-accent": currentEra.accent } as CSSProperties}
      >
        {/* Subtle per-era ambient atmospheric glow on mobile */}
        <div className="shell-ambient" aria-hidden />

        <div className="shell-bar">
          <MobileTopBar eras={eras} activeEra={currentEra} />
        </div>

        <div className="shell-left">
          <ThreadToc eras={eras} />
        </div>

        <main className="shell-center" id="thread">
          {useDeckStage ? <MobileDeck eras={eras} /> : <ThreadStream eras={eras} />}
        </main>

        <div className="shell-right">
          <ReaderPane eras={eras} />
        </div>
      </div>

      <MobileSearchSheet eras={eras} />

      <div className="shell-ruler" data-visible={inThread || useDeckStage}>
        <TimeRuler eras={eras} />
      </div>
    </>
  );
}
