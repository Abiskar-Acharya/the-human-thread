#!/usr/bin/env python3
"""Stage 2 for Era 04 (curated 10): render each reasoned brief with the house
image model into staging (never overwrites live assets)."""
import argparse
import base64
import importlib.util
import json
import random
import time
import urllib.error
import urllib.request
import concurrent.futures as cf
from pathlib import Path

HERE = Path(__file__).parent
spec = importlib.util.spec_from_file_location("g3d", HERE.parent / "generate-3d-cards.py")
g = importlib.util.module_from_spec(spec)
spec.loader.exec_module(g)


def render(brief, model, key, outdir, force=False):
    out = outdir / f"{brief['slug']}.jpg"
    if out.exists() and out.stat().st_size > 10_000 and not force:
        return brief["slug"], "cached"
    prompt = (f"{g.STYLE_GUIDE}\n\nERA ATMOSPHERE: {g.ERA_VISUAL_TONES[brief['era_id']]}"
              f"\n\nSCENE: {brief['scene']}")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
    payload = {"contents": [{"parts": [{"text": prompt}]}],
               "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "4:3"}}}
    err = None
    for a in range(1, 6):
        try:
            req = urllib.request.Request(url, data=json.dumps(payload).encode(),
                                         headers={"Content-Type": "application/json"})
            d = json.loads(urllib.request.urlopen(req, timeout=180).read())
            for p in (d.get("candidates") or [{}])[0].get("content", {}).get("parts", []):
                if "inlineData" in p:
                    outdir.mkdir(parents=True, exist_ok=True)
                    g.save_as_jpeg(base64.b64decode(p["inlineData"]["data"]),
                                   p["inlineData"].get("mimeType", ""), out)
                    return brief["slug"], f"ok {out.stat().st_size}"
            err = "no image: " + json.dumps(d)[:200]
        except urllib.error.HTTPError as e:
            err = f"HTTP {e.code} {e.read()[:200]!r}"
            if e.code in (400, 401, 402, 403, 404):
                break
            time.sleep(min(40, 2.5 ** a + random.random() * 2))
        except Exception as e:
            err = repr(e)
            time.sleep(3 * a)
    return brief["slug"], "ERROR " + str(err)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default="gemini-3-pro-image")
    ap.add_argument("--slugs", default="")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    key = g.load_api_key()
    briefs = [json.load(open(f)) for f in sorted((HERE / "briefs-4").glob("*.json"))]
    if a.slugs:
        briefs = [b for b in briefs if b["slug"] in a.slugs.split(",")]
    outdir = HERE / "out" / "era4-v2"
    print(f"render {len(briefs)} briefs -> {outdir}", flush=True)
    with cf.ThreadPoolExecutor(a.workers) as ex:
        for s, st in ex.map(lambda b: render(b, a.model, key, outdir, a.force), briefs):
            print(s, st, flush=True)
