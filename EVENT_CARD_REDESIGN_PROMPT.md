# The Human Thread — Event Card Redesign

## Claude Code Implementation Prompt

**How to use this file:** Feed this entire markdown document to Claude Code. It contains the design intent, the state model, the visual system, and the phase-by-phase work to elevate the event cards from flat, low-contrast panels into the emotional centerpiece of the timeline. The tether system connects cards to the spine; **this prompt makes the cards themselves worth connecting to.**

---

## 0. Before You Code — Read These Design Skills (File Paths)

You do NOT have a built-in skill system. Read these files from disk at the given absolute paths before implementing. Use `@` file mentions in Claude Code to ingest them.

**Critical (read all four before coding):**
```
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/references/theming-dark-mode.md
/Users/abiskaracharya/.hermes/skills/wondelai/microinteractions/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/references/animation-patterns.md
```

**Supplementary (read as needed per phase):**
```
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/references/animation-microinteractions.md
/Users/abiskaracharya/.hermes/skills/wondelai/design-everyday-things/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/ux-heuristics/SKILL.md
/Users/abiskaracharya/.hermes/skills/engineering-lifecycle/performance-optimization/SKILL.md
```

**Why these four are critical:** refactoring-ui governs elevation, contrast, spacing, and the depth cues the current cards lack; theming-dark-mode is the single most relevant reference because the current cards fail specifically at dark-theme legibility; microinteractions defines the hover/expand/collapse feedback; animation-patterns defines the easing vocabulary that must match the rest of the project.

---

## 1. Project Context

**The Human Thread** is an immersive 7-million-year interactive timeline across 13 eras. Already built and running (Next.js 14 + TypeScript + Tailwind + Framer Motion + Lenis). The **Hero is final — do not modify it.** The **tether/connection system is being built in parallel — do not modify it.** This prompt is scoped to the **event cards only.**

**Project path:** `/Users/abiskaracharya/Projects/the-human-thread/`

**Relevant components:**
```
src/components/
  EventCard.tsx     — ← PRIMARY TARGET. Collapsed → expanded card.
  HelixCard.tsx     — 3D orbit wrapper. Touch ONLY where it affects card legibility at rest.
  EraSection.tsx    — Grid host. Touch only for spacing/rhythm between cards.
```

**Design system (from CLAUDE.md — obey exactly):**
- Background `#06060b` · Text `#e8e4dd` · Per-era accent colors (warm → cool across eras)
- Fonts: **Playfair Display** (headings, italic titles), **DM Sans** (body), **JetBrains Mono** (dates/stats/tags)
- NO generic fonts, NO purple gradients, NO white backgrounds, NO images
- CSS variables in `globals.css` are RGB triples — **do not rename or restructure root variables**

---

## 2. The Problem (Diagnosis)

The current cards read as flat, muddy dark panels. Specific failures, grounded in the dark-mode and refactoring-ui skills:

1. **No elevation.** Card surface, border, and page background sit within a few percent of each other in luminance. A card at rest is nearly invisible against `#06060b`. Dark UI needs *lighter* surfaces to signal elevation, not borders alone.
2. **Flat hierarchy.** Date, title, and brief compete at similar weight. The eye has no entry point. Title should dominate; date should be a quiet mono tag; brief should be clearly subordinate.
3. **Weak affordance.** "READ MORE" is a faint label with no obvious interactivity. Nothing signals the card expands.
4. **Under-used accent.** Each era has an accent color that barely appears on the card. The accent is the card's identity — it should tint the surface, mark the active state, and key the facts.
5. **Abrupt state change.** Collapsed → expanded likely pops rather than unfolds. The detail, facts, and source should reveal with intent.
6. **Tags/facts undersold.** The "facts that surprise and delight" (per Content Standards) are buried in small type with no visual reward.

---

## 3. The Target — A Two-State Card That Earns Attention

### 3.1 Collapsed State (at rest)

A collapsed card is a **calm, legible invitation.** Reading order, top to bottom:

- **Date** — JetBrains Mono, small, uppercase, `letter-spacing: 0.08em`, at ~55% text opacity. A quiet coordinate, not a headline.
- **Tags** (if present) — mono micro-pills, accent-tinted border at low opacity, sitting on the same line as or just under the date.
- **Title** — Playfair Display, italic, the clear focal point. Largest type on the card. Full text opacity.
- **Brief** (one-liner) — DM Sans, ~70% opacity, generous line-height, max ~2 lines.
- **Expand affordance** — a clear, discoverable control (see §5.3), not a whisper.

