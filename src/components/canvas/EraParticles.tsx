"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, lerp } from "@/lib/scroll";
import { sectionAt, nextSection, transitionBlend } from "@/lib/journey";
import { visualFor, type ParticleMotion } from "@/lib/era-visuals";

/**
 * EraParticles — THE particle system. One THREE.Points, one position
 * buffer, allocated once at the maximum count. Each era's config sets
 * how many particles draw, how they move, how fast, and their colour.
 * Motion is dispatched once per frame for all particles — no per-
 * particle branching, no allocation.
 */

const MAX_PARTICLES = 160;
const BOUND_X = 3.4;
const BOUND_Y = 2.4;

const _color = new THREE.Color();
const _target = new THREE.Color();

export default function EraParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material, seeds } = useMemo(() => {
    const positions = new Float32Array(MAX_PARTICLES * 3);
    const seeds = new Float32Array(MAX_PARTICLES * 4); // phase, radius, speed-var, lane
    for (let i = 0; i < MAX_PARTICLES; i++) {
      positions[i * 3] = (Math.random() * 2 - 1) * BOUND_X;
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * BOUND_Y;
      positions[i * 3 + 2] = Math.random() * 1.5 - 0.5;
      seeds[i * 4] = Math.random() * Math.PI * 2;
      seeds[i * 4 + 1] = 0.4 + Math.random() * 1.6;
      seeds[i * 4 + 2] = 0.6 + Math.random() * 0.8;
      seeds[i * 4 + 3] = Math.random();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: "#b8864f",
      size: 0.035,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
    });
    return { geometry, material, seeds };
  }, []);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;

    const p = scrollState.progress;
    const section = sectionAt(p);
    const next = nextSection(section);
    const cur = visualFor(section.id);
    const nxt = visualFor(next.id);
    const blend = transitionBlend(p, section);

    const count = Math.round(lerp(cur.particles.count, nxt.particles.count, blend));
    const speed = lerp(cur.particles.speed, nxt.particles.speed, blend);
    const motion: ParticleMotion = blend > 0.5 ? nxt.particles.motion : cur.particles.motion;

    geometry.setDrawRange(0, Math.min(count, MAX_PARTICLES));

    // Colour eases toward the current era accent
    _target.set(blend > 0.5 ? nxt.weave.color : cur.weave.color);
    _color.copy(material.color).lerp(_target, Math.min(delta * 3, 1));
    material.color.copy(_color);
    material.opacity = 0.35 + speed * 0.12;

    const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05) * speed;

    // One formula per frame, applied to all particles
    switch (motion) {
      case "drift":
        for (let i = 0; i < count; i++) {
          const s = seeds[i * 4];
          arr[i * 3] += Math.sin(t * 0.3 + s) * dt * 0.25;
          arr[i * 3 + 1] += Math.cos(t * 0.23 + s * 1.7) * dt * 0.2;
        }
        break;
      case "swirl":
        for (let i = 0; i < count; i++) {
          const s = seeds[i * 4];
          const r = seeds[i * 4 + 1];
          arr[i * 3] += Math.cos(t * 0.4 + s) * dt * 0.4 * r;
          arr[i * 3 + 1] += Math.sin(t * 0.4 + s) * dt * 0.35 * r;
        }
        break;
      case "rise":
        for (let i = 0; i < count; i++) {
          const v = seeds[i * 4 + 2];
          arr[i * 3 + 1] += dt * 0.6 * v;
          arr[i * 3] += Math.sin(t * 0.8 + seeds[i * 4]) * dt * 0.12;
        }
        break;
      case "fall":
        for (let i = 0; i < count; i++) {
          const v = seeds[i * 4 + 2];
          arr[i * 3 + 1] -= dt * 0.55 * v;
          arr[i * 3] += Math.sin(t + seeds[i * 4]) * dt * 0.1;
        }
        break;
      case "orbit":
        for (let i = 0; i < count; i++) {
          const s = seeds[i * 4];
          const r = seeds[i * 4 + 1];
          const a = t * 0.5 * seeds[i * 4 + 2] + s;
          // ease positions toward an orbital ring
          arr[i * 3] += (Math.cos(a) * r * 1.6 - arr[i * 3]) * dt * 0.8;
          arr[i * 3 + 1] += (Math.sin(a) * r - arr[i * 3 + 1]) * dt * 0.8;
        }
        break;
      case "flicker":
        for (let i = 0; i < count; i++) {
          const s = seeds[i * 4];
          arr[i * 3] += (Math.sin(t * 7 + s * 13.7) > 0.96 ? 1 : 0) * (Math.sin(s * 91.3) * 0.2);
          arr[i * 3 + 1] += Math.cos(t * 0.5 + s) * dt * 0.25;
        }
        break;
    }

    // Wrap at bounds so the field never empties
    for (let i = 0; i < count; i++) {
      if (arr[i * 3] > BOUND_X) arr[i * 3] = -BOUND_X;
      if (arr[i * 3] < -BOUND_X) arr[i * 3] = BOUND_X;
      if (arr[i * 3 + 1] > BOUND_Y) arr[i * 3 + 1] = -BOUND_Y;
      if (arr[i * 3 + 1] < -BOUND_Y) arr[i * 3 + 1] = BOUND_Y;
    }

    pos.needsUpdate = true;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} renderOrder={2} />;
}
