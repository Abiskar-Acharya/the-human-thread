# The Human Thread — Timeline Connection Architecture

## Claude Code Implementation Prompt

> **How to use this file:** Feed this entire markdown document as your prompt to Claude Code. It contains the full design system, technical architecture, implementation roadmap, and references to design skills on disk that Claude Code should read for deeper context before writing code.

---

## 0. Before You Code — Read These Design Skills (File Paths)

Claude Code, you do NOT have Hermes Agent's built-in skill system. You must read these files from disk at the given absolute paths before starting to implement. Each one contains design principles directly relevant to this work.

### Absolute skill paths to read:

**Critical (read all three before coding):**

```
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/references/animation-patterns.md
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/microinteractions/SKILL.md
```

**Supplementary (read as needed):**

```
/Users/abiskaracharya/.hermes/skills/wondelai/design-everyday-things/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/ux-heuristics/SKILL.md
/Users/abiskaracharya/.hermes/skills/engineering-lifecycle/performance-optimization/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/top-design/references/layout-systems.md
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/references/animation-microinteractions.md
/Users/abiskaracharya/.hermes/skills/engineering-lifecycle/frontend-ui-engineering/SKILL.md
/Users/abiskaracharya/.hermes/skills/wondelai/refactoring-ui/references/theming-dark-mode.md
/Users/abiskaracharya/.hermes/skills/creative/p5js/references/visual-effects.md
```

Use `@` file mentions in Claude Code to ingest these. Each skill's `SKILL.md` is the main document; `references/` contains deeper patterns.

---

## 1. Project Context

### What This Is

**The Human Thread** is an immersive interactive timeline covering 7 million years of human history across 13 eras. Already built and running (Next.js 14 + TypeScript + Tailwind CSS + Framer Motion + Lenis). The Hero section (landing phase) is **final and approved** — do not modify it.

### Current Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 14.2.35 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.4.1 |
| Animation | Framer Motion | 12.34.0 |
| Smooth Scroll | Lenis | 1.3.23 |
| 3D | Three.js + @react-three/fiber | 0.170 / 8.18 |
| Lottie | lottie-react | 2.4.1 |
| Fonts | Playfair Display, DM Sans, JetBrains Mono | Google Fonts |

### Project Path

```
/Users/abiskaracharya/Projects/the-human-thread/
```

### Current CSS Architecture

All styles are in Tailwind + CSS custom properties in `src/app/globals.css`. The project uses `darkMode: "class"` — `.dark` class on `<html>` toggles between light/dark themes. Default is dark (`#06060b` background). CSS variables are decomposed as RGB triples for Tailwind alpha-value support.

### Current Component Architecture (Do NOT Change These Structures)

```
src/app/page.tsx          — Main page, composes all sections
src/components/
  Hero.tsx                — ✅ FINAL. Do not touch.
  EraNav.tsx              — Sticky horizontal nav, scroll-aware
  EraChapter.tsx          — Cinematic 170vh chapter opener per era
  EraSection.tsx          — 3-column zigzag grid: sidebar | events | spacer
  EventCard.tsx           — Collapsed → expanded card with facts/source
  HelixCard.tsx           — 3D double-helix orbit wrapper around EventCard
  ProgressThread.tsx      — Fixed left spine with double-helix SVG
  DeepTimeScale.tsx       — Fixed bar showing 7M year compression
  BackToTop.tsx           — Floating scroll-to-top button
  ThemeToggle.tsx         — Dark/light switch
  SmoothScroll.tsx        — Lenis wrapper
  animations/             — Per-era contextual animations (13 files)
  three/                  — Three.js components (TimelineCanvas, ArtifactViewer)
```

---

## 2. What We're Building — The Three-Tether Connection System

### The Core Thesis

The connection between an event card and its timeline position is the single most visible design element in this project. It is NOT infrastructure — it is interface. Every connection line must:

