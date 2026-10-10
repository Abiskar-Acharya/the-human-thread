# The Human Thread V3 — Weave Development Plan

## MEGA PROMPT — Claude Code Build Document

> **How to use:** Feed this entire document as your prompt to Claude Code. It contains the complete architecture, tech stack, file-by-file implementation plan, and every design decision. Read the skill files referenced below first.

---

## 0. Pre-Requisites — Read These Skill Files

Before writing any code, read these design/engineering skill files from disk. They contain the principles that shaped this architecture.

```
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/references/animation-patterns.md
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/microinteractions/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/design-everyday-things/SKILL.md
/Users/abiskaracharya/.hermes/skills/engineering-lifecycle/performance-optimization/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/references/layout-systems.md
```

---

## 1. Project Overview

**What it is:** An immersive interactive timeline covering 7 million years of human history across 13 eras. Scroll-driven, dark-themed, cinematically animated. The central visual is a **procedural woven fabric** — a 2.5D textile rendered via fragment shader, with per-era properties for colour, weave density, fibre behaviour, and embedded event nodes.

**Current repo:** `/Users/abiskaracharya/Projects/the-human-thread`

**Philosophy:** Zero bespoke animation components. Every era's visual identity comes from **data** — accent colour, era type, event density — not from custom code. One fragment shader produces all 13 era looks from 8 uniform values.

**What makes this different from any other timeline:**
- The background IS the interface — the weave fills the entire screen
- The thread IS the weave — not a line on top of it
- Event nodes are KNOTS in the fabric, physically woven in
- Scroll velocity physically distorts the weave (fibre stretching, tearing, motion blur)
- Text appears on panels pinned to the fabric
- Every era transition is a morph of the weave itself — colour, density, tension

---

## 2. Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js (App Router) | 16.2.10 | React 19, server components for SEO |
| Language | TypeScript | 5.x | Type safety |
| Styling | Tailwind CSS | 4.x | CSS-first config, `@theme` directive |
| 3D Engine | Three.js (WebGPU backend) | 0.185.1 | Fragment shader rendering, compute |
| R3F | @react-three/fiber | 9.6.1 | React bindings for Three.js |
| Post-processing | @react-three/postprocessing | 3.0.4 | Bloom, CA, Vignette, TAA |
| Scroll | Lenis | 1.3.25 | Smooth scroll with programmatic control |
| Timeline Animation | GSAP ScrollTrigger | 3.15 | Frame-accurate scroll-driven animations |
| UI Animation | motion | 12.42.2 | UI entrances, micro-interactions |
| State | zustand | 5.0.14 | Minimal UI state (ready, selectedEvent) |
| Audio | Tone.js | 15.1.22 | Generative score per era |
| Shader Language | WGSL (WebGPU) + GLSL fallback | — | Compute particles + fragment shader |

### Why GSAP + Motion + Lenis (not just Framer Motion)

- **GSAP ScrollTrigger** for scroll-driven timeline animations — `.fromTo()` with `scrub: 1` ties animations to scroll progress with a slight lag that feels cinematic
- **motion** for UI entrances (stagger, fade-up, expand) — less than 200 lines total
- **Lenis** for smooth scroll physics (lerp, touch handling) — Lenis drives the scroll, GSAP reads Lenis's position
- Framer Motion is replaced because GSAP's `scrub` is superior for this use case (frame-accurate scroll scrubbing with configurable lag)

### Why WebGPU over WebGL

- Fragment shader performance: 200K fibre weave at 60fps
- Compute shaders for particle physics (era environment objects)
- Significantly less CPU overhead (draw calls submitted in batches)
- Three.js r185+ auto-detects WebGPU and falls back to WebGL

---

## 3. Architecture — The Weave System

### 3.1 Core Visual: The Fragment Shader

The entire background is a **single full-viewport quad** with a custom fragment shader. Nothing else renders behind it. The shader IS the scene.

