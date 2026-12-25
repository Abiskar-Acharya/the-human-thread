// Shared mutable runtime state for the 3D film scene.
// Pure TypeScript (NO `three` import) so the landing page shell never pulls WebGL into first paint.

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface LungeState {
  active: boolean;
  startTime: number;
  duration: number; // seconds
  eraId: number;
  targetPos: Vec3;
  completed: boolean;
}

export interface CinemaRuntime {
  targetProgress: number;
  dampedProgress: number;
  velocity: number;
  stridePhase: number;
  walkEnergy: number;
  activeStageIndex: number;
  walkerWorldPos: Vec3;
  walkerHeading: number;
  hoveredId: string | null;
  lunge: LungeState;
  invalidate: (() => void) | null;
}

export function createCinemaRuntime(initialProgress = 0): CinemaRuntime {
  return {
    targetProgress: initialProgress,
    dampedProgress: initialProgress,
    velocity: 0,
    stridePhase: 0,
    walkEnergy: 0,
    activeStageIndex: Math.round(initialProgress * 12),
    walkerWorldPos: { x: 0, y: 0, z: 0 },
    walkerHeading: Math.PI,
    hoveredId: null,
    lunge: {
      active: false,
      startTime: 0,
      duration: 0.34,
      eraId: 1,
      targetPos: { x: 0, y: 1.2, z: 0 },
      completed: false,
    },
    invalidate: null,
  };
}
