"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
} from "@react-three/postprocessing";
import type { BloomEffect, ChromaticAberrationEffect } from "postprocessing";
import * as THREE from "three";
import { useUIStore } from "@/lib/store";
import WeaveBackground from "./WeaveBackground";
import EraObject from "./EraObject";
import EraParticles from "./EraParticles";
import ImpactPost from "./ImpactPost";

/**
 * The fixed fullscreen Canvas. Everything visual lives here; everything
 * textual lives in the DOM overlays above it. aria-hidden — the real
 * content is the semantic article.
 */

function SceneReady() {
  const { gl, scene, camera } = useThree();
  const setReady = useUIStore((s) => s.setReady);

  useEffect(() => {
    let cancelled = false;
    // Precompile shaders before the loader lifts, so the first scroll
    // never hits a compilation stall.
    Promise.resolve(gl.compileAsync(scene, camera)).then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [gl, scene, camera, setReady]);

  return null;
}

export default function Scene() {
  const bloomRef = useRef<BloomEffect>(null);
  const chromaRef = useRef<ChromaticAberrationEffect>(null);

  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        camera={{ position: [0, 0, 5], fov: 50 }}
      >
        <color attach="background" args={["#000000"]} />

        <Suspense fallback={null}>
          {/* The Weave — fullscreen quad, renders first, owns the frame */}
          <WeaveBackground />

          {/* Era environment objects — glow through the fabric */}
          <EraObject />

          {/* Era particles — drifting in front of the fabric */}
          <EraParticles />

          <SceneReady />

          {/* Finale conductor — mutates effect params from scrollState */}
          <ImpactPost bloom={bloomRef} chroma={chromaRef} />

          <EffectComposer multisampling={0}>
            <Bloom
              ref={bloomRef}
              intensity={0.8}
              luminanceThreshold={0.42}
              luminanceSmoothing={0.85}
              mipmapBlur
            />
            <ChromaticAberration
              ref={chromaRef}
              offset={new THREE.Vector2(0.0004, 0.0004)}
            />
            <Vignette eskil={false} offset={0.3} darkness={0.85} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
