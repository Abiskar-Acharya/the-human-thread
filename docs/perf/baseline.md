# Performance and legibility baseline

Stage 0 of the three-pane restructure: measurements only, no UI changes. Every
later stage reruns the same scripts and adds a row to the tracking table, so
the stages stay comparable.

## Tracking table

One row per stage. Medians of 3 runs unless noted. Budgets are the end-state
targets from the brief.

| Stage | First-load JS `/` | JS transferred | LCP | CLS load | CLS scroll | Panel open p95 (INP) | Long tasks, 30 s scroll 1x | Long tasks, 30 s scroll 4x | Dropped frames 4x | Scrolled at 4x (of 60,000 px input) | DOM at load | DOM, worst case | AA failures at rest (dark / light) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Budget** | — | — | — | < 0.02 | < 0.02 | **< 100 ms** | — | **0** | — | — | — | **flat with event count** | **0 / 0** |
| before (`5bdbc1d`+`42d8e6a`) | 761 kB | 969 kB | 2,160 ms | 0.0014 | 0.0026 | **600 ms** | 344 | **113** (max 642 ms) | 95.9 % | 4,500 px | 2,426 | **17,219** | **52 / 80** styles (300 / 762 runs) |
| stage 1a (`f01360f`, first three-pane cut) | 749 kB | 734 kB | 2,180 ms | 0.0014 | 0.0002 | 176 ms | 7 | 237 (max 272 ms) | 84.6 % | 11,500 px | 3,413 | 3,677 | 0 / 3 styles (0 / 6 runs) |
| **stage 1** (`4ec1ca0`) | **748 kB** | **733 kB** | 2,200 ms | 0.0014 | 0.0004 | **192 ms** ¹ | **2** | 241 (max 311 ms) | 80.3 % | **13,300 px** | 3,077 | **3,588** | **0 / 0** |

¹ 13 opens per run instead of 26 (39 in total): with two-row blocks, the
"seventh card" selector found no element, so only each era's first card was
sampled. Fixed in the script for the next stage.

"DOM, worst case": before, every era's full list expanded; from stage 1, the
DOM after walking every era top to bottom. Every event is a card, but only
the row blocks near the viewport are mounted, so the node count no longer
scales with the number of events.

Raw data: `before.json` (every sample, all 3 runs), `before-dom.json`,
`before-contrast.json`, `dataset.json`, and the run-1 Chrome traces in
`traces/before-scroll-{1x,4x}.json.gz` (open in DevTools → Performance → Load
profile, or ui.perfetto.dev).

## How it was measured

```bash
npm run build && npm run start                       # production server, never next dev
node scripts/perf-measure.mjs --label before --runs 3 --keep-trace
node scripts/perf-measure.mjs --label before --dom-only
node scripts/contrast-audit.mjs --label before
bun scripts/dataset-stats.ts
```

- **Environment:** headless Chromium 141 (Playwright 1.56.1), 1440×900,
  dark theme, 4-core container, 15 GB RAM, **no GPU**. Chromium composites
  and rasterises in software here: the GPU process's compositor thread is
  busy ~27 s of every 30 s scroll. Frame-rate numbers are therefore
  pessimistic in absolute terms. They're still valid for before/after
  comparison on this machine, and main-thread numbers (long tasks, INP) are
  much less affected. For representative absolute numbers, rerun on a
  machine with a GPU using `--headed`.
- **Panel open:** one featured card and one chronicle row per era (26 opens
  per run, 78 in total). Each open is a real mouse click. The metric is the
  click's Event Timing duration (input → next paint, the same measure as
  INP), taking the longest event in the interaction. Opens under the 16 ms
  Event Timing threshold count as 16 ms. A secondary metric, click → second
  rAF after the dialog mounts, is in `before.json`.
- **Scroll:** 30 s of wheel input, 100 px every 50 ms (wall-clock paced,
  nominally 2,000 px/s), run once unthrottled and once at 4x CPU throttle,
  under a Chrome trace. Long tasks are renderer main-thread
  `ThreadControllerImpl::RunTask` events over 50 ms; the browser's own
  `longtask` observer is recorded alongside as a cross-check. Dropped
  frames come from `requestAnimationFrame` gaps (each gap of n×16.7 ms
  counts n−1 drops).
