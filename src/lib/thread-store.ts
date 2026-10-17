// Shared state for the three-pane thread, outside React so that scroll-driven
// updates only re-render the components that subscribe to them (the TOC row
// highlight and the ruler), never the card stream.
import { useSyncExternalStore } from "react";
import type { EventRef } from "./connections";

interface ThreadState {
  /** The event at the reading line of the card stream. */
  active: EventRef;
  /** The event shown in the reading pane; null shows the active era's intro. */
  reading: EventRef | null;
  /** Whether the reading pane is expanded. */
  paneOpen: boolean;
}

let state: ThreadState = { active: { eraId: 1, index: 0 }, reading: null, paneOpen: false };
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export const sameRef = (a: EventRef | null, b: EventRef | null) =>
  !!a && !!b && a.eraId === b.eraId && a.index === b.index;

export function setActive(ref: EventRef) {
  if (sameRef(state.active, ref)) return;
  state = { ...state, active: ref };
  emit();
}

export function openReading(ref: EventRef) {
  if (sameRef(state.reading, ref) && state.paneOpen) return;
  state = { ...state, reading: ref, paneOpen: true };
  emit();
}

/** Pane open on the active era's introduction (no event selected). */
export function openEraIntro() {
  state = { ...state, reading: null, paneOpen: true };
  emit();
}

export function closePane() {
  if (!state.paneOpen) return;
  state = { ...state, paneOpen: false };
  emit();
}

export const getThreadState = () => state;

export function useThread<T>(select: (s: ThreadState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => select(state),
    () => select(state)
  );
}

// ── Scroll activity ──────────────────────────────────────────────────────
// Card animations pause while the page is moving (repainting a dozen live
// visuals every frame is what made scrolling heavy) and resume shortly after
// it settles.
let scrolling = false;
const scrollListeners = new Set<() => void>();
let settleTimer: ReturnType<typeof setTimeout> | undefined;

function onScroll() {
  if (!scrolling) {
    scrolling = true;
    scrollListeners.forEach((l) => l());
  }
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    scrolling = false;
    scrollListeners.forEach((l) => l());
  }, 160);
}

function subscribeScrolling(l: () => void) {
  if (scrollListeners.size === 0) window.addEventListener("scroll", onScroll, { passive: true });
  scrollListeners.add(l);
  return () => {
    scrollListeners.delete(l);
    if (scrollListeners.size === 0) window.removeEventListener("scroll", onScroll);
  };
}

export function useScrolling(): boolean {
  return useSyncExternalStore(subscribeScrolling, () => scrolling, () => false);
}

export const eventDomId = ({ eraId, index }: EventRef) => `ev-${eraId}-${index}`;

/** Scrolls the card stream to an event (native scroll, no smoothing layer). */
export function jumpToEvent(ref: EventRef, behavior: ScrollBehavior = "smooth") {
  const go = () => {
    const el = document.getElementById(eventDomId(ref));
    if (!el) return false;
    const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.22;
    window.scrollTo({ top, behavior });
    return true;
  };
  if (go()) return;
  // Far-away eras render as height placeholders; land on the era first,
  // let its cards mount, then settle on the card.
  const era = document.getElementById(`era-${ref.eraId}`);
  if (!era) return;
  window.scrollTo({ top: era.getBoundingClientRect().top + window.scrollY, behavior: "auto" });
  let tries = 0;
  const retry = () => {
    if (go() || ++tries > 20) return;
    requestAnimationFrame(retry);
  };
  requestAnimationFrame(retry);
}
