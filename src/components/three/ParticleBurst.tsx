"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Ambient field (original behaviour) — a slow spiral galaxy of dust  */
/* ------------------------------------------------------------------ */
function AmbientParticles({ accent }: { accent: string }) {
  const meshRef = useRef<THREE.Points>(null);
  const count = 3000;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const color = new THREE.Color(accent);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 12;
      const radius = (i / count) * 4 + Math.random() * 0.5;
      const height = (Math.random() - 0.5) * 3;

      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * radius;

      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }
    return [pos, col];
  }, [accent]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.02} vertexColors transparent opacity={0.3} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/*  One-shot burst — particles explode radially from the centre and    */
/*  decelerate to a fade. Mounted transiently by the spine controller  */
/*  (at most one alive at a time) so we never hold 13 WebGL contexts.   */
/* ------------------------------------------------------------------ */
function BurstParticles({ accent }: { accent: string }) {
  const meshRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.PointsMaterial>(null);
  const count = 900;
  const startRef = useRef<number | null>(null);
  const DURATION = 1.2; // seconds — matches the controller's unmount timer

  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const color = new THREE.Color(accent);

    for (let i = 0; i < count; i++) {
      // Spherical explosion directions with varied speed.
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 1.6 + Math.random() * 2.4;
      const vx = Math.sin(phi) * Math.cos(theta) * speed;
      const vy = Math.cos(phi) * speed;
      const vz = Math.sin(phi) * Math.sin(theta) * speed;

      pos[i * 3] = 0;
      pos[i * 3 + 1] = 0;
      pos[i * 3 + 2] = 0;
      vel[i * 3] = vx;
      vel[i * 3 + 1] = vy;
      vel[i * 3 + 2] = vz;
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }
    return [pos, vel, col];
  }, [accent]);

  useFrame((state) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;
    if (startRef.current === null) startRef.current = state.clock.elapsedTime;

    const t = Math.min(1, (state.clock.elapsedTime - startRef.current) / DURATION);
    // Expo-out spatial spread so it bursts fast then settles.
    const spread = 1 - Math.pow(2, -10 * t);
    const attr = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3] = velocities[i * 3] * spread;
      arr[i * 3 + 1] = velocities[i * 3 + 1] * spread;
      arr[i * 3 + 2] = velocities[i * 3 + 2] * spread;
    }
    attr.needsUpdate = true;

    // Quick rise, long fade.
    mat.opacity = t < 0.15 ? (t / 0.15) * 0.9 : 0.9 * (1 - (t - 0.15) / 0.85);
    mesh.rotation.y = t * 0.4;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        size={0.035}
        vertexColors
        transparent
        opacity={0}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

interface ParticleBurstProps {
  /** Drives particle hue; defaults to the era-01 warm tone. */
  accent?: string;
  /** One-shot radial burst (transient) vs. the persistent ambient field. */
  burst?: boolean;
}

export default function ParticleBurst({ accent = "#d4a574", burst = false }: ParticleBurstProps) {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false }}
        style={{ background: "transparent" }}
      >
        {burst ? <BurstParticles accent={accent} /> : <AmbientParticles accent={accent} />}
      </Canvas>
    </div>
  );
}
