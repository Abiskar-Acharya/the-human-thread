#!/usr/bin/env python3
"""
Parallel 3D card-face visual asset generator for The Human Thread.
Uses Google's Gemini image model (gemini-3-pro-image / Nano Banana Pro)
with concurrent worker threads to generate cohesive, museum-grade 3D
diorama artwork for all 130 curated event cards (10 per era x 13 eras).

Reads cards from scripts/cards-3d-manifest.json.
Reads GEMINI_API_KEY from environment or ~/.hermes/.env.
Never prints secrets.
"""

import argparse
import base64
import concurrent.futures
import json
import os
import random
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / "scripts" / "cards-3d-manifest.json"
OUT_DIR = ROOT / "public" / "images" / "cards-3d"
PLATES_DIR = ROOT / "public" / "images" / "plates"
TS_OUT_PATH = ROOT / "src" / "data" / "card-3d-visuals.ts"
MODEL = "gemini-3-pro-image"

STYLE_GUIDE = (
    "Museum-grade tactile 3D miniature diorama sculpture staged inside a deep obsidian "
    "studio void (#0b0b12). Rich physical materials, dramatic chiaroscuro museum spotlighting, "
    "sculptural depth of field, subtle atmospheric particles, cohesive luxury editorial 3D look "
    "similar to high-end Smithsonian or National Geographic physical miniatures rendered in Octane/Blender. "
    "CRITICAL RULES: Absolutely NO text, NO letters, NO numbers, NO watermarks, NO UI borders, "
    "NO split-screen frames. Fill the full 4:3 frame seamlessly with dark obsidian edges that fade cleanly."
)

ERA_VISUAL_TONES = {
    1: "Deep Origins (#b8864f warm amber-gold): primal volcanic earth, mineralized fossil bone, glowing hearth sparks emerging from deep geological time.",
    2: "Neanderthals & Early Humans (#a87a4a warm umber-brown): the slow kindling of consciousness — dim firelight catching in a dark cave, intimate, flickering umber warmth bleeding out of near-total darkness.",
    3: "Hunter-Gatherers (#9a7040 ochre-gold): explosive and alive — the sudden flowering of art, music, and myth; generous warm ochre-gold torchlight spilling across limestone, ivory, and Ice Age frost.",
    4: "Agricultural Revolution (#6b7a4b sage green): organic curves resolving into geometric order — mossy, photosynthetic sage-green and sun-gold warmth as humanity settles into permanence.",
    5: "Ancient Civilizations (#b89030 burnished gold): the gravity of stone, the permanence of empire, burnished gold glowing at the center of monumental river-valley civilizations against obsidian night.",
    6: "Classical World (#8878b0 dusty violet): thinking made visible — dusty violet glowing against near-black like starlight through marble, architectural clarity and celestial orbital mechanics.",
    7: "Medieval Era (#6b5d4b warm antique bronze-taupe): faith, stone, manuscript, and trade route — flickering candlelight, iron and incense, illuminated cathedrals and caliphates.",
    8: "Early Modern Period (#8a5068 deep rose-burgundy): discovery, science, and upheaval — compass brass, dark ocean swells, printing workshops, and celestial lenses bathed in mauve-burgundy chiaroscuro.",
    9: "Age of Revolutions (#b04a3a deep ember-red): fire, steam, and political upheaval — sparks, copper machinery, ink and parchment, the world remade by reason and revolution.",
    10: "World Wars (#5d7040 military olive-green): the weight of iron and industrial modernity — dark gunmetal, lab glass, fractured earth, muted olive-green like a uniform pulled from mud.",
    11: "Cold War & Space Age (#4a8898 cold teal-blue): the icy tension between two poles — radar screens, aluminum satellites, lunar dust, and historic acts of human liberation cutting through cold steel-teal light.",
    12: "Digital Age (#3a70b8 electric cobalt blue): humanity wiring itself together at the speed of light — fiber-optic glass, glowing cobalt nodes, biotech crystal, and solemn modern memorials.",
    13: "Present Day (#7a4ab0 deep ultraviolet-violet): fractal acceleration at an inflection point — ultraviolet laser light, neural crystal, orbital engineering, standing at a threshold we cannot yet see across.",
}

