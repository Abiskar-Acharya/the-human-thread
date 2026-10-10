"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, lerp } from "@/lib/scroll";
import {
  sectionAt,
  nextSection,
  transitionBlend,
} from "@/lib/journey";
import { visualFor } from "@/lib/era-visuals";
import { activeNodesAt, nodeUvY, MAX_ACTIVE_NODES, NODE_WINDOW } from "@/lib/nodes";
import { weaveVertexShader, weaveFragmentShader, MAX_NODES } from "@/shaders/weave";

/**
 * The fullscreen weave quad. ONE ShaderMaterial, reused forever — the
 * single useFrame below writes every uniform for the frame: era colours
 * and weave parameters (lerped at boundaries), scroll velocity, finale
 * impact, and the active event-node knots.
 */

// Module-level scratch — zero per-frame allocation.
const _colA = new THREE.Color();
const _colB = new THREE.Color();

export default function WeaveBackground() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const viewport = useThree((s) => s.size);

  const uniforms = useMemo(
    () => ({
      uScrollProgress: { value: 0 },
      uScrollVelocity: { value: 0 },
      uEraColor: { value: new THREE.Color("#b8864f") },
      uEraColorNext: { value: new THREE.Color("#a87a4a") },
      uTransition: { value: 0 },
      uWeaveDensity: { value: 0.3 },
      uWeaveTension: { value: 0.2 },
      uFibreThickness: { value: 0.3 },
      uGlowIntensity: { value: 0.4 },
      uImpact: { value: 0 },
      uTime: { value: 0 },
      uAspect: { value: 16 / 9 },
      uNodePos: {
        value: Array.from({ length: MAX_NODES }, () => new THREE.Vector2(-10, -10)),
      },
      uNodeActivity: { value: new Array(MAX_NODES).fill(0) },
      uNodeSize: { value: new Array(MAX_NODES).fill(0) },
    }),
    []
  );

  useFrame((state) => {
    const mat = materialRef.current;
    if (!mat) return;
    const u = mat.uniforms;

    const p = scrollState.progress;
    const section = sectionAt(p);
    const next = nextSection(section);
    const cur = visualFor(section.id);
    const nxt = visualFor(next.id);
    const blend = transitionBlend(p, section);

    // Weave parameters — lerped through the boundary window
    u.uWeaveDensity.value = lerp(cur.weave.density, nxt.weave.density, blend);
    u.uWeaveTension.value = lerp(cur.weave.tension, nxt.weave.tension, blend);
    u.uFibreThickness.value = lerp(cur.weave.fibreThickness, nxt.weave.fibreThickness, blend);
    u.uGlowIntensity.value = lerp(cur.weave.glowIntensity, nxt.weave.glowIntensity, blend);

    // Colours — the shader mixes by uTransition
    _colA.set(cur.weave.color);
    _colB.set(nxt.weave.color);
    (u.uEraColor.value as THREE.Color).copy(_colA);
    (u.uEraColorNext.value as THREE.Color).copy(_colB);
    u.uTransition.value = blend;

    u.uScrollProgress.value = p;
    u.uScrollVelocity.value = scrollState.velocity;
    u.uImpact.value = scrollState.impact;
    u.uTime.value = state.clock.elapsedTime;
    u.uAspect.value = viewport.width / viewport.height;

    // Event-node knots — positions in weave UV space
    const nodes = activeNodesAt(p);
    const posArr = u.uNodePos.value as THREE.Vector2[];
    const actArr = u.uNodeActivity.value as number[];
    const sizeArr = u.uNodeSize.value as number[];
    for (let i = 0; i < MAX_ACTIVE_NODES; i++) {
      const n = nodes[i];
      if (!n) {
        actArr[i] = 0;
        posArr[i].set(-10, -10);
        sizeArr[i] = 0;
        continue;
      }
      const y = nodeUvY(n, p);
      posArr[i].set(n.uvX, y);
      // Activity fades at the window edges so knots weave in/out
      const t = Math.abs(n.p - p) / NODE_WINDOW;
      actArr[i] = Math.max(0, 1 - t * t);
      sizeArr[i] = n.significance / 5;
    }
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={weaveVertexShader}
        fragmentShader={weaveFragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
