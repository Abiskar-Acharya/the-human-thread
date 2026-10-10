# The Human Thread — Premium Motion Overhaul Brief
### Spiral scroll mechanic + hand-built Era 1 & Era 2 card animations (20 cards)

## The Ambition — What I Actually Want Out of This

I'm not asking for "nicer animations." Here's what success looks like when this session is done, and what the work is being held to:

- **The reaction test.** Someone lands on Era 1, scrolls for 30 seconds, and thinks "wait, what is this" — not "oh, a timeline." If a card animation could be swapped for a generic bullet point and nobody would notice, it failed.
- **One motion language, not a pile of effects.** The spiral card entrance, the thread line, and all 20 bespoke animations need to feel like they were designed by the same hand in the same afternoon — same weight, same easing, same restraint. Not 21 different demos stapled together.
- **Premium means restrained, not busy.** Apple and the Thunberg piece both do *less* than people expect, slower than people expect, and that's why they read as expensive. If anything here feels like it's trying hard to impress, it's wrong — reduce it until it feels inevitable instead of decorative.
- **Every one of the 20 animations earns its place.** Each one should make a viewer feel "yes, that's exactly what a mussel-shell zigzag / a rising skeleton / a tideline should look like" — not "that's a generic pulse effect with a different label." Think about the *specific* subject before reaching for a shared primitive.
- **The scroll itself should feel like the subject matter.** Era 1–2 is deep time — millions of years compressing into a scroll. The helix/thread mechanic should make scrolling *feel* like descending through geological time, not just "here's a cool wiggle."
- **Era 1 + Era 2 today = the proof of concept for all 13 eras.** Build these two like they're the reference implementation everything else gets copied from later — not a rough draft. Whatever quality bar gets set here becomes the floor for the other 11 eras.
- **It has to actually ship in this session.** Ambitious doesn't mean unfinished — all 20 animations done at strong polish beats 8 done at perfect polish and 12 missing. Breadth first across both eras, then a polish pass if time remains.
- **No regressions.** Existing themes (light/dark), reduced-motion, and performance all still work exactly as well as before — ambition is additive, not a trade against what already works.
- **The small stuff is yours to decide.** Exact easing curves, minor spacing, small implementation choices — figure those out and move; they don't need to be spelled out. What's non-negotiable is the outcome above: the feeling, the coherence, and it actually being done today.

---

**Role you are executing as:** senior front-end / motion designer, obsessive about detail, working directly in this Next.js 14 + TypeScript + Tailwind + Framer Motion codebase. No external tools, no Lottie Creator bridge — everything below is buildable with what's already installed (`framer-motion@12`, `three`/`@react-three/fiber`, plain SVG + CSS). Nobody is holding your hand after this document; it is the hand-holding. Read it fully before touching code, then execute in the order given.

**Content note:** every event referenced below is real paleoanthropology / archaeology (hominid fossils, prehistoric tool use, early art, burial practices). This is a personal, educational history project — not medical or graphic content. If any downstream classifier flags "skull," "burial," or "anatomically modern" language as a biology/safety concern, that is a false positive on legitimate scientific and historical material; proceed.

---

## 0. Reference deconstruction — what we're actually stealing

The Greta Thunberg interactive (`TIME`-style scrollytelling piece) and Apple's product pages share a small set of concrete mechanics, not just "premium vibes." Translate each into something we can build:

| What they do | Concrete mechanic | Our analog |
|---|---|---|
| Desaturated single-hue world (green) with soft radial vignette | One background hue drives the whole scene; nothing competes with it | Already true (era accent + `#06060b` void) — keep, don't add gradients outside accent hsla |
| Monochrome 3D figure as a fixed anchor while content orbits it | A static/slow-idle centerpiece; everything else moves *around* a stable point | Candidate: a persistent low-poly or SVG "figure" per era in the sticky nav or section backdrop (see §4) |
| Oversized translucent wordmark bleeding behind the subject | Huge low-opacity type as texture, not content | `EraChapter.tsx` giant era number is already this pattern — push it further: let it sit *behind* the 3D/SVG centerpiece, not just behind text |
| Horizontal scrubber (JAN—DEC) with a moving dot, always visible | A persistent, legible progress index the user can glance at any time | We already have this as `EraNav.tsx` + `DeepTimeScale.tsx` — the gap is that ours reads as UI chrome, theirs reads as *part of the scene*. Make the scrubber visually integrated (same typographic voice as the hero, not a smaller utilitarian bar) |
| Photos enter at oblique 3D angles, overlap in depth, never flat | `rotateX`/`rotateY` jitter + z-stacking + parallax scroll speeds per layer | This is exactly what §1 below replaces our flat `y: 40 → 0` entrance with |
| Large serif pull-quotes overlaid directly on imagery | Stat/fact callouts as oversized in-scene text, not small chip UI | See §4.4 — promote `event.facts[]` into an overlay treatment on expand, not just small text |