**Surface spec (dark elevation — the biggest fix):**
```css
/* Collapsed, at rest */
background: linear-gradient(
  160deg,
  rgb(var(--surface-raised) / 0.55),
  rgb(var(--surface-raised) / 0.30)
);
border: 1px solid ${accent}1F;              /* ~12% accent */
border-radius: 14px;
box-shadow:
  0 1px 0 rgb(255 255 255 / 0.03) inset,    /* top inner highlight = "lit from above" */
  0 8px 30px rgb(0 0 0 / 0.45);             /* ambient depth */
```
Introduce a `--surface-raised` derived from the era accent mixed toward `#12121a` at ~6–8% — a surface that is *demonstrably lighter than the page* and *faintly warmed by the era color*. Do NOT invent a new global variable structure; add ONE derived surface value using the existing RGB-triple convention.

### 3.2 Expanded State

Only one card open at a time (existing behavior — preserve it). When open:

- The card **lifts** (stronger shadow, accent border to ~35%, surface brightens a few %).
- The **detail paragraph** (150 words) fades/rises in with a soft stagger.
- The **3 facts** render as accent-keyed rows — each with a small accent marker (a tick, dot, or short accent rule), mono or DM Sans, clearly rewarding to scan.
- The **source citation** sits at the bottom in JetBrains Mono at ~45% opacity, visually demoted but legible — it signals rigor without shouting.
- A clear **collapse control** replaces the expand one.

---

## 4. Motion & Choreography

Match the project's existing easing vocabulary. **Banned:** `ease`, `ease-in`, `ease-out`, `linear`.

| Purpose | Curve | Duration |
|---|---|---|
| Expand (height/opacity) | `cubic-bezier(0.16, 1, 0.3, 1)` expo-out | 480ms |
| Collapse | `cubic-bezier(0.7, 0, 0.84, 0)` expo-in | 360ms |
| Hover lift / glow | `cubic-bezier(0.25, 1, 0.5, 1)` quart-out | 320ms |
| Content stagger (detail → facts → source) | expo-out | 60ms step, starting +120ms after height settles |

**Expand mechanics:** animate `height: auto` via Framer Motion `layout` or an `AnimatePresence` height/opacity pair — do NOT animate `max-height` with a magic number (it makes easing lie). Content inside fades+rises `y: 8 → 0` with the stagger above so the card *unfolds* rather than *pops*.

**Facts stagger variant:**
```ts
const factVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.12 + i * 0.06 },
  }),
};
```

---

## 5. Microinteractions (Triple-Layer Feedback)

Per the microinteractions skill, every meaningful interaction responds at more than one layer so it reads as *one* cohesive response.

### 5.1 Hover (collapsed card)
- **Surface:** brightens ~4%, border accent `12% → 22%`.
- **Lift:** `translateY(-2px)` + shadow deepens (quart-out, 320ms).
- **Accent edge:** a 2px accent rule on the left (or a top hairline) fades in at ~50% — a physical "this is alive" cue.
- Respect the parent HelixCard transform: apply hover transforms to an **inner** wrapper so you never fight the orbit's `transform` on the outer element.

### 5.2 Tag pills
- Rest: mono, accent border `~15%`, transparent fill, text at ~65%.
- Hover: fill to `accent/10`, text to full — 200ms quart-out. (No navigation; purely tactile.)

### 5.3 Expand / collapse control
- Discoverable: a labeled affordance ("READ MORE" is fine) paired with a **rotating chevron/plus** that animates 0°→180° (or +→×) on toggle.
- The whole card header is the click target (bigger hit area, per Fitts/ux-heuristics) — but keep an obvious visual control so it doesn't feel like a mystery-meat click.
- On press: subtle `scale(0.99)` tap feedback, springing back.

### 5.4 Focus & keyboard
- Card toggle is a real `<button>` (or `role="button"` with `tabIndex=0`, Enter/Space handlers).
- Visible focus ring in the era accent (`box-shadow: 0 0 0 2px ${accent}66`), never the browser default.

