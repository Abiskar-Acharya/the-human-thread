"use client";

import { useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DodecahedronGeometry,
  DoubleSide,
  FogExp2,
  Group,
  HemisphereLight,
  InstancedMesh,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  PointLight,
  PointsMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from "three";
import {
  createInterpolatedStage,
  getStageProgress,
  sampleStageAtProgress,
  STAGE_COUNT,
} from "@/lib/cinema/stages";
import {
  evaluatePathFrame,
  evaluatePathPosition,
  localToWorld,
  mulberry32,
  STAGE_LANDMARKS,
  type StageLandmark,
} from "@/lib/cinema/worlds";
import {
  createContactShadowTexture,
  createGroundBiomeTextures,
  createLightShaftMaterial,
  type GroundBiome,
} from "@/lib/cinema/textures";
import type { CinemaRuntime, Vec3 } from "@/lib/cinema/cinema-state";
import Ridgelines from "./Ridgelines";

interface WorldProps {
  runtimeRef: MutableRefObject<CinemaRuntime>;
  isMobile: boolean;
  onSelectEra: (eraId: number, worldPos: Vec3) => void;
}

interface LandmarkProps {
  landmark: StageLandmark;
  worldPos: Vector3;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (eraId: number, worldPos: Vec3) => void;
  children: ReactNode;
}

function LandmarkTarget({
  landmark,
  worldPos,
  isHovered,
  onHover,
  onSelect,
  children,
}: LandmarkProps) {
  const id = `landmark-${landmark.eraId}`;
  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(id);
  };
  const handleOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(null);
  };
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(landmark.eraId, {
      x: worldPos.x,
      y: worldPos.y + landmark.chipHeight * 0.45,
      z: worldPos.z,
    });
  };

  // Note: Inside a stage group rotated by yaw, local +X = -right, so -localOffset[0] matches localToWorld().
  return (
    <group
      position={[-landmark.localOffset[0], landmark.localOffset[1], landmark.localOffset[2]]}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      {children}
      {isHovered && (
        <Html position={[0, landmark.chipHeight, 0]} center style={{ pointerEvents: "none" }}>
          <div className="cin-hover-chip" style={{ borderColor: landmark.accent }}>
            <span className="cin-hover-chip-eyebrow" style={{ color: landmark.accent }}>
              {landmark.subtitle}
            </span>
            <span className="cin-hover-chip-title">{landmark.name} · Open</span>
          </div>
        </Html>
      )}
    </group>
  );
}

/** Instanced helper that populates transform matrices deterministically. */
function InstancedProps({
  count,
  geometry,
  material,
  seed,
  areaX,
  areaZ,
  minScale,
  maxScale,
  offsetX = 0,
  offsetZ = 0,
  offsetY = 0,
  stretchY = 1,
  minBandX = 2.6,
}: {
  count: number;
  geometry: BufferGeometry;
  material: MeshStandardMaterial;
  seed: number;
  areaX: number;
  areaZ: number;
  minScale: number;
  maxScale: number;
  offsetX?: number;
  offsetZ?: number;
  offsetY?: number;
  stretchY?: number;
  minBandX?: number;
}) {
  const ref = useRef<InstancedMesh>(null);
  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const rng = mulberry32(seed);
    const dummy = new Object3D();
    for (let i = 0; i < count; i++) {
      const side = rng() > 0.5 ? 1 : -1;
      const x = offsetX + side * (minBandX + rng() * areaX);
      const z = offsetZ + (rng() - 0.5) * areaZ;
      const s = minScale + rng() * (maxScale - minScale);
      dummy.position.set(x, offsetY + s * stretchY * 0.5, z);
      dummy.rotation.set(0, rng() * Math.PI * 2, (rng() - 0.5) * 0.14);
      dummy.scale.set(s, s * stretchY, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, seed, areaX, areaZ, minScale, maxScale, offsetX, offsetZ, offsetY, stretchY, minBandX]);

  return <instancedMesh ref={ref} args={[geometry, material, count]} receiveShadow />;
}