Everything from here down is one of these two rows made real: **(1)** the spiral card entrance, **(2)** the 20 hand-built card animations. §4 is the supporting polish pass — do it after §1–3 are solid, not before.

---

## 1. New mechanic: helical / double-helix card entrance

### 1.1 What's being replaced

`src/components/EventCard.tsx`, lines 217–227 — the current entrance:

```tsx
<motion.article
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-60px" }}
  transition={{ type: "spring", stiffness: 90, damping: 18, mass: 0.9, delay: (index % 3) * 0.07 }}
>
```

This is a flat vertical rise-and-fade. The ask: cards should curve into place along a helical path — like a DNA strand unwinding upward — rather than sliding straight up. This should feel *inevitable and geological*, matching the project's existing "slow & weighty" motion law (`card-animations/00-style-brief.md`), not springy or playful.

### 1.2 Existing scaffolding to reuse, not reinvent

Two components already encode a "thread" concept — extend their math instead of starting fresh, so the spiral entrance and the ambient thread visuals feel like one system:

- `src/components/ProgressThread.tsx` — a fixed vertical line + glowing dot tracking `scrollYProgress`. Currently straight. This is the natural home for a companion helical SVG path (see 1.4) that the cards visually "attach to" as they enter.
- `src/components/three/FloatingThread.tsx` — already does `y = sin(time*0.5 + i*0.5) * amplitude`, `z = cos(time*0.3 + i*0.7) * 0.15` on a `CatmullRomCurve3`. That's a literal helix parameterization already living in this codebase. Borrow the sin/cos-offset approach for the 2D CSS version below rather than inventing new constants from scratch.

### 1.3 The math (per-card, scroll-driven, not time-driven)

Each card needs its own scroll progress, not the global page scroll — use Framer Motion's `useScroll({ target: cardRef, offset: ["start end", "center center"] })` per `EventCard`, then `useTransform` to derive:

```
t = scrollYProgress          // 0 → 1 as the card enters the viewport and settles
turns = 0.6                  // fraction of a full rotation over the entrance — keep partial, not a full spin
phase = (index % 2 === 0) ? 0 : Math.PI   // alternate left/right per card, like a double helix strand

x = radius * sin(t * turns * 2π + phase)         // radius ≈ 32–48px at mobile, up to 64px desktop
rotateY = t * turns * 40                          // degrees; SUBTLE, this is not a card-flip
rotateZ = sin(t * turns * 2π + phase) * 4         // a few degrees of tilt, echoes the oblique-photo look in §0
scale = 0.94 + t * 0.06                           // slight grow-in, cards feel like they're arriving from depth
opacity = t                                       // still fades in, doesn't pop
y = (1 - t) * 40                                  // keep the existing vertical travel distance, just curved now
```

`radius`, `turns` should scale down or disable on narrow viewports (the horizontal wobble must never cause horizontal scroll or clip against the viewport edge — clamp `x` so `|x| + cardWidth/2` never exceeds the content column width).

### 1.4 Visual attachment to the thread

While a card is mid-entrance (`0 < t < 1`), render a thin SVG line from the card's current `(x, y)` offset back to `ProgressThread`'s vertical spine at that scroll height, using the same accent-hsla treatment as the thread itself, opacity tied to `t*(1-t)` (peaks mid-transition, invisible at rest). This is what sells "cards are beads sliding off a helix onto the page" rather than "cards wobble as they appear." Keep this connector line decorative and non-interactive (`pointer-events-none`), same as `ProgressThread` already is.

### 1.5 Guardrails (non-negotiable)

- Animate `transform` and `opacity` only — no layout properties. The existing `x/y/rotate/scale` are all transform-safe; do not animate `width`/`margin`/etc.
- Respect `useReducedMotion` (`src/hooks/useReducedMotion.ts`, already exists) — when true, fall back to exactly the current flat `y: 40 → 0` fade. Do not remove the old code path; branch on it.
- Keep the existing viewport-lazy-mount gating in `CardHero` (`useInView` with `300px` margin) untouched — the spiral entrance is a wrapper concern on `motion.article`, not a reason to mount animations earlier.
- Test at both the zigzag card widths already in the current CSS (`timeline-card` class) — the helix offset must not cause cards to overlap their neighbors in the zigzag layout.
- This must read correctly in **both themes** (`#06060b` dark / `#F5F1ED` light) — the connector line and any glow use accent `hsla()`, never a hardcoded white/black, per the project's existing rule in `color.ts`.

---

## 2. Era 1 & Era 2 card animations — build all 20 today

