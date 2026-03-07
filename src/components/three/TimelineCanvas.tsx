"use client";

import { Canvas } from "@react-three/fiber";
import FloatingThread from "./FloatingThread";
import EraPortals from "./EraPortal";

interface TimelineCanvasProps {
  currentAccent: string;
  scrollProgress: number;
}

export default function TimelineCanvas({ currentAccent, scrollProgress }: TimelineCanvasProps) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none hidden md:block">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false }}
        style={{ background: "transparent" }}
      >
        <FloatingThread accent={currentAccent} scrollProgress={scrollProgress} />
        <EraPortals accent={currentAccent} scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
