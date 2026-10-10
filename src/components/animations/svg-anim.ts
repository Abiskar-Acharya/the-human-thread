// Shared vocabulary for the bespoke SVG line-art animations (Era 1 & 2).
// Every color is derived from the era accent via hsla so scenes stay on-brand
// and read on the always-dark #06060b animation frame. Keeping the tokens and
// easing in one place is what makes the 20 animations feel like one hand.
import { hexToHSL } from "./color";

export interface AccentTokens {
  hue: number;
  sat: number;
  /** Bright primary stroke — survives the dark frame. */
  stroke: (a?: number) => string;
  /** Dim secondary stroke for scaffolding / background geometry. */
  strokeDim: (a?: number) => string;
  /** Warm luminous accent for reveals, sparks, glows. */
  glow: (a?: number) => string;
  /** Mid-lightness fill for solid shapes. */
  fill: (a?: number) => string;
  /** Desaturated warm "bone / ivory" tone for skeletal + shell subjects. */
  bone: (a?: number) => string;
}

export function accentTokens(accent: string): AccentTokens {
  const { h, s } = hexToHSL(accent);
  const sat = Math.max(38, Math.min(72, s));
  return {
    hue: h,
    sat,
    stroke: (a = 0.9) => `hsla(${h}, ${sat}%, 72%, ${a})`,
    strokeDim: (a = 0.4) => `hsla(${h}, ${sat}%, 58%, ${a})`,
    glow: (a = 1) => `hsla(${h}, 90%, 66%, ${a})`,
    fill: (a = 0.5) => `hsla(${h}, ${sat}%, 50%, ${a})`,
    bone: (a = 1) => `hsla(${h}, 24%, 84%, ${a})`,
  };
}

// One shared motion law: slow, weighty, no overshoot. Geological pacing.
export const EASE = [0.4, 0, 0.2, 1] as const;
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Standard SVG canvas for every card hero (matches the h-48 frame aspect).
export const VB = { w: 320, h: 200 } as const;
