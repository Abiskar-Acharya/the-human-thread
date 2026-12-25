// Pure procedural CanvasTexture and shader factories for Cinematic Walk.
// Zero external image assets; every texture/material has clean disposal.
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  DoubleSide,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  ShaderMaterial,
  SRGBColorSpace,
} from "three";
import { mulberry32 } from "./worlds";

export type GroundBiome = "dirt" | "grass" | "stone" | "cobble" | "regolith" | "urban";

export interface SkinClayTextures {
  bumpMap: CanvasTexture;
  roughnessMap: CanvasTexture;
  dispose: () => void;
}

export interface GroundBiomePair {
  map: CanvasTexture;
  bumpMap: CanvasTexture;
}

export interface GroundBiomeSet {
  biomes: Record<GroundBiome, GroundBiomePair>;
  dispose: () => void;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D | null] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  return [canvas, canvas.getContext("2d")];
}

function configureRepeat(tex: CanvasTexture, rx: number, ry: number, srgb = false): CanvasTexture {
  tex.wrapS = RepeatWrapping;
  tex.wrapT = RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.minFilter = LinearMipmapLinearFilter;
  tex.magFilter = LinearFilter;
  if (srgb) {
    tex.colorSpace = SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/** Smooth tileable value noise helper (period P) for organic clay/ground surfaces. */
function makeValueNoise(seed: number, period: number) {
  const rng = mulberry32(seed);
  const grid = new Float32Array(period * period);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const sample = (gx: number, gy: number) => {
    const x = ((gx % period) + period) % period;
    const y = ((gy % period) + period) % period;
    return grid[y * period + x];
  };
  return (u: number, v: number) => {
    const x = u * period;
    const y = v * period;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const a = sample(x0, y0);
    const b = sample(x0 + 1, y0);
    const c = sample(x0, y0 + 1);
    const d = sample(x0 + 1, y0 + 1);
    return (a + (b - a) * sx) + ((c + (d - c) * sx) - (a + (b - a) * sx)) * sy;
  };
}

/** Procedural terracotta/clay skin micro-grain bump + roughness variation maps. */
export function createSkinClayTextures(): SkinClayTextures {
  const size = 256;
  const [bumpCanvas, bCtx] = makeCanvas(size);
  const [roughCanvas, rCtx] = makeCanvas(size);
  const n1 = makeValueNoise(9101, 16);
  const n2 = makeValueNoise(9102, 48);
  const rng = mulberry32(9103);

  if (bCtx && rCtx) {
    const bImg = bCtx.createImageData(size, size);
    const rImg = rCtx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const v = y / size;
        const grain = n1(u, v) * 0.55 + n2(u, v) * 0.3 + rng() * 0.15;
        const idx = (y * size + x) * 4;
        const bv = Math.round(52 + grain * 185);
        bImg.data[idx] = bv;
        bImg.data[idx + 1] = bv;
        bImg.data[idx + 2] = bv;
        bImg.data[idx + 3] = 255;

        // Roughness around 0.68..0.94 (museum clay patina catching raking key & rim)
        const rv = Math.round(174 + grain * 66);
        rImg.data[idx] = rv;
        rImg.data[idx + 1] = rv;
        rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;
      }
    }
    bCtx.putImageData(bImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
  }

  const bumpMap = configureRepeat(new CanvasTexture(bumpCanvas), 3, 3, false);
  const roughnessMap = configureRepeat(new CanvasTexture(roughCanvas), 3, 3, false);

  return {
    bumpMap,
    roughnessMap,
    dispose: () => {
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/** Procedural woven cloth/linen bump map for garments. */
export function createClothBumpTexture(): CanvasTexture {
  const size = 128;
  const [canvas, ctx] = makeCanvas(size);
  if (ctx) {
    const img = ctx.createImageData(size, size);
    const rng = mulberry32(4411);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const warp = Math.sin((x / size) * Math.PI * 32) * 0.5 + 0.5;
        const weft = Math.sin((y / size) * Math.PI * 32) * 0.5 + 0.5;
        const weave = ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0 ? warp : weft);
        const v = Math.round(80 + weave * 110 + (rng() - 0.5) * 28);
        const idx = (y * size + x) * 4;
        img.data[idx] = v;
        img.data[idx + 1] = v;
        img.data[idx + 2] = v;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  return configureRepeat(new CanvasTexture(canvas), 4, 4, false);
}

/** Soft radial contact shadow disc for grounding the walker on the ribbon. */
export function createContactShadowTexture(): CanvasTexture {
  const size = 128;
  const [canvas, ctx] = makeCanvas(size);
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.5
    );
    grad.addColorStop(0.0, "rgba(0,0,0,0.68)");
    grad.addColorStop(0.45, "rgba(0,0,0,0.34)");
    grad.addColorStop(0.78, "rgba(0,0,0,0.08)");
    grad.addColorStop(1.0, "rgba(0,0,0,0.0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildBiomePair(biome: GroundBiome): GroundBiomePair {
  const size = 256;
  const [albCanvas, aCtx] = makeCanvas(size);
  const [bumpCanvas, bCtx] = makeCanvas(size);

  const seedBase =
    biome === "dirt"
      ? 1001
      : biome === "grass"
        ? 2002
        : biome === "stone"
          ? 3003
          : biome === "cobble"
            ? 4004
            : biome === "regolith"
              ? 5005
              : 6006;

  const nLow = makeValueNoise(seedBase, 8);
  const nMid = makeValueNoise(seedBase + 1, 24);
  const rng = mulberry32(seedBase + 2);

  if (aCtx && bCtx) {
    const aImg = aCtx.createImageData(size, size);
    const bImg = bCtx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const v = y / size;
        const low = nLow(u, v);
        const mid = nMid(u, v);
        let h = low * 0.55 + mid * 0.35 + rng() * 0.1;

        if (biome === "dirt") {
          const crack = Math.abs(Math.sin(u * 18 + low * 3.5) * Math.sin(v * 18 + mid * 3.5));
          h = h * 0.8 + (crack < 0.08 ? -0.25 : 0.08);
        } else if (biome === "grass") {
          const blade = Math.sin(u * 90 + mid * 8) * 0.5 + 0.5;
          h = h * 0.65 + blade * 0.35;
        } else if (biome === "stone") {
          const slab = (Math.floor(u * 4) + Math.floor(v * 4)) * 0.13;
          const seamX = (u * 4) % 1;
          const seamY = (v * 4) % 1;
          const mortar = seamX < 0.045 || seamY < 0.045 ? -0.35 : 0.08;
          h = 0.5 + (low - 0.5) * 0.4 + Math.sin(slab * 12) * 0.08 + mortar;
        } else if (biome === "cobble") {
          const row = Math.floor(v * 8);
          const ox = (row % 2) * 0.5;
          const cx = ((u * 8 + ox) % 1) - 0.5;
          const cy = ((v * 8) % 1) - 0.5;
          const d = Math.hypot(cx * 1.1, cy * 1.15);
          h = d > 0.44 ? 0.18 : 0.72 + (0.44 - d) * 0.5 + (mid - 0.5) * 0.25;
        } else if (biome === "regolith") {
          h = low * 0.5 + mid * 0.35 + rng() * 0.15;
        } else {
          // Urban wet asphalt with subtle longitudinal rain streaks
          const streak = Math.sin(u * 42 + low * 2.0) * 0.5 + 0.5;
          const gridLine = ((u * 4) % 1 < 0.018 || (v * 4) % 1 < 0.018) ? 0.16 : 0;
          h = 0.45 + mid * 0.28 + streak * 0.14 + gridLine;
        }

        h = Math.max(0, Math.min(1, h));
        // Darkened high-contrast neutral albedo variation (tinted by material.color per stage)
        const av = Math.round(58 + h * 168);
        const bv = Math.round(h * 255);
        const idx = (y * size + x) * 4;
        aImg.data[idx] = av;
        aImg.data[idx + 1] = av;
        aImg.data[idx + 2] = av;
        aImg.data[idx + 3] = 255;

        bImg.data[idx] = bv;
        bImg.data[idx + 1] = bv;
        bImg.data[idx + 2] = bv;
        bImg.data[idx + 3] = 255;
      }
    }

    aCtx.putImageData(aImg, 0, 0);
    bCtx.putImageData(bImg, 0, 0);

    // Stamp subtle crater rings on lunar regolith
    if (biome === "regolith") {
      for (let i = 0; i < 16; i++) {
        const cx = rng() * size;
        const cy = rng() * size;
        const r = 6 + rng() * 18;
        const grad = bCtx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
        grad.addColorStop(0, "rgba(40,40,40,0.65)");
        grad.addColorStop(0.75, "rgba(235,235,235,0.6)");
        grad.addColorStop(1, "rgba(128,128,128,0)");
        bCtx.fillStyle = grad;
        bCtx.beginPath();
        bCtx.arc(cx, cy, r, 0, Math.PI * 2);
        bCtx.fill();

        const ag = aCtx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
        ag.addColorStop(0, "rgba(120,120,120,0.45)");
        ag.addColorStop(0.8, "rgba(245,245,245,0.38)");
        ag.addColorStop(1, "rgba(190,190,190,0)");
        aCtx.fillStyle = ag;
        aCtx.beginPath();
        aCtx.arc(cx, cy, r, 0, Math.PI * 2);
        aCtx.fill();
      }
    }
  }

  // Ground ribbon UVs span ~128m wide x ~290m long; high repeat brings crisp texture near walker
  return {
    map: configureRepeat(new CanvasTexture(albCanvas), 20, 44, true),
    bumpMap: configureRepeat(new CanvasTexture(bumpCanvas), 20, 44, false),
  };
}

/** Pre-builds all 6 ground biome texture pairs once for zero-alloc stage transitions. */
export function createGroundBiomeTextures(): GroundBiomeSet {
  const biomes: Record<GroundBiome, GroundBiomePair> = {
    dirt: buildBiomePair("dirt"),
    grass: buildBiomePair("grass"),
    stone: buildBiomePair("stone"),
    cobble: buildBiomePair("cobble"),
    regolith: buildBiomePair("regolith"),
    urban: buildBiomePair("urban"),
  };
  return {
    biomes,
    dispose: () => {
      (Object.keys(biomes) as GroundBiome[]).forEach((k) => {
        biomes[k].map.dispose();
        biomes[k].bumpMap.dispose();
      });
    },
  };
}

/** Soft volumetric light-shaft ShaderMaterial with Fresnel edge fade & top/bottom UV fade. */
export function createLightShaftMaterial(colorHex: string, opacity = 0.14): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: {
      uColor: { value: new Color(colorHex) },
      uOpacity: { value: opacity },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 N = normalize(vNormalView);
        vec3 V = normalize(vViewPos);
        float fresnel = pow(abs(dot(N, V)), 2.2);
        float bottomFade = smoothstep(0.0, 0.28, vUv.y);
        float topFade = smoothstep(1.0, 0.55, vUv.y);
        float alpha = uOpacity * fresnel * bottomFade * topFade;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(uColor * alpha, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  });
}
