/**
 * ERA_VISUALS — the single source of truth for era visual identity.
 *
 * 13 configs × ~8 fields replace the 5,500 lines of bespoke animation
 * code in V2. The weave shader, environment objects, particle system
 * and audio engine all read from here. Zero hardcoded colours anywhere
 * else in the codebase.
 */

export type EraObjectType =
  | "ember-cloud" // Deep Origins — glowing point cloud
  | "crystal-tree" // Neanderthals — branching structure
  | "campfire-ring" // Hunter-Gatherers — flickering light ring
  | "grid-plane" // Agricultural Rev — horizontal gridded plane
  | "stepped-pyramid" // Ancient Civs — tiered rings
  | "column-grove" // Classical World — column array
  | "gothic-arch" // Medieval Era — pointed arch wireframe
  | "compass-rose" // Early Modern — radiating compass lines
  | "gear-train" // Revolutions — interlocking gears
  | "trench-wire" // World at War — jagged zigzag lines
  | "orbit-ring" // Cold War/Space — elliptical orbits
  | "circuit-web" // Digital Age — connected node network
  | "data-constellation"; // Present Day — scattered fading nodes

export type ParticleMotion =
  | "drift"
  | "swirl"
  | "rise"
  | "fall"
  | "orbit"
  | "flicker";

export interface EraVisualConfig {
  weave: {
    color: string; // hex → uEraColor
    density: number; // 0.3–1.0, weave tightness
    tension: number; // 0.0–1.0, fibre tautness
    fibreThickness: number; // 0.3–1.0
    glowIntensity: number; // 0.0–2.0
  };
  environment: {
    objectType: EraObjectType;
    scale: number;
    rotationSpeed: number; // rad per frame-ish factor
    opacity: number;
  };
  particles: {
    count: number;
    motion: ParticleMotion;
    speed: number;
  };
  audio: {
    synthType: "sine" | "triangle" | "sawtooth" | "square";
    note: string;
    volume: number; // dB
  };
}