1. **Originate from the spine** (the ProgressThread)
2. **Terminate at the event card**
3. **Change its stroke, opacity, and curvature** as a function of scroll position, event state, and era accent
4. **Feel physical** — like a spring, not a static SVG

A connection is not a path element drawn once. It is a **living, physics-driven tether** with 6 states.

### The Three Tether Levels

#### Level 1: Spine-to-Era (Macro Tether) — Enhance ProgressThread

**What exists:** The ProgressThread already has a beautiful double-helix SVG with `pathLength` driven by `scrollYProgress`, accent color shift via IntersectionObserver, and a glowing progress dot.

**What to add:** Era node "stations" along the spine.

Each station:
- Is a circular node at the proportional scroll position of each era boundary
- Pulses at the era's accent color with a 2.4s breathing animation
- Emits a brief particle burst when scrolled past (use existing `ParticleBurst` from `src/components/three/ParticleBurst.tsx`)
- Scales from 0.6→1.2→0.6 as you pass through it

```typescript
// Framer Motion hook pattern for each era node
const eraNodeScale = useTransform(
  scrollYProgress,
  [eraEntry - 0.02, eraEntry, eraEntry + 0.02],
  [0.6, 1.2, 0.6]
);
const eraNodeOpacity = useTransform(
  scrollYProgress,
  [eraEntry - 0.05, eraEntry, eraEntry + 0.15, eraEntry + 0.20],
  [0, 0.9, 0.9, 0]
);
```

**Visual spec:** 6px diameter. `boxShadow: 0 0 12px ${accent}60, 0 0 4px ${accent}40` (same formula already used in ProgressThread glow dot). Subtle ring with `strokeWidth: 0.5` orbits the active node.

**File to modify:** `src/components/ProgressThread.tsx`

#### Level 2: Era-Spine-to-Event-Card (Micro Tether) — NEW Component

**This is the biggest gap.** Events in the HelixCard orbit have no visible tie-back to the timeline spine.

**Create:** `src/components/EventTether.tsx`

Each event card gets a quadratic Bézier `<path>` from the central spine X to the card's current centre position, computed reactively.

**Core data flow:**

```typescript
interface EventTetherProps {
  cardRef: RefObject<HTMLDivElement>;
  spineX: number;                    // Fixed, ~280px (left column edge)
  scrollProgress: MotionValue<number>;
  scrollVelocity: MotionValue<number>;
  accent: string;
  cardIndex: number;
  isExpanded: boolean;
  isHovered: boolean;
  inView: boolean;
}
```

**The 6-State Tether Machine:**

| State | Stroke Width | Opacity | Curve Shape | Situation |
|-------|-------------|---------|-------------|-----------|
| `dormant` | 0px | 0 | — | Card not in viewport |
| `casting` | 0→0.5px | 0→0.15 | pathLength 0→1, 800ms expo-out | Card entering viewport |
| `connected` | 0.5px | 0.15 | Loose curve, ~60° from spine | Card in viewport, at rest |
| `tensioning` | 0.5→0.8px | 0.15→0.25 | Control point drifts 20px in scroll direction | Scroll velocity > 800px/s |
| `highlighted` | 1.2px | 0.45 | Tight curve, ~15° from spine | Card expanded or hovered |
| `retracting` | →0px | →0 | pathLength 1→0, 500ms expo-in | Card leaving viewport |

**The tether path formula:**

```typescript
function computeTetherPath(
  spineX: number,
  cardX: number,
  cardCenterY: number,
  controlOffset: MotionValue<number>
): string {
  // Quadratic bezier
  const cpX = spineX + 60 + controlOffset.get();
  const cpY = cardCenterY - 10;
  return `M ${spineX} ${cardCenterY} Q ${cpX} ${cpY} ${cardX} ${cardCenterY}`;
}
```

