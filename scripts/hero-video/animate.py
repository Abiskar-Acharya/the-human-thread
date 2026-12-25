#!/usr/bin/env python3
"""Turn the four Hero stills into silent, seamlessly-looping 16s hero films.

Motion design per shot: sub-pixel slow push-in / pull-out camera breath (cosine),
parallax drift, drifting particle/ember field, breathing accent glow, plus
ffmpeg film grain + vignette + encode (mp4 h264 + webm vp9 + poster jpg).

Reads  scripts/hero-video/briefs.json
Stills public/videos/hero/<id>-still.jpg
Writes public/videos/hero/<id>-loop.mp4|webm, <id>-poster.jpg
"""
import json
import math
import random
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
OUT = ROOT / "public" / "videos" / "hero"

W, H = 1920, 1080
FPS = 24
HALF = 8.0               # seconds for one leg (push-in), loop = 2 * HALF
N = int(FPS * HALF * 2)  # total frames in the seamless loop
T = N / FPS

PARTICLE_PRESETS = {
    "origins":   dict(hue=(255, 176, 96),  count=70, size=(1.5, 5.0), rise=(0.02, 0.09), drift=(-0.02, 0.02), glow=3.2, intensity=1.00),
    "monument":  dict(hue=(232, 196, 128), count=60, size=(1.0, 3.4), rise=(0.008, 0.03), drift=(-0.03, 0.03), glow=2.6, intensity=0.70),
    "knowledge": dict(hue=(196, 186, 236), count=70, size=(1.0, 3.2), rise=(0.008, 0.035), drift=(-0.025, 0.025), glow=2.8, intensity=0.80),
    "thread":    dict(hue=(150, 150, 255), count=75, size=(1.2, 4.0), rise=(0.012, 0.05), drift=(-0.03, 0.03), glow=3.0, intensity=0.90),
}

SHOT_GLOW = {
    "origins":   (255, 150, 70),
    "monument":  (255, 196, 90),
    "knowledge": (170, 150, 235),
    "thread":    (130, 130, 255),
}


def make_sprite(rgb, radius, glow):
    """Soft luminous dot sprite (RGBA), additive-friendly."""
    rad = int(math.ceil(radius * glow)) + 2
    size = rad * 2 + 1
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    px = img.load()
    for y in range(size):
        for x in range(size):
            dx = x - rad
            dy = y - rad
            d = math.hypot(dx, dy)
            core = max(0.0, 1.0 - d / max(radius, 0.6)) ** 1.6
            halo = max(0.0, 1.0 - d / rad) ** 3.0 * 0.35
            a = min(1.0, core + halo)
            if a > 0.004:
                px[x, y] = (rgb[0], rgb[1], rgb[2], int(a * 255))
    return img


