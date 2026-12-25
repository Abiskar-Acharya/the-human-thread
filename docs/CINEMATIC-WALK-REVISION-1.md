# CINEMATIC WALK — REVISION 1 (fix visual quality, lazy-load, QC)

Read `docs/CINEMATIC-WALK-BRIEF.md` first: all its constraints (file ownership, no new deps, fiber v8 / React 18, perf, fallbacks, accessibility, no commits) **still apply**. Pass 1 is built and wired (`src/components/cinema/**`, `src/lib/cinema/**`): scroll scrub, captions, 13 chips, keyboard, 3D raycast click -> timeline all **work and have been verified in a real browser. Do not break them.** Lint and build are green.

Pass 1 was only checked by compiling. It has now been **rendered and measured in a real browser**, and the picture is not cinematic yet. This revision is about what is on screen.

## Measured defects (from 14 screenshots at 1440x900, stages 1-13)

1. **Too dark / empty.** Average 66.6% of the picture area (letterbox bars excluded) is pure black (luma < 14); worst frame 76%. Only 2-10% of pixels are lit (>60). Ground is an unlit dark plane, sky is flat black, set pieces float in a void. The house look is "obsidian studio void" but the *subject world* must be lit and legible, like a museum diorama on a plinth: a visible lit ground with falloff, sky glow at the horizon, layered silhouettes.
2. **Figure far too small.** Roughly 10% of frame height in stages 1, 4 and 11. A walking-human film needs the figure at **35-55% of frame height in medium shots, 60%+ in the close push-in (stage 3), >= 22% in wide shots (7, 13)**. Tighten camera offsets / FOV and make sure the figure sits on the rule-of-thirds line, not dead centre in a void.
3. **Body reads as stacked blocks.** The rendered figure is made of visibly rectangular primitives (blocky arms, legs, hands, feet). Replace the limb construction so it reads as sculpted anatomy: tapered, smoothly blended limb segments (overlapping spheres/capsules with smooth joints or a single lathed/skinned mesh per limb with tapered radii), a real torso with chest/waist/pelvis taper, a neck, a head with brow ridge, nose, jaw and eye sockets (morph-driven per stage), mitten hands with a thumb, feet with heel/toe. Add a procedural skin/clay bump or roughness variation (a generated `CanvasTexture` / noise in `onBeforeCompile`) so it does not look like flat plastic. Subtle rim light so the silhouette separates from the background.
4. **Landmarks / props missing in frame.** Stage 11 (Cold War & Space): no rocket, no launch gantry visible, and the astronaut helmet/suit not readable. Verify EVERY stage's landmark and costume is actually inside the camera frustum for that shot (place the landmark relative to the camera's look-at, not just the path). Stage 4 should show a visible grain sack too. Add a debug-free way for you to verify: see QC below.
5. **Eager load.** `/` First Load JS is 945 kB and a ~690 kB chunk containing `WebGLRenderer` is requested on first paint, for every visitor, even if they never scroll to the film. Gate the dynamic import: only `import()` the canvas when the `#film` section is within ~1.5 viewports (IntersectionObserver with a large `rootMargin`) or the user focuses/clicks a chip; until then render the existing CSS poster/chip strip. Hero's first paint must not pay for three.js.

## What to build

### A. Lit worlds
- Ground: replace the near-black ribbon with a lit ground whose colour comes from the stage palette, with a **procedural albedo/bump texture** (canvas noise: dirt/grass/stone/cobble/regolith per stage), a soft radial pool of key light around the walker, and vertex-colour falloff to the fog colour at distance.
- Sky: a **gradient sky dome shader** (zenith -> horizon colour per stage, sun/moon disc or glow where relevant, stars only in stages 1, 11, 12, 13). Drive uniforms from the stage interpolation so it grades continuously. Fog colour must match the horizon colour so the world dissolves *into glow*, not into black.
- Add a hemisphere light + one directional key with soft shadows (a single shadow-casting light, 1024 map desktop / 512 mobile) so the walker and set pieces cast grounded shadows. The walker must visibly stand on the ground (contact shadow).
- Add 2-3 layers of **far silhouette ridgelines / skylines** per stage (cheap extruded shapes, flat-shaded, atmospheric-perspective tinted) so the frame always has depth behind the subject.
- Make each stage's set pieces larger and nearer to the track so they fill the frame band behind the figure (stage 1 acacias + herd silhouettes; 2 cave mouth with fire flicker; 3 cave wall with ochre hand stencils; 4 terraced fields + huts + grain; 5 ziggurat + pyramid; 6 colonnade; 7 castle + bell tower; 8 harbour masts + printing-press window glow; 9 chimneys + viaduct + gas lamps; 10 searchlights + ruined skyline; 11 **rocket on gantry, big, lit by floodlights**; 12 neon grid horizon + server light bars; 13 glass towers + drones + node constellation).
- Keep emissive things (fire, lamps, neon, rocket exhaust, windows) driving the Bloom.

