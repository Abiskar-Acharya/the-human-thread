# The Human Thread — Session 4 Build Prompt: Cinematic Motion Rebuild

**Use this as the master prompt for the next build phase.** Paste the "Prompt to run" block into Claude Code / Cursor, or work through the phased plan yourself. Everything below is grounded in the actual current codebase.

---

## 0. Current state (verified)

- **Stack:** Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion + `@react-three/fiber`. `tsc --noEmit` passes clean.
- **Content (the crown jewel):** 519 events across 13 eras, real academic sources, merged in `src/data/eras.ts` from 4 base files (`eras-1-4.ts` … `eras-12-13.ts`) + 7 `new-events-*.ts` files.
- **Experience today:** a "zigzag" vertical card timeline — sticky era sidebar (left), event cards alternating L/R down a center line, right-side dot nav + top progress bar, live search, expand/collapse cards, light/dark toggle, faint three.js "floating thread" background (desktop only).
- **The gap:** only **12 of 519 events** use the 12 bespoke SVG animations; the other ~500 render **random `picsum` photos** or hotlinked Wikimedia images. Motion = fade-up + height-expand only. No scroll-scrubbing, no pinned scenes, no parallax. `public/images/events/*` and `public/models/` are empty. `DeepTimeScale`, `HumanChain`, `ScaleVisualizer`, `ProgressThread` are orphaned (built, not on the page).

## 1. Target experience

A **cinematic, scroll-driven journey** through 7M years — reference bar: *theyearofgreta.com* (continuous illustrated scroll, scenes that animate as you scroll, pinned moments). But scaled to 13 eras and 500+ events.

**Non-negotiables:**
- Motion graphics are the star, not decoration. **Every event gets motion** (no random stock photos).
- **Keep the light/dark toggle** — every scene, animation, and color must read correctly in both themes.
- Preserve all 519 events and the data schema (`HistoricalEvent` in `eras-1-4.ts`). Content is sacred; presentation is what changes.
- Keep `tsc --noEmit` green at every phase. No regressions to search or theme toggle.

## 2. Architecture decisions to make first

1. **Add a smooth-scroll layer.** Install **Lenis** (`lenis` / `@studio-freight/lenis`) and wrap the app once. This is what gives Year-of-Greta its buttery scroll and makes scroll-scrubbed animation feel intentional. Drive Framer Motion's `useScroll` off the Lenis scroll position.
2. **Motion library:** stay with **Framer Motion** for component/in-view/expand work; use **`useScroll` + `useTransform` + `useSpring`** for scroll-linked scrubbing and parallax. Only reach for GSAP ScrollTrigger if a specific pin proves awkward in Framer — don't add it by default.
3. **Consolidate the data layer.** The `new-events-*` split + merge in `eras.ts` works but is messy. Refactor to one `events/eraNN.ts` per era exporting a typed `HistoricalEvent[]`, with `eras.ts` just assembling them. Keep the public `eras` export identical so nothing downstream breaks. (Do this as a mechanical, test-after-each-file refactor.)
4. **Respect `prefers-reduced-motion`** via the existing `useReducedMotion` hook — scrubbing and parallax must degrade to simple fades.

## 3. The motion system (this is the core of the rebuild)

