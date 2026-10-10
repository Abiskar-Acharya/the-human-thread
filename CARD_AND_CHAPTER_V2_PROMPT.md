# The Human Thread — Cards V2 + Era Chapter Architecture

## Claude Code Implementation Prompt

**How to use this file:** Feed this entire document to Claude Code. It supersedes the reading/interaction parts of the previous card redesign. It covers four things: (1) push the era sidebar further left, (2) kill the blur and glare on cards, (3) replace in-place expand with a **focus reading mode**, and (4) give each Era Chapter opener an **era-specific architectural motif**. Read the skills in §0 first.

---

## 0. Before You Code — Read These Design Skills (File Paths)

Use `@` file mentions to ingest these before implementing.

**Critical:**
```
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/references/theming-dark-mode.md
/Users/abiskaracharya/.hermes/skills/wondelai/microinteractions/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/references/animation-patterns.md
```

**Supplementary (per phase):**
```
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/references/layout-systems.md
/Users/abiskaracharya/.hermes/skills/engineering-lifecycle/performance-optimization/SKILL.md
/Users/abiskaracharya/.hermes/skills/creative/p5js/references/visual-effects.md   ← for the chapter architecture motifs
/Users/abiskaracharya/.hermes/skills/wondelai/ux-heuristics/SKILL.md
```

---

## 1. Context & Constraints (read before touching anything)

**Project:** `/Users/abiskaracharya/Projects/the-human-thread/` — Next.js 14 + TS + Tailwind + Framer Motion + Lenis. 13-era scroll timeline. Dark `#06060b`, per-era accents, Playfair / DM Sans / JetBrains Mono. NO images (line art / SVG only). NO purple gradients, NO white backgrounds.

**Do NOT touch:**
- `Hero.tsx` — final.
- The tether/connection system (`ProgressThread.tsx`, `EventTether.tsx`, `LateralTether.tsx`, `useTetherAnimation.ts`). **Tethers anchor to the spine at ~36px from the left edge and to the card's rest-slot center.** Any layout change you make must preserve those two anchor points, or note precisely what shifted so the tether owner can re-sync.
- Event data files (`src/data/events/era*.ts`).
- `globals.css` root variable *structure* (you may add new derived values using the existing RGB-triple convention).

---

## 2. The Diagnosis (why the cards feel wrong)

The user reports: cards look **blurry**, there's a **glare** on hover/click, and reading a card by expanding it in place feels awkward ("it goes a bit to the side"). Root causes, in priority order:

1. **Blur is the 3D transform, not the glow.** `HelixCard` applies live `rotateY` (±38°) and `translateZ` to the card wrapper. Any text rendered on a layer with a non-zero 3D transform — or a lingering `will-change: transform` / `transform: translateZ(0)` — is GPU-rasterized at an angle and rendered soft. **This is the #1 fix.** At the reading/rest position the card must be perfectly flat: `rotateY(0)`, `translateZ(0)`, on the integer pixel grid, with `will-change` cleared and `backface-visibility: hidden` + `transform-style: flat` on the text layer.
2. **The glare is an over-strong highlight.** The inset top highlight + accent glow + any radial hover sheen stack into a washed hotspot. Reduce to a single restrained rim light; drop any `backdrop-filter: blur()` on the card surface (it softens everything behind and reads as haze).
3. **In-place expand is the wrong interaction.** Expanding pushes siblings and drifts the card off-axis. Replace with a deliberate **focus reading mode** (§4).

---

## 3. Phase A — Push the Era Sidebar Further Left

The left column (period badge · Playfair title · tagline · narrative · 3 stats) currently sits too far inboard. Move it toward the viewport edge for a more editorial, anchored feel.

