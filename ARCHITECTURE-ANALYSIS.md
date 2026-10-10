# The Human Thread — 3D Scroll Journey Architecture Analysis

## Reverse-Engineering the Reference, Mapping to Our Code

---

## Part 1: What the Reference Codebase Actually Does (Not What It Looks Like)

### The Core Innovation: Shared Mutable Scroll State

The single most important decision in the reference is not Three.js or zustand — it's the **shared mutable `scrollState` object**:

```typescript
// src/lib/scroll.ts
export const scrollState = {
  progress: 0,   // 0 → 1 across the entire page
  velocity: 0,   // signed px/s, low-pass filtered
  impact: 0,     // finale slow-motion value
};
```

This object is:
- **Written** in a single `requestAnimationFrame` loop (tied to Lenis)
- **Read** by Three.js components in `useFrame` (zero React overhead, zero re-renders)
- **Read** by DOM components via `useScrollRaf` which writes directly to `el.style`

**Why this matters for The Human Thread:**

Your current codebase has 11+ separate `useScroll()` hooks — one in `Hero`, one in `EraChapter`, one in `EraSection`, one in `ProgressThread`, one in `DeepTimeScale`. Each one attaches its own scroll listener, creates its own `MotionValue`, and re-renders independently. The reference does this with ONE rAF loop and zero React re-renders during scroll.

### The Envelope System (Not IntersectionObserver)

The reference doesn't use a single `IntersectionObserver` or `useInView`. Instead, every DOM overlay section uses an **envelope function**:

```typescript
// SectionOverlays.tsx pattern
function envelope(p, a0, a1, b0, b1): number {
  return smoothstep(a0, a1, p) * (1 - smoothstep(b0, b1, p));
}
//                  ^fade in           ^fade out
```

Each section defines a scroll window: `[0.19, 0.34]` for About, `[0.34, 0.5]` for Work, etc. When `p` is inside that range, the overlay is visible. The `applyPanel` function writes directly to `el.style.opacity` and `el.style.transform` — no React state, no re-renders.

**For The Human Thread:** Replace 13 `useInView` + `useScroll` pairs with 13 progression ranges and one scroll loop.

### The Keyframed Camera (Not Random Positioning)

The camera doesn't float freely. Every position, target, and FOV is explicitly keyframed:

```typescript
// journey.ts — CAMERA_KEYS
{ p: 0.0,  pos: [0, 0.4, 10],  tgt: [0, 0.7, 0],   fov: 45 },  // Hero
{ p: 0.19, pos: [0, 1.6, 1.5], tgt: [0, 0.2, -16], fov: 55 },  // Launch
{ p: 0.26, pos: [-5, 2.5, -36], tgt: [-17, 4, -62], fov: 55 }, // Approaching Earth
// ... 14 more keyframes to cover the full journey
```

The camera path is separate from the rocket path. The camera flies smoothly; the rocket moves ahead and banks into turns. This separation lets the camera frame the scene while the rocket provides the "character" movement.

**CatmullRomCurve3** interpolates smoothly between keyframes with centripetal parameterization (avoids cusps at tight turns).

### The Texture Pipeline (No External Images in 3D)

Card textures are **generated programmatically on a canvas**:

```
makeSkillCardTexture(skill) → Canvas → THREE.CanvasTexture
makeProjectCardTexture(project) → Canvas → THREE.CanvasTexture
makeGlowTexture(color) → Canvas → THREE.CanvasTexture
makeTextTexture(text, opts) → Canvas → THREE.CanvasTexture
```

This means:
- Zero image loading in the 3D scene
- Zero CORS issues
- Text always matches the font system
- Instant texture creation (no network)
- Every texture is generated once and cached

**For The Human Thread:** Event cards, era panels, stat displays — all as programmatic textures. The existing `/public/images/` folder becomes DOM-only (for SEO/screen readers), while the 3D scene uses generated textures.

### The Deferred Loading Architecture

