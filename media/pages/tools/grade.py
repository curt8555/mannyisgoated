"""Grade the Higgsfield page stills to the hero's materials: floor pure #000, studio pure #fff.
Same curve as media/hero/tools/assemble.py, so stills and clip share one grade.
Usage: python3 media/pages/tools/grade.py  (reads media/pages/*.webp, writes media/pages/graded/*.jpg)"""
import glob, os
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(HERE, "graded")
os.makedirs(OUT, exist_ok=True)
x = np.arange(256)
LUT = np.interp(x, [0, 26, 238, 247, 255], [0, 0, 224, 255, 255]).astype(np.uint8)
for f in sorted(glob.glob(os.path.join(HERE, "*.webp"))):
    a = np.asarray(Image.open(f).convert("RGB"))
    g = LUT[a]
    name = os.path.splitext(os.path.basename(f))[0]
    Image.fromarray(g).save(os.path.join(OUT, name + ".jpg"), quality=88, optimize=True, progressive=True)
    floor = g[int(g.shape[0] * 0.95)]
    print(name, "floor max", floor.max(), "corner", g[20, 20])