```wgsl
// Conceptual WGSL fragment shader — The Weave
// Compiled from GLSL via three.js's built-in shader toolchain

struct WeaveUniforms {
  uScrollProgress: f32,      // 0→1
  uScrollVelocity: f32,      // signed px/s
  uEraColor: vec3<f32>,      // current era accent
  uEraColorNext: vec3<f32>,  // next era accent
  uTransition: f32,          // 0→1 during boundary
  uWeaveDensity: f32,        // 0.3–1.0 (loose → tight)
  uWeaveTension: f32,        // 0.0–1.0 (relaxed → stretched)
  uFibreThickness: f32,      // 0.3–1.0
  uGlowIntensity: f32,       // 0.0–2.0
  uTime: f32,
  uNodePositions: array<vec2<f32>, 12>,  // event node screen positions
  uNodeActivity: array<f32, 12>,         // node brightness 0→1
};

fn weave_pattern(uv: vec2<f32>, density: f32) -> f32 {
  // Warp coordinates with noise
  let noise = fbm(uv * 0.5);
  let warped_uv = uv + noise * 0.05;
  
  // Generate weave grid
  let grid = warped_uv * density * 20.0;
  let warp = sin(grid.x * 3.14159) * 0.3;
  let thread_x = sin(grid.x * 3.14159 + warp);
  let thread_y = sin(grid.y * 3.14159 + warp * 0.5);
  
  // Cross-hatch: over-under pattern
  let over = step(fract(grid.x), 0.5);
  let under = 1.0 - over;
  let cross = mix(thread_x, thread_y, over);
  
  return smoothstep(0.3, 0.8, cross);
}
```

**The shader is one file: `src/shaders/weave.wgsl`** (~200 lines). It takes 8+ uniforms from the app and renders the entire fabric.

### 3.2 Scroll State System

```typescript
// src/lib/scroll.ts
export const scrollState = {
  progress: 0,      // 0→1 across full timeline
  velocity: 0,      // signed px/s, low-pass filtered
  impact: 0,        // finale slow-mo 0→1
};

// Single rAF loop (via Lenis)
// Every frame reads scroll position, writes scrollState
// Three.js reads it in useFrame (no React re-render)
// DOM reads it via useScrollRaf (direct style writes)
```

Pattern from AbhishekBadar/portfolio reference. One loop, one object, zero re-renders.

### 3.3 Era Definitions

```typescript
// src/lib/journey.ts

export const TOTAL_PAGES = 12;  // 1200vh scroll runway

export const SECTIONS = [
  { id: 'hero',        range: [0.00, 0.07] },
  { id: 'era-01',      range: [0.08, 0.15] },
  { id: 'era-02',      range: [0.16, 0.22] },
  { id: 'era-03',      range: [0.23, 0.29] },
  { id: 'era-04',      range: [0.30, 0.36] },
  { id: 'era-05',      range: [0.37, 0.43] },
  { id: 'era-06',      range: [0.44, 0.49] },
  { id: 'era-07',      range: [0.50, 0.55] },
  { id: 'era-08',      range: [0.56, 0.61] },
  { id: 'era-09',      range: [0.62, 0.67] },
  { id: 'era-10',      range: [0.68, 0.73] },
  { id: 'era-11',      range: [0.74, 0.79] },
  { id: 'era-12',      range: [0.80, 0.86] },
  { id: 'era-13',      range: [0.87, 0.95] },
  { id: 'finale',      range: [0.96, 1.00] },
] as const;
```

### 3.4 Era Visual Configs (Data-Driven Visuals)

Each era has exactly 8 parameters that drive the weave shader, environment object, and audio:

```typescript
// src/lib/era-visuals.ts

interface EraVisualConfig {
  // Weave shader uniforms
  weave: {
    color: string;           // hex, maps to uEraColor
    density: number;         // 0.3–1.0, weave tightness
    tension: number;         // 0.0–1.0, fibre tautness
    fibreThickness: number;  // 0.3–1.0
    glowIntensity: number;   // 0.0–2.0
  };
  // Environment object behind weave
  environment: {
    objectType: EraObjectType;  // from 13 types
    scale: number;
    rotationSpeed: number;
    opacity: number;
  };
  // Particle behaviour
  particles: {
    count: number;
    motion: ParticleMotion;  // 'drift' | 'swirl' | 'rise' | 'fall' | 'orbit' | 'flicker'
    speed: number;
  };
  // Audio (Tone.js)
  audio: {
    synthType: string;
    note: string;
    lfoRate: number;
    volume: number;
  };
}

export const ERA_VISUALS: Record<string, EraVisualConfig> = {
  'era-01': {
    weave: {
      color: '#b8864f',       // Amber — deep origins
      density: 0.35,          // Loose, irregular
      tension: 0.2,           // Relaxed, almost loose threads
      fibreThickness: 0.3,    // Thin, irregular
      glowIntensity: 0.3,     // Faint
    },
    environment: { objectType: 'ember-cloud', scale: 1.0, rotationSpeed: 0.001, opacity: 0.4 },
    particles: { count: 30, motion: 'drift', speed: 0.2 },
    audio: { synthType: 'sine', note: 'A1', lfoRate: 0.1, volume: -24 },
  },
  'era-02': {
    weave: {
      color: '#a87a4a',       // Warm brown
      density: 0.4,           // Slightly tighter
      tension: 0.3,
      fibreThickness: 0.35,
      glowIntensity: 0.35,
    },
    environment: { objectType: 'crystal-tree', scale: 0.9, rotationSpeed: 0.002, opacity: 0.5 },
    particles: { count: 35, motion: 'drift', speed: 0.25 },
    audio: { synthType: 'sawtooth', note: 'C2', lfoRate: 0.2, volume: -26 },
  },
  'era-03': {
    weave: {
      color: '#9a7040',       // Ochre
      density: 0.45,
      tension: 0.35,
      fibreThickness: 0.4,
      glowIntensity: 0.4,
    },
    environment: { objectType: 'campfire-ring', scale: 1.2, rotationSpeed: 0.003, opacity: 0.5 },
    particles: { count: 40, motion: 'swirl', speed: 0.3 },
    audio: { synthType: 'membrane', note: 'D2', lfoRate: 0.3, volume: -20 },
  },
  // ... era-04 through era-13 follow the same structure
  // Each era: weave gets tighter, colours shift through palette,
  // motion changes, audio evolves. Full table below.
};
```

