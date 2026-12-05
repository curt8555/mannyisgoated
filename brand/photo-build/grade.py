"""Grade the four authentic USA Valet photos (from usavaletparking.com/assets)
into the site's cinematic look and export responsive WebP crops.

Usage: python3 -I brand/photo-build/grade.py <source-dir> <out-dir>

Source photos are the 2400px upscales of the live site's /assets/*.jpg.
The grade: gentle S-curve, 18% desaturation, shadows pulled toward midnight
navy, highlights warmed, soft vignette. Crops are (left, top, right, bottom)
as fractions of the source frame.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)

SHADOW = np.array([12, 20, 38], dtype=np.float32) / 255  # midnight navy
HIGHLIGHT = np.array([246, 232, 208], dtype=np.float32) / 255  # warm ivory


def grade(im: Image.Image, strength: float = 1.0, vignette: float = 0.38) -> Image.Image:
    a = np.asarray(im.convert("RGB"), dtype=np.float32) / 255
    # S-curve
    a = a + 0.10 * strength * np.sin((a - 0.5) * np.pi) * (a * (1 - a)) * 4 * 0.5
    a = np.clip(a * 0.97 - 0.015, 0, 1)
    # desaturate
    lum = (a * [0.2126, 0.7152, 0.0722]).sum(axis=2, keepdims=True)
    a = lum + (a - lum) * (1 - 0.18 * strength)
    # split tone
    w_sh = np.clip(1 - lum * 2.2, 0, 1) ** 1.4
    w_hi = np.clip((lum - 0.55) * 2.2, 0, 1) ** 1.2
    a = a * (1 - 0.45 * strength * w_sh) + SHADOW * 0.45 * strength * w_sh
    a = a * (1 - 0.18 * strength * w_hi) + HIGHLIGHT * 0.18 * strength * w_hi
    # vignette
    h, w = a.shape[:2]
    y, x = np.ogrid[:h, :w]
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2) / np.sqrt(2)
    a = a * (1 - vignette * np.clip(d - 0.25, 0, 1) ** 1.6)[..., None]
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))


# name: (source, crop, widths)
JOBS = {
    "arrival": ("doors", (0, 0, 1, 1), [2400, 1600, 960]),
    "arrival-portrait": ("doors", (0.14, 0, 0.66, 1), [1200, 720]),
    "curb": ("valet", (0, 0, 1, 1), [2000, 1280, 800]),
    "curb-portrait": ("valet", (0.03, 0, 0.62, 1), [1000, 640]),
    "team": ("team", (0, 0, 1, 1), [2000, 1280, 800]),
    "team-portrait": ("team", (0.10, 0, 0.75, 1), [1000, 640]),
    "traffic": ("parking-control", (0, 0, 1, 1), [2000, 1280, 800]),
    "traffic-portrait": ("parking-control", (0.38, 0, 1, 1), [1000, 640]),
    # gallery details
    "detail-street": ("doors", (0, 0.05, 0.62, 0.78), [1400, 800]),
    "detail-lamps": ("doors", (0.30, 0, 0.82, 0.42), [1200, 720]),
    "detail-ticket": ("valet", (0.22, 0.50, 0.62, 1), [1000, 640]),
    "detail-signal": ("parking-control", (0.0, 0.05, 0.62, 0.70), [1200, 720]),
}

for name, (src, (l, t, r, b), widths) in JOBS.items():
    im = Image.open(SRC / f"{src}.jpg").convert("RGB")
    W, H = im.size
    im = im.crop((round(l * W), round(t * H), round(r * W), round(b * H)))
    g = grade(im)
    for w in widths:
        if w > g.width:
            continue
        h = round(g.height * w / g.width)
        out = g.resize((w, h), Image.LANCZOS)
        if w <= 1000:
            out = out.filter(ImageFilter.UnsharpMask(radius=1, percent=40, threshold=2))
        out.save(OUT / f"{name}-{w}.webp", "WEBP", quality=78, method=6)
    print(name, g.size)

# Open Graph image, 1200x630 from the arrival frame
im = Image.open(SRC / "doors.jpg").convert("RGB")
W, H = im.size
crop_h = W * 630 / 1200
og = grade(im.crop((0, round((H - crop_h) * 0.4), W, round((H - crop_h) * 0.4 + crop_h)))).resize((1200, 630), Image.LANCZOS)
og.save(OUT / "og.jpg", "JPEG", quality=84, optimize=True, progressive=True)
