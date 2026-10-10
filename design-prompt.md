# Build Prompt — "The Human Thread"

> Paste this whole block into Claude (or any design/build AI). It's self-contained.

---

## Role

You are a senior creative front-end engineer and motion designer. Build a complete, production-ready, **highly interactive** scroll-driven website called **The Human Thread** — an immersive timeline of **7 million years of human history across 13 eras**. The experience must feel cinematic, editorial, and alive — pure typography and color, **no images or stock photos**.

## Tech Stack (use exactly this)

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — dark theme, custom per-era accent colors
- **Framer Motion** — scroll reveals, expand/collapse, animated counters, layout animations
- **Google Fonts**: Playfair Display (headings), DM Sans (body), JetBrains Mono (dates/stats)
- Data lives in a single `eras.ts` file. No database, no backend.

## Visual Design Rules (non-negotiable)

- Background `#06060b`, base text `#e8e4dd`. Each era gets its own accent color, flowing **warm → cool** across the timeline (early eras warm reds/ambers, later eras cool blues/teals).
- Each era section is subtly tinted by its own accent color.
- A **CSS noise/grain texture overlay** on the body for depth.
- **Forbidden:** generic fonts (Inter, Roboto, Arial), purple gradients, white backgrounds, images.
- **Typography hierarchy is the hero:** era numbers rendered massive and translucent behind content; era titles in **Playfair Display italic**; dates and stats in **JetBrains Mono**. Bold, confident, lots of breathing room.

## Interaction & Motion (make it genuinely interactive)

- **Staggered `whileInView` reveals** as each era and event scrolls into view.
- **`AnimatePresence`** for event cards expanding/collapsing — only **one card open at a time**.
- **Framer Motion `layout`** animations for smooth reflow on expand.
- **Animated number counters** in the hero and era stats that count up when scrolled into view.
- Smooth scroll, accent-aware hover states, and a sense of momentum throughout.

## Components to Build

1. **Hero** — full-viewport. Animated title, 3 counting stat counters, scroll indicator.
2. **EraNav** — sticky horizontal nav; highlights the current era as you scroll; includes a reading **progress bar**.
3. **EraSection** — giant era number marker + title + period + tagline + narrative + 3 stats + the era's events.
4. **EventCard** — collapsed shows date / title / one-line brief; expanded reveals detail, 3 facts, and source. One open at a time.
5. **SearchBar** — real-time keyword filter across all events with a live match count.
6. **DeepTimeScale** — a fixed bar showing your position across the full 7M years (visually convey that ~99% of the span is prehistory).
7. **BackToTop** — floating scroll-to-top button.

## Data Model

13 eras. Each era: `id`, `name`, `number`, `color`, `accent`, `period`, `tagline`, `narrative`, `stats[3]`, `events[8–12]`.
Each event: `date`, `title`, `brief` (one-liner), `detail` (~150 words), `facts[3]`, `source` (real academic citation).
Total **120+ events**, all factually accurate.

## Content Standards

- Every date and event must be **factually accurate** — no invented history.
- Every source is **real**, formatted `Author (Year). Title. Publication.`
- Narratives read like **storytelling**, not encyclopedia entries.
- Facts should **surprise and delight** the reader.

## Deliverables

- Full Next.js project structure with all components above, wired and working.
- A populated `eras.ts` with all 13 eras and 120+ accurate events.
- Tailwind config with the dark theme and per-era accent colors.
- Polished, accessible, responsive across mobile and desktop.

Build it end to end. Prioritize feel: smooth motion, strong typography, and a sense of vast time unfolding as the user scrolls.
