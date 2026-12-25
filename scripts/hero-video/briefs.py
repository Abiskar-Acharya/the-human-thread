#!/usr/bin/env python3
"""Hero film briefs for The Human Thread landing page, reasoned by agy (Gemini 4 Neon)."""
import json, subprocess, tempfile
from pathlib import Path

OUT = Path(__file__).parent / "briefs.json"

SCHEMA = {
    "type": "object",
    "properties": {
        "concept": {"type": "string"},
        "shots": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "string"},
                    "title": {"type": "string"},
                    "era": {"type": "string"},
                    "accent_hex": {"type": "string"},
                    "still_prompt": {"type": "string"},
                    "motion": {"type": "string"},
                    "poster_alt": {"type": "string"},
                },
                "required": ["id", "title", "era", "accent_hex", "still_prompt", "motion", "poster_alt"],
            },
        },
    },
    "required": ["concept", "shots"],
}

STYLE = (
    "Museum-grade tactile 3D miniature diorama in a deep obsidian studio void (#06060b), rich physical materials, "
    "dramatic chiaroscuro museum spotlighting, sculptural depth of field, subtle atmospheric particles, luxury editorial "
    "3D look like a Smithsonian / National Geographic physical miniature rendered in Octane/Blender. "
    "ABSOLUTELY no text, letters, numerals, watermarks, UI frames or borders. Cinematic 16:9 composition with the "
    "subject weighted to the lower third and generous dark negative space in the upper and centre area where a website "
    "headline will sit."
)

P = f"""You are the film director for 'The Human Thread', a scroll-driven interactive timeline of 7 million years of human history (13 eras, 130 defining moments, 10 per era). The landing page is a near-black obsidian canvas (#06060b) with warm parchment text (#e8e4dd), Playfair Display italic headlines, a subtle starfield, and a centred headline 'The Human Thread' over the hero.

The site will play a SILENT, SEAMLESSLY LOOPING HERO FILM behind that headline. We generate one 16:9 still with an image model (Gemini image / Nano Banana), then animate it with slow camera moves and atmospheric additions locally, so each still must be composed to survive a slow 12-second push-in and a mirrored loop.

House style for stills: {STYLE}

Era accents (hex, for light colour only): 1 deep origins #b8864f, 2 neanderthals #a87a4a, 3 hunter-gatherers #9a7040, 4 agriculture #6b7a4b, 5 ancient civilizations #b89030, 6 classical world #8878b0, 7 medieval #6b5d4b, 8 early modern #8a5068, 9 revolutions #b04a3a, 10 world wars #5d7040, 11 cold war & space #4a8898, 12 digital #3a70b8, 13 present day #7a4ab0.

Design FOUR hero film shots (each 10-14s loop) that together read as one film about deep human time:
1) 'Origins' - deep time and fire (earliest eras), warm amber.
2) 'Monument' - the first civilisations and stone, burnished gold.
3) 'Knowledge' - the classical/modern turn: astronomy, parchment, instruments.
4) 'Thread' - the present/future: signal, light, connection, cool blue-violet.

Rules:
- One single, unmistakable focal subject per still, staged like a sculptural miniature diorama on a plinth or floating fragment in deep obsidian darkness — NOT a full-bleed landscape. Something a motion pass can breathe life into: embers, dust, mist, water, stars.
- The upper third must stay dark and calm (headline legibility). Weight the light and detail to the lower half.
- still_prompt: 110-150 words, one paragraph. Start with 'A museum-grade 3D ...'. Name exact materials, scale, composition, camera height, light colour, atmosphere. No people except tiny respectful silhouettes far away; no readable text anywhere.
- motion: 1-2 sentences describing the intended 12s loop motion for the animator: camera direction (slow push-in / drift / parallax), what drifts or rises (embers, dust, sparks, mist), and where warm/cool light breathes.
- poster_alt: one-sentence descriptive alt text for the poster frame.
- ids: 'origins', 'monument', 'knowledge', 'thread'.

Output ONLY the JSON object."""

d = tempfile.mkdtemp()
r = subprocess.run(["agy", "-p", P, "--model", "gemini-4-neon-high", "--output-format", "json",
                    "--json-schema", json.dumps(SCHEMA), "--effort", "high", "--print-timeout", "300s"],
                   cwd=d, capture_output=True, text=True, timeout=360)
env = json.loads(r.stdout.strip())
resp = env["response"] if isinstance(env["response"], str) else json.dumps(env["response"])
s = resp.find("{"); t = resp.rfind("}")
data = json.loads(resp[s:t + 1])
OUT.write_text(json.dumps(data, indent=1, ensure_ascii=False))
print("saved", OUT, "shots:", len(data["shots"]))
for shot in data["shots"]:
    print("-", shot["id"], shot["title"], len(shot["still_prompt"].split()), "words")
