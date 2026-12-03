# Hero clip sources

- `video-prompt.txt`: main shot prompt (Seedance 2.5, start = `../stills/start-a.png`, end = `../stills/end-2.png`)
- `draft-480.mp4` → `raw-1080.mp4`: main shot (480p draft, finished at 1080p). It has a hard cut at frame 82/83.
- `bridge2-prompt.txt`, `bridge2-draft.mp4` → `bridge-1080.mp4`: bridge shot from frame 82 (`f082.png`) to frame 89 (`f089.png`) that replaces the cut
- `../tools/assemble.py`: splices, aligns, grades and encodes into `../final/`

Final: `../final/hero-1080.mp4`, `hero-720.mp4`, `hero-poster.jpg`, `hero-final.jpg`, plus measured layout values in `clip.json`.
