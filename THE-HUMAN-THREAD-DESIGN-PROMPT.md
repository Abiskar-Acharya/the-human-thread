# The Human Thread — Master Design & Engineering Prompt

> A prompt document for AI tools, developers, and designers working on this project.  
> Use this as your single source of truth for visual language, scroll behavior, and animation style.

---

## 1. The Project in One Paragraph

**The Human Thread** is an immersive web timeline covering 7 million years of human history across 13 eras. It is a dark-themed, scroll-driven, cinematic experience built with Next.js 14, Tailwind CSS, and Framer Motion. There are no photographs — only typography, color, and animation. The feel is: a documentary film crossed with a museum crossed with a novel. Each era has its own color identity. Each event card has its own micro-animation. The scroll experience is the spine of the whole thing.

---

## 2. The Visual Language (Animation Brand)

Every animation — all 130 of them — must feel like it comes from the same design system. These rules are non-negotiable.

### Color
- **Background:** `#06060b` — near-black, not pure black. Think the void of deep space.
- **Text:** `#e8e4dd` — warm off-white, aged parchment
- **Era accent colors** (the only colors allowed in animations):
  - Era 01: `#b8864f` — warm amber bronze
  - Era 02: `#a87a4a` — warm umber brown
  - Era 03: `#9a7040` — ochre gold
  - Era 04: `#6b7a4b` — sage green
  - Era 05: `#b89030` — burnished gold
  - Era 06: `#8878b0` — dusty violet
  - Era 07: `#6b5d4b` — warm dark taupe
  - Era 08: `#8a5068` — deep rose burgundy
  - Era 09: `#b04a3a` — deep ember red
  - Era 10: `#5d7040` — military olive green
  - Era 11: `#4a8898` — cold teal blue
  - Era 12: `#3a70b8` — electric blue
  - Era 13: `#7a4ab0` — deep violet

### Style
- **Vector only.** No photographs, no realistic textures, no gradients with more than 2 stops.
- **Minimal geometric forms.** Circles, lines, arcs, dots, simple silhouettes. Think scientific illustration crossed with cave art crossed with circuit diagrams.
- **Semi-abstract.** A footprint should be recognizable as a footprint but drawn with 4 strokes, not 40.
- **Glow, not color fill.** The era accent color appears as a luminous glow or trace — like light under the surface, not paint on top.
- **No text inside animations.** The card handles text; the animation handles meaning.

### Motion
- **Slow, weighted, cinematic.** These animations live inside a timeline of geological time. Nothing should feel snappy or UI-like.
- **Breath rhythm.** Think 2.5–4 second loops. In, hold, out. Not bouncy. Not springy.
- **Purposeful stillness.** Some animations should have long moments of near-stillness — a footprint that holds before fading, a helix that pauses at the top of its rotation.
- **Single focal motion.** One primary movement per animation. Don't animate five things at once.
- **Seamless loops.** Every animation must loop invisibly. End state = beginning state.

### Format
- **Lottie JSON** (preferred — lightweight, scales to any size, plays on hover/expand)
- **SVG + CSS animation** (alternative — hand-coded for simple animations)
- **Spline** (for 3D animations like rotating fossils or orbital mechanics)
- Size: displays at roughly 280×200px inside the card, but SVG so it scales perfectly

---

## 3. The Scroll Experience — DNA Helix Black Hole Spatial Navigation

### The Vision
Forget a standard vertical scroll. The Human Thread should feel like traveling through time in a physical space — like descending through geological strata or being pulled through a black hole's event horizon. The event cards don't just appear as you scroll. They **orbit** the timeline as you move through it.

### The Effect: Helix / Coverflow Scroll

As the user scrolls down, event cards arrange themselves along a **3D double-helix path** — like the structure of DNA, but stretched vertically along the scroll axis. Looking down the page, you see cards curving away to the left and right, rotating slightly as the helix turns. The card currently in the viewport "center" is flat-on, fully visible. Cards above and below are:
- Rotated along the X-axis (tilted away from viewer)
- Scaled slightly smaller (depth illusion)
- Reduced in opacity (fog of time)

As you scroll, the helix rotates — cards on the left arc swing to center, center cards arc to the right and disappear. It should feel like you are walking through a corridor of time that wraps around you.

**Secondary effect:** When zoomed out (e.g., at the era level), the entire era's cards should appear as a glowing strand in space — you are looking at 10 cards arranged in a helix from a distance. Zoom in (click an era) and you travel into the strand.