### 3a. Category-based motion coverage (kills the picsum problem)
Today `event.animation` is set on only 12 events. Instead of hand-tagging 519, **derive a motion category for every event** from era + keyword matching (you already have this exact pattern in `EventCard.tsx`'s `getEventTags()` / `KEYWORD_TAGS` — reuse it).

- Define ~16–20 **motion archetypes** that cover all content: e.g. `fire`, `stone-tools`, `migration`, `agriculture`, `cuneiform/writing`, `forge/metal`, `architecture`, `trade-routes`, `war/conflict`, `seafaring/exploration`, `printing`, `telescope/astronomy`, `medicine/biology`, `industry/steam`, `flight`, `atom/energy`, `circuit/computing`, `rocket/space`, `network/digital`, `ai`.
- Each archetype is a lightweight, **theme-aware SVG/Canvas animation** that takes `{ accent, isPlaying, theme }`. Generalize the existing 12 in `src/components/animations/` into this set; add the missing ones in the same style.
- `ContextualAnimation` becomes the single router: `category = event.animation ?? deriveCategory(era, event)`. Now 100% of events have real, relevant motion. Explicit `event.animation` still wins as an override for hero moments.

### 3b. Scroll-scrubbed cinematic era intros ("chapters")
Between eras, add a **full-viewport pinned chapter intro** (`min-h-screen`, sticky/pinned for ~1.5–2 screens of scroll):
- Giant era number + Playfair title that **scrubs** on scroll (scale/opacity/letter-spacing driven by `useScroll` offset `["start start","end start"]`).
- A signature **scroll-linked motion scene** per era (e.g. Era 1 = walking silhouettes crossing the savanna; Era 11 = a rocket climbing as you scroll). Drive frame/position from `scrollYProgress` so the user *scrubs* the animation.
- Era accent color washes the background and bleeds into the three.js layer.

### 3c. Reinstate the signature "Deep Time Scale"
Bring `DeepTimeScale` back as a **fixed bottom bar** showing position across 7M years, with the gut-punch that 99.9% is prehistory. Wire it to global `scrollYProgress`. This was the vision's most memorable element — don't ship without it.

### 3d. Event reveals
Replace generic fade-up with **directional, scroll-velocity-aware reveals**: cards parallax in from their zigzag side, hero motion auto-plays only while in viewport (IntersectionObserver gate — don't run 500 animations at once).

## 4. Image / asset strategy (replace picsum entirely)

- **Tier 1 — motion:** every event uses its derived motion archetype as the hero. This is the default and removes the need for per-event images.
- **Tier 2 — curated real images** for marquee events only: download the ~300 Wikimedia URLs already in the data into `public/images/events/era-NN/` at build time (write a `scripts/fetch-images.ts` that reads the data, downloads, and rewrites paths to local). No hotlinking, no broken images, fast loads.
- **Delete the picsum fallback** in `EventCard.tsx`'s `CardHero`. Fallback should be the motion archetype, never random stock.
- 3D `ArtifactViewer` + `model3d`: optional Tier 3 for a handful of hero artifacts later — leave the plumbing, don't block on it.

## 5. Performance (mandatory at 500+ events)

- **Virtualize / lazy-mount** event cards per era (IntersectionObserver or `react-virtuoso`); only animate what's near the viewport.
- One **shared rAF loop** (Lenis already provides it) — never 500 independent animation loops.
- Pause off-screen SVG/Canvas animations; cap three.js `dpr` (already `[1,1.5]`), keep it desktop-only.
- Target: smooth 60fps scroll on a mid laptop, Lighthouse perf ≥ 85.

## 6. Theme rules (both themes must hold)

- Centralize tokens: background, parchment/text, per-era accent, card surface — already partly in `globals.css` + `tailwind.config.ts`. Every new motion scene reads colors from CSS variables / the `accent` prop, **never hardcoded hex**.
- Each animation gets a quick dark + light visual check. Glow/blur effects that vanish on light backgrounds need a light-theme variant.

## 7. Content expansion — adding hundreds more events

You want to grow well past 519. Pipeline:
- **Schema is fixed:** `{ date, title, brief, detail (~150w), facts:[3], source }` + optional `image`, `animation`, `connections`. New events must match exactly or `tsc` breaks.
- **Sourcing rule (keep your standard):** every event needs a real citation `Author (Year). Title. Publication.` — no invented dates or sources.
- **Workflow:** add events to the new per-era `events/eraNN.ts` files. Batch by era, keep chronological order, run `tsc --noEmit` after each batch.
- **Balance:** aim for even density per era and good geographic spread (your `KEYWORD_TAGS` already detect Africa/Asia/Europe/Americas/Middle East — use them to audit and fill blind spots, which today skew Western).
- Consider a lightweight **research sub-agent pass per era** to draft candidate events + sources, then a verification pass before merge.

## 8. Phased plan (ship in order, each phase = green build + visible win)

| Phase | Goal | Key files |
|---|---|---|
| **P0** | Refactor data into `events/eraNN.ts`; add Lenis smooth-scroll wrapper; reduced-motion guard | `src/data/*`, `src/app/layout.tsx`, new `SmoothScroll` provider |
| **P1** | Category-based motion coverage — derive archetype for all 519 events, generalize the 12 animations into ~18, kill picsum | `ContextualAnimation.tsx`, `animations/*`, `EventCard.tsx` |
| **P2** | Cinematic era chapter intros (pinned + scroll-scrubbed) + reinstate Deep Time Scale | new `EraChapter.tsx`, `DeepTimeScale.tsx`, `page.tsx` |
| **P3** | Scroll-velocity reveals + viewport-gated animation + virtualization | `EraSection.tsx`, `EventCard.tsx` |
| **P4** | Local image pipeline (download Wikimedia → `public/images`), remove hotlinks | `scripts/fetch-images.ts`, data files |
| **P5** | Theme QA in both modes, performance pass (Lighthouse ≥85), a11y/reduced-motion QA | global |
| **P6** | Content expansion to target count (e.g. 800–1000 events), geographic balance audit | `events/eraNN.ts` |

## 9. Definition of done

- 0 random/stock images anywhere; every event has relevant motion or a curated local image.
- At least one scroll-scrubbed cinematic moment per era; Deep Time Scale visible and accurate.
- Light **and** dark themes both look intentional; reduced-motion path works.
- `tsc --noEmit` clean; production build succeeds; smooth 60fps scroll; Lighthouse perf ≥ 85.
- All original 519 events preserved; search + connections still work.

## 10. Guardrails

- Don't touch event *content/sources* during the visual rebuild — presentation only.
- Keep the public `eras` export shape identical through the data refactor.
- One coherent design language — resolve the dark-vs-light drift by making both first-class, not by half-supporting each.
- Commit per phase. Run `tsc --noEmit` before every commit.

---

## Prompt to run (paste into Claude Code)

> You are working in `the-human-thread`, a Next.js 14 + TS + Tailwind + Framer Motion timeline of 519 historical events across 13 eras. Read `docs/session-4-BUILD-PROMPT.md` for full context. Goal: a cinematic, scroll-driven motion rebuild (reference: theyearofgreta.com) that keeps the light/dark toggle and preserves all event content.
>
> Work phase by phase from section 8, lowest phase first. For each phase: implement, run `tsc --noEmit`, fix any errors, then summarize what changed and the visible result before moving on. Start with **P0** (refactor `src/data` into one `events/eraNN.ts` per era with `eras.ts` assembling them and an identical public `eras` export; add a Lenis smooth-scroll provider in `layout.tsx`; wire reduced-motion via the existing `useReducedMotion` hook). Do not change any event text or sources. Do not proceed to the next phase until the build is green.
