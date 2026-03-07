# Session 3: Content Expansion to 500+ Events

## Date
2026-03-07

## Objective
Scale The Human Thread from 130 events to 500+ events across all 13 eras, with historically accurate content and real Wikimedia Commons image URLs.

## Before
- **Total events:** 131 (10 per era, 11 for era 1)
- **Image sources:** Mix of local `/images/events/` paths and picsum fallbacks
- **Data files:** 4 era group files (`eras-1-4.ts` through `eras-12-13.ts`)

## After
- **Total events:** 518 (39-43 per era)
- **Image sources:** Wikimedia Commons URLs for all new events
- **Data files:** 4 original + 7 new event files + updated `eras.ts` merger

### Per-Era Breakdown

| Era | Name | Before | After | New |
|-----|------|--------|-------|-----|
| 01 | Deep Origins | 10 | 39 | +29 |
| 02 | Neanderthals & Early Humans | 10 | 39 | +29 |
| 03 | Hunter-Gatherers | 10 | 39 | +29 |
| 04 | Agricultural Revolution | 10 | 39 | +29 |
| 05 | Ancient Civilizations | 10 | 41 | +31 |
| 06 | Classical World | 10 | 43 | +33 |
| 07 | Medieval Era | 10 | 42 | +32 |
| 08 | Early Modern Period | 10 | 40 | +30 |
| 09 | Age of Revolutions | 10 | 39 | +29 |
| 10 | World Wars | 10 | 39 | +29 |
| 11 | Cold War & Space Age | 10 | 40 | +30 |
| 12 | Digital Age | 10 | 39 | +29 |
| 13 | Present Day | 11 | 39 | +28 |
| **Total** | | **131** | **518** | **+387** |

## Architecture Decisions

### Data Organization
- Created supplementary `new-events-era*.ts` files rather than modifying existing era files
- Updated `eras.ts` to dynamically merge new events into each era using a `newEventsByEra` map
- This preserves the original data files untouched and makes the expansion reversible

### Image Strategy
- All new events include Wikimedia Commons image URLs (`upload.wikimedia.org`)
- Added image domains to `next.config.mjs`: wikimedia, NASA, Met Museum, Smithsonian
- EventCard component's existing fallback hierarchy handles any broken URLs gracefully

### Content Quality
- Every event follows the existing schema: date, title, brief, detail, facts[3], source
- All sources are real academic publications
- Writing style matches the existing storytelling tone — engaging, not encyclopedic
- Facts are surprising and specific, not generic

## Files Changed

### New Files
- `src/data/new-events-era01.ts` — 29 new events for Deep Origins
- `src/data/new-events-era02.ts` — 29 new events for Neanderthals & Early Humans
- `src/data/new-events-era03.ts` — 29 new events for Hunter-Gatherers
- `src/data/new-events-era04.ts` — 29 new events for Agricultural Revolution
- `src/data/new-events-era-05-07.ts` — 96 new events for Ancient Civilizations, Classical World, Medieval Era
- `src/data/new-events-era-08-10.ts` — 88 new events for Early Modern Period, Age of Revolutions, World Wars
- `src/data/new-events-era11-13.ts` — 87 new events for Cold War, Digital Age, Present Day

### Modified Files
- `src/data/eras.ts` — Added imports for all new event files, merge logic
- `src/components/Hero.tsx` — Updated counter from 130+ to 500+
- `next.config.mjs` — Added Wikimedia and museum image domains

## Build Status
- TypeScript: passes with zero errors
- Next.js production build: compiles successfully
- Page bundle: 453 kB (static prerender)