export const ERA_VISUALS: Record<string, EraVisualConfig> = {
  "era-01": {
    weave: { color: "#b8864f", density: 0.35, tension: 0.2, fibreThickness: 0.3, glowIntensity: 0.3 },
    environment: { objectType: "ember-cloud", scale: 1.0, rotationSpeed: 0.05, opacity: 0.4 },
    particles: { count: 30, motion: "drift", speed: 0.2 },
    audio: { synthType: "sine", note: "A1", volume: -24 },
  },
  "era-02": {
    weave: { color: "#a87a4a", density: 0.4, tension: 0.3, fibreThickness: 0.35, glowIntensity: 0.35 },
    environment: { objectType: "crystal-tree", scale: 0.9, rotationSpeed: 0.08, opacity: 0.5 },
    particles: { count: 35, motion: "drift", speed: 0.25 },
    audio: { synthType: "sine", note: "C2", volume: -26 },
  },
  "era-03": {
    weave: { color: "#9a7040", density: 0.45, tension: 0.35, fibreThickness: 0.4, glowIntensity: 0.4 },
    environment: { objectType: "campfire-ring", scale: 1.2, rotationSpeed: 0.12, opacity: 0.5 },
    particles: { count: 40, motion: "swirl", speed: 0.3 },
    audio: { synthType: "triangle", note: "D2", volume: -22 },
  },
  "era-04": {
    weave: { color: "#6b7a4b", density: 0.55, tension: 0.45, fibreThickness: 0.45, glowIntensity: 0.45 },
    environment: { objectType: "grid-plane", scale: 1.4, rotationSpeed: 0.02, opacity: 0.45 },
    particles: { count: 50, motion: "fall", speed: 0.35 },
    audio: { synthType: "triangle", note: "E2", volume: -22 },
  },
  "era-05": {
    weave: { color: "#b89030", density: 0.6, tension: 0.55, fibreThickness: 0.5, glowIntensity: 0.5 },
    environment: { objectType: "stepped-pyramid", scale: 1.1, rotationSpeed: 0.06, opacity: 0.55 },
    particles: { count: 60, motion: "rise", speed: 0.4 },
    audio: { synthType: "triangle", note: "G2", volume: -20 },
  },
  "era-06": {
    weave: { color: "#8878b0", density: 0.65, tension: 0.6, fibreThickness: 0.5, glowIntensity: 0.55 },
    environment: { objectType: "column-grove", scale: 1.0, rotationSpeed: 0.04, opacity: 0.55 },
    particles: { count: 60, motion: "orbit", speed: 0.4 },
    audio: { synthType: "triangle", note: "A2", volume: -20 },
  },
  "era-07": {
    weave: { color: "#6b5d4b", density: 0.55, tension: 0.5, fibreThickness: 0.55, glowIntensity: 0.5 },
    environment: { objectType: "gothic-arch", scale: 1.15, rotationSpeed: 0.03, opacity: 0.5 },
    particles: { count: 55, motion: "swirl", speed: 0.28 },
    audio: { synthType: "sine", note: "F2", volume: -22 },
  },
  "era-08": {
    weave: { color: "#8a5068", density: 0.6, tension: 0.55, fibreThickness: 0.55, glowIntensity: 0.55 },
    environment: { objectType: "compass-rose", scale: 1.05, rotationSpeed: 0.1, opacity: 0.55 },
    particles: { count: 70, motion: "rise", speed: 0.5 },
    audio: { synthType: "triangle", note: "B2", volume: -20 },
  },
  "era-09": {
    weave: { color: "#b04a3a", density: 0.7, tension: 0.75, fibreThickness: 0.6, glowIntensity: 0.65 },
    environment: { objectType: "gear-train", scale: 1.1, rotationSpeed: 0.25, opacity: 0.6 },
    particles: { count: 90, motion: "rise", speed: 0.8 },
    audio: { synthType: "sawtooth", note: "C3", volume: -22 },
  },
  "era-10": {
    weave: { color: "#5d7040", density: 0.65, tension: 0.8, fibreThickness: 0.65, glowIntensity: 0.7 },
    environment: { objectType: "trench-wire", scale: 1.3, rotationSpeed: 0.15, opacity: 0.6 },
    particles: { count: 100, motion: "fall", speed: 0.9 },
    audio: { synthType: "sawtooth", note: "D3", volume: -24 },
  },
  "era-11": {
    weave: { color: "#4a8898", density: 0.75, tension: 0.7, fibreThickness: 0.6, glowIntensity: 0.7 },
    environment: { objectType: "orbit-ring", scale: 1.2, rotationSpeed: 0.3, opacity: 0.65 },
    particles: { count: 90, motion: "orbit", speed: 1.1 },
    audio: { synthType: "square", note: "E3", volume: -26 },
  },
  "era-12": {
    weave: { color: "#3a70b8", density: 0.85, tension: 0.75, fibreThickness: 0.55, glowIntensity: 0.75 },
    environment: { objectType: "circuit-web", scale: 1.15, rotationSpeed: 0.18, opacity: 0.65 },
    particles: { count: 120, motion: "orbit", speed: 1.3 },
    audio: { synthType: "square", note: "G3", volume: -26 },
  },
  "era-13": {
    weave: { color: "#7a4ab0", density: 0.8, tension: 0.65, fibreThickness: 0.5, glowIntensity: 0.85 },
    environment: { objectType: "data-constellation", scale: 1.25, rotationSpeed: 0.1, opacity: 0.7 },
    particles: { count: 140, motion: "flicker", speed: 1.5 },
    audio: { synthType: "sine", note: "A3", volume: -24 },
  },
};

/** Hero and finale borrow the nearest era's palette. */
export const HERO_VISUAL: EraVisualConfig = {
  ...ERA_VISUALS["era-01"],
  weave: { ...ERA_VISUALS["era-01"].weave, density: 0.3, glowIntensity: 0.4 },
  particles: { count: 24, motion: "drift", speed: 0.15 },
  environment: { ...ERA_VISUALS["era-01"].environment, opacity: 0.25 },
  audio: { synthType: "sine", note: "A1", volume: -28 },
};

export const FINALE_VISUAL: EraVisualConfig = {
  ...ERA_VISUALS["era-13"],
  weave: { ...ERA_VISUALS["era-13"].weave, glowIntensity: 1.2 },
  audio: { synthType: "sine", note: "A4", volume: -22 },
};

export function visualFor(sectionId: string): EraVisualConfig {
  if (sectionId === "hero") return HERO_VISUAL;
  if (sectionId === "finale") return FINALE_VISUAL;
  return ERA_VISUALS[sectionId] ?? HERO_VISUAL;
}
