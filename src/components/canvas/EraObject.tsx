"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, envelope } from "@/lib/scroll";
import { SECTIONS } from "@/lib/journey";
import { ERA_VISUALS, type EraObjectType } from "@/lib/era-visuals";

/**
 * EraObject — the 13 procedural environment objects, one per era,
 * generated from primitives (no GLB models, no external assets).
 * All 13 are built once; per frame each fades by an envelope over its
 * era's scroll range and rotates slowly. They render additively over
 * the weave, reading as forms glowing through the fabric.
 */

/* ---------- material + geometry helpers --------------------------- */

function lineMaterial(color: string): THREE.LineBasicMaterial {
  return new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    toneMapped: false,
  });
}

function pointsMaterial(color: string, size: number): THREE.PointsMaterial {
  return new THREE.PointsMaterial({
    color,
    size,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    toneMapped: false,
  });
}

function geomFrom(flat: number[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(flat, 3));
  return g;
}

/** Line strip through consecutive points. */
function strip(pts: number[][], mat: THREE.LineBasicMaterial): THREE.Line {
  return new THREE.Line(geomFrom(pts.flat()), mat);
}

/** Disconnected segments from point pairs. */
function segments(pairs: number[][], mat: THREE.LineBasicMaterial): THREE.LineSegments {
  return new THREE.LineSegments(geomFrom(pairs.flat()), mat);
}

function circlePts(r: number, n = 48, y = 0): number[][] {
  const out: number[][] = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push([Math.cos(a) * r, y, Math.sin(a) * r]);
  }
  return out;
}

function rand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ---------- the 13 builders --------------------------------------- */

