# Session 2 — Zigzag Timeline Layout Redesign

**Date:** 2026-02-16
**Status:** Core layout complete, needs visual polish

---

## What Was Done

### 1. Theme Overhaul (`globals.css` + `tailwind.config.ts`)
- Switched from dark-first to warm light theme
- Background: `#F5F1ED` | Text: `#4A4038` | Brown accent: `#8B7355` | Cards: `#FFFFFF`
- Added CSS classes: `.timeline-line`, `.timeline-dot`, `.timeline-card`, `.tag-pill`, `.era-watermark`, `.era-sidebar`
- Dark mode preserved via `.dark` CSS variables
- New Tailwind tokens: `card`, `brown` (DEFAULT/light/dark)

### 2. EventCard.tsx — Complete Rewrite
- Card-based design with rounded corners + shadow
- **CardHero** visual area (3 modes):
  - Event image (if `event.image` exists)
  - Contextual animation (fire, wheel, DNA, etc. — if `event.animation` exists)
  - Gradient placeholder with geometric SVG pattern (fallback)
- Date badge overlaid top-left on hero
- Auto-derived tag pills (`getEventTags()`) — extracts from era + keyword matching on event content
- Title (Playfair Display), brief as uppercase subtitle, detail truncated to 3 lines
- Expand/collapse with AnimatePresence — shows full detail, facts chips, source, 3D viewer, connected events
- New props: `era`, `side` ("left" | "right")

### 3. EraSection.tsx — Complete Rewrite (Zigzag Layout)
- **3-column CSS grid:** `grid-cols-[280px_1fr_80px]` on desktop
- **Left column:** Sticky era sidebar (`position: sticky; height: 100vh`)
  - Giant watermark era number (parallax animated)
  - Period badge, era title (Playfair italic), accent line, tagline, narrative, 3 stats
- **Center column:** Zigzag timeline
  - Vertical timeline line (absolute positioned, era accent color)
  - Events alternate left/right: `index % 2 === 0` → left, odd → right
  - Timeline dot per event (fills when expanded)
- **Right column:** Empty spacer (dot nav is a fixed overlay)
- **Mobile fallback:** Single column with left-side timeline dots + line

### 4. EraNav.tsx — Complete Rewrite (Dot Navigation)
- Replaced horizontal top sticky bar with:
  - **Top progress bar** — thin 3px bar, fills with current era accent color
  - **Right-side fixed dot nav** — 13 dots, one per era
    - Active era: larger dot with glow + era accent color
    - Hover: label appears (era name, mono uppercase)
    - Click: smooth scroll to era section
- Uses IntersectionObserver for active era detection
- Hidden until scroll past 50% of hero

### 5. page.tsx — Updated
- Removed: ProgressThread, ScaleVisualizer, HumanChain imports
- Kept: Hero, SearchBar, EraNav (now dot nav), EraSection (now zigzag), DeepTimeScale, BackToTop, ThemeToggle, TimelineCanvas
- Fixed useEffect cleanup bug
- Mobile breakpoint updated to `1024px` (lg) for 3D canvas

### 6. Build Status
- `next build` compiles cleanly — zero errors
- All 130 events across 13 eras render
- Dev server running on localhost:3000

---

## What's Left

### High Priority
- [ ] **Visual review** — Open localhost:3000, scroll through all 13 eras, check layout looks correct
- [ ] **Card spacing tuning** — Adjust gap between zigzag cards, sidebar width, card max-width if too cramped
- [ ] **Timeline line alignment** — Verify the center line + dots align properly with cards on both sides
- [ ] **Mobile testing** — Test at 375px width, ensure single-column layout works
- [ ] **Search integration** — Verify SearchBar still filters correctly with new card design

### Medium Priority
- [ ] **Card images** — Generate AI art for event hero areas (artistic for prehistory, photos for modern eras)
- [ ] **Tag refinement** — Review auto-derived tags for accuracy, add more keyword patterns
- [ ] **3D canvas on light theme** — Check FloatingThread + EraPortals visibility on `#F5F1ED` background, may need opacity adjustments
- [ ] **Expand/collapse UX** — Test that only one card expands per era, card expansion doesn't break zigzag alignment
- [ ] **Connector lines** — Add horizontal connector lines from timeline dots to cards (CSS classes exist but not wired)

### Low Priority / Nice-to-Have
- [ ] **Scroll-driven animation** — Cards animate in from their side (left cards from left, right from right) — partially done via Framer Motion `initial` prop
- [ ] **Era transition markers** — Larger dot or visual marker where one era ends and next begins in the timeline
- [ ] **Dark mode polish** — Verify dark mode cards, sidebar, dot nav all look good with dark variables
- [ ] **DeepTimeScale** — Check it still works with new layout (may overlap with right dot nav)
- [ ] **HumanChain / ScaleVisualizer** — Decide if these components should be re-integrated somewhere or removed
- [ ] **Git commit** — Stage and commit all changes
- [ ] **Deploy to Vercel** — Push and deploy

---

## Files Changed

| File | Change |
|------|--------|
| `src/app/globals.css` | Full rewrite — warm theme + timeline CSS classes |
| `tailwind.config.ts` | Added card/brown tokens, updated max-width |
| `src/components/EventCard.tsx` | Full rewrite — card design with hero/tags/expand |
| `src/components/EraSection.tsx` | Full rewrite — 3-column zigzag grid |
| `src/components/EraNav.tsx` | Full rewrite — right-side dot nav + progress bar |
| `src/app/page.tsx` | Cleaned imports, fixed useEffect bug |

## Files Untouched (Preserved)

- All data files (`eras.ts`, `eras-1-4.ts`, etc.)
- All animation components (13 files in `animations/`)
- All 3D components (`three/`)
- `Hero.tsx`, `SearchBar.tsx`, `ThemeToggle.tsx`, `DeepTimeScale.tsx`, `BackToTop.tsx`
- `AnimatedCounter.tsx`, `useCurrentEra.ts`

## Components No Longer Used in page.tsx

- `ProgressThread.tsx` — replaced by EraNav dot nav
- `ScaleVisualizer.tsx` — removed from page, file still exists
- `HumanChain.tsx` — removed from page, file still exists