CREDIT_3D = "Bespoke 3D editorial diorama · The Human Thread"
CREDIT_PLATE = "Bespoke editorial museum plate · The Human Thread"


def load_manifest() -> list[dict]:
    return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))


def load_api_key() -> str:
    if os.environ.get("GEMINI_API_KEY"):
        return os.environ["GEMINI_API_KEY"]
    env_path = Path.home() / ".hermes" / ".env"
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                if k.strip() == "GEMINI_API_KEY":
                    return v.strip().strip("\"'")
    raise RuntimeError("GEMINI_API_KEY not found in environment or ~/.hermes/.env")


def save_as_jpeg(raw: bytes, mime: str, out_path: Path) -> int:
    """Save image bytes as JPEG. If PNG/WebP is returned, convert cleanly via macOS sips."""
    if "jpeg" in mime or "jpg" in mime or raw[:3] == b"\xff\xd8\xff":
        out_path.write_bytes(raw)
        return len(raw)

    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
        tmp.write(raw)
        tmp_path = Path(tmp.name)
    try:
        subprocess.run(
            ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "90", str(tmp_path), "--out", str(out_path)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        return out_path.stat().st_size
    finally:
        tmp_path.unlink(missing_ok=True)


def generate_one(card: dict, api_key: str, force: bool = False) -> dict:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / f"{card['slug']}.jpg"
    if out_path.exists() and out_path.stat().st_size > 10_000 and not force:
        return {"slug": card["slug"], "status": "cached", "path": str(out_path)}

    era_tone = ERA_VISUAL_TONES.get(card["era_id"], "")
    prompt = f"{STYLE_GUIDE}\n\nERA ATMOSPHERE: {era_tone}\n\nSCENE: {card['scene']}"
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={api_key}"
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["IMAGE"],
            "imageConfig": {"aspectRatio": "4:3"},
        },
    }

    last_err = None
    for attempt in range(1, 7):
        try:
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
            )
            with urllib.request.urlopen(req, timeout=150) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            candidates = data.get("candidates") or []
            if not candidates:
                last_err = f"Empty candidates: {json.dumps(data)[:240]}"
            else:
                parts = candidates[0].get("content", {}).get("parts", [])
                for p in parts:
                    if "inlineData" in p:
                        raw = base64.b64decode(p["inlineData"]["data"])
                        mime = p["inlineData"].get("mimeType", "image/jpeg")
                        size = save_as_jpeg(raw, mime, out_path)
                        return {
                            "slug": card["slug"],
                            "status": "ok",
                            "path": str(out_path),
                            "bytes": size,
                            "mime": mime,
                        }
                last_err = f"No inlineData in response: {json.dumps(candidates[0])[:240]}"
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")[:300]
            last_err = f"HTTP {e.code}: {body}"
            if e.code in (401, 402, 403):
                # Do not retry auth or billing exhaustion errors
                break
            if e.code == 400 and "imageConfig" in payload["generationConfig"]:
                del payload["generationConfig"]["imageConfig"]
                continue
            if e.code in (429, 500, 502, 503, 504):
                backoff = min(45.0, (2.5 ** attempt) + random.uniform(0.5, 2.5))
                time.sleep(backoff)
                continue
        except Exception as e:
            last_err = f"{type(e).__name__}: {e}"
        time.sleep(min(20.0, 2.0 * attempt + random.uniform(0.2, 1.2)))

    return {"slug": card["slug"], "status": "error", "error": last_err}


