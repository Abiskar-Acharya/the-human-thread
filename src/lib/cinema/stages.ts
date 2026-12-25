// Stage presets and smooth interpolation helpers for the 13-era Cinematic Walk.
import type { GroundBiome } from "./textures";

export interface WalkerMorph {
  height: number; // Overall scale factor (~1.18m early -> 1.78m modern)
  stoop: number; // Forward spinal pitch in radians (~0.44 -> 0.0)
  shoulderWidth: number; // Relative clavicle width multiplier
  chestDepth: number; // Relative ribcage depth multiplier
  armLength: number; // Relative arm segment multiplier (longer in early hominins)
  headSize: number; // Relative cranium multiplier
  browRidge: number; // 0..1 prominence of supraorbital torus
  jaw: number; // 0..1 prognathism / jaw projection
  strideLength: number; // Stride length multiplier (~0.68 shuffling -> 1.10 confident)
  bodyHair: number; // 0..1 hair-coat density on torso/limbs
  skinColor: string; // Hex color (warm clay / terracotta -> museum parchment)
}

export interface WorldPalette {
  skyTop: string;
  skyHorizon: string;
  horizonGlow: string;
  sunColor: string;
  sunIntensity: number; // 0..1
  sunElevation: number; // radians above horizon
  sunAzimuth: number; // radians around world sky (+Z forward = -PI)
  starIntensity: number; // Strictly 0 for stages 2-10; >0 ONLY for 1, 11, 12, 13
  fogColor: string;
  fogDensity: number;
  keyColor: string; // Era accent light
  keyIntensity: number;
  rimColor: string;
  rimIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  groundColor: string;
  groundRoughness: number;
  groundBiome: GroundBiome;
  groundPoolColor: string;
  groundPoolIntensity: number;
  ridgeNearColor: string;
  ridgeFarColor: string;
}

export type AtmosphereKind =
  | "dust"
  | "embers"
  | "snow"
  | "chaff"
  | "mist"
  | "ash"
  | "lunar"
  | "rain";

export interface AtmospherePreset {
  color: string;
  size: number;
  opacity: number;
  driftX: number;
  driftY: number;
  driftZ: number;
  turbulence: number;
  kind: AtmosphereKind;
}

export interface CameraShotPreset {
  /** Horizontal angle around walker in path frame: 0 = behind (-fwd), +PI/2 = right, PI = front (+fwd). */
  azimuth: number;
  /** Horizontal distance in meters from walker. */
  distance: number;
  /** Camera height in meters above ground at walker. */
  height: number;
  /** Look-at target in the walker's path frame: [right, up, forward (+forward = ahead)]. */
  lookOffset: [number, number, number];
  fov: number;
  roll: number; // Dutch tilt in radians
  shake: number; // Handheld shake amplitude (decays to 0 by industrial era)
  shotName: string;
}

export interface StagePreset {
  eraId: number;
  number: string;
  name: string;
  figureLabel: string;
  yearRange: string;
  tagline: string;
  accent: string;
  morph: WalkerMorph;
  world: WorldPalette;
  atmosphere: AtmospherePreset;
  shot: CameraShotPreset;
}

export interface InterpolatedStage {
  progress: number;
  stageFloat: number;
  fromIndex: number;
  toIndex: number;
  localT: number;
  shotT: number;
  nearestIndex: number;
  boundaryPulse: number; // 0..1 peaking near stage boundaries for subtle DoF pulse
  accent: string;
  morph: WalkerMorph;
  world: WorldPalette;
  atmosphere: AtmospherePreset;
  shot: {
    azimuth: number;
    distance: number;
    height: number;
    lookOffset: [number, number, number];
    fov: number;
    roll: number;
    shake: number;
  };
}

export const STAGE_COUNT = 13;
export const STAGE_SPACING = 22;
export const PATH_Z_SPAN = (STAGE_COUNT - 1) * STAGE_SPACING; // 264 units
export const PATH_ARC_LENGTH = 272;

