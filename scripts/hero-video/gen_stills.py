#!/usr/bin/env python3
"""Render the four Hero film stills (16:9) from scripts/hero-video/briefs.json."""
import base64
import json
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

HERE = Path(__file__).parent
OUT = HERE / "stills"
OUT.mkdir(parents=True, exist_ok=True)
MODEL = "gemini-3-pro-image"
STYLE_GUIDE = (
    "Museum-grade tactile 3D miniature diorama staged inside a deep obsidian studio void (#06060b). Rich physical materials, "
    "dramatic chiaroscuro museum spotlighting, sculptural depth of field, subtle atmospheric particles, cohesive luxury editorial "
    "3D look similar to high-end Smithsonian or National Geographic physical miniatures rendered in Octane/Blender. "
    "CRITICAL RULES: Absolutely NO text, NO letters, NO numbers, NO watermarks, NO UI borders, NO split-screen frames. "
    "Fill the full 16:9 frame seamlessly with dark obsidian edges that fade cleanly."
)


def load_key() -> str:
    env = Path.home() / ".hermes" / ".env"
    for line in env.read_text().splitlines():
        if line.startswith("GEMINI_API_KEY="):
            return line.split("=", 1)[1].strip().strip("\"'")
    raise RuntimeError("no GEMINI_API_KEY")


def save_jpeg(raw: bytes, mime: str, out: Path):
    if "jpeg" in mime or "jpg" in mime or raw[:3] == b"\xff\xd8\xff":
        out.write_bytes(raw)
        return
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
        tmp.write(raw)
        tmp_path = Path(tmp.name)
    subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "95", str(tmp_path), "--out", str(out)],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tmp_path.unlink(missing_ok=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    key = load_key()
    shots = json.loads((HERE / "briefs.json").read_text())["shots"]
    only = set(sys.argv[1:])
    for shot in shots:
        if only and shot["id"] not in only:
            continue
        out = OUT / f"{shot['id']}-still.jpg"
        if out.exists() and out.stat().st_size > 20_000 and not only:
            print("cached", out.name)
            continue
        prompt = f"{STYLE_GUIDE}\n\n{shot['still_prompt']}"
        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "16:9", "imageSize": "2K"}},
        }
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={key}"
        req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={"Content-Type": "application/json"})
        d = json.loads(urllib.request.urlopen(req, timeout=180).read())
        done = False
        for p in (d.get("candidates") or [{}])[0].get("content", {}).get("parts", []):
            if "inlineData" in p:
                save_jpeg(base64.b64decode(p["inlineData"]["data"]), p["inlineData"].get("mimeType", ""), out)
                print("ok", shot["id"], out.stat().st_size)
                done = True
                break
        if not done:
            print("FAILED", shot["id"], json.dumps(d)[:300])


if __name__ == "__main__":
    main()
