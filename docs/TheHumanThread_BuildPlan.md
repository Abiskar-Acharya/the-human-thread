# The Human Thread — Build Plan & Claude Code Prompt

**Project:** Interactive timeline website covering 7 million years of human history
**Name:** The Human Thread
**Owner:** Abiskar Acharya
**Date:** February 2026
**Tools:** Claude Code + Cursor + PAI v2.4 (CORE Algorithm, frontend-design skill)

---

## Part 1: The Strategic Plan

### What You're Building

An immersive, scroll-driven, single-page web experience that takes users on a journey through 7 million years of human history across 13 eras. Not a Wikipedia clone — an *experience*. The interface IS the content. Dark, cinematic, typographically bold, with smooth animations that make users *feel* the compression of deep time.

Think: The Year of Greta's scroll-driven storytelling meets Bruno Simon's craft, applied to the entire span of human existence. Pure typography and color — no images needed for v1.

### The 13 Eras

| # | Era | Period | Color Direction |
|---|-----|--------|-----------------|
| 01 | Deep Origins | 7 MYA – 300,000 YA | Warm ochre / burnt earth |
| 02 | Neanderthals & Early Humans | 300,000 – 50,000 YA | Deep amber / cave shadow |
| 03 | Hunter-Gatherers | 50,000 – 10,000 BCE | Dusky orange / firelight |
| 04 | Agricultural Revolution | 10,000 – 3,000 BCE | Olive / fertile green-gold |
| 05 | Ancient Civilizations | 3,000 – 800 BCE | Gold / sandstone |
| 06 | Classical World | 800 BCE – 500 CE | Marble white / imperial purple |
| 07 | Medieval Era | 500 – 1400 CE | Iron grey / cathedral crimson |
| 08 | Early Modern Period | 1400 – 1750 CE | Renaissance burgundy / ink blue |
| 09 | Age of Revolutions | 1750 – 1900 CE | Revolutionary red / gunpowder grey |
| 10 | World Wars | 1900 – 1950 CE | Military olive / blood red |
| 11 | Cold War & Space Age | 1950 – 1990 CE | Space silver / atomic teal |
| 12 | Digital Age | 1990 – 2020 CE | Electric blue / cyber green |
| 13 | Present Day | 2020 – 2026 CE | Neon violet / AI white |

### Design Philosophy (from frontend-design skill)

**Tone:** Editorial/magazine meets archaeological excavation. Dark, cinematic, *heavy with time*.

**What makes it UNFORGETTABLE:**
- The Deep Time Scale bar — a thin fixed bar showing where you are across 7M years. 99.93% of the bar is prehistory. Everything since writing is a sliver at the end. Users viscerally *see* how compressed modern history is.
- Era-specific color atmospheres — the page *breathes* differently in each era
- The stat "If all of human history were 24 hours, recorded history is the last 27 seconds" — animated in the hero

**Typography (NO generic fonts):**
- Headings: **Playfair Display** — editorial, authoritative, with beautiful italics
- Body: **DM Sans** — clean, modern, highly readable on dark backgrounds
- Dates/Stats: **JetBrains Mono** — monospaced precision, feels like data

**Color:**
- Background: `#06060b` (near-black with blue undertone)
- Text: `#e8e4dd` (warm off-white, not pure white)
- Each era has a unique accent color (warm → cool gradient across timeline)
- CSS variables for era theming

**Motion (Framer Motion):**
- Staggered fade-up reveals as sections enter viewport (`whileInView`)
- Smooth expand/collapse for event cards (`AnimatePresence` + `layout`)
- Number counter animation in hero stats
- Parallax micro-shifts on era headers
- Page progress bar animation

**Texture:**
- Subtle CSS noise overlay on body (grain effect, like old paper/film)
- No images — all atmosphere comes from typography, color, spacing, and motion

### Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 14 (App Router) | SSG, routing, Vercel deploy |
| Language | TypeScript | Type safety for 120+ event objects |
| Styling | Tailwind CSS | Fast iteration, dark theme utilities |
| Animation | Framer Motion | Declarative, React-native, scroll-driven |
| Data | Single `eras.ts` file | No CMS needed for v1, all content in code |
| Hosting | Vercel | One-click deploy from GitHub |
| Fonts | Google Fonts (Playfair, DM Sans, JetBrains Mono) | Free, fast via next/font |

### Component Architecture