```tsx
// Experience.tsx — gated rendering
{fontsReady && <Experience />}  // Waits for fonts

// Inside Experience:
<SceneReady />  // Calls gl.compileAsync() before loader lifts

// DeferredScene — renders only AFTER hero is interactive
function DeferredScene() {
  const ready = useUIStore(s => s.ready);
  if (!ready) return null;
  return <SetDressing />;  // Heavy GLB models
}
```

Three loading stages:
1. **Font load** → Canvas renders (everything is font-gated)
2. **`gl.compileAsync()`** → Shaders precompiled, textures uploaded
3. **`ready = true`** → Heavy GLB models stream in

### The Imperative DOM Pattern

DOM components use an intentional **hybrid** approach:
- **Per-frame scroll updates**: Write directly to `el.style` via `useScrollRaf` — zero re-renders
- **User interactions**: React state + zustand for clicks, hovers, tabs
- **Mount animations**: `motion` variants for initial entrance (stagger, fade-up)

This avoids the common mistake of putting scroll-driven values in React state, which would cause 60 re-renders per second.

---

## Part 2: What Stays From Your Current Codebase

| Aspect | What Stays | Why |
|--------|-----------|-----|
| **Hero component** | Full Hero.tsx | You said it's perfect. Becomes the camera's starting position. The DOM overlay can render at p ∈ [0, 0.08] |
| **Era data** | All 13 era objects, 120+ events, stats, facts | Pure data — no visual dependency. Transfers to `src/lib/data.ts` |
| **Event images** | `/public/images/events/` folder | Used for SEO / DOM-only content (loading="lazy" images in the accessible overlay) |
| **Era accent colors** | `--era-01` through `--era-13` CSS variables | Maps to 3D object color palette, DOM overlay accent, thread coloring |
| **Typography** | Playfair Display, DM Sans, JetBrains Mono | Font imports in layout.tsx stay. Used for programmatic textures |
| **AGENTS.md rules** | Design rules, content standards | All still apply — historically accurate, real sources, no invented dates |
| **ProgressThread concept** | The thread/spine | Transforms from SVG to 3D spatial object |
| **DeepTimeScale concept** | The 24-hour compression module | Transforms from DOM section to 3D object or overlay |

---

## Part 3: What Changes and How

### 3.1 Scroll Architecture

**Current:**
```
page.tsx → Hero, EraChapter × 13, EraSection × 13, DeepTimeScale, Footer
Each component has its own useScroll(), useTransform(), useInView()
```

**New:**
```
page.tsx → <div style={{ height: 'TOTAL_PAGES * 100vh' }} />
         → <Canvas> with CameraRig + EraObjects + Thread + ...
         → DOM overlays (HeroOverlay, EraOverlays, HUDRail, ...)
```

**Files to create:**
- `src/lib/scroll.ts` — Lenis + scrollState + useScrollRaf + useCurrentSection (copy pattern from reference)
- `src/lib/journey.ts` — 13 era keyframes + section definitions + camera sampling
- `src/lib/store.ts` — zustand for UI state (expanded event, search query, etc.)

**Files to delete/archive:**
- `src/components/EraNav.tsx` — replaced by HUDRail
- `src/components/EraChapter.tsx` — replaced by camera journey
- `src/components/EraSection.tsx` — replaced by 3D era zones + DOM overlays
- `src/components/HelixCard.tsx` — replaced by spatial event nodes
- `src/components/ProgressThread.tsx` — replaced by 3D thread
- `src/components/DeepTimeScale.tsx` — replaced by 3D scale or overlay
- `src/hooks/useCurrentEra.ts` — replaced by sectionAt()

### 3.2 Camera Journey for 13 Eras

The 13 eras map to progress ranges along a Z-axis spatial journey:

