// Deterministic path math, PRNG, and landmark metadata for the 13-era world ribbon.
import { Vector3 } from "three";
import { PATH_Z_SPAN } from "./stages";

export interface PathFrame {
  position: Vector3;
  tangent: Vector3; // Unit vector pointing forward (from Era 1 toward Era 13)
  right: Vector3; // Unit vector pointing right of travel
  up: Vector3; // World up (0, 1, 0)
  yaw: number; // Y-axis rotation so local +Z aligns with tangent
}

export interface StageLandmark {
  eraId: number;
  stageIndex: number;
  name: string;
  subtitle: string;
  /** Offset in stage's local frame: [right, up, forward]. */
  localOffset: [number, number, number];
  chipHeight: number;
  accent: string;
}

const WORLD_UP = new Vector3(0, 1, 0);

/** Deterministic seeded PRNG for reproducible procedural set pieces. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Evaluates the gently curving ground ribbon position for progress p (allows slight extrapolation). */
export function evaluatePathPosition(p: number, out = new Vector3()): Vector3 {
  const x = Math.sin(p * Math.PI * 3.2) * 7.5 + Math.sin(p * Math.PI * 1.1) * 3.0;
  const y = Math.sin(p * Math.PI * 2.0) * 0.65;
  const z = -p * PATH_Z_SPAN;
  return out.set(x, y, z);
}

const _pA = new Vector3();
const _pB = new Vector3();

/** Evaluates the normalized forward tangent vector along the path. */
export function evaluatePathTangent(p: number, out = new Vector3()): Vector3 {
  const eps = 0.0015;
  evaluatePathPosition(p - eps, _pA);
  evaluatePathPosition(p + eps, _pB);
  out.subVectors(_pB, _pA);
  if (out.lengthSq() < 1e-8) {
    return out.set(0, 0, -1);
  }
  return out.normalize();
}

/** Evaluates the full local orthonormal frame along the path. */
export function evaluatePathFrame(p: number): PathFrame {
  const position = evaluatePathPosition(p, new Vector3());
  const tangent = evaluatePathTangent(p, new Vector3());
  const right = new Vector3().crossVectors(tangent, WORLD_UP).normalize();
  const up = WORLD_UP.clone();
  const yaw = Math.atan2(tangent.x, tangent.z);
  return { position, tangent, right, up, yaw };
}

/** Transforms a local [right, up, forward] offset into world coordinates using a PathFrame. */
export function localToWorld(
  frame: PathFrame,
  local: [number, number, number],
  out = new Vector3()
): Vector3 {
  return out
    .copy(frame.position)
    .addScaledVector(frame.right, local[0])
    .addScaledVector(frame.up, local[1])
    .addScaledVector(frame.tangent, local[2]);
}

/** 13 clickable hero landmarks — placed on the left third opposite the right-third walker inside each shot frustum. */
export const STAGE_LANDMARKS: StageLandmark[] = [
  {
    eraId: 1,
    stageIndex: 0,
    name: "Savanna Acacia",
    subtitle: "Era 01 · Deep Origins",
    localOffset: [1.8, 0, 8.5],
    chipHeight: 5.2,
    accent: "#b8864f",
  },
  {
    eraId: 2,
    stageIndex: 1,
    name: "Hearth Cave",
    subtitle: "Era 02 · Neanderthals & Early Humans",
    localOffset: [-1.6, 0, 12.8],
    chipHeight: 5.2,
    accent: "#a87a4a",
  },
  {
    eraId: 3,
    stageIndex: 2,
    name: "Ochre Cave-Art Wall",
    subtitle: "Era 03 · Hunter-Gatherers",
    localOffset: [-2.6, 0, -4.8],
    chipHeight: 4.8,
    accent: "#9a7040",
  },
  {
    eraId: 4,
    stageIndex: 3,
    name: "Mudbrick Settlement",
    subtitle: "Era 04 · Agricultural Revolution",
    localOffset: [2.2, 0, 12.2],
    chipHeight: 4.6,
    accent: "#6b7a4b",
  },
  {
    eraId: 5,
    stageIndex: 4,
    name: "Ziggurat & Pyramid",
    subtitle: "Era 05 · Ancient Civilizations",
    localOffset: [3.5, 0, 16.0],
    chipHeight: 7.4,
    accent: "#b89030",
  },
  {
    eraId: 6,
    stageIndex: 5,
    name: "Marble Colonnade",
    subtitle: "Era 06 · Classical World",
    localOffset: [1.8, 0, 13.0],
    chipHeight: 7.2,
    accent: "#8878b0",
  },
  {
    eraId: 7,
    stageIndex: 6,
    name: "Ridge Castle",
    subtitle: "Era 07 · Medieval Era",
    localOffset: [4.0, 0.4, 20.0],
    chipHeight: 10.6,
    accent: "#6b5d4b",
  },
  {
    eraId: 8,
    stageIndex: 7,
    name: "Harbour & Printing Press",
    subtitle: "Era 08 · Early Modern Period",
    localOffset: [1.8, 0, 13.0],
    chipHeight: 7.0,
    accent: "#8a5068",
  },
  {
    eraId: 9,
    stageIndex: 8,
    name: "Industrial Viaduct",
    subtitle: "Era 09 · Age of Revolutions",
    localOffset: [2.8, 0, 15.0],
    chipHeight: 7.6,
    accent: "#b04a3a",
  },
  {
    eraId: 10,
    stageIndex: 9,
    name: "Searchlight & Skyline",
    subtitle: "Era 10 · World Wars",
    localOffset: [1.2, 0, 13.5],
    chipHeight: 7.4,
    accent: "#5d7040",
  },
  {
    eraId: 11,
    stageIndex: 10,
    name: "Launch Gantry & Rocket",
    subtitle: "Era 11 · Cold War & Space Age",
    localOffset: [3.2, 0, 16.0],
    chipHeight: 10.2,
    accent: "#4a8898",
  },
  {
    eraId: 12,
    stageIndex: 11,
    name: "Server-Hall Monoliths",
    subtitle: "Era 12 · Digital Age",
    localOffset: [-1.0, 0, 11.5],
    chipHeight: 7.4,
    accent: "#3a70b8",
  },
  {
    eraId: 13,
    stageIndex: 12,
    name: "AI Constellation & Towers",
    subtitle: "Era 13 · Present Day",
    localOffset: [-4.2, 0, -12.5],
    chipHeight: 12.2,
    accent: "#7a4ab0",
  },
];
