"use client";

import { useRef } from "react";
import { useScrollRaf, scrollToProgress } from "@/lib/scroll";
import { sectionAt, SECTIONS } from "@/lib/journey";
import { ERA_VISUALS } from "@/lib/era-visuals";
import { useUIStore } from "@/lib/store";
import { enableAudio, disableAudio } from "@/lib/audio";

/**
 * Minimal top navigation: wordmark, 13 era numbers, audio + search.
 * Active-era highlighting is imperative (data-active attribute writes),
 * no re-renders while scrolling.
 */
export default function Navbar() {
  const audioOn = useUIStore((s) => s.audioOn);
  const setAudioOn = useUIStore((s) => s.setAudioOn);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const btnRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const lastActive = useRef("");

  useScrollRaf((p) => {
    const id = sectionAt(p).id;
    if (id === lastActive.current) return;
    for (const [sid, el] of btnRefs.current) {
      el.dataset.active = sid === id ? "true" : "false";
      el.style.color =
        sid === id ? ERA_VISUALS[sid]?.weave.color ?? "#e8e4dd" : "";
      el.style.opacity = sid === id ? "1" : "";
    }
    lastActive.current = id;
  });

  const toggleAudio = async () => {
    if (audioOn) {
      disableAudio();
      setAudioOn(false);
    } else {
      await enableAudio();
      setAudioOn(true);
    }
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-20 flex items-center justify-between px-5 md:px-8 h-14 pointer-events-none">
      <button
        onClick={() => scrollToProgress(0)}
        className="pointer-events-auto font-heading italic text-sm text-parchment/90 hover:text-parchment transition-colors"
      >
        The Human Thread
      </button>

      <div className="pointer-events-auto hidden lg:flex items-center gap-1">
        {SECTIONS.filter((s) => s.eraId != null).map((s) => (
          <button
            key={s.id}
            ref={(el) => {
              if (el) btnRefs.current.set(s.id, el);
              else btnRefs.current.delete(s.id);
            }}
            onClick={() => scrollToProgress(s.range[0] + 0.015)}
            className="font-mono text-[10px] tracking-wider px-1.5 py-1 text-parchment-dim/50 hover:text-parchment transition-colors data-[active=true]:font-semibold"
            aria-label={`Jump to era ${s.eraId}`}
          >
            {String(s.eraId).padStart(2, "0")}
          </button>
        ))}
      </div>

      <div className="pointer-events-auto flex items-center gap-3">
        <button
          onClick={() => setSearchOpen(true)}
          className="font-mono text-[10px] tracking-widest uppercase text-parchment-dim/70 hover:text-parchment transition-colors"
          aria-label="Search events (Cmd+K)"
        >
          ⌘K
        </button>
        <button
          onClick={toggleAudio}
          className="font-mono text-[10px] tracking-widest uppercase text-parchment-dim/70 hover:text-parchment transition-colors"
          aria-pressed={audioOn}
          aria-label={audioOn ? "Mute generative score" : "Enable generative score"}
        >
          {audioOn ? "SOUND ON" : "SOUND OFF"}
        </button>
      </div>
    </nav>
  );
}
