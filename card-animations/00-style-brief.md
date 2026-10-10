# The Human Thread — Card Animation Style Brief

This is the single source of truth for the 130 card micro-animations (10 cards × 13 eras). Every per-card prompt in `era-01.md … era-13.md` is written through the filters defined here. Read this first.

## The format we're building

Each finalized event card gets a small, hand-crafted **SVG micro-animation** that visually represents the event — a walking figure for bipedalism, flickering flames for the discovery of fire, a slowly rotating cranium for a skull fossil. These are built with **plain SVG + CSS animation** (no extra runtime library needed; the project already runs Framer Motion for orchestration). Where a card is better served by an exported **Lottie JSON**, the per-card prompt is written so it can be pasted directly into LottieFiles / vizGPT to generate that file.

Animations are **decorative, not load-bearing** — the card is fully readable with motion paused. They animate on expand and pause/idle when collapsed.

## The four locked decisions (the "animation brand")

1. **Figurative / iconic.** Each animation shows a recognizable, simplified subject drawn from the event itself. We are not doing pure abstraction. A viewer should glance at the motion and think "oh — that's the thing." When an event has no obvious icon, choose the most concrete physical object or gesture associated with it rather than retreating to geometry.
2. **Minimal / line-art.** Few elements. Thin, confident strokes (1.5–2px at base scale). One accent color plus its tints; no full-color illustration, no photographic detail, no busy scenes. Think single-weight icon that breathes, not a diorama. This keeps every animation fast to build, legible at small card size, and consistent with the project's typographic, image-free design.
3. **Slow & weighty.** Deliberate, geological-time pacing. Long loop durations (typically **4–8s**), generous easing (`ease-in-out`, custom cubic-beziers), no snappy or bouncy motion. Even "fast" subjects (a rocket, a battle) move with restraint and gravity. The motion should feel like deep time — patient, inevitable, never frantic.
4. **Diversity-first selection.** Within each era the 10 cards are chosen to maximize variety of animation subject/archetype while still favoring significant events. We avoid four near-identical "war" cards or three "writing" cards in one era. Spread across the era's archetypes; let each animation feel distinct.

## Color & theming rules (inherited from the project)

- Every animation derives its palette from the **era accent color** via the existing `color.ts` helper — never hard-coded solid white or black.
- Colors are expressed as `hsla()` off the accent so opacity layering works.
- **Must read on both themes:** dark `#06060b` and light `#F5F1ED`. Practical rule: fills around mid-lightness (~50–60%) read on the light bg; raise stroke lightness for thin lines so they survive the dark bg. Every per-card prompt assumes this.
- Background of the animation is transparent — the card surface shows through.

## Motion grammar (shared vocabulary)

- **Reveal:** elements draw on via `stroke-dashoffset` (line-draw), never hard pop-in.
- **Loop:** one slow primary cycle; secondary elements drift on offset timing so the loop never looks mechanical.
- **Settle:** particle/scatter motions decelerate to rest rather than cutting.
- **Respect `prefers-reduced-motion`:** animation freezes on a composed "hero" frame (the project already has a `useReducedMotion` hook).
- **Performance:** animate `transform` and `opacity` only; `stroke-dashoffset` is acceptable. No layout-thrashing properties.

## Archetype system (what already exists)

The codebase routes every event to one of 25 motion archetypes (`AnimationType` in `src/data/types.ts`): `fire, wheel, cuneiform, forge, medical, printing-press, compass, telescope, dna, flight, atom, circuit, rocket, stone-tools, migration, agriculture, architecture, trade, war, industry, network, ai, enlightenment, gears, eruption`.

For each selected card the brief states one of:
- **USE `<archetype>`** — an existing archetype reads accurately; the prompt refines its figurative treatment for this card.
- **BESPOKE `<new-name>`** — no existing archetype reads the event's meaning; the prompt fully specifies a new one. Use sparingly (the project caps bespoke archetypes; prefer reuse).

## Per-card entry format

Every card in the era files follows this structure:

> ### N. "Event Title" — *date*
> **Archetype:** USE `x` / BESPOKE `x` · **Why this card (diversity):** one line on what subject/archetype slot it fills in the era's set of 10.
> **Icon:** the single recognizable subject the animation depicts.
> **Motion:** what moves, how, and the loop — written for slow & weighty pacing.
> **SVG/CSS primitives:** the concrete shapes/techniques to build it.
> **Palette:** how it uses the era accent across light/dark.
> **On expand / collapse:** behavior tied to card state.
> **Generation prompt:** a ready-to-paste one-paragraph prompt for LottieFiles/vizGPT.

## Wiring note (for later, once files exist)

Lottie files drop into the Next.js app via `lottie-react` (`npm i lottie-react`; ~3 lines per card to render). Pure SVG+CSS animations can live as small React components alongside the existing ones in `src/components/animations/`. Animations play on card expand, pause on collapse, and sync with the existing Framer Motion `AnimatePresence` on `EventCard`.
