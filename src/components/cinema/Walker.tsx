"use client";

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import {
  BoxGeometry,
  CapsuleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  LatheGeometry,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
} from "three";
import {
  createInterpolatedStage,
  getStageWeight,
  sampleStageAtProgress,
  smoothstep,
  STAGES,
} from "@/lib/cinema/stages";
import { evaluatePathPosition, evaluatePathTangent } from "@/lib/cinema/worlds";
import { createClothBumpTexture, createSkinClayTextures } from "@/lib/cinema/textures";
import type { CinemaRuntime, Vec3 } from "@/lib/cinema/cinema-state";

interface WalkerProps {
  runtimeRef: MutableRefObject<CinemaRuntime>;
  isMobile: boolean;
  reducedMotion: boolean;
  onSelectEra: (eraId: number, worldPos: Vec3) => void;
}

function setLayerVisibility(group: Group | null, weight: number, baseScale = 1) {
  if (!group) return;
  const visible = weight > 0.015;
  group.visible = visible;
  if (!visible) return;
  const s = baseScale * (0.2 + 0.8 * weight);
  group.scale.set(s, s, s);
}

export default function Walker({
  runtimeRef,
  isMobile,
  reducedMotion,
  onSelectEra,
}: WalkerProps) {
  const seg = isMobile ? 12 : 20;
  const sphereSeg = isMobile ? 12 : 20;

  const rootRef = useRef<Group>(null);
  const pelvisRef = useRef<Group>(null);
  const lowerSpineRef = useRef<Group>(null);
  const upperSpineRef = useRef<Group>(null);
  const chestMeshRef = useRef<Mesh>(null);
  const headGroupRef = useRef<Group>(null);
  const browRef = useRef<Mesh>(null);
  const jawRef = useRef<Mesh>(null);

  const lShoulderRef = useRef<Group>(null);
  const rShoulderRef = useRef<Group>(null);
  const lElbowRef = useRef<Group>(null);
  const rElbowRef = useRef<Group>(null);

  const lHipRef = useRef<Group>(null);
  const rHipRef = useRef<Group>(null);
  const lKneeRef = useRef<Group>(null);
  const rKneeRef = useRef<Group>(null);
  const lAnkleRef = useRef<Group>(null);
  const rAnkleRef = useRef<Group>(null);

  // Layered costume & prop group refs
  const hairRef = useRef<Group>(null);
  const hideWrapRef = useRef<Group>(null);
  const spearRef = useRef<Group>(null);
  const furCloakRef = useRef<Group>(null);
  const bowRef = useRef<Group>(null);
  const tunicRef = useRef<Group>(null);
  const sickleRef = useRef<Group>(null);
  const sackRef = useRef<Group>(null);
  const robeRef = useRef<Group>(null);
  const staffAncientRef = useRef<Group>(null);
  const togaRef = useRef<Group>(null);
  const woolCloakRef = useRef<Group>(null);
  const hoodRef = useRef<Group>(null);
  const staffMedRef = useRef<Group>(null);
  const longCoatRef = useRef<Group>(null);
  const tricornRef = useRef<Group>(null);
  const astrolabeRef = useRef<Group>(null);
  const waistcoatRef = useRef<Group>(null);
  const flatCapRef = useRef<Group>(null);
  const greatcoatRef = useRef<Group>(null);
  const fieldPackRef = useRef<Group>(null);

  // Stage 11 full pressurized spacesuit parts
  const spaceSuitRef = useRef<Group>(null);
  const suitLArmUpperRef = useRef<Group>(null);
  const suitLArmForeRef = useRef<Group>(null);
  const suitRArmUpperRef = useRef<Group>(null);
  const suitRArmForeRef = useRef<Group>(null);
  const suitLThighRef = useRef<Group>(null);
  const suitLCalfRef = useRef<Group>(null);
  const suitRThighRef = useRef<Group>(null);
  const suitRCalfRef = useRef<Group>(null);
  const suitLBootRef = useRef<Group>(null);
  const suitRBootRef = useRef<Group>(null);
  const helmetRef = useRef<Group>(null);

  const commuterJacketRef = useRef<Group>(null);
  const headphonesRef = useRef<Group>(null);
  const phoneRef = useRef<Group>(null);
  const modernJacketRef = useRef<Group>(null);
  const backpackRef = useRef<Group>(null);
  // Shared clothed sleeve/trouser overlays so garments look tailored (not sleeveless vests)
  const lSleeveUpperRef = useRef<Mesh>(null);
  const lSleeveForeRef = useRef<Mesh>(null);
  const rSleeveUpperRef = useRef<Mesh>(null);
  const rSleeveForeRef = useRef<Mesh>(null);
  const lTrouserThighRef = useRef<Mesh>(null);
  const lTrouserCalfRef = useRef<Mesh>(null);
  const rTrouserThighRef = useRef<Mesh>(null);
  const rTrouserCalfRef = useRef<Mesh>(null);
  const hairCapRef = useRef<Mesh>(null);
  const bookRef = useRef<Group>(null);
  const atlatlRef = useRef<Group>(null);

  const [hovered, setHovered] = useState(false);
  const [hoverStageIdx, setHoverStageIdx] = useState(0);

  const stageSample = useMemo(() => createInterpolatedStage(), []);
  const tmpPos = useMemo(() => new Vector3(), []);
  const tmpTan = useMemo(() => new Vector3(), []);
  const tmpSkinColor = useMemo(() => new Color(), []);
  const tmpAccentColor = useMemo(() => new Color(), []);
  const zeroEmissive = useMemo(() => new Color("#000000"), []);

  // Build sculpted anatomical LatheGeometry parts once
  const geos = useMemo(() => {
    const torsoPts = [
      new Vector2(0.0, -0.025),
      new Vector2(0.118, 0.0),
      new Vector2(0.132, 0.07),
      new Vector2(0.112, 0.16), // Waist taper
      new Vector2(0.138, 0.27), // Lower ribs
      new Vector2(0.172, 0.39), // Chest / lats fullness
      new Vector2(0.176, 0.46), // Pectoral / deltoid shelf
      new Vector2(0.128, 0.52), // Trapezius slope
      new Vector2(0.064, 0.56), // Collar
      new Vector2(0.0, 0.565),
    ];

    const pelvisPts = [
      new Vector2(0.0, -0.095),
      new Vector2(0.115, -0.06),
      new Vector2(0.152, 0.01),
      new Vector2(0.148, 0.085),
      new Vector2(0.118, 0.13),
      new Vector2(0.0, 0.14),
    ];

    const neckPts = [
      new Vector2(0.0, -0.02),
      new Vector2(0.066, 0.0),
      new Vector2(0.052, 0.05),
      new Vector2(0.048, 0.115),
      new Vector2(0.0, 0.125),
    ];

    const craniumPts = [
      new Vector2(0.0, -0.09),
      new Vector2(0.055, -0.078),
      new Vector2(0.082, -0.04),
      new Vector2(0.096, 0.01),
      new Vector2(0.106, 0.065),
      new Vector2(0.102, 0.112),
      new Vector2(0.078, 0.142),
      new Vector2(0.036, 0.158),
      new Vector2(0.0, 0.16),
    ];

    const upperArmPts = [
      new Vector2(0.0, -0.3),
      new Vector2(0.039, -0.285),
      new Vector2(0.044, -0.22), // Elbow overlap
      new Vector2(0.052, -0.14), // Bicep swell
      new Vector2(0.058, -0.055),
      new Vector2(0.062, -0.005), // Deltoid cap
      new Vector2(0.05, 0.042),
      new Vector2(0.0, 0.056),
    ];

    const forearmPts = [
      new Vector2(0.0, -0.268),
      new Vector2(0.029, -0.252), // Wrist
      new Vector2(0.035, -0.175),
      new Vector2(0.045, -0.088), // Forearm swell
      new Vector2(0.045, -0.015),
      new Vector2(0.038, 0.028), // Elbow overlap
      new Vector2(0.0, 0.038),
    ];

    const thighPts = [
      new Vector2(0.0, -0.44),
      new Vector2(0.056, -0.42), // Knee overlap
      new Vector2(0.066, -0.34),
      new Vector2(0.082, -0.22), // Quadriceps
      new Vector2(0.092, -0.08), // Upper thigh
      new Vector2(0.088, 0.02), // Hip joint overlap
      new Vector2(0.054, 0.066),
      new Vector2(0.0, 0.074),
    ];

    const calfPts = [
      new Vector2(0.0, -0.408),
      new Vector2(0.036, -0.39), // Ankle
      new Vector2(0.041, -0.305), // Achilles
      new Vector2(0.058, -0.18),
      new Vector2(0.067, -0.115), // Gastrocnemius swell
      new Vector2(0.061, -0.03),
      new Vector2(0.052, 0.026), // Knee overlap
      new Vector2(0.0, 0.04),
    ];

    // Tailored tapered jacket/tunic shell (replaces stiff bucket cylinder)
    const jacketTorsoPts = [
      new Vector2(0.0, -0.12),
      new Vector2(0.168, -0.1),
      new Vector2(0.156, 0.06),
      new Vector2(0.145, 0.2),
      new Vector2(0.182, 0.38),
      new Vector2(0.194, 0.48),
      new Vector2(0.132, 0.545),
      new Vector2(0.078, 0.565),
      new Vector2(0.0, 0.565),
    ];

    const coatSkirtPts = [
      new Vector2(0.0, -0.42),
      new Vector2(0.24, -0.4),
      new Vector2(0.215, -0.18),
      new Vector2(0.175, 0.0),
      new Vector2(0.16, 0.14),
      new Vector2(0.0, 0.15),
    ];

    // Sculpted bulging burlap grain sack for Stage 4 (larger & bolder silhouette)
    const sackPts = [
      new Vector2(0.0, -0.32),
      new Vector2(0.18, -0.28),
      new Vector2(0.28, -0.14),
      new Vector2(0.295, 0.04),
      new Vector2(0.24, 0.2),
      new Vector2(0.15, 0.31),
      new Vector2(0.08, 0.38), // Cinched neck
      new Vector2(0.135, 0.46), // Flared tied top
      new Vector2(0.075, 0.5),
      new Vector2(0.0, 0.49),
    ];

    // Pressurized spacesuit torso for Stage 11
    const suitTorsoPts = [
      new Vector2(0.0, -0.07),
      new Vector2(0.165, -0.03),
      new Vector2(0.198, 0.1),
      new Vector2(0.215, 0.28),
      new Vector2(0.22, 0.44),
      new Vector2(0.165, 0.53),
      new Vector2(0.115, 0.56),
      new Vector2(0.0, 0.56),
    ];

    // Pressurized sleeve/leg shell
    const suitSleevePts = [
      new Vector2(0.0, -0.26),
      new Vector2(0.058, -0.245),
      new Vector2(0.068, -0.12),
      new Vector2(0.074, -0.02),
      new Vector2(0.058, 0.032),
      new Vector2(0.0, 0.04),
    ];

    const suitLegPts = [
      new Vector2(0.0, -0.39),
      new Vector2(0.076, -0.37),
      new Vector2(0.092, -0.2),
      new Vector2(0.102, -0.04),
      new Vector2(0.088, 0.028),
      new Vector2(0.0, 0.042),
    ];

    return {
      torso: new LatheGeometry(torsoPts, seg),
      pelvis: new LatheGeometry(pelvisPts, seg),
      neck: new LatheGeometry(neckPts, seg),
      cranium: new LatheGeometry(craniumPts, sphereSeg),
      jaw: new SphereGeometry(0.078, sphereSeg, Math.max(10, sphereSeg - 4)),
      brow: new CapsuleGeometry(0.02, 0.095, 6, 12),
      noseBridge: new CapsuleGeometry(0.012, 0.036, 4, 8),
      noseTip: new SphereGeometry(0.017, 10, 8),
      mouthCrease: new BoxGeometry(0.048, 0.006, 0.01),
      eyeSocket: new SphereGeometry(0.024, 10, 8),
      ear: new SphereGeometry(0.02, 8, 8),
      upperArm: new LatheGeometry(upperArmPts, seg),
      forearm: new LatheGeometry(forearmPts, seg),
      jointSphere: new SphereGeometry(0.056, 12, 10),
      jacketTorso: new LatheGeometry(jacketTorsoPts, seg),
      coatTailored: new LatheGeometry(coatSkirtPts, seg),
      palm: new SphereGeometry(0.044, 12, 10),
      thumb: new CapsuleGeometry(0.012, 0.03, 5, 8),
      thumbTip: new CapsuleGeometry(0.01, 0.022, 4, 6),
      fingers: new CapsuleGeometry(0.022, 0.036, 5, 10),
      fingerTips: new CapsuleGeometry(0.018, 0.032, 4, 8),
      thigh: new LatheGeometry(thighPts, seg),
      calf: new LatheGeometry(calfPts, seg),
      footHeel: new SphereGeometry(0.048, 12, 10),
      footArch: new CapsuleGeometry(0.044, 0.115, 6, 12),
      footToes: new SphereGeometry(0.042, 10, 8),
      // Layered garment / prop geometries
      hairPatch: new SphereGeometry(0.095, 10, 10),
      hairCap: new SphereGeometry(0.114, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hideWrap: new CylinderGeometry(0.195, 0.22, 0.48, seg, 1, true),
      belt: new TorusGeometry(0.155, 0.018, 6, seg),
      spearShaft: new CylinderGeometry(0.016, 0.019, 2.05, 8),
      spearTip: new ConeGeometry(0.042, 0.22, 6),
      atlatlBody: new BoxGeometry(0.022, 0.46, 0.036),
      atlatlDart: new CylinderGeometry(0.009, 0.011, 1.35, 6),
      cloak: new ConeGeometry(0.35, 0.82, seg, 1, true),
      furCollar: new TorusGeometry(0.145, 0.056, 8, seg),
      bowArc: new TorusGeometry(0.42, 0.015, 6, 20, Math.PI * 0.92),
      tunic: new CylinderGeometry(0.184, 0.242, 0.66, seg),
      sickleArc: new TorusGeometry(0.155, 0.018, 6, 18, Math.PI * 1.15),
      sickleHandle: new CylinderGeometry(0.019, 0.021, 0.18, 8),
      sack: new LatheGeometry(sackPts, seg),
      sackTie: new TorusGeometry(0.088, 0.022, 8, 16),
      robe: new CylinderGeometry(0.195, 0.315, 1.16, seg),
      staff: new CylinderGeometry(0.019, 0.022, 1.88, 8),
      staffFinial: new SphereGeometry(0.042, 10, 8),
      togaSash: new TorusGeometry(0.22, 0.06, 8, seg),
      hood: new SphereGeometry(0.156, sphereSeg, sphereSeg, 0, Math.PI * 2, 0, Math.PI * 0.68),
      coatSkirt: new CylinderGeometry(0.19, 0.295, 0.8, seg, 1, true),
      tricornBrim: new CylinderGeometry(0.235, 0.235, 0.028, 3),
      tricornCrown: new CylinderGeometry(0.095, 0.118, 0.12, seg),
      bookCover: new BoxGeometry(0.16, 0.22, 0.045),
      bookPages: new BoxGeometry(0.146, 0.204, 0.036),
      astrolabe: new TorusGeometry(0.095, 0.015, 8, 20),
      capCrown: new SphereGeometry(0.138, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.54),
      capVisor: new BoxGeometry(0.162, 0.02, 0.12),
      pack: new CapsuleGeometry(0.14, 0.25, 6, 12),
      bedroll: new CylinderGeometry(0.068, 0.068, 0.34, 10),
      strap: new BoxGeometry(0.045, 0.44, 0.025),
      // Stage 11 astronaut suit
      suitTorso: new LatheGeometry(suitTorsoPts, seg),
      suitSleeve: new LatheGeometry(suitSleevePts, Math.max(8, seg - 4)),
      suitLeg: new LatheGeometry(suitLegPts, Math.max(8, seg - 4)),
      suitBoot: new CapsuleGeometry(0.062, 0.12, 6, 10),
      plss: new CapsuleGeometry(0.14, 0.26, 6, 12),
      o2Tank: new CylinderGeometry(0.048, 0.048, 0.4, 10),
      chestUnit: new BoxGeometry(0.18, 0.15, 0.09),
      chestLed: new SphereGeometry(0.016, 8, 8),
      antenna: new CylinderGeometry(0.005, 0.007, 0.42, 6),
      helmet: new SphereGeometry(0.195, sphereSeg, sphereSeg),
      collarRing: new TorusGeometry(0.148, 0.022, 8, seg),
      visorHood: new SphereGeometry(
        0.204,
        sphereSeg,
        Math.max(8, sphereSeg - 4),
        0,
        Math.PI * 2,
        0,
        Math.PI * 0.34
      ),
      visor: new SphereGeometry(
        0.198,
        sphereSeg,
        Math.max(8, sphereSeg - 4),
        -Math.PI * 0.48,
        Math.PI * 0.96,
        Math.PI * 0.22,
        Math.PI * 0.48
      ),
      // Stage 12/13
      phone: new BoxGeometry(0.068, 0.13, 0.012),
      phoneScreen: new BoxGeometry(0.058, 0.112, 0.004),
      headphoneBand: new TorusGeometry(0.126, 0.013, 8, 20, Math.PI),
      headphoneCup: new CylinderGeometry(0.042, 0.042, 0.028, 12),
      hitCapsule: new CapsuleGeometry(0.42, 1.32, 4, 8),
    };
  }, [seg, sphereSeg]);

  // Procedural clay/terracotta & woven textile textures
  const textures = useMemo(() => {
    const skinClay = createSkinClayTextures();
    const clothBump = createClothBumpTexture();
    return { skinClay, clothBump };
  }, []);

  // Museum-grade clay/parchment & layered costume materials
  const mats = useMemo(() => {
    const skin = new MeshPhysicalMaterial({
      color: new Color("#9a7252"),
      roughness: 0.85,
      metalness: 0.02,
      sheen: 0.45,
      sheenRoughness: 0.72,
      sheenColor: new Color("#f7e6cc"),
      bumpMap: textures.skinClay.bumpMap,
      bumpScale: 0.014,
      roughnessMap: textures.skinClay.roughnessMap,
    });
    const eyeHollow = new MeshStandardMaterial({
      color: "#1e130c",
      roughness: 0.96,
      metalness: 0.0,
    });
    const shirt = new MeshStandardMaterial({
      color: "#cfc6b4",
      roughness: 0.88,
      metalness: 0.0,
      bumpMap: textures.clothBump,
      bumpScale: 0.012,
    });
    const trousers = new MeshStandardMaterial({
      color: "#22242c",
      roughness: 0.84,
      metalness: 0.04,
      bumpMap: textures.clothBump,
      bumpScale: 0.012,
    });
    const leather = new MeshStandardMaterial({
      color: "#3f2616",
      roughness: 0.72,
      metalness: 0.08,
    });
    const hair = new MeshStandardMaterial({
      color: "#2d2119",
      roughness: 0.96,
      metalness: 0.0,
      bumpMap: textures.clothBump,
      bumpScale: 0.025,
    });
    const hide = new MeshStandardMaterial({
      color: "#6b4c35",
      roughness: 0.92,
      metalness: 0.0,
      bumpMap: textures.clothBump,
      bumpScale: 0.018,
      side: DoubleSide,
    });
    const wood = new MeshStandardMaterial({ color: "#59412e", roughness: 0.88, metalness: 0.02 });
    const stone = new MeshStandardMaterial({ color: "#8f8980", roughness: 0.76, metalness: 0.1 });
    const fur = new MeshStandardMaterial({
      color: "#786452",
      roughness: 0.96,
      metalness: 0.0,
      bumpMap: textures.clothBump,
      bumpScale: 0.026,
      side: DoubleSide,
    });
    const linen = new MeshStandardMaterial({
      color: "#dfd5be",
      roughness: 0.86,
      metalness: 0.0,
      bumpMap: textures.clothBump,
      bumpScale: 0.014,
      side: DoubleSide,
    });
    const sack = new MeshStandardMaterial({
      color: "#7a461e",
      roughness: 0.94,
      metalness: 0.0,
      bumpMap: textures.clothBump,
      bumpScale: 0.032,
    });
    const sackRope = new MeshStandardMaterial({ color: "#3a2210", roughness: 0.95 });
    const toga = new MeshStandardMaterial({
      color: "#e6decb",
      roughness: 0.8,
      metalness: 0.02,
      bumpMap: textures.clothBump,
      bumpScale: 0.012,
      side: DoubleSide,
    });
    const wool = new MeshStandardMaterial({
      color: "#524a44",
      roughness: 0.94,
      metalness: 0.0,
      bumpMap: textures.clothBump,
      bumpScale: 0.02,
      side: DoubleSide,
    });
    const darkCoat = new MeshStandardMaterial({
      color: "#2b3040",
      roughness: 0.74,
      metalness: 0.08,
      bumpMap: textures.clothBump,
      bumpScale: 0.01,
      side: DoubleSide,
    });
    const brass = new MeshStandardMaterial({
      color: "#d9ac52",
      roughness: 0.3,
      metalness: 0.86,
      emissive: new Color("#5e4214"),
      emissiveIntensity: 0.5,
    });
    const waistcoat = new MeshStandardMaterial({
      color: "#523731",
      roughness: 0.82,
      metalness: 0.04,
      bumpMap: textures.clothBump,
      bumpScale: 0.012,
    });
    const olive = new MeshStandardMaterial({
      color: "#58634a",
      roughness: 0.86,
      metalness: 0.04,
      bumpMap: textures.clothBump,
      bumpScale: 0.016,
      side: DoubleSide,
    });
    const suit = new MeshStandardMaterial({
      color: "#eef2f5",
      roughness: 0.42,
      metalness: 0.14,
      emissive: new Color("#283d47"),
      emissiveIntensity: 0.22,
    });
    const suitTrim = new MeshStandardMaterial({
      color: "#b0bcc4",
      roughness: 0.36,
      metalness: 0.72,
    });
    const suitLed = new MeshStandardMaterial({
      color: "#80ecff",
      emissive: new Color("#3dd4f5"),
      emissiveIntensity: 2.6,
      roughness: 0.1,
    });
    const visor = new MeshStandardMaterial({
      color: "#f2c155",
      roughness: 0.1,
      metalness: 0.94,
      emissive: new Color("#8a5d14"),
      emissiveIntensity: 0.65,
    });
    const jacket = new MeshStandardMaterial({ color: "#34445c", roughness: 0.62, metalness: 0.1 });
    const modern = new MeshStandardMaterial({ color: "#443a54", roughness: 0.68, metalness: 0.08 });
    const phoneGlow = new MeshStandardMaterial({
      color: "#80c8ff",
      emissive: new Color("#4ca4ff"),
      emissiveIntensity: 2.5,
      roughness: 0.1,
    });
    const headphones = new MeshStandardMaterial({ color: "#222630", roughness: 0.38, metalness: 0.48 });
    const hit = new MeshStandardMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    return {
      skin,
      eyeHollow,
      shirt,
      trousers,
      leather,
      hair,
      hide,
      wood,
      stone,
      fur,
      linen,
      sack,
      sackRope,
      toga,
      wool,
      darkCoat,
      brass,
      waistcoat,
      olive,
      suit,
      suitTrim,
      suitLed,
      visor,
      jacket,
      modern,
      phoneGlow,
      headphones,
      hit,
    };
  }, [textures]);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
      Object.values(mats).forEach((m) => m.dispose());
      textures.skinClay.dispose();
      textures.clothBump.dispose();
      document.body.style.cursor = "auto";
    };
  }, [geos, mats, textures]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = "pointer";
    } else if (!runtimeRef.current.hoveredId) {
      document.body.style.cursor = "auto";
    }
  }, [hovered, runtimeRef]);

  useFrame((state) => {
    const rt = runtimeRef.current;
    const p = rt.dampedProgress;
    const sample = sampleStageAtProgress(p, stageSample);
    const m = sample.morph;

    evaluatePathPosition(p, tmpPos);
    evaluatePathTangent(p, tmpTan);
    const yaw = Math.atan2(tmpTan.x, tmpTan.z);

    rt.walkerWorldPos.x = tmpPos.x;
    rt.walkerWorldPos.y = tmpPos.y;
    rt.walkerWorldPos.z = tmpPos.z;
    rt.walkerHeading = yaw;

    const root = rootRef.current;
    if (!root) return;

    root.position.copy(tmpPos);
    root.rotation.y = yaw;
    const heightScale = m.height / 1.74;
    root.scale.setScalar(heightScale);

    // Sculpted clay color + hover accent rim glow
    tmpSkinColor.set(m.skinColor);
    mats.skin.color.copy(tmpSkinColor);
    if (rt.hoveredId === "walker") {
      tmpAccentColor.set(sample.accent);
      mats.skin.emissive.copy(tmpAccentColor);
      mats.skin.emissiveIntensity = 0.28;
    } else {
      mats.skin.emissive.copy(zeroEmissive);
      mats.skin.emissiveIntensity = 0;
    }

    // Morph proportions
    if (chestMeshRef.current) {
      chestMeshRef.current.scale.set(m.shoulderWidth, 1.0, m.chestDepth);
    }
    if (headGroupRef.current) {
      headGroupRef.current.scale.setScalar(m.headSize);
    }
    if (browRef.current) {
      browRef.current.scale.set(
        0.92 + m.browRidge * 0.24,
        0.52 + m.browRidge * 0.45,
        0.48 + m.browRidge * 0.65
      );
      browRef.current.position.z = 0.082 + m.browRidge * 0.016;
    }
    if (jawRef.current) {
      jawRef.current.scale.set(
        0.84 + m.jaw * 0.14,
        0.74 + m.jaw * 0.16,
        0.72 + m.jaw * 0.28
      );
      jawRef.current.position.z = 0.026 + m.jaw * 0.022;
    }
    if (lShoulderRef.current && rShoulderRef.current) {
      const shoulderX = 0.205 * m.shoulderWidth;
      lShoulderRef.current.position.x = shoulderX;
      rShoulderRef.current.position.x = -shoulderX;
      lShoulderRef.current.scale.set(1, m.armLength, 1);
      rShoulderRef.current.scale.set(1, m.armLength, 1);
    }

    // Scroll-driven procedural walk cycle
    const phase = rt.stridePhase;
    const energy = reducedMotion ? 0 : rt.walkEnergy;
    const idleBreath = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.8) * 0.014;

    const strideAmp = (0.38 + m.strideLength * 0.24) * energy;
    const legSwing = Math.sin(phase) * strideAmp;
    const armSwing = Math.sin(phase) * (strideAmp * 0.82);

    const lKneeFlex =
      energy * (Math.max(0, -Math.sin(phase + 0.55)) * 0.88 + Math.max(0, Math.cos(phase)) * 0.12);
    const rKneeFlex =
      energy * (Math.max(0, Math.sin(phase + 0.55)) * 0.88 + Math.max(0, -Math.cos(phase)) * 0.12);

    if (pelvisRef.current) {
      const bob = Math.abs(Math.cos(phase)) * 0.055 * energy;
      pelvisRef.current.position.y = 0.91 + bob - m.stoop * 0.08;
      pelvisRef.current.position.x = Math.sin(phase) * 0.022 * energy;
      pelvisRef.current.rotation.y = -Math.sin(phase) * 0.095 * energy;
      pelvisRef.current.rotation.z = Math.cos(phase) * 0.032 * energy;
    }

    if (lowerSpineRef.current) {
      lowerSpineRef.current.rotation.x = m.stoop * 0.52 + Math.abs(Math.sin(phase)) * 0.03 * energy;
      lowerSpineRef.current.rotation.y = Math.sin(phase) * 0.085 * energy;
    }
    if (upperSpineRef.current) {
      upperSpineRef.current.rotation.x = m.stoop * 0.48 + idleBreath;
    }
    if (headGroupRef.current) {
      headGroupRef.current.rotation.x = -m.stoop * 0.72 + idleBreath * 0.4;
      headGroupRef.current.rotation.y = -Math.sin(phase) * 0.04 * energy;
    }

    if (lHipRef.current && rHipRef.current) {
      lHipRef.current.rotation.x = -legSwing;
      rHipRef.current.rotation.x = legSwing;
    }
    if (lKneeRef.current && rKneeRef.current) {
      lKneeRef.current.rotation.x = lKneeFlex;
      rKneeRef.current.rotation.x = rKneeFlex;
    }
    if (lAnkleRef.current && rAnkleRef.current) {
      lAnkleRef.current.rotation.x = Math.sin(phase - 0.6) * 0.22 * energy;
      rAnkleRef.current.rotation.x = -Math.sin(phase - 0.6) * 0.22 * energy;
    }

    if (lShoulderRef.current && rShoulderRef.current) {
      lShoulderRef.current.rotation.x = armSwing;
      rShoulderRef.current.rotation.x = -armSwing;
      lShoulderRef.current.rotation.z = 0.06 + (1 - energy) * 0.02 + idleBreath * 0.5;
      rShoulderRef.current.rotation.z = -0.06 - (1 - energy) * 0.02 - idleBreath * 0.5;
    }
    if (lElbowRef.current && rElbowRef.current) {
      lElbowRef.current.rotation.x =
        -(0.18 + Math.max(0, -armSwing) * 0.55) * (0.4 + 0.6 * energy);
      rElbowRef.current.rotation.x =
        -(0.18 + Math.max(0, armSwing) * 0.55) * (0.4 + 0.6 * energy);
    }

    // Layered costume & prop cross-fades (tightened halfWidth so neighboring stage props don't bleed into QC stops)
    setLayerVisibility(hairRef.current, Math.max(0, (m.bodyHair - 0.18) / 0.82));

    const w2 = getStageWeight(p, 1);
    const w3 = getStageWeight(p, 2);
    const w4 = getStageWeight(p, 3);
    const w5 = getStageWeight(p, 4);
    const w6 = getStageWeight(p, 5);
    const w7 = getStageWeight(p, 6);
    const w8 = getStageWeight(p, 7);
    const w9 = getStageWeight(p, 8);
    const w10 = getStageWeight(p, 9);
    const w11Suit = getStageWeight(p, 10);
    // Helmet settles cleanly at full scale across Stage 11 and clears before Stage 12
    const sFloat = p * 12;
    const w11Helmet =
      sFloat < 9.45
        ? 0
        : sFloat < 9.65
          ? smoothstep((sFloat - 9.45) / 0.2)
          : sFloat < 10.48
            ? 1
            : sFloat < 10.66
              ? smoothstep(1 - (sFloat - 10.48) / 0.18)
              : 0;
    const w12 = getStageWeight(p, 11);
    const w13 = getStageWeight(p, 12);

    const hairW = Math.max(0, (m.bodyHair - 0.18) / 0.82);
    if (hairCapRef.current) {
      hairCapRef.current.visible = hairW > 0.05;
      hairCapRef.current.scale.setScalar(0.95 + 0.08 * hairW);
    }

    setLayerVisibility(hideWrapRef.current, w2);
    setLayerVisibility(spearRef.current, w2);
    setLayerVisibility(furCloakRef.current, w3);
    setLayerVisibility(bowRef.current, w3);
    setLayerVisibility(atlatlRef.current, w3);
    setLayerVisibility(tunicRef.current, Math.max(w4, w6 * 0.85));
    setLayerVisibility(sickleRef.current, w4);
    setLayerVisibility(sackRef.current, w4);
    setLayerVisibility(robeRef.current, w5);
    setLayerVisibility(staffAncientRef.current, w5);
    setLayerVisibility(togaRef.current, w6);
    setLayerVisibility(woolCloakRef.current, w7);
    setLayerVisibility(hoodRef.current, w7);
    setLayerVisibility(staffMedRef.current, w7);
    setLayerVisibility(longCoatRef.current, w8);
    setLayerVisibility(tricornRef.current, w8);
    setLayerVisibility(astrolabeRef.current, w8);
    setLayerVisibility(bookRef.current, w8);
    setLayerVisibility(waistcoatRef.current, w9);
    setLayerVisibility(flatCapRef.current, w9);
    setLayerVisibility(greatcoatRef.current, w10);
    setLayerVisibility(fieldPackRef.current, w10);

    // Dynamic tailored sleeves & trousers on clothed stages (8, 9, 10, 12, 13)
    const sleeveMat =
      w8 > 0.4
        ? mats.darkCoat
        : w9 > 0.4
          ? mats.shirt
          : w10 > 0.4
            ? mats.olive
            : w12 > 0.4
              ? mats.jacket
              : w13 > 0.4
                ? mats.modern
                : null;
    const sleeveShow = sleeveMat !== null;
    [lSleeveUpperRef, lSleeveForeRef, rSleeveUpperRef, rSleeveForeRef].forEach((r) => {
      if (!r.current) return;
      r.current.visible = sleeveShow;
      if (sleeveMat) r.current.material = sleeveMat;
    });

    const trouserMat =
      w8 > 0.4 || w9 > 0.4 || w12 > 0.4 || w13 > 0.4
        ? mats.trousers
        : w10 > 0.4
          ? mats.olive
          : null;
    const trouserShow = trouserMat !== null;
    [lTrouserThighRef, lTrouserCalfRef, rTrouserThighRef, rTrouserCalfRef].forEach((r) => {
      if (!r.current) return;
      r.current.visible = trouserShow;
      if (trouserMat) r.current.material = trouserMat;
    });

    // Full pressurized Stage 11 suit sleeves, legs, boots & helmet
    setLayerVisibility(spaceSuitRef.current, w11Suit);
    setLayerVisibility(suitLArmUpperRef.current, w11Suit);
    setLayerVisibility(suitLArmForeRef.current, w11Suit);
    setLayerVisibility(suitRArmUpperRef.current, w11Suit);
    setLayerVisibility(suitRArmForeRef.current, w11Suit);
    setLayerVisibility(suitLThighRef.current, w11Suit);
    setLayerVisibility(suitLCalfRef.current, w11Suit);
    setLayerVisibility(suitRThighRef.current, w11Suit);
    setLayerVisibility(suitRCalfRef.current, w11Suit);
    setLayerVisibility(suitLBootRef.current, w11Suit);
    setLayerVisibility(suitRBootRef.current, w11Suit);
    setLayerVisibility(helmetRef.current, w11Helmet);

    setLayerVisibility(commuterJacketRef.current, w12);
    setLayerVisibility(headphonesRef.current, w12);
    setLayerVisibility(phoneRef.current, w12);
    setLayerVisibility(modernJacketRef.current, w13);
    setLayerVisibility(backpackRef.current, w13);
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    runtimeRef.current.hoveredId = "walker";
    setHoverStageIdx(runtimeRef.current.activeStageIndex);
    setHovered(true);
    runtimeRef.current.invalidate?.();
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (runtimeRef.current.hoveredId === "walker") {
      runtimeRef.current.hoveredId = null;
    }
    setHovered(false);
    runtimeRef.current.invalidate?.();
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const idx = runtimeRef.current.activeStageIndex;
    const stage = STAGES[idx] ?? STAGES[0];
    const wp = runtimeRef.current.walkerWorldPos;
    onSelectEra(stage.eraId, { x: wp.x, y: wp.y + 1.2, z: wp.z });
  };

  const hoverStage = STAGES[hoverStageIdx] ?? STAGES[0];

  return (
    <group
      ref={rootRef}
      name="human-walker"
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Generous invisible hit proxy for effortless clicking & hovering */}
      <mesh geometry={geos.hitCapsule} material={mats.hit} position={[0, 0.96, 0]} />

      {/* Hovered HTML chip (mounted only on hover, pointer-events: none) */}
      {hovered && (
        <Html position={[0, 2.2, 0]} center style={{ pointerEvents: "none" }}>
          <div className="cin-hover-chip" style={{ borderColor: hoverStage.accent }}>
            <span className="cin-hover-chip-eyebrow" style={{ color: hoverStage.accent }}>
              {hoverStage.figureLabel}
            </span>
            <span className="cin-hover-chip-title">Open Era {hoverStage.number}</span>
          </div>
        </Html>
      )}

      {/* Pelvis root */}
      <group ref={pelvisRef} position={[0, 0.91, 0]}>
        <mesh geometry={geos.pelvis} material={mats.skin} castShadow receiveShadow />

        {/* Lower Spine (slight overlap into pelvis to eliminate waist gap) */}
        <group ref={lowerSpineRef} position={[0, 0.04, 0]}>
          {/* Upper Spine / Ribcage */}
          <group ref={upperSpineRef} position={[0, 0.055, 0]}>
            <mesh
              ref={chestMeshRef}
              geometry={geos.torso}
              material={mats.skin}
              castShadow
              receiveShadow
            />

            {/* Stage 1: Early hominin shaggy hair mantle */}
            <group ref={hairRef}>
              <mesh
                geometry={geos.hairPatch}
                material={mats.hair}
                position={[0, 0.36, -0.028]}
                scale={[1.52, 1.56, 1.38]}
              />
              <mesh
                geometry={geos.hairPatch}
                material={mats.hair}
                position={[0, 0.2, -0.022]}
                scale={[1.38, 1.3, 1.28]}
              />
              <mesh
                geometry={geos.hairPatch}
                material={mats.hair}
                position={[0.14, 0.41, 0.0]}
                scale={[0.82, 0.72, 0.85]}
              />
              <mesh
                geometry={geos.hairPatch}
                material={mats.hair}
                position={[-0.14, 0.41, 0.0]}
                scale={[0.82, 0.72, 0.85]}
              />
            </group>

            {/* Stage 2: Neanderthal hide wrap + waist belt */}
            <group ref={hideWrapRef} visible={false}>
              <mesh
                geometry={geos.hideWrap}
                material={mats.hide}
                position={[0, 0.24, 0]}
                rotation={[0.04, 0.3, 0.16]}
              />
              <mesh
                geometry={geos.belt}
                material={mats.leather}
                position={[0, 0.08, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              />
            </group>

            {/* Stage 3: Hunter-gatherer thick fur cloak + high collar (visible in face push-in) */}
            <group ref={furCloakRef} visible={false}>
              <mesh
                geometry={geos.cloak}
                material={mats.fur}
                position={[0, 0.16, -0.06]}
                rotation={[0.1, 0, 0]}
              />
              <mesh
                geometry={geos.furCollar}
                material={mats.fur}
                position={[0, 0.49, 0]}
                rotation={[Math.PI / 2 + 0.12, 0, 0]}
              />
            </group>

            {/* Stage 4: Pale linen tunic + leather belt + LARGE contrasting burlap grain sack on camera-facing LEFT shoulder (+X) */}
            <group ref={tunicRef} visible={false}>
              <mesh geometry={geos.tunic} material={mats.linen} position={[0, 0.21, 0]} castShadow />
              <mesh
                geometry={geos.belt}
                material={mats.leather}
                position={[0, 0.1, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.15, 1.15, 1.0]}
              />
            </group>
            <group ref={sackRef} visible={false} position={[0.24, 0.44, -0.06]}>
              <mesh
                geometry={geos.sack}
                material={mats.sack}
                rotation={[-0.24, -0.15, -0.34]}
                castShadow
                receiveShadow
              />
              <mesh
                geometry={geos.sackTie}
                material={mats.sackRope}
                position={[0.12, 0.34, -0.07]}
                rotation={[1.25, -0.15, -0.34]}
              />
            </group>

            {/* Stage 5: Ancient scribe pleated robe */}
            <group ref={robeRef} visible={false}>
              <mesh geometry={geos.robe} material={mats.linen} position={[0, -0.02, 0]} />
            </group>

            {/* Stage 6: Classical toga / himation sash */}
            <group ref={togaRef} visible={false}>
              <mesh
                geometry={geos.togaSash}
                material={mats.toga}
                position={[0, 0.33, 0.02]}
                rotation={[0.3, 0.2, 0.72]}
              />
              <mesh
                geometry={geos.togaSash}
                material={mats.toga}
                position={[0, 0.16, -0.01]}
                rotation={[0.18, 0.1, -0.2]}
              />
            </group>

            {/* Stage 7: Medieval wool cloak */}
            <group ref={woolCloakRef} visible={false}>
              <mesh
                geometry={geos.cloak}
                material={mats.wool}
                position={[0, 0.13, -0.06]}
                scale={[1.1, 1.25, 1.05]}
              />
            </group>

            {/* Stage 8: Early Modern tailored flared coat */}
            <group ref={longCoatRef} visible={false}>
              <mesh
                geometry={geos.jacketTorso}
                material={mats.darkCoat}
                position={[0, 0.0, 0]}
                scale={[1.1, 1.04, 1.12]}
              />
              <mesh
                geometry={geos.coatTailored}
                material={mats.darkCoat}
                position={[0, -0.02, 0]}
                scale={[1.08, 1.04, 1.08]}
              />
            </group>

            {/* Stage 9: Industrial waistcoat */}
            <group ref={waistcoatRef} visible={false}>
              <mesh
                geometry={geos.jacketTorso}
                material={mats.waistcoat}
                position={[0, 0.01, 0]}
                scale={[1.1, 1.02, 1.12]}
              />
            </group>

            {/* Stage 10: Heavy tailored greatcoat + belt + larger rounded field pack with bedroll */}
            <group ref={greatcoatRef} visible={false}>
              <mesh
                geometry={geos.jacketTorso}
                material={mats.olive}
                position={[0, 0.01, 0]}
                scale={[1.12, 1.04, 1.14]}
              />
              <mesh
                geometry={geos.coatTailored}
                material={mats.olive}
                position={[0, -0.06, 0]}
                scale={[1.1, 1.12, 1.1]}
              />
              <mesh
                geometry={geos.belt}
                material={mats.leather}
                position={[0, 0.11, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.14, 1.14, 1.0]}
              />
            </group>
            <group ref={fieldPackRef} visible={false} position={[0, 0.3, -0.2]}>
              <mesh geometry={geos.pack} material={mats.olive} scale={[1.15, 0.96, 0.72]} castShadow />
              <mesh
                geometry={geos.bedroll}
                material={mats.hide}
                position={[0, 0.22, -0.02]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
              />
            </group>

            {/* Stage 11: Sculpted pressurized astronaut torso + PLSS + twin O2 tanks + antenna */}
            <group ref={spaceSuitRef} visible={false}>
              <mesh
                geometry={geos.suitTorso}
                material={mats.suit}
                position={[0, -0.02, 0]}
                castShadow
                receiveShadow
              />
              <mesh
                geometry={geos.chestUnit}
                material={mats.suitTrim}
                position={[0, 0.34, 0.22]}
              />
              <mesh
                geometry={geos.chestLed}
                material={mats.suitLed}
                position={[0.05, 0.37, 0.27]}
              />
              <group position={[0, 0.3, -0.23]}>
                <mesh
                  geometry={geos.plss}
                  material={mats.suit}
                  scale={[1.15, 1.05, 0.82]}
                  castShadow
                />
                <mesh
                  geometry={geos.o2Tank}
                  material={mats.suitTrim}
                  position={[-0.1, 0, -0.08]}
                />
                <mesh
                  geometry={geos.o2Tank}
                  material={mats.suitTrim}
                  position={[0.1, 0, -0.08]}
                />
                <mesh
                  geometry={geos.antenna}
                  material={mats.suitTrim}
                  position={[0.12, 0.38, -0.04]}
                  rotation={[0.08, 0, -0.06]}
                />
              </group>
            </group>

            {/* Stage 12: Digital commuter tailored jacket */}
            <group ref={commuterJacketRef} visible={false}>
              <mesh
                geometry={geos.jacketTorso}
                material={mats.jacket}
                position={[0, 0.0, 0]}
                scale={[1.08, 1.04, 1.1]}
              />
            </group>

            {/* Stage 13: Contemporary tailored jacket + sculpted backpack with visible front shoulder straps */}
            <group ref={modernJacketRef} visible={false}>
              <mesh
                geometry={geos.jacketTorso}
                material={mats.modern}
                position={[0, 0.0, 0]}
                scale={[1.08, 1.04, 1.1]}
              />
            </group>
            <group ref={backpackRef} visible={false}>
              <mesh
                geometry={geos.pack}
                material={mats.darkCoat}
                position={[0, 0.3, -0.19]}
                scale={[1.16, 1.08, 0.76]}
                castShadow
              />
              {/* Front shoulder straps readable even in the 3/4-front Stage 13 pull-back */}
              <mesh
                geometry={geos.strap}
                material={mats.leather}
                position={[0.115, 0.28, 0.14]}
                rotation={[0.08, 0, -0.08]}
              />
              <mesh
                geometry={geos.strap}
                material={mats.leather}
                position={[-0.115, 0.28, 0.14]}
                rotation={[0.08, 0, 0.08]}
              />
            </group>

            {/* Sculpted Neck & Head */}
            <mesh geometry={geos.neck} material={mats.skin} position={[0, 0.51, 0]} castShadow />
            <group ref={headGroupRef} position={[0, 0.67, 0.015]}>
              <mesh geometry={geos.cranium} material={mats.skin} castShadow receiveShadow />
              {/* Stage 1 shaggy hair cap */}
              <mesh
                ref={hairCapRef}
                geometry={geos.hairCap}
                material={mats.hair}
                position={[0, 0.058, -0.008]}
                rotation={[-0.22, 0, 0]}
              />
              <mesh
                ref={browRef}
                geometry={geos.brow}
                material={mats.skin}
                position={[0, 0.058, 0.095]}
                rotation={[0, 0, Math.PI / 2]}
              />
              {/* Deeply shadowed orbital eye hollows nestled under overhanging brow */}
              <mesh
                geometry={geos.eyeSocket}
                material={mats.eyeHollow}
                position={[0.034, 0.031, 0.08]}
                scale={[1.08, 0.66, 0.54]}
              />
              <mesh
                geometry={geos.eyeSocket}
                material={mats.eyeHollow}
                position={[-0.034, 0.031, 0.08]}
                scale={[1.08, 0.66, 0.54]}
              />
              {/* Sculpted nasal bridge + rounded nose tip */}
              <mesh
                geometry={geos.noseBridge}
                material={mats.skin}
                position={[0, 0.016, 0.104]}
                rotation={[-0.26, 0, 0]}
              />
              <mesh
                geometry={geos.noseTip}
                material={mats.skin}
                position={[0, -0.004, 0.114]}
                scale={[0.95, 0.8, 0.95]}
              />
              {/* Subtle mouth crease for close-up readability */}
              <mesh
                geometry={geos.mouthCrease}
                material={mats.eyeHollow}
                position={[0, -0.04, 0.092]}
              />
              {/* Ears */}
              <mesh
                geometry={geos.ear}
                material={mats.skin}
                position={[0.102, 0.025, 0.0]}
                scale={[0.48, 1.35, 0.85]}
              />
              <mesh
                geometry={geos.ear}
                material={mats.skin}
                position={[-0.102, 0.025, 0.0]}
                scale={[0.48, 1.35, 0.85]}
              />
              {/* Morphing lower face / jaw & chin */}
              <mesh ref={jawRef} geometry={geos.jaw} material={mats.skin} position={[0, -0.032, 0.034]} />

              {/* Stage 7 hood */}
              <group ref={hoodRef} visible={false}>
                <mesh
                  geometry={geos.hood}
                  material={mats.wool}
                  position={[0, 0.04, -0.015]}
                  scale={[1.08, 1.15, 1.12]}
                />
              </group>

              {/* Stage 8 tricorn hat */}
              <group ref={tricornRef} visible={false} position={[0, 0.125, 0]}>
                <mesh
                  geometry={geos.tricornBrim}
                  material={mats.darkCoat}
                  rotation={[0, Math.PI / 2, 0]}
                />
                <mesh geometry={geos.tricornCrown} material={mats.darkCoat} position={[0, 0.055, 0]} />
              </group>

              {/* Stage 9 flat cap */}
              <group ref={flatCapRef} visible={false} position={[0, 0.095, 0.01]}>
                <mesh geometry={geos.capCrown} material={mats.wool} scale={[1.02, 0.55, 1.12]} />
                <mesh geometry={geos.capVisor} material={mats.wool} position={[0, 0, 0.105]} />
              </group>

              {/* Stage 11 astronaut helmet: metallic neck ring, white shell & wide reflective gold visor */}
              <group ref={helmetRef} visible={false} position={[0, 0.035, 0.0]}>
                <mesh
                  geometry={geos.collarRing}
                  material={mats.suitTrim}
                  position={[0, -0.145, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                />
                <mesh geometry={geos.helmet} material={mats.suit} castShadow />
                <mesh
                  geometry={geos.visorHood}
                  material={mats.suit}
                  position={[0, 0.01, -0.004]}
                  rotation={[-0.18, 0, 0]}
                />
                <mesh
                  geometry={geos.visor}
                  material={mats.visor}
                  position={[0, 0.0, 0.032]}
                />
              </group>

              {/* Stage 12 over-ear headphones */}
              <group ref={headphonesRef} visible={false} position={[0, 0.04, 0]}>
                <mesh geometry={geos.headphoneBand} material={mats.headphones} position={[0, 0.01, 0]} />
                <mesh
                  geometry={geos.headphoneCup}
                  material={mats.headphones}
                  position={[0.118, -0.01, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                />
                <mesh
                  geometry={geos.headphoneCup}
                  material={mats.headphones}
                  position={[-0.118, -0.01, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                />
              </group>
            </group>

            {/* Left Arm */}
            <group ref={lShoulderRef} position={[0.205, 0.45, 0]}>
              <mesh geometry={geos.jointSphere} material={mats.skin} scale={[1.14, 1.14, 1.14]} />
              <mesh geometry={geos.upperArm} material={mats.skin} castShadow receiveShadow />
              <mesh ref={lSleeveUpperRef} geometry={geos.suitSleeve} material={mats.darkCoat} scale={[0.88, 1.0, 0.88]} visible={false} castShadow />
              <group ref={suitLArmUpperRef} visible={false}>
                <mesh geometry={geos.suitSleeve} material={mats.suit} castShadow />
              </group>
              <group ref={lElbowRef} position={[0, -0.29, 0]}>
                <mesh geometry={geos.jointSphere} material={mats.skin} scale={[0.84, 0.84, 0.84]} />
                <mesh geometry={geos.forearm} material={mats.skin} castShadow receiveShadow />
                <mesh ref={lSleeveForeRef} geometry={geos.suitSleeve} material={mats.darkCoat} scale={[0.78, 0.94, 0.78]} visible={false} castShadow />
                <group ref={suitLArmForeRef} visible={false}>
                  <mesh geometry={geos.suitSleeve} material={mats.suit} scale={[0.92, 0.96, 0.92]} castShadow />
                </group>
                {/* Sculpted hand (~15% larger) with 2-segment tapered fingers & opposable thumb */}
                <group position={[0, -0.278, 0.008]} scale={[1.12, 1.12, 1.12]}>
                  <mesh geometry={geos.palm} material={mats.skin} scale={[0.72, 1.02, 0.92]} />
                  <mesh
                    geometry={geos.fingers}
                    material={mats.skin}
                    position={[0, -0.036, 0.008]}
                    rotation={[0.22, 0, 0]}
                    scale={[1.0, 1.0, 0.68]}
                  />
                  <mesh
                    geometry={geos.fingerTips}
                    material={mats.skin}
                    position={[0, -0.064, 0.022]}
                    rotation={[0.58, 0, 0]}
                    scale={[0.94, 1.0, 0.62]}
                  />
                  <mesh
                    geometry={geos.thumb}
                    material={mats.skin}
                    position={[-0.026, -0.01, 0.03]}
                    rotation={[0.5, 0, -0.48]}
                  />
                  <mesh
                    geometry={geos.thumbTip}
                    material={mats.skin}
                    position={[-0.034, -0.026, 0.044]}
                    rotation={[0.78, 0, -0.28]}
                  />
                </group>

                {/* Stage 3 bow + spear-thrower (atlatl) with dart */}
                <group
                  ref={bowRef}
                  visible={false}
                  position={[0.04, -0.22, 0.06]}
                  rotation={[0, Math.PI / 2, 0]}
                >
                  <mesh geometry={geos.bowArc} material={mats.wood} />
                </group>
                <group
                  ref={atlatlRef}
                  visible={false}
                  position={[0.06, -0.18, 0.16]}
                  rotation={[0.42, 0, -0.18]}
                >
                  <mesh geometry={geos.atlatlBody} material={mats.wood} />
                  <mesh
                    geometry={geos.atlatlDart}
                    material={mats.stone}
                    position={[0, 0.35, 0.04]}
                    rotation={[0.12, 0, 0]}
                  />
                </group>

                {/* Stage 8 leather-bound book + brass astrolabe */}
                <group ref={bookRef} visible={false} position={[0.06, -0.26, 0.14]} rotation={[0.42, 0.32, 0.12]}>
                  <mesh geometry={geos.bookCover} material={mats.leather} castShadow />
                  <mesh geometry={geos.bookPages} material={mats.linen} position={[0.008, 0, 0]} />
                </group>
                <group ref={astrolabeRef} visible={false} position={[0.02, -0.27, 0.08]}>
                  <mesh geometry={geos.astrolabe} material={mats.brass} />
                </group>
              </group>
            </group>

            {/* Right Arm */}
            <group ref={rShoulderRef} position={[-0.205, 0.45, 0]}>
              <mesh geometry={geos.jointSphere} material={mats.skin} scale={[1.14, 1.14, 1.14]} />
              <mesh geometry={geos.upperArm} material={mats.skin} castShadow receiveShadow />
              <mesh ref={rSleeveUpperRef} geometry={geos.suitSleeve} material={mats.darkCoat} scale={[0.88, 1.0, 0.88]} visible={false} castShadow />
              <group ref={suitRArmUpperRef} visible={false}>
                <mesh geometry={geos.suitSleeve} material={mats.suit} castShadow />
              </group>
              <group ref={rElbowRef} position={[0, -0.29, 0]}>
                <mesh geometry={geos.jointSphere} material={mats.skin} scale={[0.84, 0.84, 0.84]} />
                <mesh geometry={geos.forearm} material={mats.skin} castShadow receiveShadow />
                <mesh ref={rSleeveForeRef} geometry={geos.suitSleeve} material={mats.darkCoat} scale={[0.78, 0.94, 0.78]} visible={false} castShadow />
                <group ref={suitRArmForeRef} visible={false}>
                  <mesh geometry={geos.suitSleeve} material={mats.suit} scale={[0.92, 0.96, 0.92]} castShadow />
                </group>
                {/* Sculpted hand (~15% larger) with 2-segment tapered fingers & opposable thumb */}
                <group position={[0, -0.278, 0.008]} scale={[1.12, 1.12, 1.12]}>
                  <mesh geometry={geos.palm} material={mats.skin} scale={[0.72, 1.02, 0.92]} />
                  <mesh
                    geometry={geos.fingers}
                    material={mats.skin}
                    position={[0, -0.036, 0.008]}
                    rotation={[0.22, 0, 0]}
                    scale={[1.0, 1.0, 0.68]}
                  />
                  <mesh
                    geometry={geos.fingerTips}
                    material={mats.skin}
                    position={[0, -0.064, 0.022]}
                    rotation={[0.58, 0, 0]}
                    scale={[0.94, 1.0, 0.62]}
                  />
                  <mesh
                    geometry={geos.thumb}
                    material={mats.skin}
                    position={[0.026, -0.01, 0.03]}
                    rotation={[0.5, 0, 0.48]}
                  />
                  <mesh
                    geometry={geos.thumbTip}
                    material={mats.skin}
                    position={[0.034, -0.026, 0.044]}
                    rotation={[0.78, 0, 0.28]}
                  />
                </group>

                {/* Stage 2 wooden spear */}
                <group
                  ref={spearRef}
                  visible={false}
                  position={[-0.02, -0.18, 0.16]}
                  rotation={[0.42, 0, 0]}
                >
                  <mesh geometry={geos.spearShaft} material={mats.wood} />
                  <mesh geometry={geos.spearTip} material={mats.stone} position={[0, 1.01, 0]} />
                </group>

                {/* Stage 4 curved sickle */}
                <group
                  ref={sickleRef}
                  visible={false}
                  position={[-0.02, -0.28, 0.09]}
                  rotation={[0.4, Math.PI / 2, 0]}
                >
                  <mesh geometry={geos.sickleHandle} material={mats.wood} />
                  <mesh
                    geometry={geos.sickleArc}
                    material={mats.stone}
                    position={[0.06, 0.14, 0]}
                    rotation={[0, 0, -0.5]}
                  />
                </group>

                {/* Stage 5 tall scribe staff with brass finial */}
                <group
                  ref={staffAncientRef}
                  visible={false}
                  position={[-0.03, -0.16, 0.14]}
                  rotation={[0.14, 0, 0]}
                >
                  <mesh geometry={geos.staff} material={mats.wood} />
                  <mesh geometry={geos.staffFinial} material={mats.brass} position={[0, 0.96, 0]} />
                </group>

                {/* Stage 7 medieval walking staff */}
                <group
                  ref={staffMedRef}
                  visible={false}
                  position={[-0.03, -0.16, 0.16]}
                  rotation={[0.18, 0, 0]}
                >
                  <mesh geometry={geos.staff} material={mats.wood} />
                </group>

                {/* Stage 12 glowing smartphone */}
                <group
                  ref={phoneRef}
                  visible={false}
                  position={[0, -0.25, 0.1]}
                  rotation={[-0.75, 0, 0]}
                >
                  <mesh geometry={geos.phone} material={mats.headphones} />
                  <mesh geometry={geos.phoneScreen} material={mats.phoneGlow} position={[0, 0, 0.007]} />
                </group>
              </group>
            </group>
          </group>
        </group>

        {/* Left Leg */}
        <group ref={lHipRef} position={[0.105, -0.04, 0]}>
          <mesh geometry={geos.thigh} material={mats.skin} castShadow receiveShadow />
          <mesh ref={lTrouserThighRef} geometry={geos.suitLeg} material={mats.trousers} scale={[0.96, 1.05, 0.96]} visible={false} castShadow />
          <group ref={suitLThighRef} visible={false}>
            <mesh geometry={geos.suitLeg} material={mats.suit} castShadow />
          </group>
          <group ref={lKneeRef} position={[0, -0.42, 0]}>
            <mesh geometry={geos.jointSphere} material={mats.skin} scale={[1.06, 1.06, 1.06]} />
            <mesh geometry={geos.calf} material={mats.skin} castShadow receiveShadow />
            <mesh ref={lTrouserCalfRef} geometry={geos.suitLeg} material={mats.trousers} scale={[0.8, 0.98, 0.8]} visible={false} castShadow />
            <group ref={suitLCalfRef} visible={false}>
              <mesh geometry={geos.suitLeg} material={mats.suit} scale={[0.88, 0.96, 0.88]} castShadow />
            </group>
            <group ref={lAnkleRef} position={[0, -0.4, 0]}>
              {/* Sculpted heel + arched midfoot + broader forefoot/toes mass */}
              <mesh
                geometry={geos.footHeel}
                material={mats.skin}
                position={[0, -0.022, -0.018]}
                scale={[0.92, 0.72, 1.06]}
                castShadow
              />
              <mesh
                geometry={geos.footArch}
                material={mats.skin}
                position={[0, -0.026, 0.068]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.0, 1.0, 0.65]}
                castShadow
              />
              <mesh
                geometry={geos.footToes}
                material={mats.skin}
                position={[0, -0.028, 0.132]}
                scale={[1.18, 0.56, 0.96]}
                castShadow
              />
              <group ref={suitLBootRef} visible={false} position={[0, -0.018, 0.048]}>
                <mesh
                  geometry={geos.suitBoot}
                  material={mats.suitTrim}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={[1.05, 1.05, 0.78]}
                  castShadow
                />
              </group>
            </group>
          </group>
        </group>

        {/* Right Leg */}
        <group ref={rHipRef} position={[-0.105, -0.04, 0]}>
          <mesh geometry={geos.thigh} material={mats.skin} castShadow receiveShadow />
          <mesh ref={rTrouserThighRef} geometry={geos.suitLeg} material={mats.trousers} scale={[0.96, 1.05, 0.96]} visible={false} castShadow />
          <group ref={suitRThighRef} visible={false}>
            <mesh geometry={geos.suitLeg} material={mats.suit} castShadow />
          </group>
          <group ref={rKneeRef} position={[0, -0.42, 0]}>
            <mesh geometry={geos.jointSphere} material={mats.skin} scale={[1.06, 1.06, 1.06]} />
            <mesh geometry={geos.calf} material={mats.skin} castShadow receiveShadow />
            <mesh ref={rTrouserCalfRef} geometry={geos.suitLeg} material={mats.trousers} scale={[0.8, 0.98, 0.8]} visible={false} castShadow />
            <group ref={suitRCalfRef} visible={false}>
              <mesh geometry={geos.suitLeg} material={mats.suit} scale={[0.88, 0.96, 0.88]} castShadow />
            </group>
            <group ref={rAnkleRef} position={[0, -0.4, 0]}>
              <mesh
                geometry={geos.footHeel}
                material={mats.skin}
                position={[0, -0.022, -0.018]}
                scale={[0.92, 0.72, 1.06]}
                castShadow
              />
              <mesh
                geometry={geos.footArch}
                material={mats.skin}
                position={[0, -0.026, 0.068]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.0, 1.0, 0.65]}
                castShadow
              />
              <mesh
                geometry={geos.footToes}
                material={mats.skin}
                position={[0, -0.028, 0.132]}
                scale={[1.18, 0.56, 0.96]}
                castShadow
              />
              <group ref={suitRBootRef} visible={false} position={[0, -0.018, 0.048]}>
                <mesh
                  geometry={geos.suitBoot}
                  material={mats.suitTrim}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={[1.05, 1.05, 0.78]}
                  castShadow
                />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