The control point offset is driven by scroll velocity (Framer Motion's `useVelocity`) — when scrolling fast, the tether leans in the scroll direction creating a "fishing line" drag feel.

**Physics parameters:**
```typescript
// Spring that drives the control point back to rest
const smoothVelocity = useSpring(scrollVelocity, {
  stiffness: 280,  // Matches EraChapter spring
  damping: 50,
  mass: 0.4,
});
const controlPointOffset = useTransform(
  smoothVelocity,
  [-2500, 0, 2500],
  [-40, 0, 40]
);
```

**Easing rules (banned defaults):**
- DO NOT use `ease`, `ease-in`, `ease-out`, `linear` — these are banned
- Casting: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) — 800ms
- Retracting: `cubic-bezier(0.7, 0, 0.84, 0)` (expo-in) — 500ms
- Glow: `cubic-bezier(0.25, 1, 0.5, 1)` (quart-out) — 400ms
- State machine transitions: `transition: d 0.15s cubic-bezier(0.16, 1, 0.3, 1)`

#### Level 3: Event-to-Event (Lateral Tether) — NEW Component

**Create:** `src/components/LateralTether.tsx`

Optional dashed arcs between semantically related events. Activated only when two events share a tag from the existing `KEYWORD_TAGS` system in `EventCard.tsx`.

```typescript
// Trigger conditions (from existing tag system)
const TAG_TETHER_PAIRS = [
  ['TECHNOLOGY', 'SCIENCE'],
  ['TRADE', 'EXPLORATION'],
  ['CONFLICT', 'RELIGION'],
  ['LANGUAGE', 'CULTURE'],
];
```

**Visual spec:** Dashed arc, `strokeDasharray="2 6"`, 0.3 opacity, accent color of the younger era. Only visible when BOTH events are in viewport simultaneously. Fades in/out with 600ms transition via IntersectionObserver.

**Lateral path formula:**
```typescript
// Bi-directional arc between two event card centers
function computeLateralPath(
  card1Center: { x: number; y: number },
  card2Center: { x: number; y: number }
): string {
  const midY = (card1Center.y + card2Center.y) / 2;
  const arcHeight = Math.abs(card1Center.y - card2Center.y) * 0.3;
  // Control point bows outward to create readable separation
  return `M ${card1Center.x} ${card1Center.y} 
          Q ${card1Center.x + 30} ${midY} 
            ${card2Center.x} ${card2Center.y}`;
}
```

---

## 3. Staggered Mount Choreography

Every era section, when scrolled into view, has a strict mount sequence:

```
Time 0ms:      Era spine node activates (breathing pulse starts)
Time +300ms:   First event tether begins casting from spine
Time +360ms:   Second event tether casts
Time +420ms:   Third event tether casts
...            (60ms stagger per subsequent card)
Time +800ms:   First tether reaches full opacity + curve relaxation
```

**Framer Motion variants for stagger:**

```typescript
const tetherVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number) => ({
    pathLength: 1,
    opacity: 0.85,
    transition: {
      pathLength: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: i * 0.06,
      },
      opacity: {
        duration: 0.4,
        delay: i * 0.06 + 0.2,
      },
    },
  }),
};
```

This creates a visual *ripple* — the connection network assembles itself outward from the spine like a nervous system waking up.

---

## 4. Aesthetic Rules — The Art of the Line

### Line Weight Vocabulary

| Design Name | Pixels | Used For |
|-------------|--------|----------|
| Hairline | 0.3px | Lateral tethers, dormant tethers |
| Fine | 0.5px | Default collapsed tethers (connected state) |
| Medium | 1.0px | Connected tethers when card is centre-viewport |
| Bold | 1.5px | Highlighted (expanded/hovered) tethers |
| Emphatic | 2.5px + glow | The master spine itself (already exists) |

### Color Formula

