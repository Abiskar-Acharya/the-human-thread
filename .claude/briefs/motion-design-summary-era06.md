# Motion Design Summary — Era 06 (Classical World)

Stage 2 output. Per-event detail is in `motion-design-brief-era06.md` (80 entries).
Counts: **KEEP 67 · REASSIGN 10 · BESPOKE 3**.

## BESPOKE — new archetypes to implement (in order)
1. **`enlightenment`** — meditative light-bloom with settling thought-particles
   under a Bodhi leaf.
   - Targets: "Buddha's Enlightenment" (primary); reuse for "Mahavira / Jainism".
   - Why: closest existing (`cuneiform`) renders a sacred awakening as
     bookkeeping. Highest reuse value.
   - Priority: high
2. **`gears`** — meshed bronze toothed wheels at coupled ratios, hand-crank + dial.
   - Targets: "The Antikythera Mechanism".
   - Why: no archetype shows clockwork (telescope=stars, industry=factory,
     circuit=electronics).
   - Priority: high
3. **`eruption`** — rising ash plume from a mountain, then falling ash burying a
   town outline.
   - Targets: "The Destruction of Pompeii".
   - Why: `architecture` builds (opposite of burial), `fire` is a hearth,
     `war` irrelevant.
   - Priority: high

All three derive color from the era accent via `color.ts` and are specified to
read on both #F5F1ED (light) and #06060b (dark).

## REASSIGN — route to a better EXISTING archetype (apply via explicit `event.animation`)
| Event | New archetype | Reason |
|-------|---------------|--------|
| Thales | `architecture` | eclipse anecdote wrongly routed to telescope |
| Panini | `cuneiform` | formal written/linguistic system |
| Ashoka's Transformation (c. 260 BCE) | `cuneiform` | "chose peace" + rock edicts; war contradicts the headline |
| Archimedes | `architecture` | mathematician, not the siege engineer |
| Eratosthenes | `telescope` | cosmic measurement, not "librarian" |
| Han Dynasty | `trade` | Silk-Road dynasty, not "magnetic compass" |
| The Silk Road (c. 200 BCE) | `trade` | the routes themselves |
| Marcus Aurelius | `cuneiform` | the written Meditations, not frontier wars |
| Roman Citizenship | `cuneiform` | inscribed legal decree, not warfare |
| Germanic Migrations | `migration` | refugee migrations, not "invasion" |

Implementation note: apply reassigns by setting `event.animation` explicitly on
the named events in `src/data/events/era06.ts` (surgical — avoids changing the
global keyword routing in motion-category.ts, which would affect other eras).
