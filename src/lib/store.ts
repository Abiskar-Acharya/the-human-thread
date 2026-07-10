"use client";

import { create } from "zustand";
import type { HistoricalEvent } from "./data/types";

/**
 * Minimal UI state. Scroll never lives here — only user interactions
 * (selection, search, readiness) that legitimately re-render React.
 */
interface UIState {
  /** Canvas compiled + first frame rendered — loader can lift. */
  ready: boolean;
  setReady: (v: boolean) => void;

  /** The event opened in the reading panel (null = closed). */
  selectedEvent: { event: HistoricalEvent; eraId: number } | null;
  selectEvent: (e: { event: HistoricalEvent; eraId: number } | null) => void;

  /** Cmd+K search overlay. */
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;

  /** Generative audio on/off (requires user gesture to enable). */
  audioOn: boolean;
  setAudioOn: (v: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  ready: false,
  setReady: (v) => set({ ready: v }),
  selectedEvent: null,
  selectEvent: (e) => set({ selectedEvent: e }),
  searchOpen: false,
  setSearchOpen: (v) => set({ searchOpen: v }),
  audioOn: false,
  setAudioOn: (v) => set({ audioOn: v }),
}));