**The 13 era visual configs = ~130 lines of data. Replaces 5,500 lines of animation code.**

### 3.5 Weave Parameter Table

| Era | Colour | Density | Tension | Fibre Thick | Glow | Object | Particle Motion |
|-----|--------|---------|---------|-------------|------|--------|----------------|
| 01 Deep Origins | `#b8864f` amber | 0.35 loose | 0.20 | 0.30 | 0.30 | ember-cloud | drift |
| 02 Neanderthals | `#a87a4a` brown | 0.40 | 0.30 | 0.35 | 0.35 | crystal-tree | drift |
| 03 Hunter-Gatherers | `#9a7040` ochre | 0.45 | 0.35 | 0.40 | 0.40 | campfire-ring | swirl |
| 04 Agricultural Rev | `#6b7a4b` olive | 0.55 | 0.45 | 0.45 | 0.45 | grid-plane | fall |
| 05 Ancient Civs | `#b89030` gold | 0.60 | 0.55 | 0.50 | 0.50 | stepped-pyramid | rise |
| 06 Classical World | `#8878b0` lavender | 0.65 | 0.60 | 0.50 | 0.55 | column-grove | orbit |
| 07 Medieval Era | `#6b5d4b` earth | 0.55 | 0.50 | 0.55 | 0.50 | gothic-arch | swirl |
| 08 Early Modern | `#8a5068` mauve | 0.60 | 0.55 | 0.55 | 0.55 | compass-rose | rise |
| 09 Age of Revolutions | `#b04a3a` brick | 0.70 | 0.75 | 0.60 | 0.65 | gear-train | rise (turbulent) |
| 10 World at War | `#5d7040` forest | 0.65 | 0.80 | 0.65 | 0.70 | trench-wire | fall + flicker |
| 11 Cold War + Space | `#4a8898` teal | 0.75 | 0.70 | 0.60 | 0.70 | orbit-ring | orbit (fast) |
| 12 Digital Age | `#3a70b8` cobalt | 0.85 | 0.75 | 0.55 | 0.75 | circuit-web | orbit + rise |
| 13 Present Day | `#7a4ab0` violet | 0.80 | 0.65 | 0.50 | 0.85 | data-constellation | flicker |

### 3.6 Era Object Types (13 Procedural 3D Objects)

Each type is a function that generates a `THREE.Group` from primitives:

```typescript
type EraObjectType =
  | 'ember-cloud'       // Deep Origins — glowing point cloud
  | 'crystal-tree'      // Neanderthals — branching L-system
  | 'campfire-ring'     // Hunter-Gatherers — flickering light ring
  | 'grid-plane'        // Agricultural Rev — horizontal gridded plane
  | 'stepped-pyramid'   // Ancient Civs — tiered rings
  | 'column-grove'      // Classical World — column array
  | 'gothic-arch'       // Medieval Era — pointed arch wireframe
  | 'compass-rose'      // Early Modern — radiating compass lines
  | 'gear-train'        // Revolutions — interlocking gears
  | 'trench-wire'       // World at War — jagged zigzag lines
  | 'orbit-ring'        // Cold War/Space — elliptical orbits
  | 'circuit-web'       // Digital Age — connected node network
  | 'data-constellation'; // Present Day — scattered fading nodes
```

