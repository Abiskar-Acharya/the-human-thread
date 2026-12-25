"use client";

import { useEffect, useMemo, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BackSide, Color, ShaderMaterial, SphereGeometry, Vector3 } from "three";
import { createInterpolatedStage, sampleStageAtProgress } from "@/lib/cinema/stages";
import type { CinemaRuntime } from "@/lib/cinema/cinema-state";

interface SkyDomeProps {
  runtimeRef: MutableRefObject<CinemaRuntime>;
}

export default function SkyDome({ runtimeRef }: SkyDomeProps) {
  const { camera } = useThree();
  const stageSample = useMemo(() => createInterpolatedStage(), []);
  const sunDir = useMemo(() => new Vector3(0, 0.2, -1), []);

  const { geometry, material } = useMemo(() => {
    const geo = new SphereGeometry(165, 32, 20);
    const mat = new ShaderMaterial({
      uniforms: {
        uZenith: { value: new Color("#1a151e") },
        uHorizon: { value: new Color("#684326") },
        uHorizonGlow: { value: new Color("#d9924c") },
        uSunColor: { value: new Color("#ffbe70") },
        uSunDir: { value: new Vector3(0.4, 0.14, -0.9).normalize() },
        uSunIntensity: { value: 0.95 },
        uStarIntensity: { value: 0.42 },
      },
      vertexShader: `
        varying vec3 vLocalDir;
        void main() {
          vLocalDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uHorizonGlow;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uSunIntensity;
        uniform float uStarIntensity;
        varying vec3 vLocalDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        void main() {
          vec3 dir = normalize(vLocalDir);
          float h = clamp(dir.y, -0.25, 1.0);

          // Vertical sky gradient from glowing horizon falling sharply into deep obsidian zenith
          float gradT = smoothstep(-0.01, 0.36, h);
          vec3 col = mix(uHorizon, uZenith, gradT);

          // Focused atmospheric horizon glow band behind silhouettes
          float band = pow(1.0 - clamp(abs(dir.y - 0.01), 0.0, 1.0), 7.5);
          col = mix(col, uHorizonGlow, band * 0.72);

          // Lower hemisphere drops cleanly into deep studio shadow
          float below = smoothstep(0.0, -0.14, dir.y);
          col = mix(col, uZenith * 0.45, below * 0.88);

          // Sun / moon disc and tight Mie glow
          float sd = max(dot(dir, normalize(uSunDir)), 0.0);
          float halo = pow(sd, 10.0) * 0.48 + pow(sd, 52.0) * 0.55;
          float disc = smoothstep(0.9968, 0.9988, sd) * 1.55;
          col += uSunColor * (halo + disc) * uSunIntensity;

          // Procedural starfield gated strictly by uStarIntensity (stages 1, 11, 12, 13 only)
          if (uStarIntensity > 0.01 && dir.y > 0.06) {
            float elevFade = smoothstep(0.06, 0.34, dir.y);
            vec2 skyUv = vec2(atan(dir.z, dir.x) * 24.0, asin(clamp(dir.y, -1.0, 1.0)) * 42.0);
            vec2 cell = floor(skyUv);
            vec2 f = fract(skyUv) - 0.5;
            float n = hash21(cell);
            if (n > 0.915) {
              float d = length(f);
              float twinkle = smoothstep(0.16, 0.02, d) * (0.5 + 0.5 * fract(n * 19.3));
              col += mix(vec3(0.85, 0.9, 1.0), uSunColor, 0.18) * twinkle * elevFade * uStarIntensity * 0.95;
            }
            // Secondary finer dust stars
            vec2 cell2 = floor(skyUv * 2.1 + 17.3);
            vec2 f2 = fract(skyUv * 2.1 + 17.3) - 0.5;
            float n2 = hash21(cell2);
            if (n2 > 0.955) {
              float d2 = length(f2);
              float s2 = smoothstep(0.14, 0.02, d2);
              col += vec3(0.78, 0.86, 1.0) * s2 * elevFade * uStarIntensity * 0.55;
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
      side: BackSide,
      depthWrite: false,
      fog: false,
    });
    return { geometry: geo, material: mat };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(() => {
    const sample = sampleStageAtProgress(runtimeRef.current.dampedProgress, stageSample);
    const w = sample.world;

    material.uniforms.uZenith.value.set(w.skyTop);
    material.uniforms.uHorizon.value.set(w.skyHorizon);
    material.uniforms.uHorizonGlow.value.set(w.horizonGlow);
    material.uniforms.uSunColor.value.set(w.sunColor);
    material.uniforms.uSunIntensity.value = w.sunIntensity;
    material.uniforms.uStarIntensity.value = w.starIntensity;

    const ce = Math.cos(w.sunElevation);
    sunDir.set(Math.sin(w.sunAzimuth) * ce, Math.sin(w.sunElevation), Math.cos(w.sunAzimuth) * ce);
    material.uniforms.uSunDir.value.copy(sunDir).normalize();
  });

  return (
    <mesh
      geometry={geometry}
      material={material}
      position={[camera.position.x, camera.position.y, camera.position.z]}
      frustumCulled={false}
      renderOrder={-10}
      ref={(mesh) => {
        if (mesh) {
          mesh.onBeforeRender = (_r, _s, cam) => {
            mesh.position.copy(cam.position);
            mesh.updateMatrixWorld();
          };
        }
      }}
    />
  );
}
