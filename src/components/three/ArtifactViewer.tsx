"use client";

import { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Center, Environment } from "@react-three/drei";
import * as THREE from "three";

interface ModelProps {
  path: string;
  scale?: number;
  position?: [number, number, number];
}

function Model({ path, scale = 1, position = [0, 0, 0] }: ModelProps) {
  const { scene } = useGLTF(path);
  const ref = useRef<THREE.Group>(null);

  // Auto-rotate slowly
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <Center>
      <group ref={ref} position={position} scale={scale}>
        <primitive object={scene.clone()} />
      </group>
    </Center>
  );
}

function LoadingFallback() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#4a4a4a" wireframe />
    </mesh>
  );
}

interface ArtifactViewerProps {
  modelPath: string;
  modelName?: string;
  scale?: number;
  position?: [number, number, number];
}

export default function ArtifactViewer({
  modelPath,
  scale,
  position,
}: ArtifactViewerProps) {
  // Cleanup GLTF cache on unmount
  useEffect(() => {
    return () => {
      useGLTF.clear(modelPath);
    };
  }, [modelPath]);

  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <directionalLight position={[-3, -3, 2]} intensity={0.3} />
      <Suspense fallback={<LoadingFallback />}>
        <Model path={modelPath} scale={scale} position={position} />
        <Environment preset="studio" />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={2}
        maxDistance={8}
        autoRotate={false}
      />
    </Canvas>
  );
}