### B. Camera framing
Rework `STAGES[*].camera` keyframes (offsets, lookOffset, FOV) so figure scale targets in defect 2 are met in the frame centre-band at each stage's **midpoint** progress, and so the stage landmark is also in frame (landmark on the opposite third from the figure). Keep the shot *types* from pass 1 (low tracking, OTS follow, face push-in, crane, orbits, wide, dutch, hero-low, corridor glide, pull-back). Keep shake decay and the click lunge. Transitions between shots stay continuous (no pops).

### C. Walker upgrade
As in defect 3. Keep the scroll-driven stride, the morph interpolation, costume cross-fades and the click/hover glow. Keep geometry counts mobile-safe (reduce radial segments on mobile). Share geometries across the body; do not allocate per frame.

### D. Lazy load
As in defect 5. Verify with a production build: the `WebGLRenderer` chunk must **not** be in the initial HTML's script list; it must load only after the gate fires.

## Self-QC loop (mandatory; iterate until targets pass)

A real-browser harness exists. Port 20001 is free and reserved for this (do not use any other port; never kill other servers).

```bash
cd /Users/abiskaracharya/Projects/the-human-thread
bun run build && (bunx next start -p 20001 &) ; sleep 4
OUT=/Users/abiskaracharya/.hermes/cache/scratch/cinema-shots-r1 node /Users/abiskaracharya/.hermes/cache/scratch/cinema-qc.mjs
python3 /Users/abiskaracharya/.hermes/cache/scratch/cinema-metrics.py /Users/abiskaracharya/.hermes/cache/scratch/cinema-shots-r1 d-
```
- `cinema-qc.mjs` scrolls the page to 14 positions across `#film`, waits, writes `d-NN-pXX.png` screenshots (headless Chrome with SwiftShader WebGL, so it is slow but real) and prints the captions + console errors. Add `mobile` as an arg for a 390x844 pass.
- `cinema-metrics.py` prints the black-pixel % per frame.
- **Pass criteria:** average black% < 45, no single frame > 58; lit(>60) >= 12% on average; no console `error`/`pageerror` (the `navigator.vibrate` and `GPU stall ReadPixels` warnings are harness noise). Then **open the PNGs yourself** (if you can view images — otherwise rely on the metrics and geometry maths) for stages 1, 3, 4, 11, 13 and confirm: figure scale, visible rocket + helmet at 11, visible grain sack at 4, no prop occluding the lens, caption text not covering the figure.
- Kill the server you started when finished (`kill` the PID of the process you launched on port 20001). `rm -rf .next` and rebuild once more at the end so `.next` matches the final source.

## Allowed files (unchanged)
Create/edit only: `src/components/cinema/**`, `src/lib/cinema/**`, `src/app/page.tsx`, the one `scrollToThread` line in `Hero.tsx` (already done — leave Hero alone now), and append-only `.cin-*` rules at the end of `src/app/globals.css`. **Nothing else.** No new packages. Do not edit `src/lib/thread-store.ts`, `src/data/**`, `src/components/thread/**`, `public/**`, `package.json`.

## Report back
List: what changed per defect 1-5, the QC numbers before (avg black 66.6) and after, per-stage figure-height % you measured or computed, which stages you visually verified, and anything still weak. Do not claim a target is met unless the metrics script printed it.