```
app/
├── layout.tsx          # Root layout: fonts, metadata, noise overlay, EraNav
├── page.tsx            # Main page: Hero → Search → 13 EraSections → Footer
├── globals.css         # Tailwind config, CSS variables, noise texture
│
├── components/
│   ├── Hero.tsx        # Full-viewport intro, animated title + stats + scroll indicator
│   ├── EraNav.tsx      # Sticky horizontal nav, scroll-aware highlighting, progress bar
│   ├── EraSection.tsx  # Era header + narrative + stats + event list
│   ├── EventCard.tsx   # Expandable card: collapsed (date/title/brief) → expanded (detail/facts/source)
│   ├── SearchBar.tsx   # Real-time keyword filter across all eras, match count
│   ├── DeepTimeScale.tsx # Fixed miniature bar showing position in 7M years
│   ├── BackToTop.tsx   # Floating button, appears after scroll threshold
│   ├── StatCounter.tsx # Animated number counter (reusable)
│   └── Footer.tsx      # Credits, sources methodology, about
│
└── data/
    └── eras.ts         # THE BIG FILE: all 13 eras × 8-12 events each = 120+ events
```

### Data Model

```typescript
interface Event {
  date: string;        // "~7 MYA" or "1969 CE" or "c. 3100 BCE"
  title: string;       // "Discovery of Fire"
  brief: string;       // One-line hook
  detail: string;      // 150-word narrative paragraph
  facts: string[];     // 3 key facts
  source: string;      // Real academic citation: "Author (Year). Title. Publication."
}

interface Stat {
  value: string;       // "7M+"
  label: string;       // "Years of History"
}

interface Era {
  id: string;          // "deep-origins"
  name: string;        // "Deep Origins"
  number: string;      // "01"
  color: string;       // Tailwind color class or hex
  accent: string;      // Accent hex for highlights
  period: string;      // "7 MYA – 300,000 YA"
  tagline: string;     // Italic one-liner
  narrative: string;   // 2-3 sentence compelling paragraph
  stats: Stat[];       // Exactly 3
  events: Event[];     // 8-12 events
}
```

### Content Quality Standards

**CRITICAL — this is what separates this from AI slop:**

1. **Every event detail must be factually accurate.** No invented dates, no made-up figures. If you're not sure, mark it with "c." (circa) or a range.

2. **Every source must be a real academic reference.** Format: `Author, A.B. (Year). Title. Publication, Volume(Issue), pages.` Or for books: `Author, A.B. (Year). Title. Publisher.` Use real authors, real publications. Smithsonian, Nature, Science, Journal of Human Evolution, Cambridge University Press, Oxford University Press.

3. **Narrative paragraphs must be compelling storytelling**, not encyclopedia entries. Write like you're telling a friend the most incredible thing you learned today. Use concrete sensory details. "The earliest controlled fire at Wonderwerk Cave, South Africa, wasn't a bonfire — it was barely an ember, carefully nursed in a shallow pit..."

4. **Facts should surprise.** Not "Rome was big" but "At its peak, Rome's population of 1 million wouldn't be matched by any European city for over a thousand years."

---

## Part 2: Execution Phases for Claude Code

### Phase 0: CLAUDE.md Setup (Do This First)

Before writing ANY code, create a `CLAUDE.md` file in the project root. This is your persistent context file that Claude Code reads every session.

### Phase 1: Project Scaffold + Data File (The Foundation)

This is the most important phase. The data file IS the project — everything else is just rendering it beautifully.

**What to build:**
- Next.js 14 project with App Router
- Tailwind configured with dark theme + custom colors
- Google Fonts setup via next/font
- The complete `eras.ts` data file with all 13 eras, 120+ events
- TypeScript interfaces for all data types

**Success criteria:** You can `console.log(eras)` and see 13 eras with 120+ real, sourced events.

### Phase 2: Core Layout + Hero (The First Impression)

**What to build:**
- Root layout with dark background, noise texture overlay, font loading
- Hero component: cinematic full-viewport intro
- Animated title: "Seven Million Years of Human History"
- 3 stat counters that count up on load (13 eras, 120+ events, 7,000,000 years)
- Scroll-down indicator with gentle bounce animation

**Success criteria:** Opening the site feels like the opening shot of a documentary.

### Phase 3: Era Sections + Event Cards (The Content)

**What to build:**
- EraSection component rendering all era data
- EventCard with expand/collapse (only one open per era at a time)
- Framer Motion staggered reveals on scroll
- Era-specific accent color theming (CSS variables swapping per section)
- Left-border narrative paragraphs, stat cards, fact chips

**Success criteria:** You can scroll through all 13 eras, click events, read real content.

### Phase 4: Navigation + Search (The UX)

**What to build:**
- EraNav: sticky horizontal scrollable bar at top
- Auto-highlights current era based on scroll position (IntersectionObserver)
- Thin progress bar spanning full page width
- SearchBar: real-time keyword filter across all events, shows match count
- BackToTop floating button
- DeepTimeScale: fixed-position miniature bar

**Success criteria:** User can jump to any era, search for "fire" and find it, see where they are in deep time.