---

## 6. Accent-as-Identity System

The era accent is the card's fingerprint. Apply it deliberately, not decoratively:

| Element | Accent usage |
|---|---|
| Border (rest → active) | `12% → 35%` opacity |
| Fact markers | Full accent, the only saturated color in the expanded body |
| Date/tag mono text | Accent at ~60% (or text color — pick one convention and hold it) |
| Focus ring | Accent at ~40% |
| Hover left-edge rule | Accent at ~50% |
| Surface tint | Accent mixed into `--surface-raised` at ~6% |

Everything else stays in the `#e8e4dd` text ramp. The discipline (one saturated color per card, keyed to the era) is what makes it feel designed rather than colorful.

---

## 7. Reduced Motion & Responsive

**`prefers-reduced-motion: reduce`** (use existing `src/hooks/useReducedMotion.ts`):
- Expand/collapse becomes an instant opacity crossfade, no height animation, no stagger.
- No hover lift, no chevron spin. Static accent border shift only.

**Responsive:**
- `< 768px`: single column, cards full-width, larger tap targets, reduced shadow blur. Title steps down one size.
- `768–1024px`: full card system, hover lifts disabled (touch), tap = expand.
- `> 1024px`: full spec.

---

## 8. Constraints — What NOT to Touch

- `src/components/Hero.tsx` — final.
- The tether/connection system (`ProgressThread.tsx`, `EventTether.tsx`, `LateralTether.tsx`, `useTetherAnimation.ts`) — **owned by the parallel workstream; do not edit.** Your card must keep a **stable rest-slot geometry** so tethers still anchor correctly (don't change the card's layout width or its centered rest position).
- Event data files (`src/data/events/era*.ts`) — content unchanged.
- `globals.css` root variables — do not rename or restructure. You MAY add ONE derived `--surface-raised` value using the existing RGB-triple convention.
- `HelixCard.tsx` orbit math — leave the transform logic alone; only ensure your card's hover/press transforms live on an **inner** element so they compose with the orbit.

---

## 9. Implementation Sequence

**Phase 1 — Surface & elevation (the core fix).** Add `--surface-raised`; rebuild the collapsed card surface (gradient, inner top highlight, ambient shadow, accent border). Verify a card at rest is clearly readable against `#06060b`. *~1.5h*

**Phase 2 — Typography & hierarchy.** Re-rank date/tag/title/brief per §3.1. Playfair italic title as focal point, mono date demoted, brief subordinated. *~1h*

**Phase 3 — Expand choreography.** Replace any max-height animation with true height/`layout` animation; add detail→facts→source stagger; build the accent-keyed fact rows and demoted source citation. *~2h*

**Phase 4 — Microinteractions.** Hover triple-layer, tag pills, animated expand control, tap feedback, keyboard + focus ring. *~2h*

**Phase 5 — Polish & fallbacks.** Reduced-motion path, responsive tiers, accent audit (one saturated color per card), and a pass to confirm the card's rest geometry is unchanged for the tether system. *~1.5h*

---

## 10. Verification Checklist

Before declaring done:

- ☐ A collapsed card at rest is **obviously legible** against `#06060b` (elevation reads without relying on the border alone)
- ☐ Clear hierarchy: Playfair italic title dominates; date is a quiet mono tag; brief is subordinate
- ☐ Expand/collapse animates real height (no magic `max-height` numbers) with the specified expo curves
- ☐ Detail → facts → source reveal with the 60ms stagger; facts have accent markers
- ☐ Hover responds at ≥2 layers (surface + lift/edge); tap has press feedback
- ☐ One saturated color per card, keyed to the era accent; everything else in the text ramp
- ☐ Keyboard-operable toggle with a visible accent focus ring
- ☐ `prefers-reduced-motion` → instant crossfade, no lifts/spins
- ☐ Only one card open at a time (preserved)
- ☐ Card **rest geometry unchanged** — tethers still anchor to the same point
- ☐ Hero untouched; tether files untouched; event data untouched; `globals.css` root vars unchanged (one derived surface value added at most)
- ☐ `npm run build` and `npx tsc --noEmit` clean; `next lint` clean
- ☐ Per-frame cost sane (transform/opacity only for hover; height animation confined to the one open card)
