"""Assemble the USA Valet hero clip: main shot + aligned bridge, graded.

Usage: python3 assemble.py raw-1080.mp4 bridge-1080.mp4 out_dir
Splice: main[0..82] + bridge[1..96 step 2] (translation-ramped to meet both
joins) + main[93..120] + 8-frame hold, 4-frame blend into join 2. Grade: floor -> #000, studio -> #fff,
everything else compressed to <= #e0 so darken-blended letters sit behind.
"""
import subprocess, sys, numpy as np, cv2
W, H = 1920, 1080
main_f, bridge_f, out = sys.argv[1:4]

def frames(f):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3)

M = list(frames(main_f)); B = list(frames(bridge_f))
g = lambda a: cv2.cvtColor(a, cv2.COLOR_RGB2GRAY).astype(np.float32)
(s1x, s1y), _ = cv2.phaseCorrelate(g(M[82]), g(B[0]))    # bridge start vs main 82
(s2x, s2y), _ = cv2.phaseCorrelate(g(B[96]), g(M[93]))   # main 93 vs bridge end
start_off = np.array([-s1x, -s1y]); end_off = np.array([s2x, s2y])
print('offsets', start_off.round(1), end_off.round(1))

def shift(a, off):
    m = np.float32([[1, 0, off[0]], [0, 1, off[1]]])
    return cv2.warpAffine(a, m, (W, H), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)

seq = M[:83]
idx = list(range(2, 97, 2))
for k, j in enumerate(idx):
    t = j / 96.0
    t = t * t * (3 - 2 * t)  # smoothstep ramp
    seq.append(shift(B[j], (1 - t) * start_off + t * end_off))
# soften join 2: blend the last 4 bridge frames toward main 89..92
for k, w in enumerate([0.2, 0.4, 0.6, 0.8]):
    i = len(seq) - 4 + k
    seq[i] = cv2.addWeighted(seq[i], 1 - w, M[89 + k], w, 0)
seq += M[93:121]
seq += [M[120]] * 8

# grade LUT (piecewise linear)
x = np.arange(256, dtype=np.float32)
lut = np.interp(x, [0, 26, 238, 247, 255], [0, 0, 224, 255, 255]).astype(np.uint8)

def enc(path, scale):
    vf = [] if scale is None else ['-vf', f'scale={scale}:-2:flags=lanczos']
    return subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '24', '-i', '-',
        *vf, '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p',
        '-g', '4', '-keyint_min', '4', '-sc_threshold', '0', '-movflags', '+faststart', path], stdin=subprocess.PIPE)
e1 = enc(f'{out}/hero-1080.mp4', None); e2 = enc(f'{out}/hero-720.mp4', 1280)
for i, f in enumerate(seq):
    o = cv2.LUT(np.ascontiguousarray(f), lut)
    if i == 0: cv2.imwrite(f'{out}/hero-poster.jpg', cv2.cvtColor(o, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 88])
    if i == len(seq) - 1: cv2.imwrite(f'{out}/hero-final.jpg', cv2.cvtColor(o, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 88])
    b = o.tobytes(); e1.stdin.write(b); e2.stdin.write(b)
e1.stdin.close(); e2.stdin.close(); e1.wait(); e2.wait()
print('frames', len(seq), 'duration', len(seq) / 24)