- **DOM:** `document.getElementsByTagName('*').length` at load, and after
  walking every era, with lists collapsed and then with every era's full
  list expanded.
- **Contrast:** WCAG AA at computed styles, in both themes. Colour is
  alpha-composited over the stack of ancestor backgrounds, with ancestor
  opacity applied. The audit steps down the whole page and only measures
  text in the settled band of the viewport (56–470 px), where scroll-linked
  entrances have finished. It also audits an opened reading panel. Text
  caught mid-transition (opacity chain < 0.95) is reported separately.
  Ornament runs (`///`, `·`) and `aria-hidden` content are skipped.
  Gradients and background images aren't sampled; the solid colour beneath
  them is used.

Corrections made while building the baseline, so later stages don't repeat
them:
- **Long tasks:** Chrome traces wrap every task as `RunTask` around
  `ThreadControllerImpl::RunTask`. Counting both doubled the long-task
  count; only the inner event is counted now.
- **Panel samples:** the first pass sampled only the chronicle rows,
  because featured cards mount lazily near the viewport. The script now
  scrolls to each era before clicking.
- **Contrast parsing:** computed `color-mix()` values come back as
  `color(srgb …)`, which the first pass couldn't parse.
- **Contrast timing:** the first pass audited cards mid-entrance. Both
  passes inflated the failure counts.

## Results in detail

### Load
| | run 1 | run 2 | run 3 | median |
|---|---|---|---|---|
| LCP | 2,384 ms | 2,096 ms | 2,160 ms | **2,160 ms** |
| CLS during load | 0.0014 | 0.0014 | 0.0014 | 0.0014 |
| DOM nodes after load | | | | 2,426 |

`next build`: `/` is 673 kB route + 88.3 kB shared = **761 kB first-load
JS**, and `/_not-found` is 89.2 kB. In the browser, 969 kB of JS is
transferred and 3,014 kB decoded. The page chunk alone is 1.76 MB decoded,
because all 1,015 events' text (detail, facts, sources) ships in the
initial bundle.

### Reading panel open
| | p50 | p95 | worst |
|---|---|---|---|
| All opens (Event Timing) | 396 ms | **600 ms** | 792 ms |
| From a featured card | 496 ms | 656 ms | |
| From a chronicle row | 304 ms | 432 ms | |
| Click → first frame with dialog (p95) | | 342 ms | |

Every open is 3–6x over the 100 ms budget. Card opens cost more than row
opens. The card path measures the card's rect, mounts the portal, starts a
520 ms FLIP that animates `top`/`left`/`width`/`height` (layout every
frame), and mounts a second copy of the event's animation inside the panel.

### Scroll, 30 s
| | 1x CPU | 4x CPU |
|---|---|---|
| Long tasks > 50 ms (trace) | 344 (337–350) | 113 (103–119) |
| Long tasks (in-page observer, cross-check) | 379–404 | 135–145 |
| Long-task total | 22–27 s of 30 s | 28.5–29.6 s of 30 s |
| Longest task | 153–197 ms | 478–660 ms |
| Long-task spread | 315 at 50–100 ms, 35 at 100–250 ms | 4 at 50–100, 41 at 100–250, 58 over 250 ms |
| Frames painted | 284–326 (~10 fps) | 89–94 (~3 fps) |
| Dropped frames | 87.7 % | 95.9 % |
| p95 frame time | 233 ms | 767 ms |
| Distance scrolled (of 60,000 px of input) | 10,950–12,750 px | 4,200–4,500 px |
| CLS during scroll | 0.0026 | 0.0001 |
| Busy time, renderer main thread | 28.8 s | 29.7 s |
| Busy time, GPU-process compositor (software) | 27.6 s | 25.4 s |

The 4x figure has fewer long tasks than 1x only because each task is longer
and fewer fit in the window. The main thread is saturated in both cases.
The distance row matters most: Lenis drives scrolling from JavaScript, so
when the main thread stalls, the page stops moving. 60,000 px of wheel
input produced 4,500 px of scroll at 4x.

**Where main-thread time goes** (CPU profile, 1x scroll, run 1):

