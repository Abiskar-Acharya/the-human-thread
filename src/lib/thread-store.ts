// Shared state for the thread experience, outside React so that scroll-driven
// updates only re-render the components that subscribe to them (the TOC row
// highlight, mobile bar, and crown scrubber), never the entire card stream.
import { useSyncExternalStore } from "react";
import type { EventRef } from "./connections";
import { isHapticsEnabled, setHapticsEnabled, triggerHaptic } from "./haptics";

export type MobileLayout = "thread" | "deck" | "atlas";

interface ThreadState {
  /** The event at the reading line of the card stream. */
  active: EventRef;
  /** The event shown in the reading pane; null shows the active era's intro. */
  reading: EventRef | null;
  /** Whether the reading pane is expanded. */
  paneOpen: boolean;
  /** Active mobile exploration layout (< 1024px). */
  mobileLayout: MobileLayout;
  /** Whether the mobile search & discovery drawer is open. */
  searchOpen: boolean;
  /** Whether tactile haptic feedback is enabled. */
  hapticsEnabled: boolean;
  /** Breadcrumb history when jumping along cross-era connected threads. */
  trail: EventRef[];
}

const LAYOUT_KEY = "tht-mobile-layout";

let state: ThreadState = {
  active: { eraId: 1, index: 0 },
  reading: null,
  paneOpen: false,
  mobileLayout: "thread",
  searchOpen: false,
  hapticsEnabled: true,
  trail: [],
};

const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export const sameRef = (a: EventRef | null, b: EventRef | null) =>
  !!a && !!b && a.eraId === b.eraId && a.index === b.index;

/** Hydrate persisted mobile preferences on the client without SSR mismatch. */
export function hydrateMobilePrefs() {
  if (typeof window === "undefined") return;
  let nextLayout = state.mobileLayout;
  try {
    const saved = window.localStorage.getItem(LAYOUT_KEY);
    if (saved === "thread" || saved === "deck" || saved === "atlas") {
      nextLayout = saved;
    }
  } catch {
    // Ignore storage errors.
  }
  const nextHaptics = isHapticsEnabled();
  if (nextLayout !== state.mobileLayout || nextHaptics !== state.hapticsEnabled) {
    state = { ...state, mobileLayout: nextLayout, hapticsEnabled: nextHaptics };
    emit();
  }
}

export function setActive(ref: EventRef, options?: { haptic?: boolean }) {
  if (sameRef(state.active, ref)) return;
  const eraChanged = state.active.eraId !== ref.eraId;
  state = { ...state, active: ref };
  if (options?.haptic) {
    triggerHaptic(eraChanged ? "era" : "tick");
  }
  emit();
}

export function openReading(ref: EventRef, options?: { fromConnection?: boolean }) {
  if (sameRef(state.reading, ref) && state.paneOpen) return;
  const trail =
    options?.fromConnection && state.reading
      ? [...state.trail.slice(-5), state.reading]
      : options?.fromConnection
        ? state.trail
        : [];
  const wasClosed = !state.paneOpen;
  state = { ...state, reading: ref, paneOpen: true, trail };
  triggerHaptic(options?.fromConnection ? "pulse" : wasClosed ? "sheet" : "tap");
  emit();
}

export function popReadingTrail() {
  if (state.trail.length === 0) return;
  const prev = state.trail[state.trail.length - 1];
  state = {
    ...state,
    reading: prev,
    paneOpen: true,
    trail: state.trail.slice(0, -1),
  };
  triggerHaptic("tap");
  emit();
}

/** Pane open on the active era's introduction (no event selected). */
export function openEraIntro() {
  state = { ...state, reading: null, paneOpen: true, trail: [] };
  triggerHaptic("sheet");
  emit();
}

export function closePane() {
  if (!state.paneOpen) return;
  state = { ...state, paneOpen: false, trail: [] };
  triggerHaptic("tap");
  emit();
}

export function setMobileLayout(layout: MobileLayout) {
  if (state.mobileLayout === layout) return;
  state = { ...state, mobileLayout: layout };
  try {
    window.localStorage.setItem(LAYOUT_KEY, layout);
  } catch {
    // Ignore storage errors.
  }
  triggerHaptic("snap");
  emit();
}

export function setSearchOpen(open: boolean) {
  if (state.searchOpen === open) return;
  state = { ...state, searchOpen: open };
  triggerHaptic(open ? "sheet" : "tap");
  emit();
}

export function toggleHaptics() {
  const next = !state.hapticsEnabled;
  setHapticsEnabled(next);
  state = { ...state, hapticsEnabled: next };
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

export const eventDomId = ({ eraId, index }: EventRef) => `ev-${eraId}-${index}`;

/** Scrolls the active mobile or desktop view smoothly to a specific event. */
export function jumpToEvent(ref: EventRef, behavior: ScrollBehavior = "smooth") {
  setActive(ref);

  // In mobile Deck mode, the deck container listens to active changes or exposes data-deck-item.
  const deckEl = document.getElementById(`deck-${ref.eraId}-${ref.index}`);
  if (deckEl && deckEl.offsetParent !== null) {
    deckEl.scrollIntoView({ behavior, block: "start" });
    return;
  }

  const go = () => {
    const el = document.getElementById(eventDomId(ref));
    if (!el) return false;
    const isMobile = window.innerWidth < 1024;
    const offset = isMobile ? 148 : window.innerHeight * 0.22;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior });
    return true;
  };
  if (go()) return;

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
