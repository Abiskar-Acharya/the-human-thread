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
  | "eruption";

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
