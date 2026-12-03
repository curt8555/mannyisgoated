# USA Valet Parking: website rebuild brief

## Goal
Recreate https://www.usavaletparking.com as a modern, professional, functional,
Apple-like site for high-tier buyers: hotels, restaurant owners and private
event coordinators.

## Non-negotiables
- **Logo:** retain. Vector redraw in `brand/logo/`.
- **Palette:** retain. Black `#000`, white `#fff`, CTA red `#c40000`, accent
  red `#ff3b3b`, flag stripe `#ff0000` / `#fff` / `#0000fe`.
- **Information:** retain everything stated on the current site. Checklist:
  `reference/original-site/content.md` (all 8 pages).
- **Imagery, visuals and motion:** Higgsfield.

## Decisions (agreed 2026-12-03)
- **Real team photos** (`team.jpg`, `valet.jpg`): keep where trust matters.
  They may be re-rendered or upscaled with Higgsfield and turned into
  scroll-driven motion, but only where the motion actually fits.
- **Forms:** keep the existing JotForm forms, restyled and embedded.
  - Quote: 200065780983156
  - Receipt: 263336405659059
  - Message: 211165423358149
  - Careers: 40365051145142
  - Ticket upload: 263337274862060
- **Hosting:** decide later. Build a standard Next.js site, portable to any host.
- **Higgsfield budget:** up to ~300 credits of the 579 available. Show the
  cost before each batch and report spend.

## Tooling
- Higgsfield CLI and skills (`higgsfield-generate` and others)
- Impeccable (design direction, critique, polish)
- React Bits registry in `components.json`

## Pending
- Reference prompt from the client (to be provided).