| Self time | Share | What it is |
|---|---|---|
| native rendering (`(program)`: style, layout, paint, layerize) | 36 % | driven by the animated properties below |
| framer-motion (`5187-*.js`; hot path `measureScroll`) | 17 % | a `useScroll` per card (helix entrance: 7 scroll-linked values each), plus per-section, chapter, ProgressThread and Deep Time scale scroll hooks |
| react-dom (`fd9d1056-*.js`) | 10.5 % | re-renders on scroll: EraNav keeps `scrollProgress` in state and re-renders its 13 buttons; `page.tsx` sets state on every scroll-progress change |
| app code (`page-*.js`) | 7 % | EraNav render; the StarField canvas loop, which keeps drawing after the hero is off-screen; `getBoundingClientRect` in tether code |
| GC | 2.4 % | |
| three.js (`6496.*.js`) | 0.7 % | JS cost is small; its cost is in the software compositor |

### DOM size
| State | Nodes | SVG nodes | Event rows | Featured cards mounted | Page height |
|---|---|---|---|---|---|
| After load | 2,426 | | | | |
| After the 30 s scroll | 3,960 | | | | |
| All eras walked, lists collapsed | 6,533 | 1,181 | 104 | 79 | 100,084 px |
| All eras walked, all lists expanded | **17,219** | 2,331 | 1,015 | 102 | 168,351 px |

Expanded lists add about 11.7 nodes per event, and lazily mounted cards
never unmount. Node count currently grows linearly with event count. The
walk doesn't mount every featured card (79–102 of 130): it moves faster
than lazy rows mount when the main thread is this busy.

### Contrast (WCAG AA, computed styles)
| | Text styles failing at rest | Text runs failing at rest | Failing styles < 11 px | Below AA mid-transition |
|---|---|---|---|---|
| Dark | 52 of 159 | 300 of 1,531 | 28 | 493 of 723 runs |
| Light | 80 of 167 | 762 of 1,563 | 38 | 455 of 551 runs |

Worst at rest (dark / light, size):
- Source citation (`text-parchment-dim/45`): 2.17 / **1.73**:1, 10.5 px
- Stat labels, e.g. "Population Peak" (`/50`): 2.43 / **1.85**:1, 9 px
- Panel meta "· 1 of 78", "Led to" (`/50`; added in the last round): 2.43 / 1.85:1, 10 px
- "Read the story" card hint (`/55`): 2.55 / 1.90:1, 10 px
- Thread-link sublabels (`/55`): 2.72 / 1.98:1, 10 px
- "Chapter 01" (`/70`, light): 2.46:1, 10 px
- Era accent as text in light theme, e.g. era 05 `#b89030` on cream: 2.51–2.64:1. This hits the period badge, sidebar period, date badges and the Featured badge. The 96 px era `<h2>` needs only 3:1 and still fails at 2.64:1.
- Dark-theme dark accents, e.g. era 07 `#6b5d4b` on `#06060b`: 2.57–3.17:1

This corroborates the audit in the brief (2.64:1 light accents, 1.4–3.0:1
muted meta). Chapter intros scrub opacity with scroll, so most of their
text is below AA most of the time it's on screen ("mid-transition").

### Dataset (`dataset.json`)
| Field (chars) | min | p10 | p50 | p90 | p99 | max |
|---|---|---|---|---|---|---|
| title | 13 | 24 | 42 | 56 | 66 | 79 |
| brief | 65 | 85 | 120 | 164 | 197 | 222 |
| detail | 630 | 780 | 933 | 1,137 | 1,342 | 1,446 |
| each fact | 33 | 51 | 111 | 166 | 193 | 224 |
| date | 4 | 7 | 10 | 14 | 22 | 23 |

1,015 events. Per era: 89, 76, 76, 76, 78, 80, 79, 77, 80, 76, 77, 76, 75.
Coverage:

| | Events | Share |
|---|---|---|
| image | 210 | 20.7 % |
| explicit `animation` | 46 | 4.5 % (all others use the derived archetype) |
| outbound connections | 8 events, 10 links, 10 distinct targets | 0.8 % |
| `model3d` / `animationPath` | 0 / 0 | |

Layout implications: titles reach 79 chars, so TOC rows need 2 lines or
truncation, and dates reach 23 chars ("c. 770,000 – 230,000 YA"), so the
TOC date column must wrap or be wide.