**Each builder is 20–50 lines.** Total: ~480 lines in one file (`src/components/canvas/EraObject.tsx`). No GLB models, no external assets. All built from `THREE.BufferGeometry`, `THREE.Points`, `THREE.Mesh` with primitive shapes.

Objects float at z=-2 to z=-5 behind the weave shader plane. They fade in/out based on era proximity. Slow rotation in `useFrame`. They add depth without distracting from the weave.

---

## 4. The Shader System (Core Innovation)

### 4.1 Weave Fragment Shader

**File: `src/shaders/weave.frag`** — single file, ~200 lines, GLSL (cross-compiles to WGSL via three.js)

**What it computes per pixel:**
1. **Weave pattern** — cross-hatched sine waves with noise warping. `density` uniform controls the frequency. `tension` controls the amplitude of the crossing.
2. **Fibre lighting** — pseudo-normals computed from noise gradient. Single directional light from top-left.
3. **Fibre colour** — mix between `uEraColor` and `uEraColorNext` based on `uTransition`, with per-fibre variation (±10% from noise).
4. **Fibre velocity blur** — alpha = `1.0 - clamp(abs(uScrollVelocity) * 0.0002, 0.0, 0.7)`. Fast scroll = fibres become transparent (motion blur).
5. **Event node knots** — for each active node, render a radial glow + fibre concentration effect. Effect intensity scales with `uNodeActivity`.
6. **Vignette** — multiply by `1.0 - length(uv - 0.5) * 0.6` for edge fade.
7. **Transition bloom** — during era boundaries (uTransition between 0 and 1), add a brief 0.2s glow pulse.

### 4.2 Uniforms Passed to Shader

Every frame, the app writes these uniforms:

```typescript
const uniforms = {
  uScrollProgress: { value: scrollState.progress },
  uScrollVelocity: { value: scrollState.velocity },
  uEraColor: { value: new THREE.Color(eraVisual.weave.color) },
  uEraColorNext: { value: nextEraColor },
  uTransition: { value: transitionBlend },
  uWeaveDensity: { value: eraVisual.weave.density },
  uWeaveTension: { value: eraVisual.weave.tension },
  uFibreThickness: { value: eraVisual.weave.fibreThickness },
  uGlowIntensity: { value: eraVisual.weave.glowIntensity },
  uTime: { value: 0 },
  uNodePositions: { value: [] },  // updated when event nodes are active
  uNodeActivity: { value: [] },
};
```

Updated in a single `useFrame` — **not** per-component.

---

## 5. Component Architecture

### 5.1 File Structure

```
src/
├── app/
│   ├── page.tsx                    ← Scroll runway + main composition
│   └── globals.css                 ← Tailwind 4 + CSS variables
├── lib/
│   ├── scroll.ts                   ← Lenis + scrollState + hooks
│   ├── journey.ts                  ← SECTIONS, TOTAL_PAGES, sectionAt()
│   ├── era-visuals.ts              ← ERA_VISUALS configs (13 × 8 params)
│   ├── data.ts                     ← Eras + events (from current src/data/)
│   ├── store.ts                    ← zustand (ready, selectedEvent)
│   └── textures.ts                 ← Programmatic Canvas → THREE.CanvasTexture
├── shaders/
│   └── weave.frag                  ← The weave fragment shader (~200 lines)
└── components/
    ├── canvas/
    │   ├── Scene.tsx               ← R3F Canvas + postprocessing + deferred loading
    │   ├── WeaveBackground.tsx      ← Fullscreen quad + shader material + uniforms
    │   ├── EraObject.tsx           ← 13 geometry builders (~480 lines)
    │   ├── EraParticles.tsx        ← 1 particle system (data-driven, ~160 lines)
    │   ├── EventNodes.tsx          ← 1 Points system on weave (~120 lines)
    │   └── ImpactPost.tsx          ← Bloom/CA surge during finale
    └── dom/
        ├── HeroOverlay.tsx         ← Hero text (scroll-fade at p>0.07)
        ├── EraOverlay.tsx          ← Era title + narrative + stats (envelope-driven)
        ├── EventPanel.tsx          ← Event detail on node click/knot
        ├── HUDRail.tsx             ← Progress + telemetry (imperative style writes)
        ├── SearchBar.tsx           ← Cmd+K search
        ├── Navbar.tsx              ← Minimal era numbers
        ├── ImpactFlash.tsx         ← Finale text overlay
        └── Loader.tsx              ← Loading screen

Total: 21 files (vs current ~80+)
```