```
p=0.00: Hero (camera at origin, looking at thread start)
p=0.01–0.07: Hero overlay visible, camera slowly pulls back
                         
Era 01: Deep Origins (p 0.08–0.15)     — 7M–300K years ago
Era 02: Neanderthals (p 0.16–0.22)     — 300K–52K years ago  
Era 03: Hunter-Gatherers (p 0.23–0.29) — 52K–12K years ago
Era 04: Agricultural Revolution (p 0.30–0.36) — 12K–5K years ago
Era 05: Ancient Civilizations (p 0.37–0.43)   — 5K–2.8K years ago
Era 06: Classical World (p 0.44–0.49)  — 2.8K–1.5K years ago
Era 07: Medieval Era (p 0.50–0.55)     — 1.5K–600 years ago
Era 08: Early Modern (p 0.56–0.61)     — 600–275 years ago
Era 09: Age of Revolutions (p 0.62–0.67) — 275–125 years ago
Era 10: World at War (p 0.68–0.73)     — 125–75 years ago
Era 11: Cold War & Space (p 0.74–0.79) — 75–35 years ago
Era 12: Digital Age (p 0.80–0.86)      — 35–5 years ago
Era 13: Present Day (p 0.87–0.95)      — 2020–2026

p=0.96–1.0: Finale — the thread converges, impact moment
```

**Era zone width:** Earlier eras (spanning millions of years) get SMALLER scroll ranges because the density of known events is lower. Later eras (where most events cluster) get LARGER ranges. This inverts the DeepTimeScale concept — the 24-hour compression is reversed for readability.

**Camera behavior per era:**
- Entering zone: camera slows (damp factor increases to 4.5)
- In zone: camera drifts through at constant speed, framing the era's spatial objects
- On each event within the era: camera subtly shifts focus (50–100ms micro-pause at each event node)
- Exiting zone: camera accelerates to next zone

### 3.3 The 3D Thread (ProgressThread → Spatial Filament)

The ProgressThread SVG becomes a **3D CatmullRomCurve3** that weaves through the entire scene:

```typescript
// journey.ts — Thread spatial path
const THREAD_POINTS: THREE.Vector3[] = [
  // Hero: loop at origin
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0, 0.5, 1),
  // Era 1: gentle curve
  new THREE.Vector3(0.5, 0.3, -8),
  new THREE.Vector3(-0.3, 0.8, -15),
  // Era 2: tighter curve
  new THREE.Vector3(0.7, 1.2, -22),
  // ... continues for all 13 eras
];
```