```typescript
function tetherColor(eraAccent: string, isActive: boolean): string {
  // Base: era accent at low opacity
  // Active: same accent at higher opacity  
  // Transitions between adjacent era accents use framer-motion's useTransform
  // with clamp: false for smooth crossfade
  return isActive ? `${eraAccent}B3` : `${eraAccent}26`;
  // B3 = 70% opacity, 26 = 15% opacity
}
```

### The Glow System

Extend the existing `boxShadow` pattern from ProgressThread to tethers:
```typescript
const glowStyle = isActive 
  ? `0 0 8px ${accent}40, 0 0 2px ${accent}20`
  : 'none';
```

For actual line glow on SVG paths, use `filter: drop-shadow()` instead of `boxShadow` (boxShadow clips on thin paths).

### Anti-Aliasing at Intersections

Where tethers cross the spine or each other, apply:
```css
/* Dark theme */
mix-blend-mode: screen;
/* Light theme */
mix-blend-mode: multiply;
```

This prevents hard visual cuts at crossing points — the single biggest "looks cheap" fix.

---

## 5. State Management

### useTetherAnimation Hook

Create `src/hooks/useTetherAnimation.ts`:

```typescript
type TetherState = 
  | 'dormant'     // Card not in viewport — tether hidden
  | 'casting'     // Card entering viewport — tether drawing in
  | 'connected'   // Card in viewport — tether at rest
  | 'tensioning'  // Scroll velocity high — tether stretching
  | 'highlighted' // Card expanded or hovered — tether glowing
  | 'retracting'; // Card leaving viewport — tether dissolving

interface TetherAnimationResult {
  state: TetherState;
  pathD: string;
  cardRect: DOMRect | null;
  handleViewportChange: (inView: boolean) => void;
}
```

Key implementation notes:
- Use `ResizeObserver` on the card ref to get position WITHOUT causing layout thrash — do NOT read `getBoundingClientRect` in a scroll listener
- State transitions are guarded to prevent illegal moves (e.g., `dormant → highlighted` is not allowed — must go through `casting → connected`)
- The `tensioning` state is the ONLY state that runs per-frame — all others are event-driven

### Feedback Layers (Triple-Layer)

Every state transition produces feedback at three layers simultaneously:

1. **Tether itself** — stroke width, opacity, dashOffset, glow
2. **Spine node** — pulse amplitude increases 1.5x during active state
3. **Card border** — subtle 0.5px border glow syncs to tether state

The user perceives this as one cohesive response, but three layers ensure no blind spot.

---

## 6. Loading State Fix (From Original Issue)

The original issue: "when we load the era piece... a lot of white space or black space until it loads."

### Fix Strategy

1. **Skeleton tethers:** Draw faint dashed lines at tether positions during loading, animated with `strokeDashoffset` at 0.8s loop
2. **Content placeholder:** The existing `LazyRow` already has `minHeight: 380` — extend this to also show a subtle gradient skeleton that matches the era accent at 5% opacity
3. **Race condition fix:** Ensure `content-visibility: auto` is set on era sections below the fold

```css
/* In globals.css or a component-level style */
.era-section-skeleton {
  content-visibility: auto;
  contain-intrinsic-size: 380px;
}
```

---

## 7. Mobile Responsiveness

| Breakpoint | Connection Behavior |
|-----------|-------------------|
| < 768px | All SVG tethers hidden. No EraNodes on spine |
| 768–1024px | Spine simplifies to 1px line, no helix. Tethers at 0.3× opacity |
| 1024–1280px | Full system but reduced glow intensity (0.5×) |
| > 1280px | Full connection system at designed specs |

---

## 8. Performance Budget

| Element | Count (max) | Cost | Total |
|---------|------------|------|-------|
| Era nodes | 13 | ~0.02ms (transform/opacity) | 0.3ms |
| Event tethers | ~130 | ~0.05ms (SVG + GPU-composited transform) | 6.5ms |
| Lateral tethers | ~30 | ~0.03ms | 0.9ms |
| **Total per frame** | | | **~8ms** (budget: 16ms) |