### 5.2 Component Responsibilities

**Scene.tsx:**
```tsx
export default function Scene() {
  const bloomRef = useRef(null);
  const chromaRef = useRef(null);

  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas dpr={[1, 1.5]} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }}>
        <color attach="background" args={['#000000']} />
        
        {/* The Weave — fullscreen quad behind everything */}
        <WeaveBackground />
        
        {/* Environment objects behind weave (z: -2 to -5) */}
        <EraObject />
        
        {/* Particles floating in front of weave (z: 0.5) */}
        <EraParticles />
        
        {/* Event nodes embedded in weave plane (z: 0) */}
        <EventNodes />
        
        {/* Post-processing */}
        <EffectComposer multisampling={4}>
          <Bloom ref={bloomRef} intensity={0.8} luminanceThreshold={0.1} luminanceSmoothing={0.9} />
          <ChromaticAberration ref={chromaRef} offset={[0.0004, 0.0004]} />
          <Vignette eskil={false} offset={0.3} darkness={0.9} />
        </EffectComposer>
        
        <ImpactPost bloom={bloomRef} chroma={chromaRef} />
      </Canvas>
    </div>
  );
}
```

**WeaveBackground.tsx:**
```tsx
export default function WeaveBackground() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Build uniforms from scrollState + era-visuals
  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    // Get current and next era from scroll progress
    const p = scrollState.progress;
    const currentId = sectionAt(p);
    const currentIdx = SECTIONS.findIndex(s => s.id === currentId);
    const nextId = SECTIONS[Math.min(currentIdx + 1, SECTIONS.length - 1)]?.id;

    const currentVisual = ERA_VISUALS[currentId];
    const nextVisual = ERA_VISUALS[nextId];

    // Calculate transition blend (0→1 within era boundary)
    const section = SECTIONS[currentIdx];
    const boundaryStart = section.range[1] - 0.02;
    const transitionBlend = smoothstep(boundaryStart, section.range[1], p);

    // Lerp all visual parameters
    const density = lerp(currentVisual.weave.density, nextVisual.weave.density, transitionBlend);
    const tension = lerp(currentVisual.weave.tension, nextVisual.weave.tension, transitionBlend);
    
    // Write uniforms
    mat.uniforms.uWeaveDensity.value = density;
    mat.uniforms.uWeaveTension.value = tension;
    mat.uniforms.uEraColor.value.set(currentVisual.weave.color);
    mat.uniforms.uEraColorNext.value.set(nextVisual.weave.color);
    mat.uniforms.uTransition.value = transitionBlend;
    mat.uniforms.uGlowIntensity.value = currentVisual.weave.glowIntensity;
    mat.uniforms.uFibreThickness.value = currentVisual.weave.fibreThickness;
    mat.uniforms.uScrollVelocity.value = scrollState.velocity;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh ref={meshRef} scale={[2, 2, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={weaveVertexShader}
        fragmentShader={weaveFragmentShader}
        uniforms={{ /* all uniforms initialized here */ }}
      />
    </mesh>
  );
}
```

**EraOverlay.tsx (DOM overlay for era text):**
```tsx
export default function EraOverlay() {
  const elRef = useRef<HTMLDivElement>(null);
  const lastAlpha = useRef(-1);

  useScrollRaf((p) => {
    const era = sectionAt(p);
    if (!era || era === 'hero' || era === 'finale') {
      applyPanel(elRef.current, lastAlpha, 0, () => 'translateX(-40px)');
      return;
    }

    const vis = ERA_VISUALS[era];
    const alpha = envelope(p, vis.range[0] + 0.01, vis.range[0] + 0.04, vis.range[1] - 0.04, vis.range[1] - 0.01);
    applyPanel(elRef.current, lastAlpha, alpha, (a) => `translateX(${(40 * (1 - a)).toFixed(2)}px)`);
  });

  // Render era name, number, period, tagline, narrative, stats
  // Read from data.ts
}
```

---

## 6. Event Node System (Knots in the Weave)

### 6.1 Data

```typescript
// Derived from existing era event data
interface EventNodeData {
  id: string;
  eraId: number;
  scrollPosition: number;    // 0→1 where on the timeline
  title: string;
  significance: 1 | 2 | 3 | 4 | 5;  // determines node size
  accent: string;            // from era
}
```

### 6.2 Rendering