export const STAGES: StagePreset[] = [
  {
    eraId: 1,
    number: "01",
    name: "Deep Origins",
    figureLabel: "Australopithecus → Early Homo",
    yearRange: "7M – 300K YA",
    tagline: "From the trees to the savanna, the long walk begins",
    accent: "#b8864f",
    morph: {
      height: 1.22,
      stoop: 0.42,
      shoulderWidth: 0.96,
      chestDepth: 1.06,
      armLength: 1.24,
      headSize: 0.85,
      browRidge: 1.0,
      jaw: 1.0,
      strideLength: 0.68,
      bodyHair: 1.0,
      skinColor: "#9a7252",
    },
    world: {
      skyTop: "#050408",
      skyHorizon: "#2a170c",
      horizonGlow: "#e08a3c",
      sunColor: "#ffc478",
      sunIntensity: 0.95,
      sunElevation: 0.12,
      sunAzimuth: 2.35,
      starIntensity: 0.58,
      fogColor: "#0c0806",
      fogDensity: 0.02,
      keyColor: "#f7bc72",
      keyIntensity: 3.9,
      rimColor: "#ffe6bd",
      rimIntensity: 3.5,
      ambientColor: "#3d2b1d",
      ambientIntensity: 0.2,
      groundColor: "#38291c",
      groundRoughness: 0.68,
      groundBiome: "dirt",
      groundPoolColor: "#e8b474",
      groundPoolIntensity: 4.1,
      ridgeNearColor: "#0c0806",
      ridgeFarColor: "#1a110b",
    },
    atmosphere: {
      color: "#eab97c",
      size: 0.08,
      opacity: 0.34,
      driftX: 0.35,
      driftY: 0.08,
      driftZ: 0.18,
      turbulence: 0.45,
      kind: "dust",
    },
    shot: {
      azimuth: -0.82,
      distance: 3.6,
      height: 0.88,
      lookOffset: [-0.12, 0.62, 0.85],
      fov: 40,
      roll: 0,
      shake: 0.028,
      shotName: "Low-angle side tracking shot",
    },
  },
  {
    eraId: 2,
    number: "02",
    name: "Neanderthals & Early Humans",
    figureLabel: "Neanderthal",
    yearRange: "300K – 50K YA",
    tagline: "We were never the only humans on Earth",
    accent: "#a87a4a",
    morph: {
      height: 1.54,
      stoop: 0.2,
      shoulderWidth: 1.18,
      chestDepth: 1.24,
      armLength: 1.04,
      headSize: 1.08,
      browRidge: 0.88,
      jaw: 0.72,
      strideLength: 0.84,
      bodyHair: 0.48,
      skinColor: "#bc9879",
    },
    world: {
      skyTop: "#05070d",
      skyHorizon: "#241914",
      horizonGlow: "#cf7d42",
      sunColor: "#f2b06e",
      sunIntensity: 0.65,
      sunElevation: 0.11,
      sunAzimuth: 2.6,
      starIntensity: 0,
      fogColor: "#0a080a",
      fogDensity: 0.022,
      keyColor: "#f5aa62",
      keyIntensity: 3.9,
      rimColor: "#cfe2f5",
      rimIntensity: 3.4,
      ambientColor: "#363038",
      ambientIntensity: 0.2,
      groundColor: "#32353d",
      groundRoughness: 0.66,
      groundBiome: "stone",
      groundPoolColor: "#f2a055",
      groundPoolIntensity: 4.2,
      ridgeNearColor: "#0a090c",
      ridgeFarColor: "#171419",
    },
    atmosphere: {
      color: "#ffa459",
      size: 0.1,
      opacity: 0.44,
      driftX: 0.28,
      driftY: 0.72,
      driftZ: 0.22,
      turbulence: 0.65,
      kind: "embers",
    },
    shot: {
      azimuth: -0.54,
      distance: 4.1,
      height: 1.32,
      lookOffset: [-0.1, 0.72, 1.25],
      fov: 42,
      roll: 0,
      shake: 0.022,
      shotName: "Over-the-shoulder follow shot",
    },
  },
  {
    eraId: 3,
    number: "03",
    name: "Hunter-Gatherers",
    figureLabel: "Early Homo sapiens",
    yearRange: "50,000 – 10,000 BCE",
    tagline: "Art, language, and the colonization of every continent",
    accent: "#9a7040",
    morph: {
      height: 1.72,
      stoop: 0.08,
      shoulderWidth: 1.0,
      chestDepth: 1.0,
      armLength: 1.02,
      headSize: 1.03,
      browRidge: 0.38,
      jaw: 0.32,
      strideLength: 0.98,
      bodyHair: 0.14,
      skinColor: "#caa887",
    },
    world: {
      skyTop: "#06060b",
      skyHorizon: "#1e2430",
      horizonGlow: "#ba8b62",
      sunColor: "#edd2ab",
      sunIntensity: 0.55,
      sunElevation: 0.2,
      sunAzimuth: 1.9,
      starIntensity: 0,
      fogColor: "#090a0f",
      fogDensity: 0.021,
      keyColor: "#ebb476",
      keyIntensity: 3.8,
      rimColor: "#d9e6f7",
      rimIntensity: 3.6,
      ambientColor: "#383d48",
      ambientIntensity: 0.22,
      groundColor: "#36373f",
      groundRoughness: 0.68,
      groundBiome: "stone",
      groundPoolColor: "#e8ba86",
      groundPoolIntensity: 3.8,
      ridgeNearColor: "#0a0c10",
      ridgeFarColor: "#141820",
    },
    atmosphere: {
      color: "#e2e7ef",
      size: 0.085,
      opacity: 0.36,
      driftX: -0.5,
      driftY: -0.68,
      driftZ: 0.32,
      turbulence: 0.6,
      kind: "snow",
    },
    shot: {
      azimuth: 2.42,
      distance: 3.4,
      height: 1.44,
      lookOffset: [0.22, 1.22, -0.25],
      fov: 38,
      roll: 0,
      shake: 0.016,
      shotName: "Slow push-in on the face",
    },
  },
  {
    eraId: 4,
    number: "04",
    name: "Agricultural Revolution",
    figureLabel: "First Farmer",
    yearRange: "10,000 – 3,000 BCE",
    tagline: "The decision that changed everything — and not all for the better",
    accent: "#6b7a4b",
    morph: {
      height: 1.69,
      stoop: 0.1,
      shoulderWidth: 1.02,
      chestDepth: 1.02,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.24,
      jaw: 0.22,
      strideLength: 0.94,
      bodyHair: 0.06,
      skinColor: "#d1b495",
    },
    world: {
      skyTop: "#040806",
      skyHorizon: "#1f2614",
      horizonGlow: "#c8b662",
      sunColor: "#f7e296",
      sunIntensity: 0.82,
      sunElevation: 0.18,
      sunAzimuth: 2.4,
      starIntensity: 0,
      fogColor: "#080b06",
      fogDensity: 0.019,
      keyColor: "#d4e386",
      keyIntensity: 3.8,
      rimColor: "#fae8a8",
      rimIntensity: 3.4,
      ambientColor: "#313824",
      ambientIntensity: 0.22,
      groundColor: "#333a22",
      groundRoughness: 0.72,
      groundBiome: "grass",
      groundPoolColor: "#e0d080",
      groundPoolIntensity: 4.0,
      ridgeNearColor: "#0a0e07",
      ridgeFarColor: "#141c0e",
    },
    atmosphere: {
      color: "#e6d18a",
      size: 0.08,
      opacity: 0.32,
      driftX: 0.62,
      driftY: 0.14,
      driftZ: 0.15,
      turbulence: 0.5,
      kind: "chaff",
    },
    shot: {
      azimuth: -0.74,
      distance: 4.5,
      height: 2.15,
      lookOffset: [-0.12, 0.68, 1.05],
      fov: 42,
      roll: 0,
      shake: 0.014,
      shotName: "Crane up over terraced fields",
    },
  },
  {
    eraId: 5,
    number: "05",
    name: "Ancient Civilizations",
    figureLabel: "Scribe & Priest",
    yearRange: "3,000 – 800 BCE",
    tagline: "Writing, law, and the birth of empires",
    accent: "#b89030",
    morph: {
      height: 1.72,
      stoop: 0.05,
      shoulderWidth: 1.0,
      chestDepth: 0.98,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.16,
      jaw: 0.16,
      strideLength: 0.98,
      bodyHair: 0.02,
      skinColor: "#d4b696",
    },
    world: {
      skyTop: "#080604",
      skyHorizon: "#2e210e",
      horizonGlow: "#e0ad48",
      sunColor: "#ffdf85",
      sunIntensity: 0.9,
      sunElevation: 0.14,
      sunAzimuth: 2.55,
      starIntensity: 0,
      fogColor: "#0d0905",
      fogDensity: 0.019,
      keyColor: "#f7cc60",
      keyIntensity: 3.9,
      rimColor: "#ffebb0",
      rimIntensity: 3.5,
      ambientColor: "#3d301c",
      ambientIntensity: 0.22,
      groundColor: "#42341f",
      groundRoughness: 0.68,
      groundBiome: "dirt",
      groundPoolColor: "#f2c86e",
      groundPoolIntensity: 4.0,
      ridgeNearColor: "#0f0b06",
      ridgeFarColor: "#1f160b",
    },
    atmosphere: {
      color: "#e6c36c",
      size: 0.08,
      opacity: 0.3,
      driftX: 0.48,
      driftY: 0.06,
      driftZ: 0.25,
      turbulence: 0.38,
      kind: "dust",
    },
    shot: {
      azimuth: -0.78,
      distance: 4.9,
      height: 1.55,
      lookOffset: [-0.18, 0.88, 1.35],
      fov: 44,
      roll: 0,
      shake: 0.01,
      shotName: "Orbit left around ziggurat & pyramid",
    },
  },
  {
    eraId: 6,
    number: "06",
    name: "Classical World",
    figureLabel: "Classical Citizen",
    yearRange: "800 BCE – 500 CE",
    tagline: "Philosophy, democracy, and empires that shaped the world",
    accent: "#8878b0",
    morph: {
      height: 1.75,
      stoop: 0.02,
      shoulderWidth: 1.03,
      chestDepth: 1.0,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.12,
      jaw: 0.12,
      strideLength: 1.04,
      bodyHair: 0.0,
      skinColor: "#dac5ae",
    },
    world: {
      skyTop: "#05040a",
      skyHorizon: "#211c32",
      horizonGlow: "#a492d1",
      sunColor: "#f0e8ff",
      sunIntensity: 0.7,
      sunElevation: 0.24,
      sunAzimuth: 2.2,
      starIntensity: 0,
      fogColor: "#08070f",
      fogDensity: 0.019,
      keyColor: "#cbbef0",
      keyIntensity: 3.7,
      rimColor: "#f7f2ff",
      rimIntensity: 3.4,
      ambientColor: "#312b42",
      ambientIntensity: 0.2,
      groundColor: "#3f3a4a",
      groundRoughness: 0.58,
      groundBiome: "stone",
      groundPoolColor: "#d6cbf2",
      groundPoolIntensity: 3.9,
      ridgeNearColor: "#0b0912",
      ridgeFarColor: "#161224",
    },
    atmosphere: {
      color: "#d9d2ec",
      size: 0.08,
      opacity: 0.26,
      driftX: 0.18,
      driftY: 0.12,
      driftZ: 0.12,
      turbulence: 0.3,
      kind: "mist",
    },
    shot: {
      azimuth: -0.68,
      distance: 4.6,
      height: 1.45,
      lookOffset: [-0.12, 0.76, 1.05],
      fov: 42,
      roll: 0,
      shake: 0.006,
      shotName: "Orbit left through marble colonnade",
    },
  },
  {
    eraId: 7,
    number: "07",
    name: "Medieval Era",
    figureLabel: "Medieval Traveller",
    yearRange: "500 – 1400 CE",
    tagline: "A world of faith, plague, and reinvention",
    accent: "#6b5d4b",
    morph: {
      height: 1.72,
      stoop: 0.06,
      shoulderWidth: 1.01,
      chestDepth: 1.0,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.12,
      jaw: 0.1,
      strideLength: 1.0,
      bodyHair: 0.0,
      skinColor: "#d3bfa8",
    },
    world: {
      skyTop: "#060609",
      skyHorizon: "#24201c",
      horizonGlow: "#bfa688",
      sunColor: "#edd9bd",
      sunIntensity: 0.58,
      sunElevation: 0.16,
      sunAzimuth: 2.5,
      starIntensity: 0,
      fogColor: "#0a090a",
      fogDensity: 0.02,
      keyColor: "#d9c2a2",
      keyIntensity: 3.9,
      rimColor: "#f2e7d3",
      rimIntensity: 3.6,
      ambientColor: "#36312b",
      ambientIntensity: 0.24,
      groundColor: "#36312d",
      groundRoughness: 0.66,
      groundBiome: "cobble",
      groundPoolColor: "#dec8aa",
      groundPoolIntensity: 4.3,
      ridgeNearColor: "#0c0b0a",
      ridgeFarColor: "#171412",
    },
    atmosphere: {
      color: "#c4beb5",
      size: 0.085,
      opacity: 0.28,
      driftX: -0.22,
      driftY: 0.08,
      driftZ: 0.2,
      turbulence: 0.4,
      kind: "mist",
    },
    shot: {
      azimuth: -0.74,
      distance: 7.2,
      height: 2.15,
      lookOffset: [-0.28, 0.88, 1.65],
      fov: 46,
      roll: 0,
      shake: 0.004,
      shotName: "Wide establishing shot on ridge castle",
    },
  },
  {
    eraId: 8,
    number: "08",
    name: "Early Modern Period",
    figureLabel: "Navigator & Scholar",
    yearRange: "1400 – 1750 CE",
    tagline: "Gunpowder, gold, and the remaking of the world",
    accent: "#8a5068",
    morph: {
      height: 1.74,
      stoop: 0.02,
      shoulderWidth: 1.02,
      chestDepth: 1.0,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.1,
      jaw: 0.08,
      strideLength: 1.05,
      bodyHair: 0.0,
      skinColor: "#d8c4ae",
    },
    world: {
      skyTop: "#080509",
      skyHorizon: "#2e1a24",
      horizonGlow: "#d97c92",
      sunColor: "#fac7b4",
      sunIntensity: 0.72,
      sunElevation: 0.13,
      sunAzimuth: -2.55,
      starIntensity: 0,
      fogColor: "#0c070b",
      fogDensity: 0.02,
      keyColor: "#ed9cb8",
      keyIntensity: 3.8,
      rimColor: "#fcdab8",
      rimIntensity: 3.5,
      ambientColor: "#3b2630",
      ambientIntensity: 0.22,
      groundColor: "#362932",
      groundRoughness: 0.58,
      groundBiome: "cobble",
      groundPoolColor: "#edb4a0",
      groundPoolIntensity: 4.1,
      ridgeNearColor: "#110a0f",
      ridgeFarColor: "#1f121a",
    },
    atmosphere: {
      color: "#e6b8c6",
      size: 0.08,
      opacity: 0.26,
      driftX: 0.32,
      driftY: 0.1,
      driftZ: 0.14,
      turbulence: 0.35,
      kind: "mist",
    },
    shot: {
      azimuth: -0.66,
      distance: 4.5,
      height: 1.35,
      lookOffset: [-0.12, 0.78, 1.05],
      fov: 42,
      roll: 0,
      shake: 0.002,
      shotName: "Harbour tracking medium shot",
    },
  },
  {
    eraId: 9,
    number: "09",
    name: "Age of Revolutions",
    figureLabel: "Industrial Worker",
    yearRange: "1750 – 1900 CE",
    tagline: "Liberty, industry, and the world remade in a century",
    accent: "#b04a3a",
    morph: {
      height: 1.75,
      stoop: 0.04,
      shoulderWidth: 1.04,
      chestDepth: 1.02,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.1,
      jaw: 0.08,
      strideLength: 1.06,
      bodyHair: 0.0,
      skinColor: "#d4c0aa",
    },
    world: {
      skyTop: "#090505",
      skyHorizon: "#301610",
      horizonGlow: "#cf6c46",
      sunColor: "#ffa86e",
      sunIntensity: 0.76,
      sunElevation: 0.12,
      sunAzimuth: 2.5,
      starIntensity: 0,
      fogColor: "#0c0706",
      fogDensity: 0.022,
      keyColor: "#f2896a",
      keyIntensity: 3.9,
      rimColor: "#facc94",
      rimIntensity: 3.5,
      ambientColor: "#3b221c",
      ambientIntensity: 0.2,
      groundColor: "#3b2824",
      groundRoughness: 0.6,
      groundBiome: "cobble",
      groundPoolColor: "#f09c6e",
      groundPoolIntensity: 4.2,
      ridgeNearColor: "#110807",
      ridgeFarColor: "#1f0f0c",
    },
    atmosphere: {
      color: "#d4a496",
      size: 0.095,
      opacity: 0.34,
      driftX: -0.45,
      driftY: 0.42,
      driftZ: 0.18,
      turbulence: 0.55,
      kind: "ash",
    },
    shot: {
      azimuth: -0.7,
      distance: 4.8,
      height: 1.42,
      lookOffset: [-0.16, 0.82, 1.2],
      fov: 42,
      roll: 0,
      shake: 0.0,
      shotName: "Locked industrial dolly shot",
    },
  },
  {
    eraId: 10,
    number: "10",
    name: "World Wars",
    figureLabel: "Soldier & Civilian",
    yearRange: "1900 – 1950 CE",
    tagline: "Fifty years that nearly destroyed civilization",
    accent: "#5d7040",
    morph: {
      height: 1.76,
      stoop: 0.05,
      shoulderWidth: 1.05,
      chestDepth: 1.02,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.08,
      jaw: 0.08,
      strideLength: 1.06,
      bodyHair: 0.0,
      skinColor: "#d1c5b4",
    },
    world: {
      skyTop: "#060807",
      skyHorizon: "#1e241d",
      horizonGlow: "#86997a",
      sunColor: "#dce6ce",
      sunIntensity: 0.45,
      sunElevation: 0.16,
      sunAzimuth: -2.4,
      starIntensity: 0,
      fogColor: "#080a08",
      fogDensity: 0.023,
      keyColor: "#b8cc8d",
      keyIntensity: 3.8,
      rimColor: "#e2edde",
      rimIntensity: 3.7,
      ambientColor: "#2d332c",
      ambientIntensity: 0.22,
      groundColor: "#2d332a",
      groundRoughness: 0.68,
      groundBiome: "dirt",
      groundPoolColor: "#c8d4b4",
      groundPoolIntensity: 4.3,
      ridgeNearColor: "#0a0c0a",
      ridgeFarColor: "#141814",
    },
    atmosphere: {
      color: "#c0c8bc",
      size: 0.09,
      opacity: 0.32,
      driftX: 0.35,
      driftY: -0.32,
      driftZ: 0.28,
      turbulence: 0.45,
      kind: "ash",
    },
    shot: {
      azimuth: -0.6,
      distance: 4.6,
      height: 1.3,
      lookOffset: [-0.12, 0.78, 1.15],
      fov: 42,
      roll: 0.11,
      shake: 0.0,
      shotName: "Dutch-tilted dolly shot",
    },
  },
  {
    eraId: 11,
    number: "11",
    name: "Cold War & Space Age",
    figureLabel: "Astronaut",
    yearRange: "1950 – 1990 CE",
    tagline: "Two superpowers, one small step, and the fight for civil rights",
    accent: "#4a8898",
    morph: {
      height: 1.78,
      stoop: 0.0,
      shoulderWidth: 1.08,
      chestDepth: 1.08,
      armLength: 1.0,
      headSize: 1.02,
      browRidge: 0.08,
      jaw: 0.06,
      strideLength: 1.02,
      bodyHair: 0.0,
      skinColor: "#dad0be",
    },
    world: {
      skyTop: "#03060c",
      skyHorizon: "#132934",
      horizonGlow: "#68bfd6",
      sunColor: "#dbf6ff",
      sunIntensity: 0.7,
      sunElevation: 0.26,
      sunAzimuth: 2.35,
      starIntensity: 1.0,
      fogColor: "#060b10",
      fogDensity: 0.018,
      keyColor: "#94daf0",
      keyIntensity: 4.0,
      rimColor: "#f2fcff",
      rimIntensity: 3.7,
      ambientColor: "#243b45",
      ambientIntensity: 0.22,
      groundColor: "#3a444d",
      groundRoughness: 0.66,
      groundBiome: "regolith",
      groundPoolColor: "#a2e6f7",
      groundPoolIntensity: 4.4,
      ridgeNearColor: "#070c10",
      ridgeFarColor: "#0e1a20",
    },
    atmosphere: {
      color: "#d4eaf0",
      size: 0.075,
      opacity: 0.28,
      driftX: 0.08,
      driftY: 0.04,
      driftZ: 0.08,
      turbulence: 0.18,
      kind: "lunar",
    },
    shot: {
      azimuth: -0.7,
      distance: 4.9,
      height: 1.05,
      lookOffset: [-0.2, 1.02, 1.35],
      fov: 45,
      roll: 0,
      shake: 0.0,
      shotName: "Low hero shot at launch gantry",
    },
  },
  {
    eraId: 12,
    number: "12",
    name: "Digital Age",
    figureLabel: "Connected Commuter",
    yearRange: "1990 – 2020 CE",
    tagline: "Three decades that connected eight billion minds",
    accent: "#3a70b8",
    morph: {
      height: 1.77,
      stoop: 0.03,
      shoulderWidth: 1.02,
      chestDepth: 1.0,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.08,
      jaw: 0.05,
      strideLength: 1.08,
      bodyHair: 0.0,
      skinColor: "#dbcdba",
    },
    world: {
      skyTop: "#03060f",
      skyHorizon: "#102445",
      horizonGlow: "#5498f0",
      sunColor: "#b8d8ff",
      sunIntensity: 0.45,
      sunElevation: 0.14,
      sunAzimuth: 3.14,
      starIntensity: 0.55,
      fogColor: "#050914",
      fogDensity: 0.02,
      keyColor: "#80b6fa",
      keyIntensity: 4.0,
      rimColor: "#d1e6ff",
      rimIntensity: 3.7,
      ambientColor: "#1d3152",
      ambientIntensity: 0.22,
      groundColor: "#1c2c45",
      groundRoughness: 0.24,
      groundBiome: "urban",
      groundPoolColor: "#75b4fa",
      groundPoolIntensity: 4.3,
      ridgeNearColor: "#060b16",
      ridgeFarColor: "#0d1a30",
    },
    atmosphere: {
      color: "#80b8ff",
      size: 0.075,
      opacity: 0.38,
      driftX: -0.1,
      driftY: -3.4,
      driftZ: 0.08,
      turbulence: 0.08,
      kind: "rain",
    },
    shot: {
      azimuth: -0.44,
      distance: 4.6,
      height: 1.4,
      lookOffset: [-0.12, 0.8, 1.25],
      fov: 42,
      roll: 0,
      shake: 0.0,
      shotName: "Digital corridor glide",
    },
  },
  {
    eraId: 13,
    number: "13",
    name: "Present Day",
    figureLabel: "Contemporary Human",
    yearRange: "2020 – 2026 CE",
    tagline: "The thread continues — and the needle is in our hands",
    accent: "#7a4ab0",
    morph: {
      height: 1.78,
      stoop: 0.0,
      shoulderWidth: 1.02,
      chestDepth: 1.0,
      armLength: 1.0,
      headSize: 1.0,
      browRidge: 0.08,
      jaw: 0.05,
      strideLength: 1.1,
      bodyHair: 0.0,
      skinColor: "#dccdb8",
    },
    world: {
      skyTop: "#05040b",
      skyHorizon: "#211436",
      horizonGlow: "#9c6ce0",
      sunColor: "#ead4ff",
      sunIntensity: 0.48,
      sunElevation: 0.14,
      sunAzimuth: 0.25,
      starIntensity: 0.65,
      fogColor: "#08060f",
      fogDensity: 0.016,
      keyColor: "#c094f0",
      keyIntensity: 4.0,
      rimColor: "#f2e8ff",
      rimIntensity: 3.8,
      ambientColor: "#2d2142",
      ambientIntensity: 0.22,
      groundColor: "#221c33",
      groundRoughness: 0.2,
      groundBiome: "urban",
      groundPoolColor: "#b888eb",
      groundPoolIntensity: 4.4,
      ridgeNearColor: "#0b0714",
      ridgeFarColor: "#170e29",
    },
    atmosphere: {
      color: "#c5a2f0",
      size: 0.075,
      opacity: 0.36,
      driftX: -0.06,
      driftY: -3.2,
      driftZ: 0.06,
      turbulence: 0.06,
      kind: "rain",
    },
    shot: {
      azimuth: 2.3,
      distance: 7.2,
      height: 2.85,
      lookOffset: [0.3, 0.9, -1.65],
      fov: 46,
      roll: 0,
      shake: 0.0,
      shotName: "High pull-back reveal over human thread",
    },
  },
];

