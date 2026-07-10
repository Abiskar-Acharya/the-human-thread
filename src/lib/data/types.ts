// ============================================================================
// The Human Thread — shared data types
// ============================================================================

export interface EventFact {
  text: string;
}

export type AnimationType =
  | "fire"
  | "wheel"
  | "cuneiform"
  | "forge"
  | "medical"
  | "printing-press"
  | "compass"
  | "telescope"
  | "dna"
  | "flight"
  | "atom"
  | "circuit"
  | "rocket"
  | "stone-tools"
  | "migration"
  | "agriculture"
  | "architecture"
  | "trade"
  | "war"
  | "industry"
  | "network"
  | "ai"
  | "enlightenment"
  | "gears"
  | "eruption"
  // Bespoke Era 1 & 2 archetypes (hand-built SVG line-art)
  | "skull-assembly"
  | "footprint-trail"
  | "rising-skeleton"
  | "knapping"
  | "phylogeny-branch"
  | "walking-stride"
  | "migration-map"
  | "hand-axe"
  | "engraving"
  | "cave-passage"
  | "sediment-reveal"
  | "tideline"
  | "ring-structure"
  | "ochre-mixing"
  | "ornament"
  | "mourning"
  | "crosshatch"
  | "ghost-dna"
  | "hybrid-convergence"
  | "burial-seal";

export interface Model3D {
  path: string;
  name: string;
  scale?: number;
  position?: [number, number, number];
  credit: string;
  creditUrl?: string;
}

export interface HistoricalEvent {
  date: string;
  title: string;
  brief: string;
  detail: string;
  facts: [string, string, string];
  source: string;
  connections?: Array<{
    targetEraId: number;
    targetEventIndex: number;
    label: string;
  }>;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  animation?: AnimationType;
  // Optional Lottie animation JSON under /src/animations/eraNN-slug.json.
  // When present it renders in the card hero; otherwise the derived motion
  // archetype (ContextualAnimation) plays.
  animationPath?: string;
  model3d?: Model3D;
}

export interface EraStat {
  label: string;
  value: string;
}

export interface Era {
  id: number;
  name: string;
  number: string;
  color: string;
  accent: string;
  period: string;
  tagline: string;
  narrative: string;
  stats: [EraStat, EraStat, EraStat];
  events: HistoricalEvent[];
}
