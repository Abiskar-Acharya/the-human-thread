# CINEMATIC WALK — landing-page film brief

You are the lead orchestrator. Decompose this brief across sub-agents if useful, but you own the final integration and you must leave `bun run lint` and `bun run build` green.

## What we are building

A scroll-scrubbed, real-time 3D **film** on the landing page of *The Human Thread* (Next.js 14 App Router, TS, Tailwind, Framer Motion). A single human figure **walks the whole of human history** while the user scrolls, evolving continuously from an early australopithecine into a present-day person, through a changing world — and it must feel like a real movie: considered camera, lighting, depth, grain, letterboxing. Everything in it is **clickable** and opens the matching era of the timeline below.

There is NO video-generation API available. Do **not** try to call Veo or any video model. The film is a live WebGL scene (React Three Fiber) whose camera, walker, environment and lighting are all driven by scroll progress. That is the "video" — it is rendered frame by frame from scroll.

## Placement

- New pinned section **between `<Hero />` and `<ThreadShell />`** in `src/app/page.tsx`: `<CinematicWalk />` with `id="film"`.
- Layout: outer wrapper `height: 900vh` (desktop) / `700vh` (mobile < 768px), inner `position: sticky; top: 0; height: 100dvh` holding the canvas. Scroll progress `p ∈ [0,1]` = progress through the outer wrapper (use framer-motion `useScroll({target})` or a rAF-damped value from `getBoundingClientRect`). **Damp** the value (critically-damped spring or lerp, ~0.08) so the film glides and never steps.
- In `Hero.tsx`, the only permitted edit is the `scrollToThread` target: scroll to `#film` instead of `#thread`. Nothing else in Hero.tsx. (It has other uncommitted work from the owner — do not reformat or touch anything else.)
- Dynamic-import the canvas with `next/dynamic({ ssr:false })`. The section shell, headline overlays and fallback render on the server.

## The walker — one rig, 13 stages, continuous morph

One procedurally built articulated figure (no external model assets — no GLB/FBX downloads; generate geometry in code: tapered capsules/lathes/ellipsoids with smooth normals, subdivided enough to look sculpted, not blocky). Style = the site's house look: *museum-grade 3D miniature, obsidian studio void, chiaroscuro spotlighting, warm parchment skin/clay material with subsurface-ish fake (wrap lighting + rim light)*, never cartoonish, never glossy plastic. Slight clay/stone roughness.

Define 13 **stage presets** in `src/lib/cinema/stages.ts`, one per era, each with: `eraId` (1..13), `label` (short, e.g. "Australopithecus"), `year` text, `accent` hex, and morphology params that **interpolate smoothly** (smoothstep between neighbours — the figure must visibly morph while walking, never pop):

