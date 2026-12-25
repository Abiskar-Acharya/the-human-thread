# Era 01 — Deep Origins · Scroll Film Board

**Runtime:** 12 shots × 5s = 60s of film, scrubbed across ~1200vh of scroll.
**Source of truth:** `src/data/eras.ts` (era 1) + the 10 curated picks in `src/data/featured.json` → `src/data/events/era01.ts` indices `[0, 5, 9, 19, 22, 25, 41, 45, 62, 73]`.
**Accent:** `#b8864f` (amber) into `#06060b` (black).

---

## 1. The story (treatment)

**Logline:** A single line of light runs across the bottom of the dark. The camera never stops tracking right along it, and over seven million years a lineage of apes stands up, picks up a stone, carries fire into a cave and scratches the first pattern into a shell. The line is the thread, and the scroll is what moves you along it.

**Three acts (establish → reveal → resolve):**

| Act | Shots | Beat | Emotional note |
|---|---|---|---|
| I · Standing up | 00–04 | Establish. Bodies, feet, trees, ash | Fragility. We're small and mostly hidden |
| II · The hand | 05–08 | Reveal. Jaw, stone, migration, the axe | Competence. The hands start to matter more than the feet |
| III · The mind | 09–11 | Resolve. Fire, faces, the first symbol | Recognition. For the first time it's *someone* |

**Director's rules**
1. **One camera move for the whole film: a slow, steady truck right.** Time runs left to right. Only the bookends change it: Shot 00 pushes in and Shot 11 pulls out.
2. **The horizon sits at the same height in every shot**, roughly 66% down the frame. That shared line is what lets the clips chain into what feels like one shot.
3. **No full hominin face until Shot 09.** Before that we only get feet, hands, silhouettes and bones. Fire gives the first face, lit from below. This also avoids AI's weakest output, the uncanny "caveman" face.
4. **Nobody speaks.** There was no language as we know it in this era, so all words are narrator V.O. and on-screen copy. The hominins only make breath, effort and contact sounds. Putting words in their mouths would break the site's content rule.
5. **Subject in the lower third, upper third dark and calm.** The HTML headline goes up there.

---

## 2. Global prompt blocks (paste into every still)