export default function World({ runtimeRef, isMobile, onSelectEra }: WorldProps) {
  const { scene, camera } = useThree();
  const keyLightRef = useRef<DirectionalLight>(null);
  const rimLightRef = useRef<DirectionalLight>(null);
  const hemiLightRef = useRef<HemisphereLight>(null);
  const poolLightRef = useRef<PointLight>(null);
  const contactShadowRef = useRef<Mesh>(null);
  const fogRef = useRef<FogExp2>(null);
  const groundMatRef = useRef<MeshStandardMaterial>(null);
  const threadMatRef = useRef<MeshStandardMaterial>(null);
  const activeBiomeRef = useRef<GroundBiome>("dirt");

  const fireLightRef = useRef<PointLight>(null);
  const flameARef = useRef<Mesh>(null);
  const searchlightARef = useRef<Group>(null);
  const searchlightBRef = useRef<Group>(null);
  const droneARef = useRef<Group>(null);
  const droneBRef = useRef<Group>(null);
  const stageGroupRefs = useRef<(Group | null)[]>([]);
  const ridgeGroupRefs = useRef<(Group | null)[]>([]);

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const stageSample = useMemo(() => createInterpolatedStage(), []);
  const bgColor = useMemo(() => new Color("#1a151e"), []);
  const tmpColor = useMemo(() => new Color(), []);

  const frames = useMemo(
    () => Array.from({ length: STAGE_COUNT }, (_, i) => evaluatePathFrame(getStageProgress(i))),
    []
  );
  const landmarkWorldPositions = useMemo(
    () => STAGE_LANDMARKS.map((lm) => localToWorld(frames[lm.stageIndex], lm.localOffset)),
    [frames]
  );

  // Procedural ground biome textures & soft contact shadow disc
  const groundBiomeSet = useMemo(() => createGroundBiomeTextures(), []);
  const contactShadowTex = useMemo(() => createContactShadowTexture(), []);

  // Build wide curved ground ribbon (128m wide, 7 cross-section columns, tiling UVs, edge vignette falloff)
  const ribbonGeos = useMemo(() => {
    const steps = isMobile ? 120 : 210;
    const offsets = [-64, -22, -7.5, 0, 7.5, 22, 64];
    const vFalloff = [0.02, 0.14, 0.54, 0.92, 0.54, 0.14, 0.02];
    const uCoords = [0.0, 0.32, 0.44, 0.5, 0.56, 0.68, 1.0];
    const cols = offsets.length;

    const positions = new Float32Array((steps + 1) * cols * 3);
    const uvs = new Float32Array((steps + 1) * cols * 2);
    const colors = new Float32Array((steps + 1) * cols * 3);
    const indices: number[] = [];

    const threadPositions = new Float32Array((steps + 1) * 2 * 3);
    const threadIndices: number[] = [];
    const threadHalfW = 0.1;

    const p = new Vector3();
    const r = new Vector3();
    const up = new Vector3(0, 1, 0);

    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const u = -0.05 + frac * 1.1;
      evaluatePathPosition(u, p);
      const fr = evaluatePathFrame(u);
      r.crossVectors(fr.tangent, up).normalize();

      for (let c = 0; c < cols; c++) {
        const vi = i * cols + c;
        const off = offsets[c];
        positions[vi * 3] = p.x + r.x * off;
        positions[vi * 3 + 1] = p.y - 0.01;
        positions[vi * 3 + 2] = p.z + r.z * off;

        uvs[vi * 2] = uCoords[c];
        uvs[vi * 2 + 1] = frac;

        const shade = vFalloff[c];
        colors[vi * 3] = shade;
        colors[vi * 3 + 1] = shade;
        colors[vi * 3 + 2] = shade;
      }

      if (i < steps) {
        for (let c = 0; c < cols - 1; c++) {
          const a = i * cols + c;
          const b = a + 1;
          const cIdx = a + cols;
          const d = cIdx + 1;
          indices.push(a, cIdx, b, b, cIdx, d);
        }
      }

      // Luminous inlaid Human Thread spine
      const ti = i * 6;
      threadPositions[ti] = p.x - r.x * threadHalfW;
      threadPositions[ti + 1] = p.y + 0.025;
      threadPositions[ti + 2] = p.z - r.z * threadHalfW;
      threadPositions[ti + 3] = p.x + r.x * threadHalfW;
      threadPositions[ti + 4] = p.y + 0.025;
      threadPositions[ti + 5] = p.z + r.z * threadHalfW;

      if (i < steps) {
        const a = i * 2;
        const b = a + 1;
        const cIdx = a + 2;
        const d = a + 3;
        threadIndices.push(a, cIdx, b, b, cIdx, d);
      }
    }

    const ground = new BufferGeometry();
    ground.setAttribute("position", new BufferAttribute(positions, 3));
    ground.setAttribute("uv", new BufferAttribute(uvs, 2));
    ground.setAttribute("color", new BufferAttribute(colors, 3));
    ground.setIndex(indices);
    ground.computeVertexNormals();

    const thread = new BufferGeometry();
    thread.setAttribute("position", new BufferAttribute(threadPositions, 3));
    thread.setIndex(threadIndices);
    thread.computeVertexNormals();

    const contactShadow = new CircleGeometry(0.72, 24);
    contactShadow.rotateX(-Math.PI / 2);

    return { ground, thread, contactShadow };
  }, [isMobile]);

  // Shared geometries, materials, and soft Fresnel shader light shafts
  const shared = useMemo(() => {
    const geos = {
      box: new BoxGeometry(1, 1, 1),
      cylinder: new CylinderGeometry(0.5, 0.5, 1, 14),
      column: new CylinderGeometry(0.32, 0.36, 5.4, 14),
      cone: new ConeGeometry(0.5, 1, 12),
      pyramid: new ConeGeometry(5.2, 6.8, 4),
      shaft: new ConeGeometry(3.8, 15, 18, 1, true),
      searchlight: new ConeGeometry(2.8, 22, 14, 1, true),
      floodBeam: new ConeGeometry(3.4, 14, 16, 1, true),
      sphere: new SphereGeometry(1, 14, 12),
      rock: new DodecahedronGeometry(1, 0),
      plane: new PlaneGeometry(1, 1),
      ring: new TorusGeometry(1.1, 0.09, 8, 24),
      grass: new ConeGeometry(0.035, 0.45, 4),
      grain: new CylinderGeometry(0.03, 0.045, 0.92, 5),
      handPalm: new SphereGeometry(0.22, 8, 8),
      handFinger: new CylinderGeometry(0.032, 0.038, 0.3, 6),
      halfArch: new TorusGeometry(6.0, 0.16, 8, 32, Math.PI),
    };

    const mats = {
      darkStone: new MeshStandardMaterial({ color: "#4e494f", roughness: 0.9, metalness: 0.05, flatShading: true }),
      rockWarm: new MeshStandardMaterial({ color: "#685a50", roughness: 0.92, metalness: 0.04, flatShading: true }),
      silhouette: new MeshStandardMaterial({ color: "#2d2520", roughness: 0.94, metalness: 0.04 }),
      savannaWood: new MeshStandardMaterial({ color: "#4d3524", roughness: 0.9, metalness: 0.02 }),
      savannaCanopy: new MeshStandardMaterial({ color: "#5c4a2a", roughness: 0.92, metalness: 0.0 }),
      grass: new MeshStandardMaterial({ color: "#9c7e42", roughness: 0.88, metalness: 0.0 }),
      ember: new MeshStandardMaterial({
        color: "#ffb059",
        emissive: new Color("#ff6e1a"),
        emissiveIntensity: 3.4,
        roughness: 0.25,
      }),
      flame: new MeshBasicMaterial({
        color: "#ff9b38",
        transparent: true,
        opacity: 0.85,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
      ochreWall: new MeshStandardMaterial({ color: "#785d46", roughness: 0.92, metalness: 0.0 }),
      ochreStencil: new MeshStandardMaterial({
        color: "#e3813d",
        emissive: new Color("#8a3c12"),
        emissiveIntensity: 0.55,
        roughness: 0.82,
      }),
      ochreHalo: new MeshBasicMaterial({
        color: "#c96228",
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
      }),
      mudbrick: new MeshStandardMaterial({ color: "#8c7250", roughness: 0.92, metalness: 0.0 }),
      terraceGreen: new MeshStandardMaterial({ color: "#687842", roughness: 0.9, metalness: 0.0 }),
      grain: new MeshStandardMaterial({ color: "#c9ae52", roughness: 0.82, metalness: 0.02 }),
      ziggurat: new MeshStandardMaterial({ color: "#9c7b40", roughness: 0.84, metalness: 0.06 }),
      river: new MeshStandardMaterial({
        color: "#22465c",
        emissive: new Color("#1a2d3a"),
        emissiveIntensity: 0.3,
        roughness: 0.14,
        metalness: 0.78,
      }),
      marble: new MeshStandardMaterial({ color: "#e3dcd0", roughness: 0.46, metalness: 0.08 }),
      castle: new MeshStandardMaterial({ color: "#615954", roughness: 0.86, metalness: 0.06 }),
      roofSlate: new MeshStandardMaterial({ color: "#3d3d4a", roughness: 0.78, metalness: 0.12 }),
      warmWindow: new MeshStandardMaterial({
        color: "#ffe0a3",
        emissive: new Color("#ffaa40"),
        emissiveIntensity: 2.8,
        roughness: 0.2,
      }),
      sailCanvas: new MeshStandardMaterial({
        color: "#dfd4be",
        roughness: 0.86,
        side: DoubleSide,
      }),
      brick: new MeshStandardMaterial({ color: "#78413a", roughness: 0.88, metalness: 0.04 }),
      steel: new MeshStandardMaterial({ color: "#687480", roughness: 0.48, metalness: 0.65 }),
      gantryRed: new MeshStandardMaterial({ color: "#9e4438", roughness: 0.56, metalness: 0.42 }),
      rocket: new MeshStandardMaterial({
        color: "#f2f5f7",
        emissive: new Color("#314854"),
        emissiveIntensity: 0.28,
        roughness: 0.32,
        metalness: 0.24,
      }),
      rocketBand: new MeshStandardMaterial({ color: "#22262e", roughness: 0.45, metalness: 0.3 }),
      launchGlow: new MeshStandardMaterial({
        color: "#a8ecff",
        emissive: new Color("#4ec4eb"),
        emissiveIntensity: 3.2,
        roughness: 0.2,
      }),
      regolith: new MeshStandardMaterial({ color: "#5e6a73", roughness: 0.92, metalness: 0.02 }),
      server: new MeshStandardMaterial({ color: "#223047", roughness: 0.42, metalness: 0.58 }),
      neonBlue: new MeshStandardMaterial({
        color: "#78b4ff",
        emissive: new Color("#3e86f5"),
        emissiveIntensity: 3.0,
        roughness: 0.15,
      }),
      glassTower: new MeshStandardMaterial({
        color: "#2a2742",
        emissive: new Color("#1d1733"),
        emissiveIntensity: 0.35,
        roughness: 0.18,
        metalness: 0.82,
      }),
      neonViolet: new MeshStandardMaterial({
        color: "#c096f5",
        emissive: new Color("#8a54cc"),
        emissiveIntensity: 2.8,
        roughness: 0.15,
      }),
      duskSun: new MeshBasicMaterial({ color: "#f0a95e", transparent: true, opacity: 0.78 }),
      shafts: STAGE_LANDMARKS.map((lm) => createLightShaftMaterial(lm.accent, 0.14)),
      searchlightMat: createLightShaftMaterial("#e6f2de", 0.2),
      floodBeamMat: createLightShaftMaterial("#b8eeff", 0.22),
      gridMat: new LineBasicMaterial({ color: "#5496eb", transparent: true, opacity: 0.55 }),
      constellationLineMat: new LineBasicMaterial({
        color: "#c49cf5",
        transparent: true,
        opacity: 0.58,
      }),
      constellationDotMat: new PointsMaterial({
        color: "#f0e2ff",
        size: 0.26,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      }),
      hoverGlow: new MeshStandardMaterial({
        color: "#f5ecdd",
        emissive: new Color("#b8864f"),
        emissiveIntensity: 1.2,
        roughness: 0.38,
        metalness: 0.2,
      }),
      contactShadow: new MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      }),
    };

    // Compact Neon horizon grid for Stage 12 so it stays cleanly inside Stage 12
    const gridVerts: number[] = [];
    for (let i = -14; i <= 14; i += 2) {
      gridVerts.push(i * 1.2, 0.04, -10, i * 1.2, 0.04, 14);
    }
    for (let j = -10; j <= 14; j += 2) {
      gridVerts.push(-16.8, 0.04, j, 16.8, 0.04, j);
    }
    const gridGeo = new BufferGeometry();
    gridGeo.setAttribute("position", new BufferAttribute(new Float32Array(gridVerts), 3));

    // AI Constellation nodes & edges for Stage 13
    const rng = mulberry32(13001);
    const nodeCount = 30;
    const nodePts = new Float32Array(nodeCount * 3);
    const edgePts: number[] = [];
    const nodes: Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const v = new Vector3((rng() - 0.5) * 20, 4.8 + rng() * 5.8, -6.5 + (rng() - 0.5) * 14);
      nodes.push(v);
      nodePts[i * 3] = v.x;
      nodePts[i * 3 + 1] = v.y;
      nodePts[i * 3 + 2] = v.z;
    }
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 6.0) {
          edgePts.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }
    const constellationNodesGeo = new BufferGeometry();
    constellationNodesGeo.setAttribute("position", new BufferAttribute(nodePts, 3));
    const constellationEdgesGeo = new BufferGeometry();
    constellationEdgesGeo.setAttribute("position", new BufferAttribute(new Float32Array(edgePts), 3));

    return { geos, mats, gridGeo, constellationNodesGeo, constellationEdgesGeo };
  }, [contactShadowTex]);

  useEffect(() => {
    return () => {
      ribbonGeos.ground.dispose();
      ribbonGeos.thread.dispose();
      ribbonGeos.contactShadow.dispose();
      groundBiomeSet.dispose();
      contactShadowTex.dispose();
      shared.gridGeo.dispose();
      shared.constellationNodesGeo.dispose();
      shared.constellationEdgesGeo.dispose();
      Object.values(shared.geos).forEach((g) => g.dispose());
      Object.values(shared.mats).forEach((m) => {
        if (Array.isArray(m)) m.forEach((s) => s.dispose());
        else m.dispose();
      });
    };
  }, [ribbonGeos, groundBiomeSet, contactShadowTex, shared]);

  const handleHover = (id: string | null) => {
    runtimeRef.current.hoveredId = id;
    setHoveredId(id);
    document.body.style.cursor = id ? "pointer" : "auto";
    runtimeRef.current.invalidate?.();
  };

  useFrame((state) => {
    const rt = runtimeRef.current;
    const p = rt.dampedProgress;
    const sample = sampleStageAtProgress(p, stageSample);
    const w = sample.world;

    bgColor.set(w.fogColor);
    scene.background = bgColor;
    if (fogRef.current) {
      fogRef.current.color.set(w.fogColor);
      fogRef.current.density = w.fogDensity;
    }

    const wp = rt.walkerWorldPos;
    // Raking shadow-casting directional key light
    if (keyLightRef.current) {
      keyLightRef.current.position.set(wp.x + 8.5, wp.y + 6.8, wp.z + 5.5);
      keyLightRef.current.target.position.set(wp.x, wp.y, wp.z);
      keyLightRef.current.target.updateMatrixWorld();
      keyLightRef.current.color.set(w.keyColor);
      keyLightRef.current.intensity = w.keyIntensity;
    }
    // Dynamic camera-relative rim light positioned strictly behind the walker to sculpt silhouette
    if (rimLightRef.current) {
      let dx = wp.x - camera.position.x;
      let dz = wp.z - camera.position.z;
      const len = Math.hypot(dx, dz) || 1;
      dx /= len;
      dz /= len;
      const sideX = -dz;
      const sideZ = dx;
      rimLightRef.current.position.set(
        wp.x + dx * 8.0 + sideX * 3.2,
        wp.y + 4.5,
        wp.z + dz * 8.0 + sideZ * 3.2
      );
      rimLightRef.current.target.position.set(wp.x, wp.y + 0.85, wp.z);
      rimLightRef.current.target.updateMatrixWorld();
      rimLightRef.current.color.set(w.rimColor);
      rimLightRef.current.intensity = w.rimIntensity;
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.color.set(w.skyHorizon);
      hemiLightRef.current.groundColor.set(w.groundColor);
      hemiLightRef.current.intensity = w.ambientIntensity;
    }
    if (poolLightRef.current) {
      poolLightRef.current.position.set(wp.x + 0.6, wp.y + 3.1, wp.z + 0.6);
      poolLightRef.current.color.set(w.groundPoolColor);
      poolLightRef.current.intensity = w.groundPoolIntensity;
    }
    if (contactShadowRef.current) {
      contactShadowRef.current.position.set(wp.x, wp.y + 0.018, wp.z);
    }

    if (groundMatRef.current) {
      groundMatRef.current.color.set(w.groundColor);
      groundMatRef.current.roughness = w.groundRoughness;
      if (activeBiomeRef.current !== w.groundBiome) {
        activeBiomeRef.current = w.groundBiome;
        const pair = groundBiomeSet.biomes[w.groundBiome];
        groundMatRef.current.map = pair.map;
        groundMatRef.current.bumpMap = pair.bumpMap;
        groundMatRef.current.needsUpdate = true;
      }
    }
    if (threadMatRef.current) {
      tmpColor.set(sample.accent);
      threadMatRef.current.color.copy(tmpColor);
      threadMatRef.current.emissive.copy(tmpColor);
      threadMatRef.current.emissiveIntensity = p > 0.85 ? 2.6 : 1.5;
    }

    // Subtle ambient motion for fire, searchlights & drones
    const t = state.clock.elapsedTime;
    if (fireLightRef.current) {
      fireLightRef.current.intensity = 6.2 + Math.sin(t * 7.2) * 0.9 + Math.cos(t * 11.5) * 0.5;
    }
    if (flameARef.current) {
      flameARef.current.scale.set(
        0.55 + Math.sin(t * 9.0) * 0.06,
        1.15 + Math.cos(t * 12.0) * 0.16,
        0.55
      );
    }
    if (searchlightARef.current) {
      searchlightARef.current.rotation.z = Math.sin(t * 0.42) * 0.28 + 0.34;
    }
    if (searchlightBRef.current) {
      searchlightBRef.current.rotation.z = Math.cos(t * 0.36) * 0.24 - 0.38;
    }
    if (droneARef.current) {
      droneARef.current.position.y = 4.4 + Math.sin(t * 1.1) * 0.35;
      droneARef.current.position.x = 2.4 + Math.cos(t * 0.45) * 1.0;
    }
    if (droneBRef.current) {
      droneBRef.current.position.y = 5.4 + Math.cos(t * 0.9) * 0.4;
      droneBRef.current.position.x = -2.8 + Math.sin(t * 0.38) * 1.2;
    }

    // Distance-cull stages tightly so neighboring props/arches never bleed into the active era shot
    const sFloat = p * (STAGE_COUNT - 1);
    const inPullback = p > 0.94;
    for (let i = 0; i < STAGE_COUNT; i++) {
      const grp = stageGroupRefs.current[i];
      if (!grp) continue;
      grp.visible = inPullback || Math.abs(sFloat - i) < 0.72;
    }

    if (hoveredId && hoveredId.startsWith("landmark-")) {
      const eraId = parseInt(hoveredId.replace("landmark-", ""), 10);
      const lm = STAGE_LANDMARKS[eraId - 1];
      if (lm) {
        shared.mats.hoverGlow.emissive.set(lm.accent);
      }
    }
  });

  const lmMat = (eraId: number, base: MeshStandardMaterial) =>
    hoveredId === `landmark-${eraId}` ? shared.mats.hoverGlow : base;

  const setStageRef = (idx: number) => (el: Group | null) => {
    stageGroupRefs.current[idx] = el;
  };

  const initialBiome = groundBiomeSet.biomes.dirt;

  return (
    <group name="human-thread-world">
      <fogExp2 ref={fogRef} attach="fog" args={["#0c0806", 0.02]} />

      {/* Museum-diorama low-key chiaroscuro lighting rig */}
      <hemisphereLight ref={hemiLightRef} args={["#2a170c", "#38291c", 0.2]} />
      <directionalLight
        ref={keyLightRef}
        position={[8.5, 6.8, 5.5]}
        intensity={3.9}
        color="#f7bc72"
        castShadow
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.03}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
      />
      <directionalLight
        ref={rimLightRef}
        position={[-7.5, 4.5, -8.5]}
        intensity={3.5}
        color="#ffe6bd"
      />
      <pointLight
        ref={poolLightRef}
        position={[0.6, 3.1, 0.6]}
        color="#e8b474"
        intensity={4.1}
        distance={10.5}
        decay={1.85}
      />

      {/* Far atmospheric silhouette ridgelines / skylines */}
      <Ridgelines runtimeRef={runtimeRef} groupRefs={ridgeGroupRefs} />

      {/* Wide lit textured ground ribbon */}
      <mesh geometry={ribbonGeos.ground} receiveShadow>
        <meshStandardMaterial
          ref={groundMatRef}
          color="#38291c"
          map={initialBiome.map}
          bumpMap={initialBiome.bumpMap}
          bumpScale={0.22}
          roughness={0.68}
          metalness={0.14}
          vertexColors
        />
      </mesh>

      {/* Soft grounded contact shadow under walker */}
      <mesh
        ref={contactShadowRef}
        geometry={ribbonGeos.contactShadow}
        material={shared.mats.contactShadow}
        position={[0, 0.018, 0]}
      />

      {/* Luminous Human Thread Spine inlaid along the path */}
      <mesh geometry={ribbonGeos.thread}>
        <meshStandardMaterial
          ref={threadMatRef}
          color="#b8864f"
          emissive="#b8864f"
          emissiveIntensity={1.5}
          roughness={0.22}
        />
      </mesh>

      {/* ── STAGE 1: Deep Origins (Savanna dusk, acacias, herd silhouettes, grass) ── */}
      <group ref={setStageRef(0)} position={frames[0].position} rotation={[0, frames[0].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[0]}
          worldPos={landmarkWorldPositions[0]}
          isHovered={hoveredId === "landmark-1"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          <mesh geometry={shared.geos.cylinder} material={lmMat(1, shared.mats.savannaWood)} position={[0, 2.2, 0]} scale={[0.48, 4.4, 0.48]} castShadow />
          <mesh geometry={shared.geos.cylinder} material={lmMat(1, shared.mats.savannaWood)} position={[-0.9, 3.85, 0.1]} rotation={[0, 0, 0.62]} scale={[0.2, 1.9, 0.2]} castShadow />
          <mesh geometry={shared.geos.cylinder} material={lmMat(1, shared.mats.savannaWood)} position={[0.9, 3.9, -0.1]} rotation={[0, 0, -0.58]} scale={[0.18, 1.8, 0.18]} castShadow />
          <mesh geometry={shared.geos.cylinder} material={lmMat(1, shared.mats.savannaCanopy)} position={[0, 4.55, 0]} scale={[5.6, 0.56, 4.2]} castShadow />
          <mesh geometry={shared.geos.cylinder} material={lmMat(1, shared.mats.savannaCanopy)} position={[1.6, 4.25, 0.4]} scale={[3.4, 0.42, 2.8]} />
        </LandmarkTarget>
        {/* Secondary acacia further along the savanna */}
        <group position={[-8.6, 0, 14.5]} scale={[0.78, 0.78, 0.78]}>
          <mesh geometry={shared.geos.cylinder} material={shared.mats.savannaWood} position={[0, 2.2, 0]} scale={[0.45, 4.4, 0.45]} />
          <mesh geometry={shared.geos.cylinder} material={shared.mats.savannaCanopy} position={[0, 4.5, 0]} scale={[4.8, 0.5, 3.6]} />
        </group>
        {/* Savanna herd silhouettes on distant ridge */}
        {[
          [-9.5, 0, 16.2],
          [-11.4, 0, 17.6],
          [-13.0, 0, 16.8],
          [-14.6, 0, 18.4],
          [-16.2, 0, 17.2],
        ].map(([x, y, z], i) => (
          <group key={i} position={[x, y, z]} rotation={[0, 0.4 + i * 0.25, 0]} scale={0.75 + (i % 3) * 0.14}>
            <mesh geometry={shared.geos.sphere} material={shared.mats.silhouette} position={[0, 0.72, 0]} scale={[0.26, 0.24, 0.52]} />
            <mesh geometry={shared.geos.cylinder} material={shared.mats.silhouette} position={[0, 0.96, 0.42]} rotation={[0.4, 0, 0]} scale={[0.14, 0.48, 0.14]} />
            <mesh geometry={shared.geos.cylinder} material={shared.mats.silhouette} position={[0.14, 0.36, 0.28]} scale={[0.06, 0.72, 0.06]} />
            <mesh geometry={shared.geos.cylinder} material={shared.mats.silhouette} position={[-0.14, 0.36, -0.28]} scale={[0.06, 0.72, 0.06]} />
          </group>
        ))}
        <InstancedProps count={isMobile ? 48 : 110} geometry={shared.geos.grass} material={shared.mats.grass} seed={101} areaX={10} areaZ={22} offsetZ={6} minScale={0.55} maxScale={1.25} stretchY={1.0} minBandX={2.6} />
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[0]} position={[3.8, 7.2, 4.8]} rotation={[0, 0, -0.2]} />
      </group>

      {/* ── STAGE 2: Neanderthals (Glacial cave mouth & flickering hearth fire) ── */}
      <group ref={setStageRef(1)} position={frames[1].position} rotation={[0, frames[1].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[1]}
          worldPos={landmarkWorldPositions[1]}
          isHovered={hoveredId === "landmark-2"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Craggy faceted rocky cave arch (no smooth giant orbs) */}
          <group scale={[0.82, 0.82, 0.82]}>
            <mesh geometry={shared.geos.rock} material={lmMat(2, shared.mats.rockWarm)} position={[0, 2.9, -2.0]} scale={[4.0, 3.0, 2.4]} rotation={[0.2, 0.4, 0.1]} castShadow receiveShadow />
            <mesh geometry={shared.geos.rock} material={lmMat(2, shared.mats.rockWarm)} position={[-2.4, 1.8, 0.2]} scale={[1.65, 2.5, 2.0]} rotation={[0.4, 0.2, 0.25]} castShadow receiveShadow />
            <mesh geometry={shared.geos.rock} material={lmMat(2, shared.mats.rockWarm)} position={[2.4, 2.0, 0.2]} scale={[1.75, 2.6, 2.1]} rotation={[0.15, 0.7, -0.2]} castShadow receiveShadow />
            <mesh geometry={shared.geos.rock} material={lmMat(2, shared.mats.rockWarm)} position={[0, 4.2, -0.1]} scale={[3.4, 1.15, 2.1]} rotation={[0.1, 0.3, 0.05]} />
            {/* Dark interior hollow illuminated by hearth */}
            <mesh geometry={shared.geos.box} material={shared.mats.silhouette} position={[0, 1.5, -0.5]} scale={[3.2, 3.0, 1.4]} />
            {/* Hearth fire */}
            <mesh geometry={shared.geos.sphere} material={shared.mats.ember} position={[-0.2, 0.28, 1.6]} scale={[0.68, 0.36, 0.68]} />
            <mesh ref={flameARef} geometry={shared.geos.cone} material={shared.mats.flame} position={[-0.2, 0.95, 1.6]} scale={[0.62, 1.4, 0.62]} />
            <pointLight ref={fireLightRef} position={[-0.2, 1.5, 2.0]} color="#ff923a" intensity={6.8} distance={20} decay={1.55} />
          </group>
        </LandmarkTarget>
        <InstancedProps count={isMobile ? 12 : 22} geometry={shared.geos.rock} material={shared.mats.darkStone} seed={202} areaX={10} areaZ={18} offsetZ={10} minScale={0.35} maxScale={0.95} stretchY={0.7} minBandX={3.8} />
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[1]} position={[1.6, 7.0, 12.8]} rotation={[0, 0, 0.22]} />
      </group>

      {/* ── STAGE 3: Hunter-Gatherers (Long cave-art wall with ochre hand stencils) ── */}
      <group ref={setStageRef(2)} position={frames[2].position} rotation={[0, frames[2].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[2]}
          worldPos={landmarkWorldPositions[2]}
          isHovered={hoveredId === "landmark-3"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Long rock wall angled gently toward the Stage 3 push-in camera */}
          <group rotation={[0, 0.35, 0]}>
            <mesh geometry={shared.geos.box} material={lmMat(3, shared.mats.ochreWall)} position={[0, 2.3, 0]} scale={[1.0, 4.6, 15.0]} castShadow receiveShadow />
            {/* Ochre hand stencils with halo facing the camera (+X side in local frame) */}
            {[-5.2, -3.2, -1.2, 0.8, 2.8, 4.8].map((zOff, idx) => (
              <group key={zOff} position={[-0.56, 1.5 + (idx % 3) * 0.38, zOff]} rotation={[0, Math.PI, 0]}>
                <mesh geometry={shared.geos.sphere} material={shared.mats.ochreHalo} scale={[0.12, 0.56, 0.48]} />
                <mesh geometry={shared.geos.handPalm} material={shared.mats.ochreStencil} scale={[0.25, 1.0, 0.85]} />
                <mesh geometry={shared.geos.handFinger} material={shared.mats.ochreStencil} position={[0, 0.26, -0.14]} rotation={[0.35, 0, 0]} />
                <mesh geometry={shared.geos.handFinger} material={shared.mats.ochreStencil} position={[0, 0.31, -0.07]} rotation={[0.14, 0, 0]} />
                <mesh geometry={shared.geos.handFinger} material={shared.mats.ochreStencil} position={[0, 0.34, 0]} />
                <mesh geometry={shared.geos.handFinger} material={shared.mats.ochreStencil} position={[0, 0.31, 0.07]} rotation={[-0.14, 0, 0]} />
                <mesh geometry={shared.geos.handFinger} material={shared.mats.ochreStencil} position={[0, 0.22, 0.16]} rotation={[-0.55, 0, 0]} />
              </group>
            ))}
            {/* Painted bison silhouettes */}
            {[-2.2, 1.9].map((zOff) => (
              <group key={`b-${zOff}`} position={[-0.58, 2.65, zOff]}>
                <mesh geometry={shared.geos.sphere} material={shared.mats.ochreStencil} scale={[0.08, 0.4, 0.72]} />
                <mesh geometry={shared.geos.sphere} material={shared.mats.ochreStencil} position={[0, 0.18, 0.54]} scale={[0.08, 0.3, 0.32]} />
              </group>
            ))}
          </group>
        </LandmarkTarget>
        <InstancedProps count={isMobile ? 10 : 20} geometry={shared.geos.rock} material={shared.mats.darkStone} seed={303} areaX={9} areaZ={16} offsetZ={-4} minScale={0.5} maxScale={1.1} stretchY={1.3} minBandX={4.4} />
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[2]} position={[2.6, 6.8, -4.8]} rotation={[0, 0, -0.18]} />
      </group>

      {/* ── STAGE 4: Agricultural Revolution (Terraces, mudbrick huts, grain silo, golden grain) ── */}
      <group ref={setStageRef(3)} position={frames[3].position} rotation={[0, frames[3].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[3]}
          worldPos={landmarkWorldPositions[3]}
          isHovered={hoveredId === "landmark-4"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Multi-tier mudbrick huts with framed glowing doorway facing camera (-Z) */}
          <mesh geometry={shared.geos.box} material={lmMat(4, shared.mats.mudbrick)} position={[0, 1.4, 0]} scale={[3.4, 2.8, 3.2]} castShadow receiveShadow />
          <mesh geometry={shared.geos.box} material={shared.mats.warmWindow} position={[0, 0.92, -1.64]} scale={[0.98, 1.25, 0.12]} />
          <mesh geometry={shared.geos.box} material={shared.mats.savannaWood} position={[0, 0.92, -1.68]} scale={[0.08, 1.3, 0.08]} />
          <mesh geometry={shared.geos.box} material={shared.mats.savannaWood} position={[0, 1.16, -1.68]} scale={[1.04, 0.08, 0.08]} />
          <mesh geometry={shared.geos.box} material={lmMat(4, shared.mats.mudbrick)} position={[-2.8, 1.0, 2.2]} scale={[2.4, 2.0, 2.4]} castShadow receiveShadow />
          {/* Domed grain silo */}
          <mesh geometry={shared.geos.cylinder} material={lmMat(4, shared.mats.grain)} position={[2.6, 1.35, 1.6]} scale={[1.8, 2.7, 1.8]} castShadow />
          <mesh geometry={shared.geos.sphere} material={lmMat(4, shared.mats.grain)} position={[2.6, 2.7, 1.6]} scale={[0.92, 0.72, 0.92]} />
        </LandmarkTarget>
        {/* Multi-level terraced fields flanking both sides */}
        <mesh geometry={shared.geos.box} material={shared.mats.terraceGreen} position={[8.2, 0.45, 8]} scale={[8.5, 0.9, 24]} receiveShadow />
        <mesh geometry={shared.geos.box} material={shared.mats.mudbrick} position={[11.4, 1.2, 8]} scale={[6.0, 1.0, 22]} receiveShadow />
        <mesh geometry={shared.geos.box} material={shared.mats.terraceGreen} position={[-8.8, 0.4, 9]} scale={[8.2, 0.8, 22]} receiveShadow />
        <mesh geometry={shared.geos.box} material={shared.mats.mudbrick} position={[-11.8, 1.1, 9]} scale={[5.8, 0.9, 20]} receiveShadow />
        <InstancedProps count={isMobile ? 56 : 120} geometry={shared.geos.grain} material={shared.mats.grain} seed={404} areaX={6.5} areaZ={22} offsetZ={6} minScale={0.75} maxScale={1.25} stretchY={1.15} minBandX={2.1} />
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[3]} position={[-2.2, 7.2, 12.2]} rotation={[0, 0, -0.18]} />
      </group>

      {/* ── STAGE 5: Ancient Civilizations (Ziggurat, Pyramid, River, Obelisk) ── */}
      <group ref={setStageRef(4)} position={frames[4].position} rotation={[0, frames[4].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[4]}
          worldPos={landmarkWorldPositions[4]}
          isHovered={hoveredId === "landmark-5"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Monumental 4-tier Stepped Ziggurat */}
          <mesh geometry={shared.geos.box} material={lmMat(5, shared.mats.ziggurat)} position={[0, 1.1, 0]} scale={[7.6, 2.2, 7.6]} castShadow receiveShadow />
          <mesh geometry={shared.geos.box} material={lmMat(5, shared.mats.ziggurat)} position={[0, 2.9, 0]} scale={[5.4, 1.7, 5.4]} castShadow />
          <mesh geometry={shared.geos.box} material={lmMat(5, shared.mats.ziggurat)} position={[0, 4.4, 0]} scale={[3.4, 1.4, 3.4]} castShadow />
          <mesh geometry={shared.geos.box} material={lmMat(5, shared.mats.ziggurat)} position={[0, 5.55, 0]} scale={[1.8, 0.9, 1.8]} />
          <mesh geometry={shared.geos.box} material={shared.mats.warmWindow} position={[0, 6.2, 0]} scale={[1.05, 0.55, 1.05]} />
        </LandmarkTarget>
        {/* Towering Great Pyramid framing behind the ziggurat */}
        <mesh geometry={shared.geos.pyramid} material={shared.mats.ziggurat} position={[-11.5, 4.4, 22.0]} rotation={[0, Math.PI / 4, 0]} scale={[1.8, 1.5, 1.8]} castShadow />
        {/* Obelisk */}
        <mesh geometry={shared.geos.cylinder} material={shared.mats.ziggurat} position={[3.2, 2.5, 14.5]} scale={[0.5, 5.0, 0.5]} />
        <mesh geometry={shared.geos.cone} material={shared.mats.warmWindow} position={[3.2, 5.35, 14.5]} scale={[0.52, 0.7, 0.52]} />
        {/* Reflective river strip */}
        <mesh geometry={shared.geos.plane} material={shared.mats.river} position={[2.8, 0.03, 9]} rotation={[-Math.PI / 2, 0, 0]} scale={[3.4, 26, 1]} />
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[4]} position={[-3.5, 8.4, 16.0]} rotation={[0, 0, -0.2]} />
      </group>

      {/* ── STAGE 6: Classical World (Pedimented Marble Colonnade) ── */}
      <group ref={setStageRef(5)} position={frames[5].position} rotation={[0, frames[5].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[5]}
          worldPos={landmarkWorldPositions[5]}
          isHovered={hoveredId === "landmark-6"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Stepped marble stylobate */}
          <mesh geometry={shared.geos.box} material={lmMat(6, shared.mats.marble)} position={[0, 0.3, 0]} scale={[3.2, 0.6, 14.4]} receiveShadow />
          {/* 6 fluted-look marble columns with capitals */}
          {[-5.5, -3.3, -1.1, 1.1, 3.3, 5.5].map((zOff) => (
            <group key={zOff} position={[0, 0, zOff]}>
              <mesh geometry={shared.geos.column} material={lmMat(6, shared.mats.marble)} position={[0, 3.2, 0]} castShadow />
              <mesh geometry={shared.geos.box} material={lmMat(6, shared.mats.marble)} position={[0, 5.95, 0]} scale={[0.92, 0.24, 0.92]} />
            </group>
          ))}
          {/* Entablature & triangular pediment roof */}
          <mesh geometry={shared.geos.box} material={lmMat(6, shared.mats.marble)} position={[0, 6.42, 0]} scale={[2.2, 0.72, 14.0]} castShadow />
          <mesh geometry={shared.geos.cone} material={lmMat(6, shared.mats.marble)} position={[0, 7.25, 0]} rotation={[Math.PI / 2, Math.PI / 4, 0]} scale={[2.4, 14.0, 1.1]} />
          {/* Warm temple brazier */}
          <mesh geometry={shared.geos.cylinder} material={shared.mats.castle} position={[1.8, 0.9, 0]} scale={[0.5, 1.2, 0.5]} />
          <mesh geometry={shared.geos.sphere} material={shared.mats.warmWindow} position={[1.8, 1.65, 0]} scale={[0.3, 0.24, 0.3]} />
        </LandmarkTarget>
        {/* Distant opposite columns (well clear of camera lens) */}
        {[-4.0, 0, 4.0].map((zOff) => (
          <mesh key={zOff} geometry={shared.geos.column} material={shared.mats.marble} position={[-11.5, 2.7, zOff + 15.0]} />
        ))}
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[5]} position={[-1.8, 7.6, 13.0]} rotation={[0, 0, -0.16]} />
      </group>

      {/* ── STAGE 7: Medieval Era (Towering Ridge Castle & Bell Tower) ── */}
      <group ref={setStageRef(6)} position={frames[6].position} rotation={[0, frames[6].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[6]}
          worldPos={landmarkWorldPositions[6]}
          isHovered={hoveredId === "landmark-7"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Craggy ridge base */}
          <mesh geometry={shared.geos.box} material={lmMat(7, shared.mats.castle)} position={[0, -0.4, 0]} scale={[10.8, 3.2, 13.0]} receiveShadow />
          {/* Keep & curtain walls */}
          <mesh geometry={shared.geos.box} material={lmMat(7, shared.mats.castle)} position={[0, 3.6, 0]} scale={[4.8, 5.2, 5.6]} castShadow />
          <mesh geometry={shared.geos.box} material={lmMat(7, shared.mats.castle)} position={[0, 2.4, 0]} scale={[8.2, 2.8, 8.6]} castShadow />
          {/* Corner towers with conical slate roofs */}
          <mesh geometry={shared.geos.cylinder} material={lmMat(7, shared.mats.castle)} position={[-2.6, 4.6, -2.8]} scale={[1.8, 7.2, 1.8]} castShadow />
          <mesh geometry={shared.geos.cone} material={shared.mats.roofSlate} position={[-2.6, 9.2, -2.8]} scale={[2.3, 2.8, 2.3]} />
          <mesh geometry={shared.geos.cylinder} material={lmMat(7, shared.mats.castle)} position={[2.6, 4.4, 2.8]} scale={[1.7, 6.8, 1.7]} castShadow />
          <mesh geometry={shared.geos.cone} material={shared.mats.roofSlate} position={[2.6, 8.8, 2.8]} scale={[2.2, 2.5, 2.2]} />
          {/* Glowing keep windows */}
          <mesh geometry={shared.geos.box} material={shared.mats.warmWindow} position={[-2.42, 4.2, -0.6]} scale={[0.14, 0.9, 0.42]} />
          <mesh geometry={shared.geos.box} material={shared.mats.warmWindow} position={[-2.42, 4.2, 0.9]} scale={[0.14, 0.9, 0.42]} />
        </LandmarkTarget>
        {/* Distant Bell Tower across the ridge */}
        <mesh geometry={shared.geos.box} material={shared.mats.castle} position={[5.8, 4.2, 22.0]} scale={[2.4, 8.4, 2.4]} castShadow />
        <mesh geometry={shared.geos.cone} material={shared.mats.roofSlate} position={[5.8, 9.8, 22.0]} scale={[2.9, 3.0, 2.9]} />
        <mesh geometry={shared.geos.box} material={shared.mats.warmWindow} position={[4.58, 6.5, 22.0]} scale={[0.12, 1.0, 0.55]} />
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[6]} position={[-4.0, 8.4, 20.0]} rotation={[0, 0, -0.18]} />
      </group>

      {/* ── STAGE 8: Early Modern (Printing-press workshop & Tall Ship with sails) ── */}
      <group ref={setStageRef(7)} position={frames[7].position} rotation={[0, frames[7].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[7]}
          worldPos={landmarkWorldPositions[7]}
          isHovered={hoveredId === "landmark-8"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Gabled printing-press workshop with framed mullioned window facing camera */}
          <mesh geometry={shared.geos.box} material={lmMat(8, shared.mats.brick)} position={[0, 2.4, 0]} scale={[3.8, 4.8, 5.0]} castShadow />
          <mesh geometry={shared.geos.cone} material={shared.mats.roofSlate} position={[0, 5.6, 0]} rotation={[0, Math.PI / 4, 0]} scale={[4.4, 2.0, 4.6]} />
          <mesh geometry={shared.geos.box} material={shared.mats.warmWindow} position={[0, 2.1, -2.54]} scale={[2.0, 1.65, 0.14]} />
          <mesh geometry={shared.geos.box} material={shared.mats.savannaWood} position={[0, 2.1, -2.6]} scale={[0.1, 1.72, 0.08]} />
          <mesh geometry={shared.geos.box} material={shared.mats.savannaWood} position={[0, 2.1, -2.6]} scale={[2.06, 0.1, 0.08]} />
          <mesh geometry={shared.geos.box} material={shared.mats.savannaWood} position={[0, 2.5, -2.6]} scale={[2.06, 0.08, 0.08]} />
          <pointLight position={[0.4, 2.3, -3.6]} color="#ffc278" intensity={4.0} distance={16} decay={1.6} />
        </LandmarkTarget>
        {/* Tall Ship Hull, Masts, Yards & Billowing Sails in Harbour */}
        <group position={[5.6, 0, 16.0]}>
          <mesh geometry={shared.geos.box} material={shared.mats.savannaWood} position={[0, 0.9, 0]} scale={[3.0, 1.8, 8.8]} />
          <mesh geometry={shared.geos.cylinder} material={shared.mats.savannaWood} position={[0, 4.6, -1.6]} scale={[0.24, 8.2, 0.24]} />
          <mesh geometry={shared.geos.cylinder} material={shared.mats.savannaWood} position={[0, 4.2, 2.0]} scale={[0.22, 7.4, 0.22]} />
          <mesh geometry={shared.geos.plane} material={shared.mats.sailCanvas} position={[0, 5.4, -1.6]} scale={[4.0, 2.6, 1]} />
          <mesh geometry={shared.geos.plane} material={shared.mats.sailCanvas} position={[0, 3.5, -1.6]} scale={[4.3, 1.9, 1]} />
          <mesh geometry={shared.geos.plane} material={shared.mats.sailCanvas} position={[0, 4.8, 2.0]} scale={[3.4, 2.2, 1]} />
        </group>
        {/* Dock lanterns */}
        {[6.5, 13.5].map((zOff) => (
          <group key={zOff} position={[-3.4, 0, zOff]}>
            <mesh geometry={shared.geos.cylinder} material={shared.mats.steel} position={[0, 1.4, 0]} scale={[0.1, 2.8, 0.1]} />
            <mesh geometry={shared.geos.sphere} material={shared.mats.warmWindow} position={[0, 2.95, 0]} scale={[0.2, 0.24, 0.2]} />
          </group>
        ))}
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[7]} position={[-1.8, 7.4, 13.0]} rotation={[0, 0, -0.2]} />
      </group>

      {/* ── STAGE 9: Age of Revolutions (Arched brick viaduct, chimneys, gas lamps) ── */}
      <group ref={setStageRef(8)} position={frames[8].position} rotation={[0, frames[8].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[8]}
          worldPos={landmarkWorldPositions[8]}
          isHovered={hoveredId === "landmark-9"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Viaduct deck & piers */}
          <mesh geometry={shared.geos.box} material={lmMat(9, shared.mats.brick)} position={[0, 5.2, 0]} scale={[2.1, 1.4, 16.5]} castShadow />
          {[-6, -2, 2, 6].map((zOff) => (
            <mesh key={zOff} geometry={shared.geos.box} material={lmMat(9, shared.mats.brick)} position={[0, 2.4, zOff]} scale={[1.6, 4.8, 1.5]} castShadow />
          ))}
          {/* Curved upper arch spans between piers (half-torus, no hanging bottom ring) */}
          {[-4, 0, 4].map((zOff) => (
            <mesh key={`a-${zOff}`} geometry={shared.geos.halfArch} material={lmMat(9, shared.mats.brick)} position={[0, 2.9, zOff]} rotation={[0, Math.PI / 2, 0]} scale={[0.3, 0.28, 0.7]} />
          ))}
        </LandmarkTarget>
        {/* 4 tall industrial chimneys placed well clear of camera ray */}
        {[
          [-9.5, 0, 18.5, 10.5],
          [-12.2, 0, 22.0, 12.0],
          [7.5, 0, 18.5, 10.0],
          [10.2, 0, 22.0, 11.8],
        ].map(([x, y, z, h], idx) => (
          <group key={idx} position={[x, y, z]}>
            <mesh geometry={shared.geos.cylinder} material={shared.mats.brick} position={[0, h / 2, 0]} scale={[0.95, h, 0.95]} />
            <mesh geometry={shared.geos.sphere} material={shared.mats.ember} position={[0, h + 0.1, 0]} scale={[0.42, 0.25, 0.42]} />
          </group>
        ))}
        {/* Gas lamps lining the road opposite the camera */}
        {[5.2, 11.2, 17.2].map((zOff) => (
          <group key={zOff} position={[-4.2, 0, zOff]}>
            <mesh geometry={shared.geos.cylinder} material={shared.mats.steel} position={[0, 1.8, 0]} scale={[0.09, 3.6, 0.09]} />
            <mesh geometry={shared.geos.sphere} material={shared.mats.warmWindow} position={[0, 3.75, 0]} scale={[0.24, 0.28, 0.24]} />
          </group>
        ))}
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[8]} position={[-2.8, 8.0, 15.0]} rotation={[0, 0, -0.2]} />
      </group>

      {/* ── STAGE 10: World Wars (Ruined skyline, sweeping soft searchlights, trench parapets) ── */}
      <group ref={setStageRef(9)} position={frames[9].position} rotation={[0, frames[9].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[9]}
          worldPos={landmarkWorldPositions[9]}
          isHovered={hoveredId === "landmark-10"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Multi-building ruined skyline */}
          <mesh geometry={shared.geos.box} material={lmMat(10, shared.mats.castle)} position={[0, 3.4, 0]} scale={[2.8, 6.8, 2.4]} castShadow />
          <mesh geometry={shared.geos.box} material={lmMat(10, shared.mats.castle)} position={[-2.6, 2.2, 2.8]} scale={[2.4, 4.4, 2.4]} castShadow />
          <mesh geometry={shared.geos.box} material={lmMat(10, shared.mats.castle)} position={[2.0, 2.8, -2.5]} scale={[2.2, 5.6, 2.2]} />
          <mesh geometry={shared.geos.sphere} material={shared.mats.ember} position={[-1.4, 0.3, 1.8]} scale={[0.8, 0.35, 0.8]} />
          <group ref={searchlightARef} position={[0.4, 0.2, 0]}>
            <mesh geometry={shared.geos.searchlight} material={shared.mats.searchlightMat} position={[0, 11.0, 0]} />
          </group>
        </LandmarkTarget>
        <group ref={searchlightBRef} position={[-5.8, 0.2, 15.0]}>
          <mesh geometry={shared.geos.searchlight} material={shared.mats.searchlightMat} position={[0, 11.0, 0]} />
        </group>
        {/* Low sandbag / trench parapets flanking path */}
        <mesh geometry={shared.geos.box} material={shared.mats.rockWarm} position={[-3.6, 0.55, 4]} scale={[1.1, 1.1, 16]} receiveShadow />
        <mesh geometry={shared.geos.box} material={shared.mats.rockWarm} position={[3.6, 0.55, 4]} scale={[1.1, 1.1, 16]} receiveShadow />
      </group>

      {/* ── STAGE 11: Cold War & Space Age (HUGE floodlit Saturn-V rocket & gantry, regolith) ── */}
      <group ref={setStageRef(10)} position={frames[10].position} rotation={[0, frames[10].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[10]}
          worldPos={landmarkWorldPositions[10]}
          isHovered={hoveredId === "landmark-11"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {/* Concrete launch pad deck & glowing exhaust trench */}
          <group scale={[0.56, 0.56, 0.56]}>
            <mesh geometry={shared.geos.cylinder} material={shared.mats.darkStone} position={[0, 0.35, 0]} scale={[7.2, 0.7, 7.2]} receiveShadow />
            <mesh geometry={shared.geos.cylinder} material={shared.mats.launchGlow} position={[0, 0.74, 0]} scale={[3.4, 0.24, 3.4]} />
            {/* Multi-stage Saturn-V-style rocket (~11.4m scaled height so base to nose cone fits in frame) */}
            <mesh geometry={shared.geos.cylinder} material={lmMat(11, shared.mats.rocket)} position={[0, 4.6, 0]} scale={[2.3, 7.6, 2.3]} castShadow />
            <mesh geometry={shared.geos.cylinder} material={shared.mats.rocketBand} position={[0, 2.2, 0]} scale={[2.34, 1.1, 2.34]} />
            <mesh geometry={shared.geos.cylinder} material={shared.mats.rocketBand} position={[0, 7.9, 0]} scale={[2.34, 0.6, 2.34]} />
            {/* Tapered upper stage & command module */}
            <mesh geometry={shared.geos.cylinder} material={lmMat(11, shared.mats.rocket)} position={[0, 10.2, 0]} scale={[1.7, 3.8, 1.7]} castShadow />
            <mesh geometry={shared.geos.cone} material={lmMat(11, shared.mats.rocket)} position={[0, 13.4, 0]} scale={[1.7, 2.8, 1.7]} castShadow />
            {/* Launch escape tower spike */}
            <mesh geometry={shared.geos.cylinder} material={shared.mats.rocket} position={[0, 15.1, 0]} scale={[0.14, 1.4, 0.14]} />
            {/* 4 booster fins */}
            {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((rot) => (
              <mesh
                key={rot}
                geometry={shared.geos.box}
                material={shared.mats.rocketBand}
                position={[Math.sin(rot) * 1.35, 1.8, Math.cos(rot) * 1.35]}
                rotation={[0, rot, 0]}
                scale={[0.18, 2.2, 0.95]}
              />
            ))}
            {/* Red/steel Launch Gantry Tower with cross-bracing & swing arms */}
            <group position={[2.6, 0, 0]}>
              <mesh geometry={shared.geos.box} material={shared.mats.gantryRed} position={[-0.7, 7.2, -0.7]} scale={[0.32, 14.4, 0.32]} />
              <mesh geometry={shared.geos.box} material={shared.mats.gantryRed} position={[0.7, 7.2, -0.7]} scale={[0.32, 14.4, 0.32]} />
              <mesh geometry={shared.geos.box} material={shared.mats.gantryRed} position={[-0.7, 7.2, 0.7]} scale={[0.32, 14.4, 0.32]} />
              <mesh geometry={shared.geos.box} material={shared.mats.gantryRed} position={[0.7, 7.2, 0.7]} scale={[0.32, 14.4, 0.32]} />
              {[2.8, 5.6, 8.4, 11.2, 14.0].map((yH) => (
                <mesh key={yH} geometry={shared.geos.box} material={shared.mats.steel} position={[0, yH, 0]} scale={[1.8, 0.28, 1.8]} />
              ))}
              <mesh geometry={shared.geos.box} material={shared.mats.steel} position={[-1.4, 5.6, 0]} scale={[2.4, 0.24, 0.4]} />
              <mesh geometry={shared.geos.box} material={shared.mats.steel} position={[-1.4, 8.4, 0]} scale={[2.4, 0.24, 0.4]} />
              <mesh geometry={shared.geos.box} material={shared.mats.steel} position={[-1.4, 11.2, 0]} scale={[2.2, 0.22, 0.36]} />
              <mesh geometry={shared.geos.sphere} material={shared.mats.ember} position={[0, 14.7, 0]} scale={[0.24, 0.24, 0.24]} />
            </group>
            {/* Dedicated bright launchpad floodlights illuminating the rocket */}
            <pointLight position={[-3.8, 4.2, -2.5]} color="#d8f5ff" intensity={8.0} distance={30} decay={1.35} />
            <pointLight position={[3.2, 8.5, -2.2]} color="#ffffff" intensity={7.0} distance={30} decay={1.35} />
            <mesh geometry={shared.geos.floodBeam} material={shared.mats.floodBeamMat} position={[-2.2, 6.2, -1.6]} rotation={[0.12, 0, -0.22]} />
          </group>
        </LandmarkTarget>
        <InstancedProps count={isMobile ? 14 : 28} geometry={shared.geos.ring} material={shared.mats.regolith} seed={1101} areaX={12} areaZ={22} offsetZ={6} minScale={0.6} maxScale={1.5} stretchY={0.35} minBandX={2.8} />
      </group>

      {/* ── STAGE 12: Digital Age (Neon grid horizon, flanking server-hall monoliths, data arch) ── */}
      <group ref={setStageRef(11)} position={frames[11].position} rotation={[0, frames[11].yaw, 0]}>
        <lineSegments geometry={shared.gridGeo} material={shared.mats.gridMat} />
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[11]}
          worldPos={landmarkWorldPositions[11]}
          isHovered={hoveredId === "landmark-12"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          {[-3.4, 0, 3.4].map((zOff) => (
            <group key={zOff} position={[0, 0, zOff]}>
              <mesh geometry={shared.geos.box} material={lmMat(12, shared.mats.server)} position={[0, 3.4, 0]} scale={[1.8, 6.8, 2.0]} castShadow />
              <mesh geometry={shared.geos.box} material={shared.mats.neonBlue} position={[0.92, 3.4, 0]} scale={[0.1, 5.4, 0.16]} />
              <mesh geometry={shared.geos.box} material={shared.mats.neonBlue} position={[0.92, 3.4, 0.6]} scale={[0.08, 4.2, 0.1]} />
            </group>
          ))}
        </LandmarkTarget>
        {/* Opposite server monoliths clear of camera */}
        {[-3.4, 0, 3.4].map((zOff) => (
          <group key={zOff} position={[-6.2, 0, zOff + 11.5]}>
            <mesh geometry={shared.geos.box} material={shared.mats.server} position={[0, 3.4, 0]} scale={[1.8, 6.8, 2.0]} />
            <mesh geometry={shared.geos.box} material={shared.mats.neonBlue} position={[0.92, 3.4, 0]} scale={[0.1, 5.4, 0.16]} />
            <mesh geometry={shared.geos.box} material={shared.mats.neonBlue} position={[0.92, 3.4, -0.6]} scale={[0.08, 4.2, 0.1]} />
          </group>
        ))}
        {/* Glowing overhead half-arch strictly grounded on y=0 inside Stage 12 */}
        <mesh geometry={shared.geos.halfArch} material={shared.mats.neonBlue} position={[-2.6, 0, 11.5]} />
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[11]} position={[1.0, 7.6, 11.5]} rotation={[0, 0, -0.12]} />
      </group>

      {/* ── STAGE 13: Present Day (Glass towers, drones, AI constellation, glowing thread reveal) ── */}
      <group ref={setStageRef(12)} position={frames[12].position} rotation={[0, frames[12].yaw, 0]}>
        <LandmarkTarget
          landmark={STAGE_LANDMARKS[12]}
          worldPos={landmarkWorldPositions[12]}
          isHovered={hoveredId === "landmark-13"}
          onHover={handleHover}
          onSelect={onSelectEra}
        >
          <mesh geometry={shared.geos.box} material={lmMat(13, shared.mats.glassTower)} position={[0, 6.2, 0]} scale={[3.0, 12.4, 3.0]} castShadow />
          <mesh geometry={shared.geos.box} material={shared.mats.neonViolet} position={[-1.52, 6.2, 0]} scale={[0.12, 10.6, 0.22]} />
          <mesh geometry={shared.geos.box} material={lmMat(13, shared.mats.glassTower)} position={[3.6, 4.6, -2.6]} scale={[2.5, 9.2, 2.5]} />
          <mesh geometry={shared.geos.box} material={shared.mats.neonBlue} position={[2.34, 4.6, -2.6]} scale={[0.1, 7.6, 0.18]} />
        </LandmarkTarget>
        {/* Opposite glass towers flanking the pull-back avenue */}
        <mesh geometry={shared.geos.box} material={shared.mats.glassTower} position={[8.8, 6.6, -10.5]} scale={[3.0, 13.2, 3.0]} />
        <mesh geometry={shared.geos.box} material={shared.mats.neonViolet} position={[7.28, 6.6, -10.5]} scale={[0.12, 10.8, 0.22]} />
        <mesh geometry={shared.geos.box} material={shared.mats.glassTower} position={[11.6, 4.6, -15.0]} scale={[2.6, 9.2, 2.6]} />
        {/* Hovering drones with beacons */}
        <group ref={droneARef} position={[2.4, 4.4, -5.5]}>
          <mesh geometry={shared.geos.box} material={shared.mats.steel} scale={[0.55, 0.12, 0.55]} />
          <mesh geometry={shared.geos.sphere} material={shared.mats.neonViolet} scale={[0.14, 0.14, 0.14]} position={[0, -0.1, 0]} />
        </group>
        <group ref={droneBRef} position={[-2.8, 5.4, -6.5]}>
          <mesh geometry={shared.geos.box} material={shared.mats.steel} scale={[0.5, 0.12, 0.5]} />
          <mesh geometry={shared.geos.sphere} material={shared.mats.neonBlue} scale={[0.13, 0.13, 0.13]} position={[0, -0.1, 0]} />
        </group>
        {/* AI Constellation overhead */}
        <points geometry={shared.constellationNodesGeo} material={shared.mats.constellationDotMat} />
        <lineSegments geometry={shared.constellationEdgesGeo} material={shared.mats.constellationLineMat} />
        <mesh geometry={shared.geos.shaft} material={shared.mats.shafts[12]} position={[4.2, 9.4, -12.5]} rotation={[0, 0, -0.14]} />
      </group>
    </group>
  );
}