The thread is rendered as a **TubeGeometry** with:
- Color gradient from warm (era 1, ~#b8864f) to cool (era 13, ~#7a4ab0) matching the existing palette
- Variable thickness: thicker at major era boundaries, thinner between events
- Glow effect via additive blending on a slightly larger transparent tube
- Event nodes as small spheres/torus knots at each event's position along the thread

The camera ALWAYS follows this thread. The thread IS the timeline. This is the key conceptual difference from the reference — you're not flying a rocket past objects; you're travelling along a continuous filament representing 7M years.

### 3.4 Era Spatial Objects

Each era gets a **unique 3D representation** matching its character:

| Era | 3D Representation | Visual Theme |
|-----|-------------------|-------------|
| 01 Deep Origins | Glowing proto-planet, rough textured | Raw, geological, amber |
| 02 Neanderthals | Ice crystal formations | Fractured, cool blue |
| 03 Hunter-Gatherers | Constellation of campfire dots | Star field, warm orange |
| 04 Agricultural Revolution | Grid of green-lit fields | Organized, geometric |
| 05 Ancient Civilizations | Ziggurat/pyramid wireframe | Monumental, gold |
| 06 Classical World | Columned ring structure | Symmetrical, marble |
| 07 Medieval Era | Gothic arch portal | Pointed, stained glass |
| 08 Early Modern | Sailing ship wireframe | Exploration, navy |
| 09 Age of Revolutions | Gear system | Mechanical, iron |
| 10 World at War | Barbed wire / trench geometry | Harsh, red |
| 11 Cold War & Space | Orbiting satellite / rocket | Chrome, deep blue |
| 12 Digital Age | Circuit board network | Digital, neon |
| 13 Present Day | Data node constellation | Fragmented, purple |

Each object sits at a specific position along the thread and fades in/out based on camera proximity. The existing images in `/public/images/events/` serve as texture sources for some of these objects.

**Performance note:** These don't need to be complex GLB models. Use `BufferGeometry` with custom vertices and shaders — the reference's entire Spacescape is geometry+shader driven, not model-driven.

### 3.5 The Event Card System (HelixCard → Spatial Event Nodes)

Instead of CSS-transformed HelixCards, events become **3D nodes along the thread**:

- Each event is a small luminous node on or near the thread
- The node's colour tints to the era accent
- Closer to the camera = larger, more opaque
- Hovering/clicking a node triggers a DOM overlay showing the event details
- The existing `deriveMotionCategory()` system determines the node's animation style (spin, pulse, orbit, etc.)

The DOM overlay for an event appears at the same scroll position as the 3D node:

```typescript
// journey.ts — Event card positions
const EVENT_NODES = {
  era01: [
    { p: 0.085, title: "Walking Upright", ... },
    { p: 0.095, title: "First Stone Tools", ... },
    // ...
  ],
};
```

When `scrollState.progress` matches an event's `p` value within a threshold of 0.003, its DOM overlay fades in. This mirrors the envelope system from the reference.

### 3.6 DOM Overlay System

| Component | Shows At | Content |
|-----------|---------|---------|
| HeroOverlay | p ∈ [0, 0.08] | Existing Hero text, stats, scroll indicator |
| EraTitle | each era's zone | Era number, name, period, tagline, narrative, stats |
| EventPanel | on node hover/click | Event title, date, brief, detail, facts, source |
| HUDRail | right side, always | Progress % along total timeline, current era label, event count |
| DeepTimeMarker | bottom-left | "7M years compressed into XX seconds of scroll" |
| SearchOverlay | toggled | Search across all events |
| ImpactFlash | p > 0.95 | Finale — "The thread continues" |

The **EraTitle** overlay replaces the current EraChapter component. It renders as a panel on the left or center of the screen, synchronized to the camera position via the same envelope system.

### 3.7 The Connection Tether System (From Original Plan → 3D)

The micro-tethers I designed in the original plan translate to 3D:

- **Level 1 (Macro):** The thread itself — a 3D TubeGeometry with gradient coloring
- **Level 2 (Micro):** Short glowing lines from the thread to event nodes, visible only when the node is near the camera
- **Level 3 (Lateral):** Dashed-light arcs between related events (same tag = connected), visible only when both nodes are in view

Implementation shifts from SVG to Three.js `Line` with `BufferGeometry`:

```typescript
function createTether(start: THREE.Vector3, end: THREE.Vector3) {
  const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
  const mat = new THREE.LineBasicMaterial({
    color: eraAccent,
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Line(geo, mat);
}
```

The line geometry updates in `useFrame` when the event node moves (orbits, floats). But since nodes are fixed along the thread, the tethers are essentially static — only opacity and color shift with scroll state.

---

## Part 4: How Everything Connects

```
                        ┌─────────────────┐
                        │   page.tsx       │
                        │                  │
                        │ 100vh × PAGES    │ ← Scroll runway (creates scroll distance)
                        └────────┬────────┘
                                 │
                    ┌────────────┼────────────┐
                    ▼            ▼            ▼
           ┌────────────┐ ┌──────────┐ ┌──────────┐
           │ Lenis      │ │ Canvas   │ │ DOM      │
           │ (scroll)   │ │ (fixed)  │ │ (fixed)  │
           │            │ │          │ │          │
           │ initSmooth │ │ CameraRig│ │ HeroOvly │
           │ Scroll()   │ │ Thread   │ │ EraTitle │
           └─────┬──────┘ │ EraObjts │ │ EventPnl │
                 │         │ EventNds │ │ HUDRail  │
                 ▼         │ Tethers  │ │ Search   │
           ┌──────────┐    │ Impact   │ └──────────┘
           │scrollState│    └──────────┘
           │ progress  │         │            │
           │ velocity  │         │            │
           │ impact    │    useFrame()    useScrollRaf()
           └─────┬──────┘    read state    write el.style
                 │
        ┌────────┴────────┐
        ▼                 ▼
  journey.ts         store.ts (zustand)
  • CAMERA_KEYS      • ready, selectedEvent
  • SECTIONS         • hoveredEvent, searchQuery
  • THREAD_POINTS    • expandedEvent
  • EVENT_NODES
  • sampleCamera()
  • sampleRocket()   ← no rocket in our case,
  • sectionAt()         but we could use this
  • sectionProgress()   pattern for an icon/thread-marker
```

### Data Flow

1. **User scrolls** → Lenis raf loop fires every frame
2. **raf loop writes** `scrollState.progress`, `scrollState.velocity`, `scrollState.impact`
3. **Canvas components** read `scrollState.progress` in `useFrame`:
   - `CameraRig` → sets camera position/target via `sampleCamera()`
   - `EraObjects` → fades objects in/out based on distance
   - `EventNodes` → scales nodes near the camera, dims distant ones
   - `Thread` → updates tube geometry color at the current position
   - `Tethers` → adjusts line opacity
4. **DOM components** read `scrollState.progress` via `useScrollRaf`:
   - `HeroOverlay` → fades out over p ∈ [0, 0.08]
   - `EraTitle` → shows current era's name, narrative, stats
   - `HUDRail` → updates telemetry text, progress fill
5. **User interacts** (clicks event) → zustand `setSelectedEvent()` → DOM EventPanel appears

---

## Part 5: File-by-File Migration Plan

### New Files to Create

```
src/lib/
├── scroll.ts          — Lenis + scrollState + hooks (adapt from reference)
├── journey.ts         — 13 era sections, camera keyframes, thread path, event nodes
├── data.ts            — era + event data (migrate from current src/data/)
├── store.ts           — zustand store (ready, selectedEvent, searchQuery, etc.)
├── textures.ts        — programmatic texture generation (adapt from reference)

src/components/
├── canvas/
│   ├── Experience.tsx  — R3F Canvas wrapper, post-processing, deferred loading
│   ├── CameraRig.tsx   — scroll-driven camera movement (adapt from reference)
│   ├── Thread.tsx      — 3D timeline filament (TubeGeometry + gradient)
│   ├── EraObject.tsx   — per-era 3D representation (13 variants)
│   ├── EventNode.tsx   — luminous event dot along thread
│   ├── EventTethers.tsx — 3D connection lines
│   ├── DeepTimeRing.tsx — 24-hour compression visualization in 3D
│   └── ThreadMarker.tsx — icon/node moving along thread (replaces rocket)
├── dom/
│   ├── HeroOverlay.tsx  — copy from current Hero.tsx, adapt to scroll-fade
│   ├── EraOverlay.tsx   — era title + narrative + stats (replaces EraChapter)
│   ├── EventPanel.tsx   — event detail overlay (replaces expanded EventCard)
│   ├── HUDRail.tsx      — progress telemetry (adapt from reference)
│   ├── SearchBar.tsx    — copy from current SearchBar
│   ├── Navbar.tsx       — adapt from reference + current EraNav
│   ├── ImpactFlash.tsx  — finale overlay
│   └── Loader.tsx       — loading screen before fonts + shaders ready
```

### Files to Keep But Modify

```
src/app/
├── layout.tsx          — Keep fonts, SEO metadata, gating. Add HTML scroll runway
├── globals.css         — Keep all CSS variables. Add Tailwind 4 migration
├── page.tsx            — Rewrite: scroll runway + canvas + DOM overlays

src/data/
├── eras.ts             — Move to src/lib/data.ts, same structure
├── types.ts            — Keep, move to src/lib/
├── events/             — Keep, move to src/lib/
```

### Files to Archive

```
src/components/
├── EraNav.tsx
├── EraChapter.tsx
├── EraSection.tsx
├── EventCard.tsx
├── HelixCard.tsx
├── ProgressThread.tsx
├── DeepTimeScale.tsx
├── BackToTop.tsx
├── ThemeToggle.tsx
├── SmoothScroll.tsx
├── three/TimelineCanvas.tsx
├── three/FloatingThread.tsx
├── three/ArtifactViewer.tsx
├── three/EraPortal.tsx
├── three/ParticleBurst.tsx
├── animations/*        (13 files — era-specific animations)
src/hooks/
├── useCurrentEra.ts
├── useReducedMotion.ts  — keep if needed elsewhere
```

---

## Part 6: Key Engineering Decisions for Your Implementation

### Use `motion` (not framer-motion)

The reference uses `motion/react` (the renamed framer-motion as of v12). It's the same API but:
- React 19 compatible
- Smaller bundle
- Better tree-shaking
- `motion` works with Next.js 16

### Use Next.js 16 + React 19 + Tailwind 4

The reference uses Next.js 16.2.10. Your current 14.2.35 would need upgrading. The Tailwind 4 migration is non-trivial but worth it for the `@theme` directive and CSS-first configuration.

### Performance Targets

| Metric | Target | How |
|--------|--------|-----|
| First paint (hero visible) | < 2s | Font-gated, gl.compileAsync(), deferred heavy assets |
| Scroll framerate | 60fps | dpr cap, zero-per-frame alloc, additive blending instead of complex meshes |
| Shader compilation | < 500ms | gl.compileAsync() before loader lifts |
| Memory | < 200MB | Shared geometries, disposed materials, BufferGeometry over BoxGeometry |

### Accessibility

- All content is duplicated in DOM overlays (screen readers read the DOM, not WebGL)
- The full semantic content exists in an `<article>` hidden from visual but visible to screen readers
- The existing `SeoContent` pattern from the reference is the right approach
- `prefers-reduced-motion` disables all 3D motion, shows static timeline with DOM content

### The Finale (Impact Moment)

At the end of the scroll (p > 0.95), the thread converges at a focal point — all 13 era colours merge into a white flash, the camera pulls back, and the final DOM overlay appears: "Seven million years. One thread. The story continues."

This mirrors the reference's `impactProgress` pattern — a slow-motion finale that plays out over the last 5% of scroll, with bloom surge, chromatic aberration spike, and camera recoil.

---

## Part 7: The Patterns That Make It "Senior Engineer" Quality

These are the non-obvious patterns I decoded from studying the reference deeply:

| Pattern | Reference Code | Why It Matters |
|---------|---------------|----------------|
| **Module-level scratch vectors** | `const _wPos = new THREE.Vector3()` | Zero GC pressure in per-frame code. Every `new` in `useFrame` is a frame drop waiting to happen |
| **`toneMapped: false`** | On all UI card materials | HDR colors don't get clamped by ACES tone mapping. UI panels stay bright |
| **`fog: false`** | On UI card materials | Cards don't fade in the distance fog — only scene objects do |
| **`renderOrder`** | `renderOrder: 14, 15` | Controls transparency sorting without relying on Three.js's automatic sort (which fails on billboards) |
| **`depthWrite: false` + `AdditiveBlending`** | On glow meshes | Glows layer over each other without z-fighting |
| **`useMemo` for textures/materials** | `makeSkillCardTexture(skill)` computed once | Texture generation is expensive — do it once, reuse across frames |
| **Damp, not lerp** | `THREE.MathUtils.damp()` | Critically-damped smoothing never overshoots. `lerp` with fixed `t` slows down asympotically. `damp` reaches the target in predictable time |
| **Per-frame direct style writes** | `el.style.opacity = α.toFixed(4)` | Avoids React reconciliation entirely. The frame budget doesn't pay for VDOM diffing |
| **Throttled text updates** | `if (now - lastText < 120) return` | Text content changes trigger layout — limiting to ~8Hz avoids layout thrash while looking responsive |
| **expoOut easing constant** | `[0.22, 1, 0.36, 1]` | Same easing used everywhere. The "secret sauce" of animation consistency |
| **`sectionAt()` + `sectionProgress()`** | Pure functions from journey.ts | Sections are mathematical ranges, not DOM elements. No DOM queries, no refs, no observers |
