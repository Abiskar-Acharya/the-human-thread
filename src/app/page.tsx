import { eras } from "@/data/eras";
import Hero from "@/components/Hero";
import ThreadShell from "@/components/thread/ThreadShell";

export default function Home() {
  const totalEvents = eras.reduce((sum, era) => sum + era.events.length, 0);

  return (
    <div id="top" className="relative">
      <Hero />

      <ThreadShell />

      <footer className="site-footer">
        <h2 className="font-heading text-2xl italic text-parchment mb-2">The Human Thread</h2>
        <p className="site-footer-meta">
          {eras.length} eras · {totalEvents} events · seven million years of human history. Built by Abiskar.
        </p>
      </footer>
    </div>
  );
}