def sync_typescript_registry(cards: list[dict]) -> int:
    """Write src/data/card-3d-visuals.ts with 3D dioramas taking priority over bespoke SVG plates."""
    lines = [
        "// Auto-synced from scripts/cards-3d-manifest.json by scripts/generate-3d-cards.py.",
        "// Bespoke 3D museum-diorama and editorial plate visuals keyed by `${eraId}:${rawEventIndex}`.",
        "",
        "export interface Card3DVisual {",
        "  src: string;",
        "  alt: string;",
        "  credit: string;",
        '  kind: "3d" | "plate";',
        "}",
        "",
        "export const CARD_3D_VISUALS: Record<string, Card3DVisual> = {",
    ]
    count = 0
    for card in cards:
        jpg_path = OUT_DIR / f"{card['slug']}.jpg"
        svg_path = PLATES_DIR / f"{card['slug']}.svg"
        if jpg_path.exists() and jpg_path.stat().st_size >= 10_000:
            src = f"/images/cards-3d/{card['slug']}.jpg"
            credit = CREDIT_3D
            kind = "3d"
        elif svg_path.exists() and svg_path.stat().st_size >= 500:
            src = f"/images/plates/{card['slug']}.svg"
            credit = CREDIT_PLATE
            kind = "plate"
        else:
            continue
        key = f"{card['era_id']}:{card['raw_index']}"
        alt = card["alt"].replace("\\", "\\\\").replace('"', '\\"')
        lines.append(f'  "{key}": {{')
        lines.append(f'    src: "{src}",')
        lines.append(f'    alt: "{alt}",')
        lines.append(f'    credit: "{credit}",')
        lines.append(f'    kind: "{kind}",')
        lines.append("  },")
        count += 1
    lines.append("};")
    lines.append("")
    TS_OUT_PATH.write_text("\n".join(lines), encoding="utf-8")
    return count


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Regenerate existing images")
    parser.add_argument("--workers", type=int, default=6, help="Parallel Gemini workers")
    parser.add_argument("--era", type=str, default="", help="Comma-separated era IDs to generate (e.g. 1,2,3)")
    parser.add_argument("--slug", type=str, default="", help="Single slug to generate")
    parser.add_argument("--dry-run", action="store_true", help="List pending items without calling API")
    parser.add_argument("--sync-ts", action="store_true", help="Only sync src/data/card-3d-visuals.ts from disk")
    args = parser.parse_args()

    all_cards = load_manifest()

    if args.sync_ts:
        synced = sync_typescript_registry(all_cards)
        print(f"Synced {synced}/{len(all_cards)} visuals to {TS_OUT_PATH}")
        return

    selected = all_cards
    if args.era:
        era_ids = {int(x.strip()) for x in args.era.split(",") if x.strip()}
        selected = [c for c in selected if c["era_id"] in era_ids]
    if args.slug:
        selected = [c for c in selected if c["slug"] == args.slug]

    pending = [
        c for c in selected
        if args.force or not (OUT_DIR / f"{c['slug']}.jpg").exists()
    ]
    print(f"Manifest: {len(all_cards)} total | Selected: {len(selected)} | Pending: {len(pending)}", flush=True)

    if args.dry_run:
        for c in pending:
            print(f"  [era {c['era_id']:02d} raw {c['raw_index']:02d}] {c['slug']} — {c['title']}")
        return

    if not pending:
        synced = sync_typescript_registry(all_cards)
        print(f"All selected cards already cached. Synced {synced}/{len(all_cards)} visuals to {TS_OUT_PATH}")
        return

    api_key = load_api_key()
    t0 = time.time()
    results = []
    done_count = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futs = [pool.submit(generate_one, c, api_key, args.force) for c in pending]
        for fut in concurrent.futures.as_completed(futs):
            res = fut.result()
            results.append(res)
            done_count += 1
            print(f"[{done_count}/{len(pending)}] " + json.dumps(res), flush=True)
            # Periodically sync TS registry so partial progress stays valid
            if done_count % 10 == 0:
                sync_typescript_registry(all_cards)

    synced = sync_typescript_registry(all_cards)
    ok = [r for r in results if r["status"] in ("ok", "cached")]
    err = [r for r in results if r["status"] == "error"]
    print(f"\nDone in {time.time() - t0:.1f}s: {len(ok)} ok, {len(err)} errors | Registry synced: {synced}/{len(all_cards)}")
    if err:
        print("FAILED SLUGS:", ", ".join(r["slug"] for r in err))
        sys.exit(1)


if __name__ == "__main__":
    main()
