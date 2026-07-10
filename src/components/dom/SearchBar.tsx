"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useUIStore } from "@/lib/store";
import { EVENT_NODES } from "@/lib/nodes";
import { scrollToProgress } from "@/lib/scroll";
import { eras } from "@/lib/data/eras";

/**
 * Cmd+K search across the 130 featured events. Selecting a result
 * scrolls the runway to that knot's position and opens its panel.
 */
export default function SearchBar() {
  const open = useUIStore((s) => s.searchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const selectEvent = useUIStore((s) => s.selectEvent);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUIStore.getState().searchOpen);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return EVENT_NODES.filter(
      (n) =>
        n.event.title.toLowerCase().includes(q) ||
        n.event.brief.toLowerCase().includes(q) ||
        n.event.detail.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  const go = (nodeId: string) => {
    const node = EVENT_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    setOpen(false);
    scrollToProgress(node.p);
    // Open the panel once the scroll has mostly landed
    setTimeout(() => selectEvent({ event: node.event, eraId: node.eraId }), 1400);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: "rgb(0 0 0 / 0.6)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search events"
            className="fixed z-50 left-1/2 top-[16vh] -translate-x-1/2 w-[min(560px,92vw)] rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(160deg, #14141e, #0d0d15)",
              border: "1px solid rgba(184,134,79,0.25)",
              boxShadow: "0 30px 90px rgba(0,0,0,0.6)",
            }}
            initial={{ opacity: 0, y: -14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search seven million years…"
              className="w-full bg-transparent px-5 py-4 text-parchment placeholder:text-parchment-dim/50 outline-none border-b border-white/8 text-[15px]"
            />
            {results.length > 0 && (
              <ul className="max-h-[46vh] overflow-y-auto py-2">
                {results.map((n) => {
                  const era = eras.find((e) => e.id === n.eraId);
                  return (
                    <li key={n.id}>
                      <button
                        onClick={() => go(n.id)}
                        className="w-full text-left px-5 py-2.5 hover:bg-white/[0.04] transition-colors flex items-baseline gap-3"
                      >
                        <span
                          className="font-mono text-[9px] tracking-wider shrink-0"
                          style={{ color: n.accent }}
                        >
                          {era?.number}
                        </span>
                        <span className="text-sm text-parchment/90">{n.event.title}</span>
                        <span className="font-mono text-[10px] text-parchment-dim/60 ml-auto shrink-0">
                          {n.event.date}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {query.length >= 2 && results.length === 0 && (
              <p className="px-5 py-4 text-sm text-parchment-dim/60">
                Nothing in the weave matches &ldquo;{query}&rdquo;.
              </p>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
