#!/usr/bin/env python3
"""Step 1: agy (Gemini Neon) reasons about one event and writes a Nano Banana scene brief."""
import json, subprocess, sys, tempfile, os
from pathlib import Path
HERE = Path(__file__).parent
events = json.loads((HERE/"events-3-5.json").read_text())
STYLE_REF = ("A museum-grade 3D sculptural fossil cranium of Sahelanthropus tchadensis (Toumai) with deep heavy brow ridges and mineralized "
 "dark-ochre bone patina, half-emerged from layered wind-carved terracotta desert sandstone and fine Saharan sand grains, illuminated by dramatic "
 "warm amber-gold raking spotlighting against deep obsidian dark.")
SCHEMA = {"type":"object","properties":{
  "what_happened":{"type":"string"},"core_image":{"type":"string"},"accuracy_traps":{"type":"array","items":{"type":"string"}},
  "scene":{"type":"string"},"alt":{"type":"string"}},"required":["what_happened","core_image","accuracy_traps","scene","alt"]}
def prompt(e):
    return f"""You are the art director and historian for 'The Human Thread', a scroll timeline of human history. Each event card gets one 4:3 hero image made by an image model (Nano Banana) in a fixed house style: a museum-grade tactile 3D miniature diorama, staged in a dark obsidian studio void with dramatic raking light in the era's accent colour, rich physical materials. Reference example of the house style (for a different event): "{STYLE_REF}"

Do NOT use any tools or read any files. Answer from the event data below.

EVENT
Era: {e['era_name']} ({e['era_period']})   Accent colour: {e['accent']}
Date: {e['date']}
Title: {e['title']}
Brief: {e['brief']}
Detail: {e['detail']}
Facts: {json.dumps(e['facts'], ensure_ascii=False)}
Source: {e['source']}

THINK FIRST, then produce JSON:
- what_happened: 1-2 sentences, what this event actually IS and why it mattered.
- core_image: the single most iconic, specific, visually-legible object/place/moment that carries THIS event (not the era in general). Prefer a concrete, real artefact, site or action over an abstract symbol. If a famous real artefact exists (e.g. a named object in a museum), depict its true form.
- accuracy_traps: 2-4 specific things the image model is likely to get wrong (anachronistic materials, wrong architecture, wrong species/clothing, Hollywood clichés) and what is correct instead. Be concrete to the period and region.
- scene: the final image prompt, 60-110 words, one paragraph. Start with 'A museum-grade 3D ...' style wording. Name materials, scale, composition, the single focal subject, and a small number of supporting details taken from the event data (numbers, features, finds). Light with the accent colour ({e['accent']}) against deep obsidian. Bake the accuracy corrections in positively (say what IS there, avoid negatives). Humans may appear only as small, respectful miniature figures if the event is about people; otherwise show objects/places. ABSOLUTELY no text, letters, numerals, glyphs that read as modern writing; where the event is about writing or law, show the object with abstract, unreadable carved marks.
- alt: one-sentence accessible alt text starting with '3D diorama of'.
Output ONLY the JSON object."""
def run(e):
    out = HERE/"briefs"/f"{e['slug']}.json"
    out.parent.mkdir(exist_ok=True)
    if out.exists(): return out
    d = tempfile.mkdtemp()
    r = subprocess.run(["agy","-p",prompt(e),"--output-format","json","--json-schema",json.dumps(SCHEMA),"--effort","high","--print-timeout","240s"],
                       cwd=d,capture_output=True,text=True,timeout=300)
    env=json.loads(r.stdout.strip())
    if env.get("status")!="SUCCESS": raise RuntimeError(r.stdout[:400])
    resp=env["response"] if isinstance(env["response"],str) else json.dumps(env["response"])
    s=resp.find("{"); t=resp.rfind("}")
    data=json.loads(resp[s:t+1])
    data.update(slug=e["slug"],era_id=e["era_id"],raw_index=e["raw_index"],title=e["title"],accent=e["accent"])
    out.write_text(json.dumps(data,indent=1,ensure_ascii=False))
    return out
if __name__=="__main__":
    slugs=sys.argv[1:]
    for e in events:
        if not slugs or e["slug"] in slugs:
            print(run(e))