**GPU acceleration rule:** Only animate `transform` and `opacity` on tether wrapper groups. The `<path d>` attribute triggers repaint — so wrap each path in a `<motion.g>` and animate the group, not individual path coords.

**Performance guard:** If a frame exceeds 12ms, reduce tether opacity globally by 50% (graceful degradation, not stutter).

---

## 9. Reduced Motion

When `prefers-reduced-motion: reduce` is active:
- No tether animation (static lines only)
- No particle bursts
- No glow
- Tethers render at 0.5px uniform width, 30% opacity
- Spine nodes render as static dots with no pulse

Use the existing `useReducedMotion` hook from `src/hooks/useReducedMotion.ts`.

---

## 10. Implementation Sequence (Do In This Order)

### Phase 1: Spine Enhancement
- [ ] Read all referenced SKILL.md files
- [ ] Read the current `ProgressThread.tsx`
- [ ] Add era node stations with pulse animation
- [ ] Wire particle burst on era entry
- **Files:** `src/components/ProgressThread.tsx`, `src/components/three/ParticleBurst.tsx`
- **Time:** 2-3 hours

### Phase 2: Event Tether System
- [ ] Create `src/hooks/useTetherAnimation.ts` (6-state machine)
- [ ] Create `src/components/EventTether.tsx` (quadratic Bézier SVG)
- [ ] Wire tether to `useScroll`, `useVelocity`, `useSpring`
- [ ] Add tether stagger via framer-motion variants
- [ ] Integrate into `EraSection.tsx` alongside HelixCards
- **Files:** (new) `EventTether.tsx`, `useTetherAnimation.ts`; (modify) `EraSection.tsx`, `HelixCard.tsx`
- **Time:** 4-5 hours

### Phase 3: Lateral Tethers
- [ ] Create `src/components/LateralTether.tsx`
- [ ] Implement tag-based relationship detection (reuse KEYWORD_TAGS)
- [ ] Wire to IntersectionObserver for visibility gating
- **Files:** (new) `LateralTether.tsx`
- **Time:** 2-3 hours

### Phase 4: Glow & Polish
- [ ] Implement `mix-blend-mode` at crossing points
- [ ] Add `filter: drop-shadow()` for tether glow
- [ ] Fine-tune all easing curves
- [ ] Test `prefers-reduced-motion` — verify static fallback
- **Time:** 1-2 hours

### Phase 5: Loading State Fix
- [ ] Add skeleton tethers with dashOffset animation
- [ ] Add `content-visibility: auto` to era sections
- [ ] Verify zero blank space during load
- **Time:** 1 hour

---

## 11. What NOT to Touch

- **`src/components/Hero.tsx`** — Final and approved
- **`src/app/page.tsx`** structural layout — Composition stays as-is
- **Event data files** (`src/data/events/era*.ts`) — Content stays unchanged
- **Existing animation components** in `src/components/animations/` — They are per-era contextual animations, unrelated to connection system
- **`src/app/globals.css` root variables** — Do not rename or restructure CSS custom properties

---

## 12. Verification Checklist

Before declaring done, verify each:

- [ ] All tether animations use custom cubic-bezier (no `linear`/`ease`/`ease-in`/`ease-out`)
- [ ] Connection weight varies by state (5 distinct stroke widths)
- [ ] Color responds to context (era accent, not hardcoded)
- [ ] Lines cross with blend mode (`screen`/`multiply`)
- [ ] Reduced-motion shows static lines only
- [ ] Loading state is designed (skeleton tethers, not blank space)
- [ ] Per-frame budget under 10ms (Chrome DevTools Performance tab)
- [ ] No orphan tethers (tethers unmount with their cards)
- [ ] Mobile (< 768px) hides all tethers
- [ ] Hero section is completely untouched
- [ ] `npm run build` passes with no TypeScript errors
