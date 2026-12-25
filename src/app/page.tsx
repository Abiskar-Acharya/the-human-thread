import { curatedEras, TOTAL_CURATED_EVENTS } from "@/lib/curated-eras";
import Hero from "@/components/Hero";
import CinematicWalk from "@/components/cinema/CinematicWalk";
import ThreadShell from "@/components/thread/ThreadShell";

export default function Home() {
  return (
    <div id="top" className="relative">
      <Hero />

      <CinematicWalk />

      <ThreadShell />

      <footer className="site-footer">
        <h2 className="font-heading text-2xl italic text-parchment mb-2">The Human Thread</h2>
        <p className="site-footer-meta">
          {curatedEras.length} eras · {TOTAL_CURATED_EVENTS} defining moments · seven million years of human history.
        </p>
      </footer>
    </div>
  );
}
