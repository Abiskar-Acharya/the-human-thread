// Tactile haptic feedback engine for mobile touch exploration.
// Uses the Web Vibration API on Android/Chromium and the native iOS Safari
// Taptic switch-control fallback on iOS 17.4+, with smart throttling so rapid
// timeline scrubbing feels like a crisp mechanical watch crown rather than buzz.

export type HapticPattern = "tick" | "detent" | "era" | "tap" | "sheet" | "pulse" | "snap";

const PATTERNS: Record<HapticPattern, number | number[]> = {
  tick: 6,
  detent: 10,
  tap: 8,
  snap: 12,
  pulse: [10, 20, 12],
  sheet: [9, 18, 8],
  era: [14, 28, 18],
};

const MIN_INTERVAL_MS: Record<HapticPattern, number> = {
  tick: 28,
  detent: 42,
  tap: 35,
  snap: 50,
  pulse: 90,
  sheet: 120,
  era: 140,
};

const STORAGE_KEY = "tht-haptics";

let enabled = true;
let initialized = false;
const lastFired: Partial<Record<HapticPattern, number>> = {};
let iosSwitchLabel: HTMLLabelElement | null = null;
let iosSwitchInput: HTMLInputElement | null = null;

function initOnce() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "off") enabled = false;
  } catch {
    // Ignore storage errors in private browsing.
  }
}

function isReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ensureIosSwitch(): HTMLLabelElement | null {
  if (typeof document === "undefined") return null;
  if (iosSwitchLabel && document.body.contains(iosSwitchLabel)) return iosSwitchLabel;

  const label = document.createElement("label");
  label.setAttribute("aria-hidden", "true");
  label.style.cssText =
    "position:fixed;top:-120px;left:-120px;width:1px;height:1px;opacity:0.001;pointer-events:none;overflow:hidden;z-index:-1;";

  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("switch", "");
  input.tabIndex = -1;
  input.setAttribute("aria-hidden", "true");

  label.appendChild(input);
  document.body.appendChild(label);
  iosSwitchLabel = label;
  iosSwitchInput = input;
  return label;
}

function fireIosTaptic() {
  try {
    const label = ensureIosSwitch();
    if (!label || !iosSwitchInput) return;
    // Triggering the associated label on a `switch` checkbox invokes iOS Taptic Engine
    // when called within or right alongside a user touch interaction.
    label.click();
  } catch {
    // Gracefully ignore on unsupported engines.
  }
}

export function isHapticsEnabled(): boolean {
  initOnce();
  return enabled;
}

export function setHapticsEnabled(next: boolean): void {
  initOnce();
  enabled = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    // Ignore storage errors.
  }
  if (next) triggerHaptic("tap", true);
}

/**
 * Fires a subtle tactile vibration / Taptic detent if haptics are enabled.
 * Safe to call anywhere (no-ops on SSR, desktop, or reduced-motion).
 */
export function triggerHaptic(pattern: HapticPattern = "tick", force = false): void {
  if (typeof window === "undefined") return;
  initOnce();
  if (!enabled && !force) return;
  if (isReducedMotion()) return;

  const now = performance.now();
  const prev = lastFired[pattern] ?? 0;
  if (now - prev < MIN_INTERVAL_MS[pattern]) return;
  lastFired[pattern] = now;

  // 1. Standard Web Vibration API (Android Chrome, Firefox, Samsung Internet, PWAs)
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      const ok = navigator.vibrate(PATTERNS[pattern]);
      if (ok) return;
    } catch {
      // Fall through to iOS Taptic switch fallback.
    }
  }

  // 2. iOS Safari Taptic switch fallback on coarse-pointer touch devices
  const isTouch =
    typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
  if (isTouch) {
    fireIosTaptic();
    if (pattern === "era") {
      window.setTimeout(() => fireIosTaptic(), 55);
    }
  }
}
