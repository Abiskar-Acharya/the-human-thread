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
