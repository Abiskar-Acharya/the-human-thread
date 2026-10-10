"use client";

import { useMemo, useRef } from "react";
import { useScrollRaf } from "@/lib/scroll";
import {
  activeNodesAt,
  nodeUvY,
  MAX_ACTIVE_NODES,
  NODE_WINDOW,
  type EventNode,
} from "@/lib/nodes";
import { eras } from "@/lib/data/eras";
import { useUIStore } from "@/lib/store";

/**
 * The accessible interaction layer for the knots. The VISIBLE knot is
 * painted by the weave shader; these are a pool of 12 real <button>
 * elements repositioned each frame over the active knots — keyboard
 * focusable, screen-reader labelled, with a quiet mono title beneath.
 */
export default function EventNodes() {
  const selectEvent = useUIStore((s) => s.selectEvent);
  const poolRef = useRef<(HTMLButtonElement | null)[]>([]);
  const boundNodes = useRef<(EventNode | null)[]>(new Array(MAX_ACTIVE_NODES).fill(null));

  const slots = useMemo(() => Array.from({ length: MAX_ACTIVE_NODES }, (_, i) => i), []);

  useScrollRaf((p) => {
    const nodes = activeNodesAt(p);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    for (let i = 0; i < MAX_ACTIVE_NODES; i++) {
      const btn = poolRef.current[i];
      if (!btn) continue;
      const n = nodes[i];
      boundNodes.current[i] = n ?? null;

      if (!n) {
        btn.style.opacity = "0";
        btn.style.visibility = "hidden";
        btn.style.pointerEvents = "none";
        continue;
      }

      const t = Math.abs(n.p - p) / NODE_WINDOW;
      const activity = Math.max(0, 1 - t * t);
      const x = n.uvX * vw;
      const y = (1 - nodeUvY(n, p)) * vh;

      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      btn.style.opacity = activity.toFixed(3);
      btn.style.visibility = activity > 0.02 ? "visible" : "hidden";
      btn.style.pointerEvents = activity > 0.25 ? "auto" : "none";
      btn.style.setProperty("--knot-accent", n.accent);

      const label = btn.firstElementChild as HTMLElement | null;
      if (label && label.dataset.nodeId !== n.id) {
        label.dataset.nodeId = n.id;
        label.textContent = n.event.title;
        btn.setAttribute(
          "aria-label",
          `${n.event.title} — ${n.event.date}. Open event details.`
        );
      }
      if (label) label.style.opacity = activity > 0.72 ? "0.85" : "0";
    }
  });

  const open = (i: number) => {
    const n = boundNodes.current[i];
    if (!n) return;
    const era = eras.find((e) => e.id === n.eraId);
    if (era) selectEvent({ event: n.event, eraId: n.eraId });
  };

  return (
    <div className="fixed inset-0 z-10 pointer-events-none" style={{ top: 0, left: 0 }}>
      {slots.map((i) => (
        <button
          key={i}
          ref={(el) => {
            poolRef.current[i] = el;
          }}
          className="knot-btn"
          style={{ left: 0, top: 0 }}
          onClick={() => open(i)}
        >
          <span className="knot-label" aria-hidden />
        </button>
      ))}
    </div>
  );
}