- In `EraSection.tsx`, reduce the sidebar column's left padding/offset so its content aligns closer to the left margin (target: left edge of the text block at ~`clamp(24px, 6vw, 96px)` from the viewport edge, tightening on wide screens).
- **Guard the spine:** the ProgressThread spine lives at ~36px. The sidebar text must not collide with or sit under the spine — keep a minimum ~28px gutter between the spine and the first glyph. If the accent narrative currently overlaps the spine, that gutter is the constraint that wins.
- Keep the sidebar `sticky` behavior intact.
- Re-verify tether anchor: pushing the sidebar left must NOT move the **event card column** rest-slot (that's the tether target). Only the left text column moves. Confirm the card column center is byte-unchanged.
- Responsive: on `< 1024px` the sidebar stacks above events as today — the leftward push applies to `≥ 1024px` only.

---

## 4. Phase B — Focus Reading Mode (replace in-place expand)

Clicking a card should promote it into a calm, centered reading surface, not reflow the grid.

**Interaction model:**
- On click, the chosen card **animates from its slot to a focus position** — a centered (or right-biased) reading panel, max-width ~`620px`, comfortably padded — using a Framer Motion **`layoutId`** shared-element transition so the same card element travels (no cross-fade/pop).
- The rest of the timeline gets a **scrim**: background dims to `rgb(0 0 0 / 0.62)` and receives a *light* blur (`backdrop-filter: blur(6px)` on the SCRIM layer, never on the card) so the reading card is the only sharp thing on screen.
- Inside focus mode: full detail (150 words), accent-marked facts, quiet mono source. Generous measure (~66ch), line-height ~1.6.
- **Dismiss:** click scrim, press `Esc`, or a clear close control. Card animates back to its exact slot via the same `layoutId`.
- **Only one card in focus at a time.** Scroll-lock the body while focus is open (restore Lenis on close).
- **Accessibility:** focus-trap inside the panel, `role="dialog"` + `aria-modal`, return DOM focus to the originating card on close, visible accent focus ring.

**Motion:**
| Purpose | Curve | Duration |
|---|---|---|
| Card → focus (layout) | `cubic-bezier(0.16, 1, 0.3, 1)` expo-out | 520ms |
| Focus → slot | `cubic-bezier(0.7, 0, 0.84, 0)` expo-in | 400ms |
| Scrim fade | `cubic-bezier(0.25, 1, 0.5, 1)` quart-out | 320ms |
| Inner content stagger | expo-out | 60ms step, +140ms after travel |

**Reduced motion:** no travel animation — scrim + card crossfade in place, instant. Reuse `src/hooks/useReducedMotion.ts`.

---

## 5. Phase C — Kill Blur & Glare (quality pass)

- **Flatten at rest:** ensure the card's text layer carries no residual 3D transform. In `HelixCard`, drive the orbit transform on an OUTER wrapper and keep an INNER content layer that returns to exactly `rotateY(0) translateZ(0)` at rest; clear `will-change` when not animating; add `backface-visibility: hidden`. Snap the card's rest translate to whole pixels (`Math.round`) to avoid subpixel text smear.
- **Remove haze:** delete any `backdrop-filter: blur()` on the card surface itself. If a frosted look is wanted, it belongs on the focus-mode scrim only (§4).
- **Tame the glow:** collapse the stacked inset-highlight + accent glow into one restrained rim: `box-shadow: 0 0 0 1px ${accent}1F, 0 10px 34px rgb(0 0 0 / 0.45)` plus a single subtle top inner highlight at ≤ `0.04` alpha. No radial hover sheen.
- **Hover, refined:** lift `translateY(-2px)`, border `12% → 20%`, left accent rule fade-in — no brightness flash, no sheen sweep. It should feel like the card *rises*, not *flares*.
- Verify crispness with a screenshot at 1× and 2× DPR: title glyph edges must be sharp at rest.

---

## 6. Phase D — Era Chapter Architectural Motifs

Each `EraChapter` opener (the full-screen "CHAPTER 0X · title · tagline · stats" moment) currently sits on empty space. Give each era a **signature architectural line-motif** that renders behind/around the title — an atmospheric SVG silhouette evoking that era's built or lived environment.

**Rules:**
- **Line art / SVG only** — no raster images (respects the project's no-images rule). Thin strokes in the era accent at low opacity (~8–16%), sitting behind the title as ambience, never competing with the type.
- One motif per era, keyed by era id. Examples of the *visual idea* per era (interpret loosely, keep them abstract/elegant, not literal clip-art):
  - Deep Origins → rift-valley strata / horizon lines
  - Neanderthals & Early Humans → cave-mouth arc + simple shelter frame
  - Hunter-Gatherers → constellation + campfire geometry
  - Agricultural Revolution → field grid / early granary silhouette
  - Ancient Civilizations → ziggurat / pylon step forms
  - Classical World → colonnade of columns + pediment
  - Medieval Era → cathedral arches / castle crenellations
  - (…continue the pattern for the remaining eras)
- **Motion:** strokes draw in on chapter entry via `pathLength` 0→1 (staggered), expo-out ~900ms, then hold with a very slow parallax drift tied to `scrollYProgress`. Draw-in only once per entry.
- **Performance:** these are static SVG paths animated via `pathLength`/`transform` only — no per-frame `d` recalculation. Keep total path count per chapter modest (< ~30 segments). Lazy-render: only the in-view chapter's motif is mounted.
- **Structure:** create `src/components/chapter/EraArchitecture.tsx` that takes `{ eraId, accent, scrollYProgress }` and returns the right motif (a map of `eraId → motif component` or a data-driven path set). Wire it into `EraChapter.tsx` behind the title, above the background but below the text.
- **Reduced motion:** render the final drawn state statically, no draw-in, no parallax.
- **Responsive:** scale the motif with the viewport; on `< 768px` reduce to the simplest 3–5 strokes so it stays atmospheric, not busy.

---

## 7. Implementation Sequence

1. **Phase C (blur/glare)** first — it's the root-cause quality fix and unblocks honest visual review. *~2h*
2. **Phase A (sidebar left)** — small, isolated layout change; verify tether anchors after. *~1h*
3. **Phase B (focus reading mode)** — the biggest interaction change; build the `layoutId` shared-element panel + scrim + a11y. *~3–4h*
4. **Phase D (chapter architecture)** — new `EraArchitecture` component + per-era motifs. Start with 3 eras (Early Humans, Classical, Medieval) as proof, then fill the rest. *~3–4h*

---

## 8. Verification Checklist

- ☐ Card title glyphs are **sharp at rest** at 1× and 2× DPR (no 3D-transform smear; `will-change` cleared; pixel-snapped)
- ☐ No `backdrop-filter: blur()` on any card surface; glow reduced to a single restrained rim (no radial sheen)
- ☐ Hover reads as a *rise*, not a *flare*
- ☐ Era sidebar text pushed left to `clamp(24px, 6vw, 96px)`, with a ≥28px gutter from the spine; sidebar still sticky
- ☐ **Event card column rest-slot unchanged** — tethers still anchor correctly (or the shift is documented for the tether owner)
- ☐ Click → card travels to focus mode via `layoutId` (no pop); scrim dims + blurs the background, card stays sharp
- ☐ Focus mode: Esc / scrim-click / close button all dismiss; body scroll-locked then Lenis restored; focus-trapped, `aria-modal`, focus returns to origin card
- ☐ Only one card in focus at a time
- ☐ Each Era Chapter renders its architectural motif in line-art SVG, accent-colored, low opacity, drawing in once on entry with slow parallax hold
- ☐ Motifs: only the in-view chapter's motif is mounted; < ~30 path segments each; no per-frame `d` recalculation
- ☐ `prefers-reduced-motion`: focus mode crossfades in place; motifs render static; no draw-in/parallax; no hover lift
- ☐ Mobile: sidebar push disabled < 1024px; motif simplified < 768px; focus panel full-width with padding
- ☐ Hero, tether files, and event data untouched
- ☐ `npm run build`, `npx tsc --noEmit`, `next lint` all clean
```