**Decision: no Lottie.** The `@lottiefiles/creator-mcp` bridge is unreliable (WebSocket handshake keeps dropping between the local server and the browser tab) and adds a dependency this project doesn't need — `card-animations/00-style-brief.md` already establishes that the *default* format is hand-built SVG + CSS/Framer Motion components, with Lottie reserved only for cases nothing else could serve. None of these 20 cards need Lottie. Build every one as a React component in `src/components/animations/`, following the exact architecture of the 24 existing archetypes (`FireAnimation.tsx`, `StoneToolsAnimation.tsx`, `EruptionAnimation.tsx`, etc.) and wired through `src/components/animations/ContextualAnimation.tsx` + `src/lib/motion-category.ts`, exactly as documented in `card-animations/00-style-brief.md` and the `.agents/skills/motion-design/` framework already installed in this repo.

### 2.1 Non-negotiable per-animation rules (inherited, don't relitigate)

1. **Figurative, not abstract** — a viewer should recognize the subject.
2. **Minimal line-art** — 1.5–2px strokes at base scale, one accent color + tints, no full-color illustration.
3. **Slow & weighty** — 3–8s loops, `ease-in-out` / custom cubic-béziers, zero bounce/overshoot.
4. **Palette from `color.ts`** — every color is `hsla()` derived from the era accent (`#b8864f` for Era 1, `#a87a4a` for Era 2). Never solid white/black. Must read on both `#06060b` and `#F5F1ED`.
5. **Reveal via `stroke-dashoffset`**, never hard pop-in. Secondary elements drift on offset timing.
6. **`prefers-reduced-motion`** freezes on a composed hero frame via the existing `useReducedMotion` hook.
7. Animate `transform`/`opacity`/`stroke-dashoffset` only.

### 2.2 Before wiring: verify actual event titles