Event nodes are rendered as **concentrations of fibres** in the weave shader. Each node sends its screen-space UV position to the shader as a uniform. The shader then:

1. At that UV position, increases fibre density by 3× within a 0.02 radius
2. Adds a radial glow: `glow = exp(-distance * 40)`
3. Tightens the knot: fibres within the knot radius are rotated +30° from the weave grid
4. The knot pulses: radius oscillates at `uNodeActivity[i] * 0.2` frequency

**In Three.js**, the interaction layer uses invisible `THREE.Mesh` at screen positions (raycasted from camera). Hovering highlights the corresponding knot in the shader.

### 6.3 Interaction

```
Click on knot (no visible mesh — raycast against the weave plane at knot UV positions):
  → Calculate which knot was clicked (nearest UV)
  → Set selectedEvent in zustand
  → Knot animation: fibres tighten over 400ms
  → EventPanel slides in from right (DOM)
  → Audio: brief pure tone tied to era's colour frequency

Click outside:
  → EventPanel slides out
  → Knot returns to resting pulse
```

---

## 7. Audio System (Tone.js)

### 7.1 Per-Era Presets

```typescript
// Initialized once, crossfaded during scroll
const audioEngine = {
  currentEra: null as string | null,
  synths: new Map<string, Tone.Synth>(),
  
  init() {
    for (const [eraId, config] of Object.entries(ERA_VISUALS)) {
      const synth = new Tone.Synth({
        oscillator: { type: config.audio.synthType as any },
        envelope: { attack: 0.1, decay: 0.2, sustain: 0.3, release: 1 },
      }).toDestination();
      synth.volume.value = config.audio.volume;
      this.synths.set(eraId, synth);
    }
  },

  update(eraId: string) {
    if (eraId === this.currentEra) return;
    this.currentEra = eraId;
    
    // Crossfade: mute all, unmute current
    for (const [id, synth] of this.synths) {
      synth.volume.rampTo(id === eraId ? ERA_VISUALS[eraId].audio.volume : -60, 3);
    }
    
    // Play the era's note
    const config = ERA_VISUALS[eraId];
    this.synths.get(eraId)?.triggerAttack(config.audio.note);
  },
};
```

### 7.2 Scroll-Velocity Filter

```typescript
useScrollRaf((p, v) => {
  // Map scroll velocity to filter cutoff
  const speed = Math.abs(v);
  const cutoff = 200 + speed * 50;  // 200Hz at rest, up to ~10KHz at fast scroll
  filter.frequency.rampTo(Math.min(cutoff, 10000), 0.1);
});
```

---

## 8. Era Transition System (The 300ms Cinematic Shift)

Driven by GSAP ScrollTrigger, not by React state:

```typescript
// src/lib/transition.ts
// Each era boundary triggers a GSAP timeline

export function createEraTransition(fromEra: string, toEra: string) {
  const tl = gsap.timeline({
    onComplete: () => {
      // Signal to zustand that transition is done
      useUIStore.getState().setCurrentEra(toEra);
    },
  });

  // Frame 0: weave begins colour shift (handled in shader via uTransition uniform)
  tl.to({}, { duration: 0.05 }); // 50ms settle

  // Frame +80ms: chromatic aberration spike (one frame)
  tl.call(() => {
    chromaRef.current && (chromaRef.current.offset = [0.003, 0.003] as any);
  }, [], 0.08);

  // Frame +82ms: CA back to normal
  tl.call(() => {
    chromaRef.current && (chromaRef.current.offset = [0.0004, 0.0004] as any);
  }, [], 0.082);

  // Frame +100ms: weave tension eases (handled in shader)
  // Frame +250ms: new weave pattern reaches 90% dominance
  // Frame +300ms: complete

  return tl;
}
```

---

## 9. The Finale (Last 4% of Scroll)

```typescript
// impactProgress() — matching the reference pattern
export function impactProgress(p: number): number {
  return THREE.MathUtils.smoothstep(p, 0.96, 1.0);
}

// In Scene.tsx useFrame:
const impact = impactProgress(scrollState.progress);
if (impact > 0) {
  // 1. Weave glow = normal + impact * 1.5
  uniforms.uGlowIntensity.value = currentGlow + impact * 1.5;
  
  // 2. Bloom surge
  bloomRef.current.intensity = 0.8 + impact * 2.0;
  
  // 3. CA spike at impact midpoint
  const ca = impact * (1 - impact) * 4;  // 0→1→0
  chromaRef.current.offset = [0.0004 + ca * 0.006, 0.0004 + ca * 0.006];
  
  // 4. Weave unweaving at very end (impact > 0.7)
  if (impact > 0.7) {
    uniforms.uWeaveDensity.value = currentDensity * (1 - (impact - 0.7) * 3);
    // Weave literally unravels
  }
}
```

