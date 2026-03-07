"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FloatingThreadProps {
  accent: string;
  scrollProgress: number;
}

export default function FloatingThread({ accent, scrollProgress }: FloatingThreadProps) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 20; i++) {
      const t = (i / 19) * 2 - 1;
      pts.push(new THREE.Vector3(t * 6, 0, 0));
    }
    return pts;
  }, []);

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(curve.getPoints(19));
  }, [curve]);

  const material = useMemo(() => {
    return new THREE.LineBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.12,
      linewidth: 1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lineObject = useMemo(() => {
    return new THREE.Line(geometry, material);
  }, [geometry, material]);

  useFrame((state) => {
    const positions = lineObject.geometry.attributes.position;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < 20; i++) {
      const x = ((i / 19) * 2 - 1) * 6;
      const amplitude = 0.3 + scrollProgress * 0.2;
      const y = Math.sin(time * 0.5 + i * 0.5) * amplitude;
      const z = Math.cos(time * 0.3 + i * 0.7) * 0.15;

      positions.setXYZ(i, x, y, z);
    }
    positions.needsUpdate = true;

    const color = new THREE.Color(accent);
    material.color.lerp(color, 0.05);
  });

  return <primitive object={lineObject} />;
}
