# CINEMATIC WALK — REVISION 2 (restore mood + contrast, figure scale, props, caption collision)

Read `docs/CINEMATIC-WALK-BRIEF.md` and `docs/CINEMATIC-WALK-REVISION-1.md` first; every constraint there still applies (allowed files, no new deps, fiber v8/React 18, perf, lazy-load gate, fallbacks, a11y, no commits, port 20001 only). Revision 1 fixed real things — keep them: lazy-loaded canvas (first-load JS 776 kB), SkyDome, textured ground, ridgelines, lit rocket + gantry at stage 11, helmet, clickable raycast + chips + keyboard flow. **Do not regress those.**

## Why a second revision

Revision 1 was graded only on an upper bound for black pixels, and it was met by overshooting: the picture is now **flat and washed-out**, which loses the house look (*museum-grade miniature diorama lit by chiaroscuro spotlights inside a deep obsidian studio*). Re-measured in the real browser with the harness:

- Average black% = **0.9** (was 66.6). Average luma = **76** (target band 38-58). Luma standard deviation is **25-31** on most frames (a cinematic frame here needs >= 38). With the new stricter metric **14/14 frames are flagged**.
- Independent visual read of frames 1, 4, 11: stage 1 "evenly bright, no deep shadows, no rim light, flat uniform illumination, ground flat brown, no texture visible"; stage 4 "washed-out colours, lacks depth and contrast"; stage 11 reads fine (rocket + gantry + astronaut visible, moderate contrast).
- **Figure scale is still under spec:** measured ~20% of frame height at stage 1, ~17% at stage 11, ~33% at stage 4. Targets from Revision 1: 35-55% medium, 60%+ for the stage-3 face push-in, >= 22% for wide stages 7 and 13.
- **Stage 4 grain sack still not visible** (sickle is).
- **Stage 11 caption collision:** the bottom-left caption ("Cold War & Space Age" + tagline) overlaps the astronaut's legs/torso.
- Figure at stage 1 still reads as blocky with no discernible face/hands/feet at the rendered scale.

## What to change

### 1. Exposure and mood (the main job)
Aim for **a dark frame with a lit subject**, not an evenly lit one.
- Pull ambient/hemisphere intensity way down; the **key light + rim light + pool light on the walker** do the work. Sky zenith should fall off to deep colour (zenith luma well below horizon luma); horizon glow stays warm/cool per era accent. Fog and ground edges fall to **dark** with distance (vignette-by-geometry), brightest area = walker + the stage landmark + horizon glow.
- Ground: keep the procedural albedo/bump texture but darken its mean, raise its bump/specular response so key-light rakes across it (visible texture near the walker, falling into shade away from the light pool).
- Re-tune tone mapping (ACES, exposure ~0.8-1.0) and **Bloom** so only emissives bloom; Vignette stronger (0.45-0.6 darkness); keep film grain light.
- Per-stage mood: 1-4 warm and low-key; 5-8 golden/amber to cool dusk; 9-10 desaturated, hazy and darker; 11 night with floodlit pad; 12-13 cool blue-violet neon with dark ground. Palette from the existing stage accents.
- **Pass band (new metrics script):** per frame black 3-32%, lit(>60) 18-52%, meanY 32-66, luma stdev >= 38; averages: black 6-25, meanY 38-58; **0 flagged frames**.

### 2. Figure scale
Retune `camera` presets in `STAGES` so the walker's projected height (feet-to-head, perspective) meets the targets at each stage's **midpoint** progress. Compute it analytically: `frac = H / (2 * d * tan(fov/2))` with H = the walker's current morph height and d = camera-to-walker distance (account for look-at pitch/ortho offset), print a 13-row table, and put the final table in your report. Keep the shot grammar (tracking, OTS, push-in, crane, orbits, wide, dutch, low hero, corridor, pull-back). Also confirm in the screenshots.

### 3. Anatomy legibility
At the new scales, face/hands/feet must read. Increase face/hand/foot geometry resolution, give the brow ridge, nose and eye hollows enough relief and darkening (AO-style vertex colour or darker emissive-free tint in the sockets) to catch the key light, give hands separated thumb and tapered fingers-block (not a box), and visible foot with toes mass. Keep mobile-safe segment counts.

### 4. Grain sack (stage 4) and other props
Make the sack clearly visible from the stage-4 camera (shoulder-slung, large, contrasting colour against the tunic, lit by the key). Re-check **every** stage's costume/prop is visible at the new scale: 1 bare + hair; 2 hide wrap + spear; 3 fur cloak + spear-thrower; 4 tunic + sickle + **sack**; 5 robe + staff; 6 toga; 7 hooded cloak + staff; 8 coat + tricorn + book; 9 waistcoat + flat cap; 10 greatcoat + pack; 11 suit/helmet (keep); 12 jacket + headphones + phone glow; 13 casual + backpack. Report any that you could not make visible.

### 5. Caption vs subject
Overlay captions must never cover the walker. Either shift the walker/camera framing so the walker sits in the right two-thirds / upper area when the caption block is bottom-left, or reduce caption footprint (max-width ~34ch, smaller on short viewports) and add a subtle bottom-left gradient scrim so the text reads without covering the subject. Verify in all 14 frames that the walker's bounding region and the caption's bounding box do not intersect (write a small check in the QC loop using the overlay's `getBoundingClientRect()` and, e.g., a pixel-diff or analytic projection of the walker — your choice, but report the method).

## QC loop (mandatory)
Same harness as Revision 1 — **port 20001 only**, never kill other servers:
```bash
cd /Users/abiskaracharya/Projects/the-human-thread
bun run build && (bunx next start -p 20001 &) ; sleep 4
OUT=/Users/abiskaracharya/.hermes/cache/scratch/cinema-shots-r2 node /Users/abiskaracharya/.hermes/cache/scratch/cinema-qc.mjs
python3 /Users/abiskaracharya/.hermes/cache/scratch/cinema-metrics.py /Users/abiskaracharya/.hermes/cache/scratch/cinema-shots-r2 d-
OUT=/Users/abiskaracharya/.hermes/cache/scratch/cinema-shots-r2 node /Users/abiskaracharya/.hermes/cache/scratch/cinema-qc.mjs mobile
python3 /Users/abiskaracharya/.hermes/cache/scratch/cinema-metrics.py /Users/abiskaracharya/.hermes/cache/scratch/cinema-shots-r2 m-
```
The metrics script was **tightened** (exposure band + contrast); the last line must read `frames flagged 0/14` for desktop and mobile. If a frame fails, fix the scene, not the script — do not edit the script or the harness. Open the PNGs for stages 1, 3, 4, 7, 11, 13 yourself and describe what you literally see (scale, shadows, rim light, face/hands, sack). Stop the server you started, then rebuild once at the end so `.next` matches source.

## Also re-verify (don't break)
`bun run lint` + `bun run build` green; the chip scrub -> second-click opens the era flow; clicking the walker in 3D scrolls into the timeline; before first scroll no `WebGLRenderer` chunk is requested; reduced-motion poster and no-WebGL fallback still render.

## Allowed files (unchanged)
`src/components/cinema/**`, `src/lib/cinema/**`, `src/app/page.tsx`, append-only `.cin-*` rules at the end of `src/app/globals.css`. Nothing else. No new packages.

## Report back
Before/after metrics table (desktop + mobile, every frame, the new columns), the 13-row figure-height table, which props you verified visible per stage, how you checked caption/walker non-overlap, and honest list of what is still weak. Do not claim a band is met unless the script printed it.