function buildEraObject(type: EraObjectType, accent: string): THREE.Group {
  const g = new THREE.Group();
  const lm = () => lineMaterial(accent);

  switch (type) {
    case "ember-cloud": {
      const r = rand(11);
      const pts: number[] = [];
      for (let i = 0; i < 120; i++) {
        const th = r() * Math.PI * 2;
        const ph = Math.acos(2 * r() - 1);
        const rad = 0.4 + r() * 0.9;
        pts.push(
          rad * Math.sin(ph) * Math.cos(th),
          rad * Math.cos(ph) * 0.8,
          rad * Math.sin(ph) * Math.sin(th)
        );
      }
      g.add(new THREE.Points(geomFrom(pts), pointsMaterial(accent, 0.045)));
      break;
    }

    case "crystal-tree": {
      const pairs: number[][] = [];
      const grow = (x: number, y: number, z: number, ang: number, len: number, depth: number) => {
        const nx = x + Math.sin(ang) * len;
        const ny = y + Math.cos(ang) * len * 0.9;
        pairs.push([x, y, z], [nx, ny, z]);
        if (depth === 0) return;
        grow(nx, ny, z, ang - 0.55, len * 0.68, depth - 1);
        grow(nx, ny, z, ang + 0.55, len * 0.68, depth - 1);
      };
      grow(0, -1.0, 0, 0, 0.75, 4);
      g.add(segments(pairs, lm()));
      break;
    }

    case "campfire-ring": {
      g.add(strip(circlePts(0.9, 40, -0.5), lm()));
      const r = rand(31);
      const flames: number[][] = [];
      for (let i = 0; i < 9; i++) {
        const a = r() * Math.PI * 2;
        const rad = r() * 0.3;
        const x = Math.cos(a) * rad;
        const z = Math.sin(a) * rad;
        flames.push([x, -0.5, z], [x * 0.4, -0.5 + 0.5 + r() * 0.5, z * 0.4]);
      }
      g.add(segments(flames, lm()));
      break;
    }

    case "grid-plane": {
      const pairs: number[][] = [];
      const N = 8;
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * 2 - 1;
        pairs.push([t * 1.4, 0, -1.4], [t * 1.4, 0, 1.4]);
        pairs.push([-1.4, 0, t * 1.4], [1.4, 0, t * 1.4]);
      }
      const plane = segments(pairs, lm());
      plane.position.y = -0.4;
      plane.rotation.x = 0.12;
      g.add(plane);
      break;
    }

    case "stepped-pyramid": {
      const sizes = [1.2, 0.9, 0.62, 0.36];
      sizes.forEach((s, i) => {
        const box = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(s, 0.28, s)),
          lm()
        );
        box.position.y = -0.7 + i * 0.3;
        g.add(box);
      });
      break;
    }

    case "column-grove": {
      const heights = [1.0, 1.8, 1.2, 2.0, 1.4, 1.6, 1.0];
      heights.forEach((h, i) => {
        const col = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.07, 0.08, h, 6, 1)),
          lm()
        );
        col.position.set((i - 3) * 0.38, h / 2 - 1.1, 0);
        g.add(col);
      });
      break;
    }

    case "gothic-arch": {
      const arch = (w: number, h: number): number[][] => {
        const out: number[][] = [];
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          // two circle arcs meeting at a point
          const side = t < 0.5 ? -1 : 1;
          const tt = t < 0.5 ? t * 2 : (1 - t) * 2;
          const a = (Math.PI / 2.6) * tt;
          out.push([side * (w - Math.sin(a) * w), -0.9 + Math.cos(a) * h - (h - 1), 0]);
        }
        return out;
      };
      // Simpler: pointed arch via two quadratic strips
      const q = (sx: number): number[][] => {
        const out: number[][] = [];
        for (let i = 0; i <= 16; i++) {
          const t = i / 16;
          const x = sx * (1 - t);
          const y = -1 + 1.9 * t - 0.55 * t * t * (1 - Math.abs(sx) * 0);
          out.push([x, y, 0]);
        }
        return out;
      };
      g.add(strip(q(-0.7), lm()));
      g.add(strip(q(0.7), lm()));
      g.add(strip(q(-0.45), lm()));
      g.add(strip(q(0.45), lm()));
      void arch;
      break;
    }

    case "compass-rose": {
      g.add(strip(circlePts(1.0, 64), lm()));
      g.add(strip(circlePts(0.72, 48), lm()));
      const spokes: number[][] = [];
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const len = i % 4 === 0 ? 1.25 : i % 2 === 0 ? 1.0 : 0.82;
        spokes.push([0, 0, 0], [Math.cos(a) * len, 0, Math.sin(a) * len]);
      }
      const rose = segments(spokes, lm());
      g.add(rose);
      g.rotation.x = 0.9;
      break;
    }

    case "gear-train": {
      const gear = (r: number, teeth: number): THREE.Group => {
        const gg = new THREE.Group();
        gg.add(strip(circlePts(r, 48), lm()));
        gg.add(strip(circlePts(r * 0.25, 24), lm()));
        const ticks: number[][] = [];
        for (let i = 0; i < teeth; i++) {
          const a = (i / teeth) * Math.PI * 2;
          ticks.push(
            [Math.cos(a) * r, 0, Math.sin(a) * r],
            [Math.cos(a) * (r + 0.12), 0, Math.sin(a) * (r + 0.12)]
          );
        }
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2;
          ticks.push([0, 0, 0], [Math.cos(a) * r * 0.9, 0, Math.sin(a) * r * 0.9]);
        }
        gg.add(segments(ticks, lm()));
        gg.rotation.x = Math.PI / 2;
        return gg;
      };
      const g1 = gear(0.65, 12);
      const g2 = gear(0.42, 8);
      g1.position.set(-0.45, 0.1, 0);
      g2.position.set(0.68, -0.35, 0);
      g.add(g1, g2);
      break;
    }

    case "trench-wire": {
      const r = rand(101);
      for (let row = 0; row < 3; row++) {
        const pts: number[][] = [];
        for (let i = 0; i <= 22; i++) {
          const x = (i / 22) * 2.6 - 1.3;
          const y = row * 0.5 - 0.5 + (i % 2 === 0 ? 0.09 : -0.09) + (r() - 0.5) * 0.06;
          pts.push([x, y, 0]);
        }
        g.add(strip(pts, lm()));
      }
      break;
    }

    case "orbit-ring": {
      const tilts = [0.4, 1.1, 1.9];
      tilts.forEach((t, i) => {
        const ring = strip(circlePts(0.85 + i * 0.22, 64), lm());
        ring.rotation.set(t, i * 0.7, 0.2);
        g.add(ring);
      });
      const sat = new THREE.Points(
        geomFrom([0.85, 0.4, 0]),
        pointsMaterial(accent, 0.09)
      );
      g.add(sat);
      break;
    }

    case "circuit-web": {
      const r = rand(211);
      const nodes: number[] = [];
      const traces: number[][] = [];
      const grid: [number, number][] = [];
      for (let i = 0; i < 14; i++) {
        const x = Math.round((r() * 2.2 - 1.1) * 5) / 5;
        const y = Math.round((r() * 1.8 - 0.9) * 5) / 5;
        grid.push([x, y]);
        nodes.push(x, y, 0);
      }
      for (let i = 0; i < grid.length - 1; i++) {
        const [x1, y1] = grid[i];
        const [x2, y2] = grid[i + 1];
        // right-angle traces, like PCB routing
        traces.push([x1, y1, 0], [x2, y1, 0]);
        traces.push([x2, y1, 0], [x2, y2, 0]);
      }
      g.add(segments(traces, lm()));
      g.add(new THREE.Points(geomFrom(nodes), pointsMaterial(accent, 0.06)));
      break;
    }

    case "data-constellation": {
      const r = rand(307);
      const pts: number[] = [];
      const coords: [number, number, number][] = [];
      for (let i = 0; i < 40; i++) {
        const x = r() * 2.6 - 1.3;
        const y = r() * 2.0 - 1.0;
        const z = r() * 0.8 - 0.4;
        coords.push([x, y, z]);
        pts.push(x, y, z);
      }
      const links: number[][] = [];
      for (let i = 0; i < 26; i++) {
        const a = coords[Math.floor(r() * coords.length)];
        // link to the nearest of 3 random candidates
        let best: [number, number, number] | null = null;
        let bd = Infinity;
        for (let k = 0; k < 3; k++) {
          const b = coords[Math.floor(r() * coords.length)];
          const d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
          if (d > 0.001 && d < bd) {
            bd = d;
            best = b;
          }
        }
        if (best) links.push([...a], [...best]);
      }
      g.add(new THREE.Points(geomFrom(pts), pointsMaterial(accent, 0.05)));
      g.add(segments(links, lm()));
      break;
    }
  }

  return g;
}

