"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ACESFilmicToneMapping } from "three";
import {
  createInterpolatedStage,
  getStageIndexFromProgress,
  PATH_ARC_LENGTH,
  sampleStageAtProgress,
} from "@/lib/cinema/stages";
import type { CinemaRuntime, Vec3 } from "@/lib/cinema/cinema-state";
import Walker from "./Walker";
import World from "./World";
import SkyDome from "./SkyDome";
import Atmosphere from "./Atmosphere";
import CameraRig from "./CameraRig";
import Effects from "./Effects";
import { Component, type ReactNode } from "react";

interface FilmCanvasProps {
  runtimeRef: MutableRefObject<CinemaRuntime>;
  isActive: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  onStageChange: (stageIndex: number) => void;
  onSelectEra: (eraId: number, worldPos: Vec3) => void;
  onLungeComplete: (eraId: number) => void;
  onWebGLError: () => void;
}

class CanvasErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function FrameDriver({
  runtimeRef,
  reducedMotion,
  onStageChange,
}: {
  runtimeRef: MutableRefObject<CinemaRuntime>;
  reducedMotion: boolean;
  onStageChange: (stageIndex: number) => void;
}) {
  const { invalidate, clock } = useThree();
  const sampleRef = useRef(createInterpolatedStage());
  const lastReportedStage = useRef(runtimeRef.current.activeStageIndex);

  useEffect(() => {
    const rt = runtimeRef.current;
    rt.invalidate = invalidate;
    return () => {
      rt.invalidate = null;
    };
  }, [invalidate, runtimeRef]);

  useFrame((_state, rawDelta) => {
    const rt = runtimeRef.current;
    const delta = Math.min(rawDelta, 0.05);

    if (rt.lunge.active && rt.lunge.startTime === 0) {
      rt.lunge.startTime = clock.elapsedTime;
    }

    const prev = rt.dampedProgress;
    if (reducedMotion) {
      rt.dampedProgress = rt.targetProgress;
    } else {
      const alpha = 1 - Math.exp(-delta * 6.5);
      rt.dampedProgress = prev + (rt.targetProgress - prev) * alpha;
      if (Math.abs(rt.targetProgress - rt.dampedProgress) < 0.00005) {
        rt.dampedProgress = rt.targetProgress;
      }
    }

    const deltaProgress = rt.dampedProgress - prev;
    rt.velocity = delta > 0 ? deltaProgress / delta : 0;

    // Advance stride phase strictly from scroll distance (never wall-clock time)
    const sample = sampleStageAtProgress(rt.dampedProgress, sampleRef.current);
    const strideUnit = Math.max(0.55, 1.35 * sample.morph.height * sample.morph.strideLength);
    rt.stridePhase += (deltaProgress * PATH_ARC_LENGTH * Math.PI) / strideUnit;

    const targetEnergy = reducedMotion ? 0 : Math.min(1, Math.abs(rt.velocity) * 28);
    const energyAlpha = targetEnergy > rt.walkEnergy ? 0.22 : 0.08;
    rt.walkEnergy += (targetEnergy - rt.walkEnergy) * energyAlpha;

    const nextIdx = getStageIndexFromProgress(rt.dampedProgress);
    rt.activeStageIndex = nextIdx;
    if (nextIdx !== lastReportedStage.current) {
      lastReportedStage.current = nextIdx;
      onStageChange(nextIdx);
    }
  });

  return null;
}

export default function FilmCanvas({
  runtimeRef,
  isActive,
  isMobile,
  reducedMotion,
  onStageChange,
  onSelectEra,
  onLungeComplete,
  onWebGLError,
}: FilmCanvasProps) {
  return (
    <CanvasErrorBoundary onError={onWebGLError}>
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        frameloop={!isActive ? "never" : reducedMotion ? "demand" : "always"}
        camera={{ fov: 38, near: 0.2, far: 210, position: [3.0, 0.95, -1.7] }}
        gl={{
          antialias: !isMobile,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 0.9,
        }}
        onCreated={({ gl, invalidate }) => {
          runtimeRef.current.invalidate = invalidate;
          const handleContextLost = (e: Event) => {
            e.preventDefault();
            onWebGLError();
          };
          gl.domElement.addEventListener("webglcontextlost", handleContextLost, false);
        }}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <color attach="background" args={["#06060b"]} />
        <FrameDriver
          runtimeRef={runtimeRef}
          reducedMotion={reducedMotion}
          onStageChange={onStageChange}
        />
        <SkyDome runtimeRef={runtimeRef} />
        <CameraRig
          runtimeRef={runtimeRef}
          reducedMotion={reducedMotion}
          onLungeComplete={onLungeComplete}
        />
        <World runtimeRef={runtimeRef} isMobile={isMobile} onSelectEra={onSelectEra} />
        <Walker
          runtimeRef={runtimeRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onSelectEra={onSelectEra}
        />
        <Atmosphere
          runtimeRef={runtimeRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
        <Effects
          runtimeRef={runtimeRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
