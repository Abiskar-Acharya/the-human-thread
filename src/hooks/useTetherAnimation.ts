"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The six states of a tether's life. Transitions are guarded so a tether can
 * never jump illegally (e.g. dormant → highlighted): it must always pass
 * through casting → connected first.
 */
export type TetherState =
  | "dormant" // card not in viewport — tether hidden
  | "casting" // card entering — tether drawing in
  | "connected" // card at rest in viewport
  | "tensioning" // scroll velocity high — tether stretching
  | "highlighted" // card expanded or hovered — tether glowing
  | "retracting"; // card leaving — tether dissolving

const CASTING_MS = 800;
const RETRACTING_MS = 500;

interface TetherInputs {
  inView: boolean;
  isExpanded: boolean;
  isHovered: boolean;
  /** True while smoothed scroll speed is above the tension threshold. The
   *  caller computes this and only re-renders on threshold crossings, so this
   *  hook never runs per scroll frame. */
  highVelocity: boolean;
}

/**
 * Derives the current tether state from card/scroll inputs with guarded,
 * timed transitions. Only `tensioning` is velocity-reactive per-frame; every
 * other transition is event-driven.
 */
export function useTetherAnimation({
  inView,
  isExpanded,
  isHovered,
  highVelocity,
}: TetherInputs): TetherState {
  const [state, setState] = useState<TetherState>("dormant");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stateRef = useRef<TetherState>("dormant");
  stateRef.current = state;

  // Enter / leave viewport drives the casting & retracting lifecycle.
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    const cur = stateRef.current;

    if (inView) {
      if (cur === "dormant" || cur === "retracting") {
        setState("casting");
        timer.current = setTimeout(() => setState("connected"), CASTING_MS);
      }
    } else {
      if (cur !== "dormant" && cur !== "retracting") {
        setState("retracting");
        timer.current = setTimeout(() => setState("dormant"), RETRACTING_MS);
      }
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [inView]);

  // Highlight (expand/hover) overrides connected/tensioning while in view.
  useEffect(() => {
    const cur = stateRef.current;
    const settled = cur === "connected" || cur === "tensioning" || cur === "highlighted";
    if (!inView || !settled) return;
    if (isExpanded || isHovered) {
      setState("highlighted");
    } else if (cur === "highlighted") {
      setState("connected");
    }
  }, [isExpanded, isHovered, inView]);

  // Tensioning toggles on the smoothed-velocity threshold crossing — and only
  // when the card is otherwise resting (never overrides a highlight/cast/retract).
  useEffect(() => {
    const cur = stateRef.current;
    if (isExpanded || isHovered) return;
    if (cur === "connected" && highVelocity) {
      setState("tensioning");
    } else if (cur === "tensioning" && !highVelocity) {
      setState("connected");
    }
  }, [highVelocity, isExpanded, isHovered]);

  return state;
}

/** Per-state visual vocabulary: stroke weight, opacity, curve tightness. */
export interface TetherVisual {
  strokeWidth: number;
  opacity: number;
  /** 0 = loose (~60° from spine), 1 = tight (~15°). Drives control-point pull. */
  tightness: number;
  glow: boolean;
}

export function tetherVisual(state: TetherState): TetherVisual {
  switch (state) {
    case "dormant":
      return { strokeWidth: 0, opacity: 0, tightness: 0, glow: false };
    case "casting":
      return { strokeWidth: 0.5, opacity: 0.15, tightness: 0.1, glow: false };
    case "connected":
      return { strokeWidth: 1.0, opacity: 0.18, tightness: 0.15, glow: false };
    case "tensioning":
      return { strokeWidth: 0.8, opacity: 0.25, tightness: 0.3, glow: false };
    case "highlighted":
      return { strokeWidth: 1.5, opacity: 0.45, tightness: 0.85, glow: true };
    case "retracting":
      return { strokeWidth: 0.3, opacity: 0.08, tightness: 0.05, glow: false };
  }
}