| Era | events | image | animation | featured w/ image | featured w/ animation |
|---|---|---|---|---|---|
| 01 | 89 | 13 | 10 | 5 | 7 |
| 02 | 76 | 2 | 11 | 1 | 7 |
| 03 | 76 | 6 | 0 | 4 | 0 |
| 04 | 76 | 6 | 1 | 5 | 1 |
| 05 | 78 | 18 | 2 | 6 | 2 |
| 06 | 80 | 24 | 14 | 3 | 8 |
| 07 | 79 | 19 | 0 | 10 | 0 |
| 08 | 77 | 22 | 3 | 6 | 3 |
| 09 | 80 | 25 | 0 | 8 | 0 |
| 10 | 76 | 23 | 2 | 8 | 2 |
| 11 | 77 | 14 | 3 | 4 | 3 |
| 12 | 76 | 23 | 0 | 10 | 0 |
| 13 | 75 | 15 | 0 | 5 | 0 |

## Found while measuring (not fixed in Stage 0)

1. **Console error on every run:** `<line> attribute y1/y2: Expected length,
   "undefined"`. Likely source: `TidelineAnimation.tsx:48`, where `y1`/`y2`
   are keyframed while playing and the paused `animate` state drops them.
2. **The StarField canvas never stops.** Its rAF loop keeps drawing after
   the hero scrolls out of view.
3. **Lenis makes scrolling main-thread-bound.** Under load the page stops
   following the wheel (4,500 of 60,000 px at 4x).
4. **`page.tsx` sets React state on every scroll-progress change** to feed
   the three.js canvas, which re-renders the page root during scroll.
5. **All event text ships in the initial bundle** (1.76 MB decoded page
   chunk).
6. **Featured picks aren't pinned.** `featuredIndices()` scores images +3,
   so fetching images would re-pick about 50 of the 130 headline cards.
   Fix in Stage 1: freeze the current picks to `src/data/featured.json`.
   Don't run `images:fetch` before then.
7. **The panel FLIP animates `top`/`left`/`width`/`height`,** which is
   layout-bound, and a second copy of the event's animation mounts inside
   the panel.

## Stage 1 — what changed and what the numbers say

**Structure.** Sticky era table of contents on the left. Every event as a
card in the centre: 1,015 cards, chronological, with featured events as
double-width cards. A persistent reading pane on the right that swaps
content in place and never scrolls the stream. A scrollable time ruler
along the bottom. Native scroll (Lenis removed). The three.js background,
helix, chapter intros, tethers and modal panel are gone, along with six
dependencies.

**Against the baseline (same machine, same script):**
- **Scrolling at 1x:** long tasks 344 → 2, dropped frames 87.7 % → 29.5 %,
  distance actually scrolled 12,750 → 49,200 px of 60,000.
- **Scrolling at 4x:** the page moves 3x further (4,500 → 13,300 px). The
  longest task halves (642 → 311 ms). Main thread busy time drops from
  29.7 s to about 23 s of 30. **The zero-long-task budget is not met.** The
  remaining time is paint and layerize of the card visuals in the
  software-composited container (see `traces/after-stage-1-scroll-4x.json.gz`).
  The count of long tasks went *up* (113 → 241) because each task got
  shorter; more of them fit in the window.
- **Opening an event:** p95 600 → 192 ms, p50 396 → 128 ms. **The 100 ms
  budget is not met.** What remains is React rendering the reading pane and
  the TOC list (up to 89 rows) on every open.
- **DOM:** worst case 17,219 → 3,588 nodes, and it no longer grows with the
  number of events.
- **Contrast:** 52 / 80 failing text styles → 0 / 0 at computed styles in
  both themes. Two new tokens: `--color-meta` (5.9:1 light, 6.6:1 dark) and
  `--accent-ink` (each era's accent mixed toward body text: worst era 5.0:1
  light, about 5:1 dark). Every caption under 12 px was removed.
- **CLS** stays below 0.001. **Console errors** dropped from 2 to 0 (the
  Tideline SVG fix).

**Still open:** the 4x long-task and 100 ms panel budgets; the per-event
data still ships in the initial bundle (the page chunk is about 1.7 MB
decoded); and only 210 of 1,015 events have photos, because the image hosts
are blocked from this environment. Run `npm run images:fetch` locally,
review the report, then commit.