def make_glow_layer(rgb):
    """Very soft large radial tint added by screen blending (breathing light)."""
    g = Image.new("RGB", (W // 4, H // 4), (0, 0, 0))
    px = g.load()
    w4, h4 = g.size
    cx, cy = w4 * 0.5, h4 * 0.86
    maxd = math.hypot(w4 * 0.62, h4 * 0.95)
    for y in range(h4):
        for x in range(w4):
            d = math.hypot((x - cx) * 1.15, (y - cy)) / maxd
            f = max(0.0, 1.0 - d) ** 2.2 * 0.42
            if f > 0.003:
                px[x, y] = (int(rgb[0] * f), int(rgb[1] * f), int(rgb[2] * f))
    return g.resize((W, H), Image.BILINEAR)


def prepare_base(still: Path) -> Image.Image:
    """Crop the still to exactly 16:9 and upscale slightly so the camera can breathe."""
    im = Image.open(still).convert("RGB")
    w, h = im.size
    target_ratio = W / H
    if w / h > target_ratio:
        nw = int(round(h * target_ratio))
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(round(w / target_ratio))
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    # Working canvas 1.15x output so push-in never needs upscaling beyond source
    return im.resize((int(W * 1.15), int(H * 1.15)), Image.LANCZOS)


def camera(base: Image.Image, t: float) -> Image.Image:
    """Sub-pixel zoom + drift. t in seconds. Periodic in T -> seamless loop."""
    phase = 2 * math.pi * t / T
    zoom = 1.045 - 0.038 * math.cos(phase)          # 1.007 -> 1.083 -> 1.007
    drift_x = math.sin(phase) * 12.0                 # gentle lateral parallax
    drift_y = math.cos(phase * 0.5) * 3.0 * 0  # keep vertical breathing in zoom only

    bw, bh = base.size
    # window in base pixels for this zoom, centred
    win_w = bw / zoom
    win_h = bh / zoom
    cx = bw / 2 + drift_x
    cy = bh / 2 + drift_y
    x0 = cx - win_w / 2
    y0 = cy - win_h / 2
    # affine: output(x,y) -> base(x0 + x*win_w/W, y0 + y*win_h/H)
    a = win_w / W
    e = win_h / H
    return base.transform((W, H), Image.AFFINE, (a, 0, x0, 0, e, y0), resample=Image.BICUBIC)


def build_particles(preset: dict, seed: int):
    rnd = random.Random(seed)
    parts = []
    rgb = preset["hue"]
    for i in range(preset["count"]):
        size = rnd.uniform(*preset["size"])
        rise = rnd.uniform(*preset["rise"]) * H / T      # px per second (upwards)
        # quantise vertical speed so the loop closes: integer wraps of H over T
        wraps = max(1, int(round(abs(rise) * T / H)))
        vy = -wraps * H / T
        drift = rnd.uniform(*preset["drift"]) * W / T
        dwrap = int(round(abs(drift) * T / W)) or 0
        vx = (1 if drift >= 0 else -1) * dwrap * W / T
        parts.append(dict(
            x0=rnd.uniform(0, W), y0=rnd.uniform(0, H), vx=vx, vy=vy,
            size=size, phase=rnd.uniform(0, 2 * math.pi),
            pulse=rnd.choice([1, 1, 2, 3]),
            sprite=make_sprite(rgb, size, preset["glow"]),
            base_a=rnd.uniform(0.35, 1.0),
        ))
    return parts


def draw_particles(layer: Image.Image, parts, t: float, intensity: float):
    for p in parts:
        x = (p["x0"] + p["vx"] * t) % W
        y = (p["y0"] + p["vy"] * t) % H
        # pulsing brightness, periodic (integer pulses per loop)
        a = p["base_a"] * (0.55 + 0.45 * math.sin(p["phase"] + 2 * math.pi * p["pulse"] * t / T))
        a *= intensity
        if a <= 0.02:
            continue
        sp = p["sprite"]
        # wrap-aware paste
        sw, sh = sp.size
        for ox in (-W, 0, W):
            px_, py_ = x + ox - sw / 2, y - sh / 2
            if px_ < -sw or px_ > W:
                continue
            for oy in (-H, 0, H):
                py2 = py_ + oy
                if py2 < -sh or py2 > H:
                    continue
                if a < 0.99:
                    mask = sp.split()[3].point(lambda v, k=a: int(v * k))
                else:
                    mask = sp.split()[3]
                layer.paste(sp, (int(px_), int(py2)), mask)


def render(shot: dict):
    sid = shot["id"]
    still = HERE / "stills" / f"{sid}-still.jpg"
    base = prepare_base(still)
    preset = PARTICLE_PRESETS[sid]
    parts = build_particles(preset, seed=hash(sid) % 9999)
    glow = make_glow_layer(SHOT_GLOW[sid])

    mp4 = OUT / f"{sid}-loop.mp4"
    webm = OUT / f"{sid}-loop.webm"
    ff = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-vf", "noise=alls=4:allf=t,vignette=PI/7,eq=contrast=1.03:saturation=1.04,format=yuv420p",
        "-c:v", "libx264", "-preset", "slow", "-crf", "22", "-movflags", "+faststart",
        "-an", str(mp4),
    ]
    p = subprocess.Popen(ff, stdin=subprocess.PIPE)
    for i in range(N):
        t = i / FPS
        frame = camera(base, t)
        pl = Image.new("RGB", (W, H), (0, 0, 0))
        draw_particles(pl, parts, t, preset["intensity"])
        frame = ImageChops.screen(frame, pl)
        # breathing glow
        b = 0.62 + 0.38 * math.sin(2 * math.pi * t / T)
        frame = ImageChops.screen(frame, glow.point(lambda v, k=b: int(v * k)))
        p.stdin.write(frame.tobytes())
        if i % 24 == 0:
            print(f"  {sid} {i}/{N}", flush=True)
    p.stdin.close()
    if p.wait() != 0:
        raise RuntimeError("ffmpeg mp4 failed")
    # poster = first frame of the loop
    poster = OUT / f"{sid}-poster.jpg"
    Image.open(still).convert("RGB").resize((W, H), Image.LANCZOS).save(poster, quality=86, optimize=True)
    # webm vp9 for broad compatibility (slightly cheaper quality for size)
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(mp4),
        "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", "-row-mt", "1", "-deadline", "good",
        "-cpu-used", "2", "-an", str(webm),
    ], check=True)
    print("done", sid, mp4.stat().st_size // 1024, "KB mp4 |", webm.stat().st_size // 1024, "KB webm")


if __name__ == "__main__":
    shots = json.loads((HERE / "briefs.json").read_text())["shots"]
    only = set(sys.argv[1:])
    for shot in shots:
        if only and shot["id"] not in only:
            continue
        print("rendering", shot["id"], flush=True)
        render(shot)