### Phase 5: Polish + Deploy (The Shine)

**What to build:**
- Mobile responsive (collapse nav to dropdown, stack cards)
- Performance (lazy load era sections, skeleton states)
- SEO (Open Graph meta, page title, description)
- Accessibility (keyboard nav, proper headings, ARIA labels)
- Deploy to Vercel

**Success criteria:** Live URL, works on phone, looks professional.

---

## Part 3: The Claude Code Master Prompt

Copy everything below the line and paste it into Claude Code as your first message when starting the project.

---

```
I'm building "The Human Thread" — an immersive, scroll-driven interactive timeline website covering 7 million years of human history.

## IMPORTANT: Read the frontend-design skill first
Before writing any code, read the frontend-design SKILL.md for design best practices. This project must NOT look like generic AI output. It needs to feel like an editorial magazine about deep time — cinematic, dark, typographically bold.

## Project Setup
Create a Next.js 14 App Router project with TypeScript and Tailwind CSS. Install framer-motion as the animation library.

## CLAUDE.md
First, create a CLAUDE.md file in the project root with this project context:

"""
# The Human Thread

## What This Is
An immersive interactive timeline covering 7 million years of human history across 13 eras. Scroll-driven, dark-themed, cinematically animated. Pure typography and color — no images.

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (dark theme, custom era colors)
- Framer Motion (scroll reveals, expand/collapse, counters)
- Google Fonts: Playfair Display (headings), DM Sans (body), JetBrains Mono (dates/stats)
- Data: single eras.ts file, no database

## Design Rules
- Background: #06060b | Text: #e8e4dd | Per-era accent colors (warm→cool)
- NO generic fonts (Inter, Roboto, Arial). NO purple gradients. NO white backgrounds.
- CSS noise texture overlay on body
- Framer Motion: staggered whileInView reveals, AnimatePresence for cards, layout animations
- Each era has its own accent color tinting the section
- Bold typography hierarchy: era numbers massive + translucent, titles in Playfair italic

## Data Model
- 13 eras, each with: id, name, number, color, accent, period, tagline, narrative, stats[3], events[8-12]
- Each event: date, title, brief (one-liner), detail (150 words), facts[3], source (real academic citation)
- 120+ events minimum, all factually accurate with real sources

## Components
- Hero: full-viewport, animated title + 3 stat counters + scroll indicator
- EraNav: sticky horizontal nav, scroll-aware era highlighting, progress bar
- EraSection: era marker + title + period + tagline + narrative + stats + events
- EventCard: collapsed (date/title/brief) → expanded (detail/facts/source), one open at a time
- SearchBar: real-time keyword filter, match count
- DeepTimeScale: fixed bar showing position across 7M years (99% is prehistory)
- BackToTop: floating scroll button

## Content Standards
- All events factually accurate, no invented dates
- All sources are real: Author (Year). Title. Publication.
- Narratives are storytelling, not encyclopedia entries
- Facts should surprise and delight
"""

## Build Order
Execute in this exact order, completing each phase fully before moving on:

### Phase 1: Data File (MOST IMPORTANT — spend the most time here)
Create /data/eras.ts with TypeScript interfaces and ALL 13 eras with 8-12 events each (120+ total). Every event needs:
- Real date (use "c." for approximate, "~" for estimates)
- Compelling title
- One-line brief that hooks
- 150-word detail paragraph written as narrative storytelling
- 3 surprising facts
- Real academic source (Author, Year, Title, Publication)

The 13 eras in order:
01. Deep Origins (7 MYA – 300,000 YA) — accent: #d4a574
02. Neanderthals & Early Humans (300,000 – 50,000 YA) — accent: #c4956a
03. Hunter-Gatherers (50,000 – 10,000 BCE) — accent: #b8864f
04. Agricultural Revolution (10,000 – 3,000 BCE) — accent: #8b9a6b
05. Ancient Civilizations (3,000 – 800 BCE) — accent: #d4a843
06. Classical World (800 BCE – 500 CE) — accent: #a89bcc
07. Medieval Era (500 – 1400 CE) — accent: #8b7d6b
08. Early Modern Period (1400 – 1750 CE) — accent: #9b6b7d
09. Age of Revolutions (1750 – 1900 CE) — accent: #c46b5a
10. World Wars (1900 – 1950 CE) — accent: #7d8b6b
11. Cold War & Space Age (1950 – 1990 CE) — accent: #6ba3b8
12. Digital Age (1990 – 2020 CE) — accent: #5b8fd4
13. Present Day (2020 – 2026 CE) — accent: #9b6bd4

### Phase 2: Layout + Fonts + Global Styles
- Root layout.tsx with Playfair Display, DM Sans, JetBrains Mono via next/font/google
- globals.css with Tailwind, CSS variables for era colors, noise texture overlay, dark background
- Tailwind config with custom colors and font families

### Phase 3: Hero Component
- Full viewport height, centered content
- Title: "The Human Thread" in Playfair Display, large
- Subtitle: "Seven Million Years of Human History"
- 3 animated stat counters (count up on mount): 13 Eras | 120+ Events | 7,000,000 Years
- Gentle scroll-down indicator (animated chevron)
- Subtle gradient from transparent to background at bottom

### Phase 4: EraSection + EventCard Components
- EraSection: massive translucent era number (01-13), era name in Playfair italic with accent color, period badge in JetBrains Mono, italic tagline, narrative paragraph with left accent border, 3 stat cards, then list of EventCards
- EventCard: collapsed shows date (mono) + title + brief. On click, smoothly expands (Framer Motion AnimatePresence + layout) to show detail paragraph, fact chips (small rounded pills), and source in small italic text. Only one card expanded per era at a time.
- Staggered fade-up animations as each era section enters viewport (Framer Motion whileInView)

### Phase 5: Navigation Components
- EraNav: sticky at top, horizontal scrollable list of era names, highlights current era based on scroll position (IntersectionObserver), thin progress bar at very top showing overall page scroll
- SearchBar: positioned between hero and first era, real-time filters events across all eras by keyword matching title/brief/detail, shows "X events found" count, clears with X button
- DeepTimeScale: fixed position right side or bottom, thin vertical or horizontal bar representing 7M years, a marker shows current position, visually compress so prehistory dominates
- BackToTop: fixed bottom-right, appears after scrolling past hero, smooth scroll to top

### Phase 6: Main Page Assembly
- page.tsx: renders Hero → SearchBar → all 13 EraSections (map over eras data) → Footer
- Footer: "The Human Thread" branding, methodology note about sources, built-by credit

### Phase 7: Polish
- Mobile responsive (nav collapses, cards stack, proper spacing)
- Smooth scroll behavior
- Keyboard accessible (cards expandable via Enter/Space)
- Meta tags for SEO
- Verify all 120+ events render correctly

DO NOT skip the data file. It is the backbone of the entire project. Take your time with it — the quality of the content determines whether this is memorable or forgettable.

Start now. Begin with Phase 1.
```

