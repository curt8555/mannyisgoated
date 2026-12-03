# USA Valet Parking logo (vector)

Vector redraw of the original `reference/original-site/assets/logo.jpg`, traced
at 6x with smoothing so it stays sharp at any size. Shapes and proportions
match the original; colors are the site's flag colors.

| File | Use |
|---|---|
| `usa-valet-logo.svg` | Full lockup (monogram + wordmark), transparent background. White art, for dark backgrounds. |
| `usa-valet-logo-on-black.svg` | Full lockup on the original black square. |
| `usa-valet-mark.svg` | VP monogram only, transparent. Nav bar, small spaces. |
| `usa-valet-wordmark.svg` | "USA Valet Parking" text only. |
| `usa-valet-icon.svg` | Square monogram on black, for app icons and favicons. |
| `favicon.ico`, `png/` | Raster exports (icons 32-512px, logo @2x). |

Colors: red `#FF0000`, blue `#0000FE`, white `#FFFFFF`, on black `#000000`.

Layers carry classes (`flag-red`, `flag-blue`, `mark-white`, `wordmark`) so
they can be animated individually when the SVG is inlined.

Rebuild: `python3 brand/logo-build/trace-logo.py <logo.jpg> brand/logo`
(needs potrace, opencv-python-headless, Pillow), then
`node brand/logo-build/export-logo.js brand/logo` for the PNGs.
