"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Points,
  PointsMaterial,
} from "three";
import { createInterpolatedStage, sampleStageAtProgress } from "@/lib/cinema/stages";
import { mulberry32 } from "@/lib/cinema/worlds";
import type { CinemaRuntime } from "@/lib/cinema/cinema-state";

interface AtmosphereProps {
  runtimeRef: MutableRefObject<CinemaRuntime>;
  isMobile: boolean;
  reducedMotion: boolean;
}

const VOLUME_X = 22;
const VOLUME_Y = 12;
const VOLUME_Z = 24;

function createSoftParticleTexture(): CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      0,
      size * 0.5,
      size * 0.5,
      size * 0.5
    );
    g.addColorStop(0.0, "rgba(255,255,255,1.0)");
    g.addColorStop(0.32, "rgba(255,255,255,0.68)");
    g.addColorStop(0.68, "rgba(255,255,255,0.16)");
    g.addColorStop(1.0, "rgba(255,255,255,0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function Atmosphere({
  runtimeRef,
  isMobile,
  reducedMotion,
}: AtmosphereProps) {
  const count = isMobile ? 110 : 280;
  const pointsRef = useRef<Points>(null);
  const stageSample = useMemo(() => createInterpolatedStage(), []);
  const tmpColor = useMemo(() => new Color(), []);

  const { geometry, material, texture, seeds } = useMemo(() => {
    const rng = mulberry32(424242);
    const positions = new Float32Array(count * 3);
    const phaseSeeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rng() - 0.5) * VOLUME_X;
      positions[i * 3 + 1] = rng() * VOLUME_Y;
      positions[i * 3 + 2] = (rng() - 0.5) * VOLUME_Z;
      phaseSeeds[i] = rng() * Math.PI * 2;
    }

    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(positions, 3));

    const tex = createSoftParticleTexture();
    const mat = new PointsMaterial({
      color: new Color("#eab97c"),
      map: tex,
      size: 0.22,
      transparent: true,
      opacity: 0.52,
      blending: AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    return { geometry: geo, material: mat, texture: tex, seeds: phaseSeeds };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    };
  }, [geometry, material, texture]);

  useFrame((state, rawDelta) => {
    const pts = pointsRef.current;
    if (!pts || reducedMotion) return;

    const delta = Math.min(rawDelta, 0.05);
    const rt = runtimeRef.current;
    const sample = sampleStageAtProgress(rt.dampedProgress, stageSample);
    const atm = sample.atmosphere;

    tmpColor.set(atm.color);
    material.color.copy(tmpColor);
    material.size = atm.size * 2.1;
    material.opacity = atm.opacity;

    const wp = rt.walkerWorldPos;
    pts.position.set(wp.x, wp.y, wp.z);

    const posAttr = geometry.getAttribute("position") as BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const t = state.clock.elapsedTime;
    const halfX = VOLUME_X * 0.5;
    const halfZ = VOLUME_Z * 0.5;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const seed = seeds[i];
      const sway = Math.sin(t * 0.9 + seed) * atm.turbulence * 0.4;

      let x = arr[idx] + (atm.driftX + sway) * delta;
      let y =
        arr[idx + 1] + (atm.driftY + Math.cos(t * 0.7 + seed) * atm.turbulence * 0.2) * delta;
      let z = arr[idx + 2] + atm.driftZ * delta;

      if (x > halfX) x -= VOLUME_X;
      else if (x < -halfX) x += VOLUME_X;

      if (y > VOLUME_Y) y -= VOLUME_Y;
      else if (y < 0) y += VOLUME_Y;

      if (z > halfZ) z -= VOLUME_Z;
      else if (z < -halfZ) z += VOLUME_Z;

      arr[idx] = x;
      arr[idx + 1] = y;
      arr[idx + 2] = z;
    }
    posAttr.needsUpdate = true;
  });

  if (reducedMotion) return null;

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}