**The "black hole" reference:** The background should feel like deep space. Subtle CSS noise texture. A very faint radial gradient (darkest at center, very slightly lighter at edges — like you're looking into a void). As you scroll fast, a slight motion blur effect on the cards (CSS `filter: blur(Xpx)` tied to scroll velocity).

### Engineering Specification

**Tech stack for this effect:**
- `framer-motion` — already installed. Use `useScroll`, `useTransform`, `useSpring`, `motion.div`
- CSS 3D transforms: `perspective`, `rotateX`, `rotateY`, `translateZ`
- `useRef` + `useInView` for triggering card animations
- Scroll velocity: `useVelocity` from Framer Motion

**Core CSS for each card:**
```css
.card-wrapper {
  perspective: 1200px;
  transform-style: preserve-3d;
}

.event-card {
  transform: 
    rotateY(var(--card-rotateY))    /* -25deg to +25deg based on position in helix */
    rotateX(var(--card-rotateX))    /* -15deg to +15deg — tilt based on scroll pos */
    translateZ(var(--card-depth))   /* -100px to 0px — depth illusion */
    scale(var(--card-scale));       /* 0.85 to 1.0 — scale by distance from center */
  opacity: var(--card-opacity);     /* 0.4 to 1.0 */
  transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
}
```

**Framer Motion implementation pattern:**
```tsx
const { scrollYProgress } = useScroll();
const cardIndex = /* position of this card in the era sequence */;
const totalCards = 10;

// Each card occupies 1/10 of the era's scroll section
const cardStart = cardIndex / totalCards;
const cardEnd = (cardIndex + 1) / totalCards;
const cardMid = (cardStart + cardEnd) / 2;

// How far the card is from the center of view (−1 to +1)
const distanceFromCenter = useTransform(
  scrollYProgress,
  [cardStart, cardMid, cardEnd],
  [1, 0, -1]
);

const rotateY = useTransform(distanceFromCenter, [-1, 0, 1], [-30, 0, 30]);
const rotateX = useTransform(distanceFromCenter, [-1, 0, 1], [15, 0, 15]);
const scale = useTransform(distanceFromCenter, [-1, 0, 1], [0.85, 1, 0.85]);
const opacity = useTransform(distanceFromCenter, [-1, 0, 1], [0.4, 1, 0.4]);
const translateZ = useTransform(distanceFromCenter, [-1, 0, 1], [-120, 0, -120]);
```

**The helix alternation:** For the left/right DNA strand effect, alternate even/odd cards:
- Even cards: start from the RIGHT arc (positive rotateY → 0 → negative rotateY)
- Odd cards: start from the LEFT arc (negative rotateY → 0 → positive rotateY)

This creates the double-helix weave as you scroll — cards alternating left and right like the rungs of DNA.

**Background space effect:**
```css
body {
  background: #06060b;
  background-image: 
    url("data:image/svg+xml,...") /* CSS noise texture */,
    radial-gradient(ellipse at 50% 50%, #0d0d15 0%, #06060b 70%);
}
```

**Scroll velocity blur:**
```tsx
const scrollVelocity = useVelocity(scrollYProgress);
const blur = useTransform(scrollVelocity, [-2, 0, 2], [6, 0, 6]);
// Apply as: filter: blur(${blur}px) on card container
```

---

## 4. Card Animation Integration

Each event card has two states:
1. **Collapsed** (default): Shows date, title, brief. Animation plays in a subtle loop — slow, ambient.
2. **Expanded** (on click): Shows full detail, facts, source. Animation scales up and intensifies slightly.

**Lottie integration (3 lines):**
```tsx
import Lottie from 'lottie-react';
import animationData from '@/animations/era01-toumai.json';

// In card:
<Lottie animationData={animationData} loop={true} autoplay={isExpanded} />
```

**Animation behavior by card state:**
- **Collapsed:** Play at 50% speed, 30% opacity overlay on card thumbnail
- **Expanded:** Play at 100% speed, positioned prominently in card header
- **On hover:** Speed up to 80%, slight brightness increase
- **On collapse:** Pause at frame 0

---

## 5. MVP Plan — First 3 Eras (30 Cards)

### Priority Order
Build in this sequence to establish the pattern before scaling:

**Phase 1: Era 01 (10 cards)** — Dawn of Humanity
- Prove the helix scroll mechanic works
- Build 10 Lottie animations from the era01-animation-briefs.md prompts
- Establish the base EventCard component with animation slot

**Phase 2: Era 02 + 03 (20 cards)** — The Long Becoming + The Great Flowering
- Extend the pattern across the era color transition (amber → umber → ochre)
- Validate that animation style feels consistent across different event types

**Phase 3: Code cleanup + performance** — Before scaling to all 13 eras
- Lazy-load Lottie files (only load when era section is in viewport)
- Reduce 10 events per era from the existing larger arrays in the era data files
- Test on mobile (helix effect degrades to simple parallax scroll on small screens)

### Animation generation workflow
1. Open era01-animation-briefs.md
2. Take the "AI Generation Prompt" from Card 01
3. Paste into LottieFiles Motion Copilot (or vizGPT.io)
4. Download as `.json`
5. Save to `/src/animations/era01-toumai.json` (naming convention: `eraNN-slug.json`)
6. Wire into EventCard component
7. Repeat for all 10 cards

### File naming convention
```
/src/animations/
  era01-toumai.json
  era01-laetoli-footprints.json
  era01-lucy.json
  era01-lomekwi-tools.json
  era01-ledi-geraru.json
  era01-turkana-boy.json
  era01-dmanisi.json
  era01-hand-axe.json
  era01-engraved-shell.json
  era01-rising-star.json
  era02-jebel-irhoud.json
  ... etc
```

---

## 6. The Full AI Prompt for an Engineer or AI Coding Tool

Copy-paste this block into Claude, Cursor, GitHub Copilot, or similar when asking for implementation help:

---

```
I am building "The Human Thread" — a Next.js 14 (App Router) + TypeScript + Framer Motion + Tailwind CSS 
interactive timeline of 7 million years of human history. Dark theme. Background: #06060b. Text: #e8e4dd.

Current state: 13 era sections exist with event cards that expand/collapse. Each era has its own accent 
color (era 01 = #b8864f, era 02 = #a87a4a, era 03 = #9a7040, etc.).

What I need you to implement:

1. SCROLL EFFECT — Replace the current vertical scroll with a 3D helix/coverflow effect:
   - Each event card should be positioned on a 3D double-helix path through the scroll axis
   - Cards in the center of the viewport are flat-on (rotateY: 0, scale: 1, opacity: 1)
   - Cards above/below are rotated away (rotateY: ±30deg), scaled down (0.85), and faded (opacity: 0.4)
   - Even/odd cards alternate left-right arcs to create the DNA double-helix visual
   - Use Framer Motion: useScroll, useTransform, useSpring, useVelocity
   - Add scroll-velocity blur: fast scroll = slight blur on cards (filter: blur)
   - CSS: perspective: 1200px, transform-style: preserve-3d on container
   - Mobile fallback: simple vertical parallax scroll (no 3D)

2. CARD ANIMATIONS — Add a Lottie animation slot to each EventCard:
   - Install: npm install lottie-react
   - Import and render <Lottie> in the card's visual area
   - Collapsed state: animation plays at 50% speed, ambient
   - Expanded state: animation plays at 100% speed
   - Animations stored at: /src/animations/eraNN-slug.json
   - Component should accept an animationPath prop (string path to json file)

3. BACKGROUND — Make the page feel like deep space:
   - Add CSS noise texture to body (SVG-based, subtle)
   - Radial gradient: darkest at center (#06060b), slightly lighter at edges (#0d0d15)
   - This creates a "looking into a void" feeling

The animation and scroll effect together should feel like traveling through time in physical space — 
like the cards are hanging in a dark universe and you're moving through them, with each one 
rotating into view from the darkness and rotating away behind you.

Keep the existing Framer Motion whileInView reveals for other elements. Only replace the card 
layout and add the 3D scroll mechanic to the era section card containers.

Data is at: /src/data/events/era01.ts through era13.ts (each has 70-90 events, we'll reduce to 10 per era).
Components are at: /src/components/ — key ones: EraSection.tsx, EventCard.tsx

Start with: EraSection.tsx and EventCard.tsx. Show me the modified components.
```

---

## 7. Quick Reference — Animation Tool Prompts

### When using LottieFiles Motion Copilot:
Start every prompt with: *"Dark vector animation, background #06060b, [era accent color] luminous glow, minimal geometric forms, no text, seamless 3-second loop, cinematic pacing."*

### When using vizGPT:
Paste the full "AI Generation Prompt" from the relevant era-animation-briefs.md card. It is pre-formatted for vizGPT.

### When using Spline (for 3D):
Use Spline for: rotating fossils, orbital mechanics, 3D globe rotations, molecular structures. The Spline React export creates a component you embed directly. Set background to transparent, scene lighting color to the era accent.

### When using Claude directly (this conversation):
Say: *"Generate SVG animation code for the [card name] card. Use the brief from era[N]-animation-briefs.md. Dark background #06060b, accent [hex]. CSS animation, not JS. Seamless loop."*

---

*Last updated: July 2026 | The Human Thread project*