---

## 10. Loading Strategy

```
Step 1:        HTML renders (Next.js server response)
Step 2:        Fonts load (Playfair Display, DM Sans, JetBrains Mono)
               → Minimal loading screen shown: "The Human Thread" text, dark bg
Step 3:        Three.js initializes, shader compiles (gl.compileAsync)
               → Loading screen updates: thread icon animates
Step 4:        First frame renders (weave shader at p=0)
               → Loading screen fades out (500ms)
Step 5:        Deferred: era environment objects compile in background
               (never visible to user — they load behind the weave)
```

**Total loading time target:** < 3s to interactive. The weave shader compiles once (< 200ms). Everything else is deferred.

---

## 11. Implementation Phases

### Phase 1: Scaffold + Core (3-4 days)

- [ ] Create new Next.js 16 project (`npx create-next-app@latest the-human-thread-v3 --typescript --tailwind --app --src-dir`)
- [ ] Install dependencies: three, @react-three/fiber, @react-three/postprocessing, lenis, gsap, motion, zustand, tone
- [ ] Set up Tailwind 4 with dark theme CSS variables (migrate from current globals.css)
- [ ] Create `src/lib/` files: scroll.ts, journey.ts, era-visuals.ts, store.ts
- [ ] Create `src/shaders/weave.frag` — the weave fragment shader
- [ ] Create `WeaveBackground.tsx` — fullscreen quad with shader
- [ ] Create `Scene.tsx` — R3F Canvas + postprocessing
- [ ] Create `page.tsx` — scroll runway + Canvas + DOM overlays
- [ ] **Verify:** Weave renders at p=0 (hero position). Colour is amber. Fibres visible.

### Phase 2: Era Visuals + Environment Objects (3-4 days)

- [ ] Create all 13 `ERA_VISUALS` configs in era-visuals.ts
- [ ] Create `EraObject.tsx` — all 13 geometry builder functions
- [ ] Wire `WeaveBackground.tsx` to read `ERA_VISUALS` per scroll position
- [ ] Implement uniform lerp during era transitions
- [ ] Implement chromatic aberration spike at transition midpoint (GSAP)
- [ ] Create `EraParticles.tsx` — single data-driven particle system
- [ ] **Verify:** Scrolling through all 13 eras shows distinct weave patterns

### Phase 3: Event Nodes + Interaction (2-3 days)

- [ ] Create `EventNodes.tsx` — knot positions on weave plane
- [ ] Raycast logic for knot click detection
- [ ] Wire knot uniforms to weave shader
- [ ] Create `EventPanel.tsx` (DOM) — event detail overlay
- [ ] Create `EraOverlay.tsx` — era title/narrative/stats (envelope-driven)
- [ ] **Verify:** Clicking a knot shows event details. Weave knot glows.

### Phase 4: DOM Overlays + HUD (2 days)

- [ ] `HeroOverlay.tsx` — adapted from current Hero
- [ ] `HUDRail.tsx` — progress telemetry (imperative style writes)
- [ ] `Navbar.tsx` — era number navigation
- [ ] `SearchBar.tsx` — adapted from current
- [ ] `Loader.tsx` — loading screen
- [ ] **Verify:** All DOM overlays appear/disappear at correct scroll ranges

### Phase 5: Audio + Polish (2-3 days)

- [ ] Tone.js integration — per-era synth presets
- [ ] Scroll-velocity filter mapping
- [ ] Era crossfade on boundary
- [ ] Finale: impactProgress() → weave unravelling, bloom surge, CA spike
- [ ] Final text overlay (ImpactFlash.tsx)
- [ ] Reduced motion: solid thread, no particles, no shader effects
- [ ] Mobile: hide 3D environment objects, simplify weave to basic pattern
- [ ] **Verify:** Full scroll from hero → 13 eras → finale. Audio matches each era.

### Phase 6: Data Migration + QA (1-2 days)

- [ ] Copy era + event data from current `src/data/` to new `src/lib/data.ts`
- [ ] Verify all 120+ events have nodes on the weave
- [ ] Verify historical accuracy of event positioning
- [ ] Performance profile: 60fps on M-series Mac, 30fps on iPhone
- [ ] Test `prefers-reduced-motion` fallback
- [ ] Lighthouse audit (target: 90+ Performance)