| Era | Figure | Key morphology / costume / props |
|---|---|---|
| 1 Deep Origins (#b8864f) | *Australopithecus → early Homo* | ~1.1 m → 1.5 m, forward stoop ~25°, long arms, small cranium, heavy brow, hair-covered, bare. Savanna dusk, acacia silhouettes, sparse grass. |
| 2 Neanderthals & Early Humans (#a87a4a) | Neanderthal | stocky, broad chest, big brow ridge, hide wrap, wooden spear. Glacial steppe edge, cave mouth with fire glow. |
| 3 Hunter-Gatherers (#9a7040) | Early *H. sapiens* | upright, tall, fur cloak, spear thrower / bow. Ice-age plain, cave-art wall slides past (procedural ochre hand stencils). |
| 4 Agricultural Revolution (#6b7a4b) | Farmer | linen tunic, sickle, grain sack. Terraced fields, mudbrick huts, golden grain sway. |
| 5 Ancient Civilizations | Scribe/priest | long linen robe, staff. Ziggurat / pyramid silhouettes, river. |
| 6 Classical World | Citizen | draped toga/himation. Columned colonnade, marble. |
| 7 Medieval | Traveller | wool tunic + hooded cloak, walking staff. Castle on a ridge, bell tower. |
| 8 Early Modern | Navigator/scholar | long coat, tricorn, book/astrolabe. Masts and a harbour, printing-press glow window. |
| 9 Age of Revolutions (#b04a3a) | Worker | waistcoat, flat cap. Smoking chimneys, viaduct, gas lamps. |
| 10 World Wars (#5d7040) | Soldier/civilian | greatcoat, pack. Grey trench light, searchlight beams, ruined skyline (restrained, silhouette only). |
| 11 Cold War & Space (#4a8898) | Astronaut | **suit + helmet** by the end of the stage. Launch gantry, rocket, moonlit regolith. |
| 12 Digital Age (#3a70b8) | Commuter | jacket + headphones, phone glow. Neon grid horizon, server-hall light bars. |
| 13 Present Day (#7a4ab0) | Contemporary person | casual clothes, backpack. Glass towers, drones, rain-slick street, a faint AI "constellation" of nodes overhead. |

Costume is **layered meshes that scale in/out (0→1) and cross-fade**, not swapped models. Body morph params: height, stoop, shoulder width, arm length, head size, brow ridge, jaw, stride length.

**Walk cycle (procedural, in code):** hip sway, knee/ankle flexion, counter-swinging arms, head bob, weight shift. **Stride phase is driven by scroll distance, not time** — the figure walks only while the user scrolls and settles into a subtle breathing idle when scrolling stops. Stride length changes with stage (shuffling early, long confident stride later). Foot contact must not skate badly — tie ground speed to stride phase.

## The world

`src/lib/cinema/worlds.ts` + components in `src/components/cinema/`. Each stage owns an environment built from instanced/procedural primitives (no downloaded assets). Environments **cross-fade by distance along the path**: the walker travels along a long gently curving ground ribbon; set pieces are placed along it, so as the camera tracks, the world scrolls past like a travelling shot. Per-stage: sky gradient colour, fog colour/density, key light colour (use the era accent), rim light, ambient. Add layered depth: foreground blurred silhouettes (grass, columns, lamp posts) passing in front of the lens, mid-ground set pieces, far backdrop.

## Cinematography (this is the point — make it feel directed)

- **Camera rail**: a CatmullRom spline of keyframed shots, one *shot* per stage, with cuts disguised as continuous moves. Mix: low-angle side tracking shot (stage 1), over-the-shoulder follow (2), slow push-in on the face (3), crane up over the fields (4), orbit around the monuments (5–6), wide establishing (7), dutch-tilted dolly (10), low hero shot at the launch (11), pull-back reveal at the end (13 — camera rises and the whole path of humanity is visible behind the walker).
- **Handheld → steady**: tiny noise-driven camera shake in early stages, decaying to a locked dolly by the industrial era.
- **Depth of field** (postprocessing `DepthOfField`, focus distance tracking the walker, bokeh scale pulses on shot changes), **Bloom** (low threshold only on emissive: fire, lamps, neon, rocket), **Vignette**, film **Noise/grain** (SSR/heavy passes are NOT allowed — keep it light).
- **Letterbox** 2.39:1 bars via CSS that ease in when the film pins and out when it releases.
- **Atmospherics**: dust motes/embers/snow/rain/neon rain per stage (one `Points` system whose params change per stage), volumetric-looking light shafts via additive cone meshes.
- **Colour grade per stage** (subtle, via accent lerp) so the film arc reads warm amber → cool blue-violet like the era accents.
- Overlay typography (HTML, not in canvas): the **era label, year range and tagline fade in/out** per stage in Playfair Display italic (`font-heading`) with JetBrains-Mono (`font-mono`) captions, bottom-left inside the letterbox. A thin **progress rail** on the right showing 13 era ticks (filled up to current).

## Clickable — everything

1. **3D hit targets** (R3F pointer events / raycast): the walker, and one landmark prop per stage (pyramid, column, castle, rocket, tower…). Hover → cursor `pointer`, emissive/outline glow in the era accent, label chip appears near it (HTML via drei `Html`, `pointer-events:none`). Click → open that era.
2. **Click action** = scroll to and open the era in the timeline below: call `jumpToEvent({ eraId, index: 0 })` and `openEraIntro()` from `@/lib/thread-store` (read the file — do not modify it). `jumpToEvent` already handles smooth scroll. Add a short camera "lunge" toward the clicked object before releasing for ~350ms if cheap; otherwise skip.
3. **Parallel accessible layer**: 13 real `<button>` era chips in the overlay (bottom-centre, scrollable row on mobile) with `aria-label="Open era N: <name>"`, focus ring, 44px min touch target. Clicking a chip **scrubs the film to that stage** (smooth `window.scrollTo` to the matching offset inside `#film`) — a second click/“Open” affordance, or the 3D click, opens the timeline era. Keyboard: ←/→ moves between stages while the film is in view, Enter opens the era.
4. A visible "Skip film ↓" control that scrolls straight to `#thread`.
5. Call `triggerHaptic("tick")` / `("era")` (`@/lib/haptics`) on stage changes and `("tap")` on clicks.

## Hard constraints

- **Allowed files to create/edit**: `src/components/cinema/**` (new), `src/lib/cinema/**` (new), `src/app/page.tsx` (add the section), the single `scrollToThread` line in `src/components/Hero.tsx`, and **append-only** new rules at the end of `src/app/globals.css` (prefix every class `cin-`). Anything else is off limits — in particular: `src/data/**`, `src/lib/thread-store.ts`, `src/lib/curated-eras.ts`, `src/components/thread/**`, `src/components/HeroBackdrop.tsx`, `public/**`, `package.json` (deps are already installed: `three@0.169`, `@react-three/fiber@8`, `@react-three/drei@9`, `@react-three/postprocessing@2`, `postprocessing`, `@types/three`; do not add or upgrade packages).
- Imports: `three` ESM named imports; fiber v8 + React 18 — **no React 19 / fiber v9 APIs**. `"use client"` where needed.
- Theme: the film is always dark (#06060b void, parchment #e8e4dd text) regardless of the site theme toggle. Fonts via existing classes (`font-heading`, `font-mono`). No Inter/Roboto/Arial, no purple gradients, no white backgrounds (the era-13 accent #7a4ab0 as a light tint is fine).
- **Performance budget**: 60 fps on an M-class laptop, ≥ 30 fps on a mid phone. `dpr` clamped to `[1, 1.75]` (desktop) / `[1, 1.25]` (mobile). Use instancing, shared geometries/materials, `useMemo`, pause rendering (`frameloop="demand"` + manual `invalidate()` on scroll/pointer, or `frameloop="never"` when off-screen) when the section is not in the viewport or the tab is hidden. Dispose geometries/textures on unmount. Total new JS for the canvas chunk should stay reasonable (tree-shake drei imports; import from `@react-three/drei` named).
- **Mobile (<768px)**: fewer particles, no DepthOfField, lower segment counts, 700vh runway, chips become a horizontal scroll row.
- **prefers-reduced-motion**: no auto camera shake/particles; render a **static poster composition** (single stage, not scroll-scrubbed) plus the era chips, still clickable. Use `useReducedMotion` from `@/hooks/useReducedMotion`.
- **WebGL unavailable / context lost**: graceful fallback to a CSS-only strip — era chips on the dark void with the era accent line. Never a blank block or a thrown error.
- No `console.error` noise in the happy path. No `any` where a type is easy. ESLint clean (`bun run lint`) and `bun run build` must pass.
- No text baked into textures; all copy is real DOM.
- Do NOT delete files. Do NOT commit or push.

## Deliverables / report back

1. Working section at `/` between Hero and the thread, as above.
2. `src/lib/cinema/stages.ts` exporting `STAGES` (13 entries) + the interpolation helpers; `src/components/cinema/*` split into sensible files (`CinematicWalk.tsx` shell, `FilmCanvas.tsx`, `Walker.tsx`, `World.tsx`, `CameraRig.tsx`, `Effects.tsx`, `Overlay.tsx`, `EraChips.tsx`, …).
3. Run `bun run lint` and `bun run build`; fix until green.
4. A final message listing: files created/edited, the exact shot list you implemented per stage, known limitations, and anything you could not complete. Be honest about gaps — do not claim a stage works unless it is implemented.