/* ---------- the component ------------------------------------------ */

interface Entry {
  group: THREE.Group;
  materials: (THREE.LineBasicMaterial | THREE.PointsMaterial)[];
  range: [number, number];
  baseOpacity: number;
  rotationSpeed: number;
  drift: number;
}

export default function EraObject() {
  const rootRef = useRef<THREE.Group>(null);

  const entries = useMemo<Entry[]>(() => {
    const out: Entry[] = [];
    for (const section of SECTIONS) {
      if (section.eraId == null) continue;
      const vis = ERA_VISUALS[section.id];
      if (!vis) continue;
      const group = buildEraObject(vis.environment.objectType, vis.weave.color);
      group.scale.setScalar(vis.environment.scale * 1.15);
      group.position.set(1.6, 0, 0); // right of centre; era text sits left
      group.visible = false;
      const materials: Entry["materials"] = [];
      group.traverse((o) => {
        const m = (o as THREE.Line).material;
        if (m) materials.push(m as Entry["materials"][number]);
      });
      out.push({
        group,
        materials,
        range: section.range,
        baseOpacity: vis.environment.opacity,
        rotationSpeed: vis.environment.rotationSpeed,
        drift: section.eraId * 1.3,
      });
    }
    return out;
  }, []);

  useFrame((state, delta) => {
    const p = scrollState.progress;
    const t = state.clock.elapsedTime;
    for (const e of entries) {
      const [a, b] = e.range;
      const w = b - a;
      // Slightly overhang the range so adjacent objects crossfade
      const alpha =
        envelope(p, a - 0.01, a + w * 0.25, b - w * 0.25, b + 0.01) * e.baseOpacity;
      e.group.visible = alpha > 0.01;
      if (!e.group.visible) continue;
      for (const m of e.materials) m.opacity = alpha;
      e.group.rotation.y += e.rotationSpeed * delta;
      e.group.position.y = Math.sin(t * 0.3 + e.drift) * 0.12;
    }
  });

  return (
    <group ref={rootRef}>
      {entries.map((e, i) => (
        <primitive key={i} object={e.group} />
      ))}
    </group>
  );
}