---

## Part 4: Post-Build Enhancement Prompts

Once the base is built, use these follow-up prompts in Claude Code:

### Adding the Deep Time "24-Hour Clock" (Week 5-6 feature)
```
Add a "Deep Time Clock" component to the hero section. Show a 24-hour analog clock face. Animate labels appearing as the user scrolls:
- 00:00 = 7 MYA (first hominids)  
- 23:58:00 = Agricultural Revolution (10,000 BCE)
- 23:59:33 = First writing (3,200 BCE)
- 23:59:56 = Fall of Rome
- 23:59:59.97 = iPhone invented
Label it: "If human history were one day, recorded civilization is the last 27 seconds."
```

### Adding the Human Chain feature
```
Add a "Human Chain" interactive component. User enters any two events from the timeline, and it calculates + displays the number of human generations between them (assuming ~25 years per generation). Show it as a visual chain of small human silhouettes. "From the Great Pyramid to you: ~180 generations. From your grandmother to you: 3."
```

### Adding the AI Guide (Phase 3 feature)
```
Add an optional floating "Ask about this era" button on each EraSection. When clicked, it opens a small chat panel that sends the current era context + user question to the Claude API (use the Anthropic SDK). System prompt: "You are a knowledgeable historian. Answer questions about {era.name} ({era.period}) concisely using the following context: {era.narrative} {era.events}. Cite sources when possible."
```

---

## Part 5: Quality Checklist

Before considering it "done," verify:

- [ ] All 120+ events have real, accurate dates
- [ ] All sources are real academic references (spot-check 10 random ones)
- [ ] No lorem ipsum, no placeholder content anywhere
- [ ] Dark theme is consistent (#06060b background throughout)
- [ ] Fonts load correctly (Playfair Display, DM Sans, JetBrains Mono)
- [ ] Era accent colors shift warm → cool across the timeline
- [ ] Scroll reveals animate smoothly (no jank)
- [ ] Event cards expand/collapse with only one open per era
- [ ] Search works across all eras and updates in real-time
- [ ] DeepTimeScale accurately represents the time compression
- [ ] EraNav highlights correctly while scrolling
- [ ] Progress bar tracks full page scroll
- [ ] Mobile layout works (test at 375px width)
- [ ] No horizontal scroll on mobile
- [ ] Keyboard navigation works for cards
- [ ] Page loads fast (< 3s on throttled connection)
- [ ] Deployed and accessible via public URL

---

*This document is your single source of truth for The Human Thread. Pin it. Reference it. Update it as the project evolves.*
