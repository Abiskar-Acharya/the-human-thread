"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Bloom,
  DepthOfField,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction, type DepthOfFieldEffect } from "postprocessing";
import { Vector3 } from "three";
import { createInterpolatedStage, sampleStageAtProgress } from "@/lib/cinema/stages";
import type { CinemaRuntime } from "@/lib/cinema/cinema-state";

interface EffectsProps {
  runtimeRef: MutableRefObject<CinemaRuntime>;
  isMobile: boolean;
  reducedMotion: boolean;
}

export default function Effects({
  runtimeRef,
  isMobile,
  reducedMotion,
}: EffectsProps) {
  const dofRef = useRef<DepthOfFieldEffect>(null);
  const focusTarget = useMemo(() => new Vector3(0, 1.25, 0), []);
  const stageSample = useMemo(() => createInterpolatedStage(), []);

  useFrame(() => {
    const dof = dofRef.current;
    if (!dof || isMobile || reducedMotion) return;

    const rt = runtimeRef.current;
    const sample = sampleStageAtProgress(rt.dampedProgress, stageSample);
    focusTarget.set(
      rt.walkerWorldPos.x,
      rt.walkerWorldPos.y + sample.morph.height * 0.68,
      rt.walkerWorldPos.z
    );

    dof.target = focusTarget;
    dof.bokehScale = 1.4 + sample.boundaryPulse * 1.4;
  });

  if (isMobile || reducedMotion) {
    return (
      <EffectComposer multisampling={0}>
        <Bloom
          luminanceThreshold={0.95}
          luminanceSmoothing={0.22}
          intensity={0.56}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.22} darkness={0.56} />
        <Noise opacity={0.024} blendFunction={BlendFunction.SOFT_LIGHT} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={0}>
      <DepthOfField
        ref={dofRef}
        worldFocusRange={10}
        focalLength={0.032}
        bokehScale={1.4}
        height={360}
      />
      <Bloom
        luminanceThreshold={0.95}
        luminanceSmoothing={0.22}
        intensity={0.58}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.22} darkness={0.56} />
      <Noise opacity={0.028} blendFunction={BlendFunction.SOFT_LIGHT} />
    </EffectComposer>
  );
}