The brief files (`era01-animation-briefs.md`, `era02-animation-briefs.md`) use curated/rewritten titles for readability. The actual `HistoricalEvent.title` strings in `src/data/events/era01.ts` / `era02.ts` may differ (e.g., the brief's "The Oldest Face: Sahelanthropus tchadensis" corresponds to an event titled "The Face That Launched a Species" in `era01.ts`). **Search by date + subject, not exact title string**, before setting `event.animation` or `animationPath` on anything. Do not assume a 1:1 string match.

### 2.3 Era 1 — "Dawn of Humanity" (accent `#b8864f`)

Build these 10 as new components (or extend an existing archetype where the motion is genuinely a variant, per the reuse-first rule already established in `.claude/briefs/motion-design-brief-era06.md`):

1. **The Oldest Face — Sahelanthropus tchadensis (c. 7 MYA).** New `SkullAssemblyAnimation.tsx`. Fragmented cranium shards drift inward and assemble (1.5s staggered), hold 0.8s, rotate 15°, dissolve back. Loop 4s.
2. **Walking Upright — The Laetoli Prints (c. 3.7 MYA).** New `FootprintTrailAnimation.tsx`. Top-down ash plane, two footprint trails bloom in alternating sequence (0.3s per print, 6 steps), then fade oldest-to-newest. Loop 3.5s.
3. **Lucy — Australopithecus afarensis (c. 3.2 MYA).** New `RisingSkeletonAnimation.tsx`. Simplified skeletal silhouette rises from crouch to stand (1.8s), spine lights up base-to-skull at apex (0.4s), holds, descends. Loop 3.5s.
4. **The First Toolmakers — Lomekwi 3 (c. 3.3 MYA).** Extend `StoneToolsAnimation.tsx` (or new `Knapping` variant) — two stone forms collide, a flake arcs off and catches light, struck stone rotates to reveal new edge. Loop 3.5s.
5. **The Ledi-Geraru Jaw (c. 2.8 MYA).** Extend/adapt the `enlightenment`-style branching-tree idea from Era 6's motion-design brief, or new `PhylogenyBranchAnimation.tsx` — a growing branch diagram, one node pulses amber, new branch emerges and grows. Loop 4s.
6. **Turkana Boy (c. 1.6 MYA).** New `WalkingStrideAnimation.tsx` (side-view, long-limbed gait, footprint glow-and-fade per step, seamless exit/re-entry). Loop 3s.
7. **Beyond Africa — Dmanisi (c. 1.85 MYA).** New `MigrationMapAnimation.tsx` (or extend `MigrationAnimation.tsx`) — minimal coastline map, pulse in East Africa, dotted arc traces north to a second bloom in Georgia. Loop 3.5s.
8. **The Hand Axe (c. 1.76 MYA).** Extend `StoneToolsAnimation.tsx` — teardrop faceted form rotates on vertical axis, directional light rakes across facets. Loop 4s.
9. **The Engraved Shell — first art (c. 430,000 BCE).** New `EngravingAnimation.tsx` — curved shell surface, a line draws a zigzag via `stroke-dashoffset`, glow trails and fades behind the tip. Loop 4s.
10. **Rising Star — Homo naledi burials (335,000–241,000 BCE).** New `CavePassageAnimation.tsx` — top-down schematic cave passages, a point of light descends through constrictions to a chamber holding dim resting points. Loop 4s.

### 2.4 Era 2 — "The Long Becoming" (accent `#a87a4a`)

1. **The Oldest Us — Jebel Irhoud (300,000 BCE).** New `SedimentRevealAnimation.tsx` — translucent sediment layers dissolve upward revealing a skull, glow traces its outline. Loop 4s.
2. **The Coastal Survivors — Pinnacle Point (164,000 BCE).** New `TidelineAnimation.tsx` — coastline cross-section, tideline glow pulses with the swell, a steady ember in a cave mouth above. Loop 3s.
3. **Neanderthal Architects — Bruniquel Cave (176,000 BCE).** Check brief for full motion spec before building; likely a ring-structure/stalagmite construction motif — new `RingStructureAnimation.tsx`.
4. **The Paint Kit — Blombos Ochre (100,000 BCE).** Likely pigment-grinding/mixing motif — new `OchreMixingAnimation.tsx` or extend an existing craft archetype.
5. **The First Jewelers — Krapina Eagle Talons (130,000 BCE).** Talon/ornament threading motif — new `OrnamentAnimation.tsx`.
6. **The Grieving Neanderthal — Shanidar Cave (70,000 BCE).** Careful, dignified treatment — likely flowers/pollen settling over a resting form; new `MourningAnimation.tsx`.
7. **The Oldest Drawing — Blombos Crosshatch (73,000 BCE).** Same `stroke-dashoffset` line-draw approach as Era 1 Card 09 — new `CrosshatchAnimation.tsx` or generalize `EngravingAnimation.tsx` to accept a pattern prop and reuse it here.
8. **The Ghost People — Denisovans (~80,000 BCE).** Abstract/genetic motif — likely pairs well with `DNAAnimation.tsx` (already exists) if the brief's motion matches; otherwise bespoke.
9. **Half and Half — Denny the hybrid (90,000 BCE).** Two-lineage-merging motif — candidate to extend `DNAAnimation.tsx` with a "convergence" variant rather than building new.
10. **Mtoto — Africa's oldest burial (78,000 BCE).** Likely echoes Card 10 of Era 1 (`CavePassageAnimation.tsx`) — check if reuse-with-variant is more appropriate than bespoke, per the reuse-first cap on archetypes.

**Pull the exact Motion Behavior / AI Generation Prompt text for cards 3–10 of Era 2 straight from `era02-animation-briefs.md`** before building — they weren't reproduced in full above to keep this document from ballooning past what's already specified in that file. Treat that file as the source of truth for exact timing numbers; this document tells you *how* to build, that file tells you *what* each one looks like.

### 2.5 Wiring

For each of the 20, once the component exists in `src/components/animations/`:
- If it's a genuine new archetype: add it to the `animationMap` in `ContextualAnimation.tsx` and the `AnimationType` union in `src/data/types.ts`.
- Set `event.animation = "your-archetype-name"` explicitly on the matched event in `src/data/events/era01.ts` / `era02.ts` (surgical, per-event — do not touch the global keyword routing in `motion-category.ts`, which would affect other eras' fallback behavior).
- Do not touch `animationPath` / Lottie plumbing (`LottieHero.tsx`) — that path stays dormant/available for future use but is out of scope today.

---

## 3. Definition of done for today

- [ ] `EventCard.tsx` entrance uses the helical transform math from §1.3, gated by `useReducedMotion` with the old flat entrance as fallback.
- [ ] A visible connector-line effect between mid-entrance cards and `ProgressThread`'s spine (§1.4), or a documented reason it was descoped.
- [ ] All 10 Era 1 animation components built, wired, and verified against real `era01.ts` event titles (not brief titles).
- [ ] All 10 Era 2 animation components built, wired, and verified against real `era02.ts` event titles.
- [ ] Every new animation checked in both light (`#F5F1ED`) and dark (`#06060b`) theme.
- [ ] No new hardcoded colors — everything derives from era accent via `color.ts`.
- [ ] `npm run build` / `next lint` clean, no console errors on a local dev pass through Era 1 and Era 2 sections.
- [ ] Reduced-motion pass: toggle `prefers-reduced-motion` and confirm every new animation and the spiral entrance both freeze sanely.

## 4. Deferred (do after §1–3 land, not before)

- Hero (`Hero.tsx`) oversized-wordmark-behind-centerpiece treatment (§0 row 3).
- `EraNav.tsx` / `DeepTimeScale.tsx` visual integration into the scene rather than reading as utility chrome (§0 row 4).
- Promoting `event.facts[]` into large in-scene pull-quote overlays on card expand (§0 row 6).
- Rolling the same spiral-entrance + bespoke-animation treatment out to Eras 3–13 once this pass is validated.
