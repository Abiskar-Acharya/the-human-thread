"use client";

import { useState, useEffect } from "react";
import { useScroll } from "framer-motion";
import dynamic from "next/dynamic";
import { eras } from "@/data/eras";
import { useCurrentEra } from "@/hooks/useCurrentEra";
import Hero from "@/components/Hero";
import EraNav from "@/components/EraNav";
import EraSection from "@/components/EraSection";
import EraChapter from "@/components/EraChapter";
import DeepTimeScale from "@/components/DeepTimeScale";
import ProgressThread from "@/components/ProgressThread";
import BackToTop from "@/components/BackToTop";
import ThemeToggle from "@/components/ThemeToggle";
import EventFocusProvider from "@/components/EventFocusProvider";

const TimelineCanvas = dynamic(() => import("@/components/three/TimelineCanvas"), {
  ssr: false,
});

export default function Home() {
  const currentEra = useCurrentEra(eras);
  const { scrollYProgress } = useScroll();
  const [scrollVal, setScrollVal] = useState(0);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    setIsMobile(window.innerWidth < 1024);
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    return scrollYProgress.on("change", (v: number) => setScrollVal(v));
  }, [scrollYProgress]);

  const totalEvents = eras.reduce((sum, era) => sum + era.events.length, 0);

  return (
    <EventFocusProvider>
      <main className="relative">
        <ThemeToggle />

        {/* 3D background canvas — desktop only */}
        {!isMobile && (
          <TimelineCanvas
            currentAccent={currentEra?.accent ?? "#b8864f"}
            scrollProgress={scrollVal}
          />
        )}

        {/* Right-side dot nav + top progress bar */}
        <EraNav eras={eras} />
        <ProgressThread eraAccents={eras.map(({ id, accent }) => ({ id, accent }))} />

        {/* Hero section */}
        <Hero />

        {/* ─── CINEMATIC CHAPTERS + ZIGZAG TIMELINE ─── */}
        {eras.map((era) => (
          <div key={era.id}>
            <EraChapter era={era} />
            <EraSection era={era} />
          </div>
        ))}

        {/* Fixed bottom deep-time scale */}
        <DeepTimeScale eras={eras} />

        {/* Footer */}
        <footer className="max-w-content mx-auto px-6 md:px-10 py-section-sm border-t border-parchment/8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <h2 className="font-heading text-2xl italic text-parchment mb-2">
                  The Human Thread
                </h2>
                <p className="text-sm text-parchment-dim/60 max-w-md">
                  {eras.length} eras &middot; {totalEvents} events &middot; 7
                  million years of human history, told through the moments that
                  changed everything.
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-xs text-parchment-dim/40 font-mono">
                  All dates factually verified. All sources are real academic
                  publications.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-parchment/6">
              <p className="text-sm text-parchment-dim/60">
                Built by <span className="text-parchment font-medium">Abiskar</span> with{" "}
                <span className="text-red-400">&#10084;</span>
              </p>
              <p className="text-xs text-parchment-dim/30 font-mono">
                &copy; {new Date().getFullYear()} thehumanthread. All rights reserved.
              </p>
            </div>
          </div>
        </footer>

        <BackToTop />
      </main>
    </EventFocusProvider>
  );
}