**STYLE (prefix):**
> Photoreal cinematic film still, 16:9, shot on ARRI Alexa 65 with a 35mm lens at f/2.8, natural documentary realism in the style of a BBC Natural History Unit frame. Subject weighted to the lower third; horizon line held at two-thirds frame height; the upper third falls off to near-black (#06060b), calm and empty, for a headline. Graded in warm amber (#b8864f) highlights with crushed, clean blacks, fine film grain, soft directional low-angle light, shallow depth of field.

**NEGATIVE (suffix):**
> No text, letters, numerals, watermarks, borders or UI. No modern humans, clothing, fur loincloths, spears, cave paintings, huts, pottery or metal. No Hollywood caveman styling. No dinosaurs. No lens flares or purple tones.

**MOTION LOCKDOWN (end of every motion prompt):**
> Single continuous shot, no cuts, no zoom, no pan, no rotation. Camera speed constant from first frame to last. Same scene throughout. Photoreal, 180° shutter motion blur.

**Tool path:** stills in Nano Banana / gpt-image-2 at 2K 16:9 → Kling 3.0 **start + end frame** mode (via Higgsfield) at 5s / 720p → Topaz 2× → ffmpeg to mp4 + webm + AVIF poster. For each shot, feed the previous clip's final frame in as the next clip's start frame.

---

## 3. Shot board

### SHOT 00 · Cold open · "The Thread" · 0:00–0:05
- **Beat:** establish the device
- **Still:** Near-total darkness. A single thin horizontal line of warm amber light runs across the frame at two-thirds height, softly glowing like a filament or a distant lava seam, with faint heat shimmer above it. Below the line is the barely-visible texture of dark volcanic ground. Above it, pure black. Minimal, elemental, quiet.
- **Motion:** `0–2s` line fades up from black · `2–5s` slow steady push-in toward the line, which brightens slightly and gains shimmer. *[lockdown]*
- **Sound:** low sub-bass room tone, one distant wind breath.
- **On-screen (HTML):** `ERA 01` (huge, translucent) · counter ticking to `7,000,000 years ago`
- **V.O.:** *(none, silence lands the counter)*
- **End frame → 01:** the amber line resolves into the low sunlit crest of a sand dune.

### SHOT 01 · c. 7 MYA · The Face That Launched a Species · 0:05–0:10
- **Beat:** establish (the oldest face)
- **Still:** Present-day Djurab Desert, northern Chad, at last light. Low sand dunes ripple to a flat horizon at two-thirds height. In the lower third, half-buried in wind-scoured sand, lies a dark, crushed, fossilised primate cranium (Sahelanthropus tchadensis, "Toumaï") with a heavy brow ridge, small braincase and distorted shape, mineral-stained deep brown. Fine sand grains streak across it in a low wind. The sky above fades from thin amber at the horizon to black.
- **Motion:** `0–2s` wind streams sand from left to right · `2–4s` grains slip off the brow ridge to show more of the skull · `4–5s` settles. Camera: slow steady truck right, low to the sand. *[lockdown]*
- **Sound:** dry wind hiss, sand ticking on bone.
- **On-screen:** `c. 7 MYA` · **The Face That Launched a Species** · "Toumaï, 'hope of life' in Goran"
- **V.O.:** "In the Chad desert, the wind gave back a face seven million years old. Its owner may have been one of the first to stand up."
- **End frame → 02:** truck right into the dark shadow of a dune, which becomes forest shade.

### SHOT 02 · c. 4.4 MYA · Walking in the Woods · 0:10–0:15
- **Beat:** establish (upright, but still in the trees)
- **Still:** Dappled woodland floor at Aramis, Ethiopia, 4.4 million years ago, with leaf litter, roots, fig trunks and humid shafts of amber light. Lower third, ground-level macro: a hominin foot (Ardipithecus ramidus) with long ape-like toes and a widely splayed, opposable big toe, half-gripping a surface root mid-step and carrying weight upright. Dark, hair-covered lower leg. The canopy above dissolves into deep shadow.
- **Motion:** `0–2s` foot grips the root · `2–4s` releases and rolls forward into a bipedal step out of frame right · `4–5s` leaf litter settles. Camera: slow steady truck right at ankle height. *[lockdown]*
- **Sound:** leaf crunch, insect drone, one soft exhale.
- **On-screen:** `c. 4.4 MYA` · **Walking in the Woods** · "She could grip branches with her feet."
- **V.O.:** "Ardi could still grip branches with her feet. She walked upright anyway, long before the forest gave way."
- **End frame → 03:** leaf litter greys over into a field of ash.

### SHOT 03 · c. 3.7 MYA · Footprints in the Ash · 0:15–0:20
- **Beat:** reveal (two of them, together)
- **Still:** Laetoli, Tanzania, 3.7 million years ago. A flat plain of fresh, damp grey volcanic ash under an overcast amber dusk. In the lower third, two parallel trails of small bipedal footprints run left to right side by side, crisp heel and toe impressions, one set smaller than the other. The first light raindrops pock the ash. A distant volcano (Sadiman) trails a thin smoke plume on the horizon at two-thirds height. Above, heavy dark sky.
- **Motion:** `0–3s` rain begins, drops pitting the ash beside the prints · `3–5s` rain thickens slightly. Camera: slow steady truck right along the trail, footprints passing beneath. *[lockdown]*
- **Sound:** first rain on soft ash, a far volcanic rumble.
- **On-screen:** `c. 3.7 MYA` · **Footprints in the Ash** · "24 metres. Two walkers, side by side."
- **V.O.:** "Two of them walked side by side through fresh ash. Then it rained, and the rain set their steps in place for 3.7 million years."
- **End frame → 04:** the horizon smoke fades out and the sky clears into stars.

### SHOT 04 · c. 3.2 MYA · Lucy in the Sky with Diamonds · 0:20–0:25
- **Beat:** reveal (ground by day, trees by night)
- **Still:** Hadar, Afar, Ethiopia, 3.2 million years ago at night. Open woodland by a dark river, with the horizon at two-thirds height. In the lower third stands one tall acacia-like tree, and in its crown crouches a small, slight hominin silhouette (Australopithecus afarensis, about 1.1 m tall) settling to sleep. Its rim is lit faintly amber by a low moon. Above, a dense band of stars, faint and calm against black.
- **Motion:** `0–3s` silhouette shifts its weight and settles · `3–5s` leaves stir in a slow breeze, stars static. Camera: slow steady truck right, the tree passing in parallax against the stars. *[lockdown]*
- **Sound:** night insects, river, one branch creak.
- **On-screen:** `c. 3.2 MYA` · **Lucy in the Sky with Diamonds** · "In Ethiopia, *Dinkinesh*: you are marvelous."
- **V.O.:** "Lucy walked on the ground and climbed into the trees. In Ethiopia they call her Dinkinesh. You are marvelous."
- **End frame → 05:** dawn breaks and the woodland behind the tree thins into grass.

### SHOT 05 · c. 2.8 MYA · The Birth of Genus Homo · 0:25–0:30
- **Beat:** reveal (climate changes, the genus appears)
- **Still:** Ledi-Geraru, Afar, 2.8 million years ago, at golden dawn. Wide open grassland with scattered dying trees at the horizon, two-thirds height. In the lower third, in eroding pale sediment, sits a fossil fragment of the left side of a lower jaw with five worn teeth (LD 350-1), half-exposed and mineral-brown, lit by raking amber light. Tall dry grass bends around it. Above, soft dark sky.
- **Motion:** `0–5s` grass waves in a steady wind, shadows shorten slightly as the light rises. Camera: slow steady truck right, passing the jaw in the foreground. *[lockdown]*
- **Sound:** wind through dry grass, a single bird.
- **On-screen:** `c. 2.8 MYA` · **The Birth of Genus Homo** · "Five teeth. One jaw. Our genus."
- **V.O.:** "The forests shrank and the grasslands spread. From that change came a jaw with five teeth, the earliest trace of our own genus."
- **End frame → 06:** grass gives way to a riverbed scattered with cobbles.

### SHOT 06 · c. 2.6 MYA · The Oldowan Revolution · 0:30–0:35
- **Beat:** reveal (the first edge)
- **Still:** Gona, Ethiopia, 2.6 million years ago. Low macro on a dry riverbed of rounded basalt and trachyte cobbles. In the lower third, two weathered hominin hands strike one cobble against another resting on the ground, and a sharp-edged flake is mid-split with a puff of rock dust. Earlier flakes lie scattered beside them. Raking amber sidelight; the background dissolves into black.
- **Motion:** `0–1.5s` hammerstone lifts · `1.5–2s` strike, flake breaks off, dust bursts · `2–5s` dust drifts and the hands turn the flake to the light. Camera: slow steady truck right at hand height. *[lockdown]*
- **Sound:** one sharp CRACK (the loudest sound in the act), then a fine stone ring.
- **On-screen:** `c. 2.6 MYA` · **The Oldowan Revolution** · "A million years of the same idea."
- **V.O.:** "One stone, then another, and now there's a sharp edge where there wasn't one. The idea lasted nearly a million years."
- **End frame → 07:** the dust haze becomes highland mist.

### SHOT 07 · c. 1.8 MYA · Out of Africa: The First Great Migration · 0:35–0:40
- **Beat:** reveal (leaving, and caring)
- **Still:** Dmanisi, Georgia, 1.8 million years ago. Volcanic highland plateau above a river confluence in cold blue-grey dawn mist, the horizon at two-thirds height. In the lower third, a small group of Homo erectus silhouettes, long-legged and tall, walk left to right along a ridge. One elder in the middle walks slower, stooped, with a younger figure beside him matching his pace. Amber rim light; the dark sky above is empty.
- **Motion:** `0–5s` the group walks steadily right, the elder slower, the companion staying beside him. Mist drifts. Camera: slow steady truck right, matching their pace. *[lockdown]*
- **Sound:** cold wind, footsteps on scree, one laboured breath.
- **On-screen:** `c. 1.8 MYA` · **Out of Africa** · "He had lost nearly every tooth, years before he died."
- **V.O.:** "Among the first to leave Africa was an old man who had lost nearly every tooth years before he died. Someone may have kept him alive."
- **End frame → 08:** the mist thins onto a stone working floor.

### SHOT 08 · c. 1.76 MYA · The Swiss Army Knife of the Stone Age · 0:40–0:45
- **Beat:** reveal (planning, symmetry, beauty)
- **Still:** Low macro on a hominin's open palm holding a finished Acheulean hand axe, teardrop-shaped, symmetrical, about 15 cm, knapped from warm banded quartzite with crisp flake scars catching amber light. The palm sits in the lower third over a ground strewn with flakes. Background falls to black, upper third empty.
- **Motion:** `0–3s` the hand slowly tilts the axe so light slides across its flake scars · `3–5s` holds still. Camera: slow steady truck right. *[lockdown]*
- **Sound:** soft stone-on-skin, a quiet low tone swelling.
- **On-screen:** `c. 1.76 MYA` · **The Swiss Army Knife of the Stone Age** · "50 to 70 strikes, in the right order."
- **V.O.:** "Fifty to seventy strikes in the right order. Sometimes from the most beautiful stone to hand. The design held for over a million years."
- **End frame → 09:** the amber light on the axe becomes firelight on a cave wall.

### SHOT 09 · c. 1 MYA · Taming the Red Flower · 0:45–0:50
- **Beat:** resolve begins (the first face)
- **Still:** Deep inside Wonderwerk Cave, South Africa, 1 million years ago. Banded ironstone walls fade into black. In the lower third burns a small, low fire of twigs and grass on an ash patch, scattered with burned bone fragments. Two Homo erectus faces crouch beside it, lit from below by orange firelight: heavy brows, broad noses, intent and calm. They are the first faces seen in the film. Smoke curls up into darkness.
- **Motion:** `0–2s` flames flicker, one figure feeds a twig in · `2–5s` firelight breathes on their faces, sparks rise and vanish into the dark. Camera: slow steady truck right at seated eye level. *[lockdown]*
- **Sound:** fire crackle, close and warm, with soft breathing. The music lifts here for the first time.
- **On-screen:** `c. 1 MYA` · **Taming the Red Flower** · "30 metres inside the cave. Too deep for any wildfire."
- **V.O.:** "Thirty metres inside a cave, where no wildfire reaches, there's ash and burned bone. Fire, carried in on purpose. Cooked food would feed a hungrier brain."
- **End frame → 10:** the firelight dims to riverlight on wet shell.

### SHOT 10 · c. 500,000 YA · The Dawn of the Symbolic Mind · 0:50–0:55
- **Beat:** resolve (the first pattern)
- **Still:** Bank of the Solo River at Trinil, Java, about 500,000 years ago, at dusk. Extreme macro in the lower third: hominin fingers hold a dark freshwater mussel shell, and the other hand draws a fossil shark tooth across it, scratching a fine zigzag line into the shell's surface, with pale shell dust in the groove. Warm amber glints on wet shell, and the river is a soft dark blur behind. The upper frame is black.
- **Motion:** `0–4s` the tooth completes the zigzag, one deliberate stroke at a time · `4–5s` the fingers pause, and the scratched line catches the light and glows faintly amber. Camera: slow steady truck right. *[lockdown]*
- **Sound:** a fine scratching, river lapping. The music holds one note.
- **On-screen:** `c. 500,000 YA` · **The Dawn of the Symbolic Mind** · "It sat in a museum drawer for 100 years before anyone saw it."
- **V.O.:** "On a river in Java, someone scratched a zigzag into a shell with a shark's tooth. It had no use that we know of. It was just a mark that meant something to the person making it."
- **End frame → 11:** the glowing zigzag straightens into the amber horizon thread.

### SHOT 11 · Handoff · "Not the only ones" · 0:55–1:00
- **Beat:** resolve into a clean composition
- **Still:** Same as Shot 00 (match it exactly): darkness with one thin amber line across at two-thirds height. Now a second, fainter, cooler line runs parallel just beneath it, a hint of Era 02's colour, and both lines continue off frame right.
- **Motion:** `0–5s` slow steady pull-out; both lines steady, the second slightly brightening. *[lockdown]*
- **Sound:** music resolves, wind breath, silence.
- **On-screen:** `300,000 years ago` · `ERA 02 →` **Neanderthals & Early Humans**
- **V.O.:** "Seven million years in, the thread was strong enough to carry us. But we weren't the only ones holding it."

---

## 4. Audio bed (one ambient track, not per-clip)

Scrubbed video has no usable audio, so play one ambient bed under the whole section that crossfades by act. **Prompt (Lyria / Suno instrumental):**
> Minimal cinematic ambient score, 60 seconds, 60 BPM, no drums. Opens on sub-bass drone and wind; act two adds a soft bowed low string and sparse hand-struck stone percussion; act three swells with a warm sustained cello and choir-like pad, resolving to a single held note and silence. Earthy, ancient, intimate, hopeful. No vocals, no melody hooks, no synth arpeggios.

V.O. options: record it yourself, or TTS with a warm, low, unhurried voice (Attenborough register, but not an imitation). Trigger each line on a scroll threshold rather than scrubbing it with the video. Captions always run in HTML.

---

## 5. Coding-agent brief (assembly)

> Turn the 12 Era 01 clips into one reversible scroll sequence inside the Era 01 section. Concatenate them into a single all-intra-frame mp4 (`-g 1`) plus an image-sequence fallback for Safari. Map scroll progress (GSAP ScrollTrigger, scrub: true, Lenis smooth scroll) to video time in both directions. The pinned section is 1200vh, 100vh per shot. Keep every heading, date, caption and V.O. line in real HTML, positioned in the dark upper third, fading in and out on per-shot thresholds. Never bake text into the video. Show the AVIF poster first; only load the film when the section enters view and `prefers-reduced-motion` is not set. Reduced motion shows the 12 posters as a static stack with the same copy.

---

## 6. Sources behind the V.O. (check before shipping)

- Brunet, M. et al. (2002). A new hominid from the Upper Miocene of Chad, Central Africa. *Nature* 418.
- White, T. D. et al. (2009). *Ardipithecus ramidus* and the paleobiology of early hominids. *Science* 326.
- Leakey, M. D. & Hay, R. L. (1979). Pliocene footprints in the Laetolil Beds at Laetoli. *Nature* 278.
- Johanson, D. C. & Taieb, M. (1976). Plio-Pleistocene hominid discoveries in Hadar, Ethiopia. *Nature* 260.
- Villmoare, B. et al. (2015). Early *Homo* at 2.8 Ma from Ledi-Geraru, Afar, Ethiopia. *Science* 347.
- Semaw, S. et al. (1997). 2.5-million-year-old stone tools from Gona, Ethiopia. *Nature* 385.
- Lordkipanidze, D. et al. (2005). The earliest toothless hominin skull. *Nature* 434.
- Lepre, C. J. et al. (2011). An earlier origin for the Acheulian. *Nature* 477.
- Berna, F. et al. (2012). Microstratigraphic evidence of in situ fire in the Acheulean strata of Wonderwerk Cave. *PNAS* 109.
- Joordens, J. C. A. et al. (2015). *Homo erectus* at Trinil on Java used shells for tool production and engraving. *Nature* 518.

**Accuracy flags:** "Someone may have kept him alive" (Shot 07) is a debated reading of D3444, which is why it says *may*. The Lucy tree-fall cause of death (Kappelman 2016) is contested, so the board shows her in a tree but never shows the fall.