**Total estimate:** 13–18 days of development time.

---

## 12. Performance Budget

| Metric | Target | Measured By |
|--------|--------|-------------|
| Frame rate (desktop) | 60fps | Chrome DevTools Performance |
| Frame rate (mobile) | 30fps | Safari Web Inspector |
| GPU frame time | < 12ms | Three.js stats panel |
| Shader compile | < 200ms | Console timing |
| First paint | < 3s | Lighthouse |
| Memory (3D scene) | < 150MB | Chrome Task Manager |
| Bundle size (JS) | < 300KB gzip | next/bundle-analyzer |

### Optimisation Rules

1. **dpr cap:** `[1, 1.5]` — 2x retina is wasteful for a fullscreen shader
2. **antialias: false** — post-processing handles anti-aliasing (TAA)
3. **No per-frame allocations** — module-level scratch `THREE.Vector3`, `THREE.Color` objects
4. **Material pooling** — ONE `ShaderMaterial` for the weave, reused every frame (just update uniforms)
5. **Environment object LOD** — reduce geometry complexity on mobile (no hidden line removal, simpler meshes)
6. **Audio pool** — 13 `Tone.Synth` instances created once, not per frame

---

## 13. What Stays From Current Codebase

- **Hero text/content** — "The Human Thread", "Seven Million Years…", stat counters (13 / 130+ / 7,000,000)
- **All 13 eras, 120+ events, stats, facts, sources** — migrate `src/data/` → `src/lib/data.ts`
- **Event images** at `/public/images/events/` — used in EventPanel DOM overlay
- **Era accent colors** — `--era-01` through `--era-13` CSS variables in globals.css
- **Typography** — Playfair Display, DM Sans, JetBrains Mono
- **Content standards** — historically accurate, real sources, no invented dates

---

## 14. What Gets Archived

| File/Folder | Reason |
|------------|--------|
| `src/components/animations/` (49 files) | Replaced by weave shader + ERA_VISUALS |
| `src/components/EraNav.tsx` | Replaced by Navbar + HUDRail |
| `src/components/EraChapter.tsx` | Replaced by weave + EraOverlay |
| `src/components/EraSection.tsx` | Replaced by weave + EventNodes |
| `src/components/EventCard.tsx` | Replaced by EventPanel |
| `src/components/HelixCard.tsx` | Replaced by weave knot interaction |
| `src/components/ProgressThread.tsx` | Replaced by the weave itself (thread = fabric) |
| `src/components/DeepTimeScale.tsx` | Replaced by HUDRail (bottom element) |
| `src/components/BackToTop.tsx` | Replaced by Navbar era-jump |
| `src/components/ThemeToggle.tsx` | Kept — useful for accessibility |
| `src/components/SmoothScroll.tsx` | Replaced by Lenis in scroll.ts |
| `src/components/three/` (5 files) | Replaced by canvas/* components |
| `src/hooks/useCurrentEra.ts` | Replaced by sectionAt() in journey.ts |
| `src/lib/smooth-scroll.ts` | Replaced by scroll.ts |

---

## 15. Accessibility

| Requirement | Implementation |
|-------------|---------------|
| Screen reader | Full semantic `<article>` behind the canvas. All event text duplicated for SR |
| Keyboard nav | Tab through eras. Arrow keys between events within era. Enter to expand. Esc to close |
| Reduced motion | Weave shader OFF → static flat colour background. No particles. Cards snap (no slide) |
| Contrast | All DOM text: WCAG AA minimum (4.5:1 on `#000` background) |
| Focus indicators | Custom 2px + 8px glow ring in era accent colour |
| Audio | `<button>` elements for all interactive nodes (screen reader compatible) |
| Captions | Era transitions have visible era number + name (not colour-only) |

---

## 16. Go-Live Checklist

- [ ] `npm run build` passes with zero TypeScript errors
- [ ] 60fps sustained on M-series Mac (Chrome, Safari, Firefox)
- [ ] 30fps minimum on iPhone 14+ (Safari)
- [ ] All 120+ event nodes clickable with correct data
- [ ] All 13 era transitions smooth (no visual pops)
- [ ] Finale plays correctly (weave unweaves, text appears)
- [ ] Search finds all events, scrolls to correct position
- [ ] Audio works (Tone.js requires user gesture — click to enable)
- [ ] Reduced motion: weave = static background, all text readable
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 95
- [ ] SEO: semantic HTML behind canvas, proper meta tags, JSON-LD structured data
