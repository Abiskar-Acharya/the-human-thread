"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { eras } from "@/data/eras";
import { openEraIntro, useThread } from "@/lib/thread-store";
import ThreadToc, { EraPicker } from "./ThreadToc";
import ThreadStream from "./ThreadStream";
import ReaderPane from "./ReaderPane";
import TimeRuler from "./TimeRuler";

/**
 * Three panes at ≥1280px: era table of contents (left, sticky), the card
 * stream (centre, owns the page scroll), the reading pane (right, sticky).
 * Below that the TOC folds into a top era bar and the reader becomes a
 * drawer (≥768px) or a bottom sheet.
 */
export default function ThreadShell() {
  const paneOpen = useThread((s) => s.paneOpen);
  const activeEra = useThread((s) => s.active.eraId);
  const accent = eras.find((e) => e.id === activeEra)?.accent;
  const shellRef = useRef<HTMLDivElement>(null);
  const [inThread, setInThread] = useState(false);

  // Wide screens start with the pane open on the era's introduction.
  useEffect(() => {
    if (window.matchMedia("(min-width: 1280px)").matches) openEraIntro();
  }, []);

  // The ruler shows once the thread is on screen (not over the hero).
  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInThread(e.isIntersecting), {
      rootMargin: "0px 0px -60% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div
        ref={shellRef}
        className="shell"
        data-pane={paneOpen ? "open" : "closed"}
        style={{ "--event-accent": accent } as CSSProperties}
      >
        <div className="shell-left">
          <ThreadToc eras={eras} />
        </div>
        <div className="shell-bar">
          <EraPicker eras={eras} activeEra={activeEra} />
        </div>
        <main className="shell-center" id="thread">
          <ThreadStream eras={eras} />
        </main>
        <div className="shell-right">
          <ReaderPane eras={eras} />
        </div>
      </div>
      <div className="shell-ruler" data-visible={inThread}>
        <TimeRuler eras={eras} />
      </div>
    </>
  );
}