export function clamp01(v: number): number {
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  return v;
}

export function smoothstep(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

export function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function getStageProgress(stageIndex: number): number {
  return clamp01(stageIndex / (STAGE_COUNT - 1));
}

export function getStageIndexFromProgress(p: number): number {
  return Math.round(clamp01(p) * (STAGE_COUNT - 1));
}

/** Flat-top trapezoid weight (0..1) so costumes stay at full 100% scale across each stage's plateau and cross-fade cleanly across era boundaries. */
export function getStageWeight(p: number, stageIndex: number, halfWidth = 0.56): number {
  const dist = Math.abs(clamp01(p) * (STAGE_COUNT - 1) - stageIndex);
  const flatTop = Math.min(0.44, halfWidth * 0.78);
  if (dist <= flatTop) return 1;
  if (dist >= halfWidth) return 0;
  return smoothstep(1 - (dist - flatTop) / (halfWidth - flatTop));
}

function parseHex(hex: string): [number, number, number] {
  const clean = hex.charAt(0) === "#" ? hex.slice(1) : hex;
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function toHexByte(n: number): string {
  const clamped = Math.max(0, Math.min(255, Math.round(n)));
  return clamped.toString(16).padStart(2, "0");
}

export function lerpHex(a: string, b: string, t: number): string {
  const [ar, ag, ab] = parseHex(a);
  const [br, bg, bb] = parseHex(b);
  return `#${toHexByte(ar + (br - ar) * t)}${toHexByte(ag + (bg - ag) * t)}${toHexByte(ab + (bb - ab) * t)}`;
}

export function createInterpolatedStage(): InterpolatedStage {
  const first = STAGES[0];
  return {
    progress: 0,
    stageFloat: 0,
    fromIndex: 0,
    toIndex: 0,
    localT: 0,
    shotT: 0,
    nearestIndex: 0,
    boundaryPulse: 0,
    accent: first.accent,
    morph: { ...first.morph },
    world: { ...first.world },
    atmosphere: { ...first.atmosphere },
    shot: {
      azimuth: first.shot.azimuth,
      distance: first.shot.distance,
      height: first.shot.height,
      lookOffset: [...first.shot.lookOffset] as [number, number, number],
      fov: first.shot.fov,
      roll: first.shot.roll,
      shake: first.shot.shake,
    },
  };
}

/**
 * Smoothly interpolates all morphology, palette, atmosphere, and camera fields
 * between neighboring stages. Camera uses a gentle hold-then-glide curve so
 * each composed shot holds cleanly around its stage center.
 */
export function sampleStageAtProgress(
  progress: number,
  out: InterpolatedStage = createInterpolatedStage()
): InterpolatedStage {
  const p = clamp01(progress);
  const stageFloat = p * (STAGE_COUNT - 1);
  const fromIndex = Math.min(STAGE_COUNT - 1, Math.floor(stageFloat));
  const toIndex = Math.min(STAGE_COUNT - 1, fromIndex + 1);
  const frac = stageFloat - fromIndex;
  const t = smoothstep(frac);
  // Hold composed shot cleanly across [i - 0.42, i + 0.44], glide smoothly across [0.44, 0.58]
  const shotT = fromIndex === toIndex ? 0 : smoothstep(clamp01((frac - 0.44) / 0.14));

  const a = STAGES[fromIndex];
  const b = STAGES[toIndex];

  const boundaryPulse = fromIndex === toIndex ? 0 : Math.sin(frac * Math.PI);

  out.progress = p;
  out.stageFloat = stageFloat;
  out.fromIndex = fromIndex;
  out.toIndex = toIndex;
  out.localT = t;
  out.shotT = shotT;
  out.nearestIndex = Math.round(stageFloat);
  out.boundaryPulse = boundaryPulse;
  out.accent = lerpHex(a.accent, b.accent, t);

  out.morph.height = lerpNum(a.morph.height, b.morph.height, t);
  out.morph.stoop = lerpNum(a.morph.stoop, b.morph.stoop, t);
  out.morph.shoulderWidth = lerpNum(a.morph.shoulderWidth, b.morph.shoulderWidth, t);
  out.morph.chestDepth = lerpNum(a.morph.chestDepth, b.morph.chestDepth, t);
  out.morph.armLength = lerpNum(a.morph.armLength, b.morph.armLength, t);
  out.morph.headSize = lerpNum(a.morph.headSize, b.morph.headSize, t);
  out.morph.browRidge = lerpNum(a.morph.browRidge, b.morph.browRidge, t);
  out.morph.jaw = lerpNum(a.morph.jaw, b.morph.jaw, t);
  out.morph.strideLength = lerpNum(a.morph.strideLength, b.morph.strideLength, t);
  out.morph.bodyHair = lerpNum(a.morph.bodyHair, b.morph.bodyHair, t);
  out.morph.skinColor = lerpHex(a.morph.skinColor, b.morph.skinColor, t);

  out.world.skyTop = lerpHex(a.world.skyTop, b.world.skyTop, t);
  out.world.skyHorizon = lerpHex(a.world.skyHorizon, b.world.skyHorizon, t);
  out.world.horizonGlow = lerpHex(a.world.horizonGlow, b.world.horizonGlow, t);
  out.world.sunColor = lerpHex(a.world.sunColor, b.world.sunColor, t);
  out.world.sunIntensity = lerpNum(a.world.sunIntensity, b.world.sunIntensity, t);
  out.world.sunElevation = lerpNum(a.world.sunElevation, b.world.sunElevation, t);
  out.world.sunAzimuth = lerpNum(a.world.sunAzimuth, b.world.sunAzimuth, t);
  out.world.starIntensity = lerpNum(a.world.starIntensity, b.world.starIntensity, t);
  out.world.fogColor = lerpHex(a.world.fogColor, b.world.fogColor, t);
  out.world.fogDensity = lerpNum(a.world.fogDensity, b.world.fogDensity, t);
  out.world.keyColor = lerpHex(a.world.keyColor, b.world.keyColor, t);
  out.world.keyIntensity = lerpNum(a.world.keyIntensity, b.world.keyIntensity, t);
  out.world.rimColor = lerpHex(a.world.rimColor, b.world.rimColor, t);
  out.world.rimIntensity = lerpNum(a.world.rimIntensity, b.world.rimIntensity, t);
  out.world.ambientColor = lerpHex(a.world.ambientColor, b.world.ambientColor, t);
  out.world.ambientIntensity = lerpNum(a.world.ambientIntensity, b.world.ambientIntensity, t);
  out.world.groundColor = lerpHex(a.world.groundColor, b.world.groundColor, t);
  out.world.groundRoughness = lerpNum(a.world.groundRoughness, b.world.groundRoughness, t);
  out.world.groundBiome = t < 0.5 ? a.world.groundBiome : b.world.groundBiome;
  out.world.groundPoolColor = lerpHex(a.world.groundPoolColor, b.world.groundPoolColor, t);
  out.world.groundPoolIntensity = lerpNum(
    a.world.groundPoolIntensity,
    b.world.groundPoolIntensity,
    t
  );
  out.world.ridgeNearColor = lerpHex(a.world.ridgeNearColor, b.world.ridgeNearColor, t);
  out.world.ridgeFarColor = lerpHex(a.world.ridgeFarColor, b.world.ridgeFarColor, t);

  out.atmosphere.color = lerpHex(a.atmosphere.color, b.atmosphere.color, t);
  out.atmosphere.size = lerpNum(a.atmosphere.size, b.atmosphere.size, t);
  out.atmosphere.opacity = lerpNum(a.atmosphere.opacity, b.atmosphere.opacity, t);
  out.atmosphere.driftX = lerpNum(a.atmosphere.driftX, b.atmosphere.driftX, t);
  out.atmosphere.driftY = lerpNum(a.atmosphere.driftY, b.atmosphere.driftY, t);
  out.atmosphere.driftZ = lerpNum(a.atmosphere.driftZ, b.atmosphere.driftZ, t);
  out.atmosphere.turbulence = lerpNum(a.atmosphere.turbulence, b.atmosphere.turbulence, t);
  out.atmosphere.kind = t < 0.5 ? a.atmosphere.kind : b.atmosphere.kind;

  out.shot.azimuth = lerpNum(a.shot.azimuth, b.shot.azimuth, shotT);
  out.shot.distance = lerpNum(a.shot.distance, b.shot.distance, shotT);
  out.shot.height = lerpNum(a.shot.height, b.shot.height, shotT);
  out.shot.lookOffset[0] = lerpNum(a.shot.lookOffset[0], b.shot.lookOffset[0], shotT);
  out.shot.lookOffset[1] = lerpNum(a.shot.lookOffset[1], b.shot.lookOffset[1], shotT);
  out.shot.lookOffset[2] = lerpNum(a.shot.lookOffset[2], b.shot.lookOffset[2], shotT);
  out.shot.fov = lerpNum(a.shot.fov, b.shot.fov, shotT);
  out.shot.roll = lerpNum(a.shot.roll, b.shot.roll, shotT);
  out.shot.shake = lerpNum(a.shot.shake, b.shot.shake, shotT);

  return out;
}
