"use client";

import { useMemo, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, PerspectiveCamera, Vector3 } from "three";
import {
  clamp01,
  createInterpolatedStage,
  sampleStageAtProgress,
  smoothstep,
  STAGE_COUNT,
  STAGES,
} from "@/lib/cinema/stages";
import { evaluatePathFrame, localToWorld } from "@/lib/cinema/worlds";
import type { CinemaRuntime } from "@/lib/cinema/cinema-state";

interface CameraRigProps {
  runtimeRef: MutableRefObject<CinemaRuntime>;
  reducedMotion: boolean;
  onLungeComplete: (eraId: number) => void;
}

/** Unwraps consecutive azimuth angles to take the shortest smooth arc around the walker. */
function buildUnwrappedAzimuths(): number[] {
  const out: number[] = [];
  for (let i = 0; i < STAGES.length; i++) {
    const raw = STAGES[i].shot.azimuth;
    if (i === 0) {
      out.push(raw);
    } else {
      const prev = out[i - 1];
      let delta = raw - prev;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      // Keep transitions sweeping gracefully rather than spinning backward excessively
      out.push(prev + delta);
    }
  }
  return out;
}

export default function CameraRig({
  runtimeRef,
  reducedMotion,
  onLungeComplete,
}: CameraRigProps) {
  const { camera } = useThree();
  const stageSample = useMemo(() => createInterpolatedStage(), []);

  // Build CatmullRom splines over unwrapped cylindrical shot params + look offsets.
  // Evaluating at a plateau-warped p_shot gives both spline smoothness AND clean hold-then-glide framing.
  const { cylCurve, lookOffsetCurve } = useMemo(() => {
    const az = buildUnwrappedAzimuths();
    const cylPts: Vector3[] = [];
    const lookPts: Vector3[] = [];

    for (let i = 0; i < STAGES.length; i++) {
      const s = STAGES[i].shot;
      cylPts.push(new Vector3(az[i], s.distance, s.height));
      lookPts.push(new Vector3(s.lookOffset[0], s.lookOffset[1], s.lookOffset[2]));
    }

    return {
      cylCurve: new CatmullRomCurve3(cylPts, false, "centripetal", 0.25),
      lookOffsetCurve: new CatmullRomCurve3(lookPts, false, "centripetal", 0.25),
    };
  }, []);

  const cylPt = useMemo(() => new Vector3(), []);
  const lookLocalPt = useMemo(() => new Vector3(), []);
  const targetCamPos = useMemo(() => new Vector3(), []);
  const targetLookPos = useMemo(() => new Vector3(), []);
  const lungeVec = useMemo(() => new Vector3(), []);

  useFrame((state) => {
    const rt = runtimeRef.current;
    const p = clamp01(rt.dampedProgress);
    const sample = sampleStageAtProgress(p, stageSample);

    // Plateau-warped spline parameter holding composed shot cleanly around each stage center
    const pShot = clamp01((sample.fromIndex + sample.shotT) / (STAGE_COUNT - 1));
    cylCurve.getPoint(pShot, cylPt);
    lookOffsetCurve.getPoint(pShot, lookLocalPt);

    const azimuth = cylPt.x;
    // Absolute safety guard so the camera rail never clips through the walker
    const distance = Math.max(2.45, cylPt.y);
    const height = Math.max(0.55, cylPt.z);

    const rightOffset = Math.sin(azimuth) * distance;
    const forwardOffset = -Math.cos(azimuth) * distance;

    const frame = evaluatePathFrame(p);
    localToWorld(frame, [rightOffset, height, forwardOffset], targetCamPos);
    localToWorld(frame, [lookLocalPt.x, lookLocalPt.y, lookLocalPt.z], targetLookPos);

    // Handheld -> steady camera shake decaying to 0 by the industrial era
    if (!reducedMotion && sample.shot.shake > 0.0005) {
      const t = state.clock.elapsedTime;
      const amp = sample.shot.shake;
      targetCamPos.x += Math.sin(t * 2.1) * amp + Math.sin(t * 4.7) * amp * 0.4;
      targetCamPos.y += Math.cos(t * 1.7) * amp * 0.8 + Math.sin(t * 3.9) * amp * 0.35;
    }

    // Short cinematic click lunge toward the selected object (~340ms)
    if (rt.lunge.active) {
      const elapsed = state.clock.elapsedTime - rt.lunge.startTime;
      const u = clamp01(elapsed / rt.lunge.duration);
      const ease = smoothstep(u);
      lungeVec.set(rt.lunge.targetPos.x, rt.lunge.targetPos.y, rt.lunge.targetPos.z);
      targetCamPos.lerp(lungeVec, ease * 0.35);
      targetLookPos.lerp(lungeVec, ease * 0.7);

      if (u >= 1 && !rt.lunge.completed) {
        rt.lunge.completed = true;
        rt.lunge.active = false;
        onLungeComplete(rt.lunge.eraId);
      }
    }

    camera.position.copy(targetCamPos);
    camera.lookAt(targetLookPos);

    // Dutch tilt (e.g. Stage 10)
    if (Math.abs(sample.shot.roll) > 0.0005) {
      camera.rotation.z += sample.shot.roll;
    }

    if (camera instanceof PerspectiveCamera) {
      // Gentle FOV breathing room on narrow portrait mobile so the walker stays inside the right band
      const isPortrait = camera.aspect < 0.85;
      const desiredFov = isPortrait ? Math.min(58, sample.shot.fov + 8) : sample.shot.fov;
      if (Math.abs(camera.fov - desiredFov) > 0.05) {
        camera.fov = desiredFov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}
