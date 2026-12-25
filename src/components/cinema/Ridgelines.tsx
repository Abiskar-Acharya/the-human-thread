"use client";

import { useEffect, useMemo, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { DoubleSide, Group, MeshStandardMaterial, Shape, ShapeGeometry } from "three";
import { getStageProgress, STAGE_COUNT, STAGES } from "@/lib/cinema/stages";
import { evaluatePathFrame, mulberry32 } from "@/lib/cinema/worlds";
import type { CinemaRuntime } from "@/lib/cinema/cinema-state";

interface RidgelinesProps {
  runtimeRef: MutableRefObject<CinemaRuntime>;
  groupRefs: MutableRefObject<(Group | null)[]>;
}

/** Builds a low, sweeping atmospheric silhouette strip placed far off the path. */
function buildRidgeGeometry(
  stageIdx: number,
  layer: "near" | "far",
  seed: number
): ShapeGeometry {
  const rng = mulberry32(seed);
  const width = layer === "near" ? 110 : 140;
  const segments = 28;
  const shape = new Shape();
  shape.moveTo(-width * 0.5, -3);

  const isUrban = stageIdx === 8 || stageIdx === 9 || stageIdx === 11 || stageIdx === 12;
  const isMesa = stageIdx === 0 || stageIdx === 4;
  const isJagged = stageIdx === 1 || stageIdx === 2 || stageIdx === 6;
  const isGable = stageIdx === 7;
  const isLunar = stageIdx === 10;

  // Kept intentionally low relative to distance so sky gradient + horizon glow stay prominent
  const baseH = layer === "near" ? 2.6 : 5.2;
  const amp = layer === "near" ? 4.4 : 7.8;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = -width * 0.5 + t * width;
    const edgeFade = Math.pow(Math.sin(t * Math.PI), 0.75);
    let y = baseH;

    if (isUrban) {
      const step = Math.floor(rng() * 5);
      const heightBoost = stageIdx === 12 ? 1.35 : stageIdx === 11 ? 1.1 : 0.9;
      y = (baseH * 0.6 + step * (amp * 0.34)) * heightBoost * (0.35 + 0.65 * edgeFade);
      shape.lineTo(x, y);
      if (i < segments) {
        const nx = -width * 0.5 + ((i + 0.9) / segments) * width;
        shape.lineTo(nx, y);
      }
      continue;
    }

    if (isMesa) {
      const wave = Math.sin(t * Math.PI * 3.0 + stageIdx) * 0.5 + 0.5;
      const flat = wave > 0.58 ? 0.85 : wave < 0.25 ? 0.18 : wave;
      y = baseH * 0.5 + flat * amp * (0.45 + 0.55 * edgeFade);
    } else if (isJagged) {
      const spike = (i % 2 === 0 ? 1 : 0.5) * (0.6 + rng() * 0.55);
      y = baseH * 0.45 + spike * amp * (0.35 + 0.65 * edgeFade);
    } else if (isGable) {
      const roof = (i % 2 === 0 ? 0.78 : 0.38) + rng() * 0.3;
      y = baseH * 0.5 + roof * amp * 0.65 * (0.4 + 0.6 * edgeFade);
    } else if (isLunar) {
      const rim = Math.abs(Math.sin(t * Math.PI * 2.2 + 0.4));
      y = baseH * 0.4 + rim * amp * 0.58 + rng() * 1.1;
    } else {
      const hill =
        Math.sin(t * Math.PI * 2.4 + stageIdx * 0.9) * 0.4 +
        Math.cos(t * Math.PI * 5.0 + seed) * 0.2 +
        0.5;
      y = baseH * 0.5 + hill * amp * 0.68 * (0.4 + 0.6 * edgeFade);
    }

    shape.lineTo(x, y);
  }

  shape.lineTo(width * 0.5, -3);
  shape.closePath();
  return new ShapeGeometry(shape);
}

export default function Ridgelines({ runtimeRef, groupRefs }: RidgelinesProps) {
  const frames = useMemo(
    () => Array.from({ length: STAGE_COUNT }, (_, i) => evaluatePathFrame(getStageProgress(i))),
    []
  );

  const stageMeshes = useMemo(() => {
    return STAGES.map((stage, i) => {
      const nearGeo = buildRidgeGeometry(i, "near", 7000 + i * 31);
      const farGeo = buildRidgeGeometry(i, "far", 8000 + i * 47);

      const nearMat = new MeshStandardMaterial({
        color: stage.world.ridgeNearColor,
        emissive: stage.world.ridgeNearColor,
        emissiveIntensity: 0.0,
        roughness: 0.98,
        metalness: 0.04,
        side: DoubleSide,
      });
      const farMat = new MeshStandardMaterial({
        color: stage.world.ridgeFarColor,
        emissive: stage.world.ridgeFarColor,
        emissiveIntensity: 0.02,
        roughness: 0.98,
        metalness: 0.02,
        side: DoubleSide,
      });

      return { nearGeo, farGeo, nearMat, farMat };
    });
  }, []);

  useEffect(() => {
    return () => {
      stageMeshes.forEach((sm) => {
        sm.nearGeo.dispose();
        sm.farGeo.dispose();
        sm.nearMat.dispose();
        sm.farMat.dispose();
      });
    };
  }, [stageMeshes]);

  useFrame(() => {
    const p = runtimeRef.current.dampedProgress;
    const sFloat = p * (STAGE_COUNT - 1);
    for (let i = 0; i < STAGE_COUNT; i++) {
      const grp = groupRefs.current[i];
      if (!grp) continue;
      // Show only the nearest stage's ridge envelope so no neighboring ridge wall slices behind the walker
      grp.visible = Math.abs(sFloat - i) < 0.72;
    }
  });

  return (
    <group name="stage-ridgelines">
      {STAGES.map((stage, i) => {
        const sm = stageMeshes[i];
        const fr = frames[i];
        return (
          <group
            key={stage.eraId}
            ref={(el) => {
              groupRefs.current[i] = el;
            }}
            position={fr.position}
            rotation={[0, fr.yaw, 0]}
          >
            {/* Left mid-far & far atmospheric ridgelines */}
            <mesh
              geometry={sm.nearGeo}
              material={sm.nearMat}
              position={[46, -0.6, 12]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <mesh
              geometry={sm.farGeo}
              material={sm.farMat}
              position={[72, -0.8, 16]}
              rotation={[0, Math.PI / 2, 0]}
            />
            {/* Right mid-far & far atmospheric ridgelines */}
            <mesh
              geometry={sm.nearGeo}
              material={sm.nearMat}
              position={[-46, -0.6, 12]}
              rotation={[0, -Math.PI / 2, 0]}
            />
            <mesh
              geometry={sm.farGeo}
              material={sm.farMat}
              position={[-72, -0.8, 16]}
              rotation={[0, -Math.PI / 2, 0]}
            />
            {/* Far forward ridge framing the horizon without cutting close behind the walker */}
            <mesh
              geometry={sm.farGeo}
              material={sm.farMat}
              position={[0, -1.0, 82]}
              rotation={[0, Math.PI, 0]}
            />
          </group>
        );
      })}
    </group>
  );
}
