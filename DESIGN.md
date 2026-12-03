---
name: USA Valet Parking
description: The arrival, told as a product launch. A white studio over a black floor band, ink type, one red.
colors:
  studio-white: "#fff"
  ink: "#000"
  cta-red: "#c40000"
  cta-red-deep: "#a80000"
  accent-red: "#ff3b3b"
  flag-red: "#ff0000"
  flag-blue: "#0000fe"
  giant-grey: "#e9e9e9"
  graphite: "#3d3d3d"
typography:
  display:
    fontFamily: "Playfair Display, Times New Roman, serif"
    fontSize: "calc(72 * var(--u))"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  giant:
    fontFamily: "Playfair Display, Times New Roman, serif"
    fontSize: "calc(330 * var(--u))"
    fontWeight: 700
    lineHeight: 0.8
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Playfair Display, Times New Roman, serif"
    fontSize: "calc(60 * var(--u))"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Playfair Display, Times New Roman, serif"
    fontSize: "calc(26 * var(--u))"
    fontWeight: 700
    lineHeight: 1.08
  menu-link:
    fontFamily: "Playfair Display, Times New Roman, serif"
    fontSize: "clamp(30px, calc(54 * var(--u)), 60px)"
    fontWeight: 700
    lineHeight: 1.12
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "max(12px, calc(12.5 * var(--u)))"
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "max(15px, calc(16 * var(--u)))"
    fontWeight: 400
    lineHeight: 1.6
  facts:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "max(13px, calc(14 * var(--u)))"
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "max(14px, calc(15 * var(--u)))"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "max(11px, calc(11 * var(--u)))"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.1em"
  tag:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "max(10px, calc(10 * var(--u)))"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.16em"
  readout:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "max(10.5px, calc(10.5 * var(--u)))"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.06em"
    fontFeature: "tnum"
rounded:
  none: "0"
spacing:
  u-14: "calc(14 * var(--u))"
  u-28: "calc(28 * var(--u))"
  u-34: "calc(34 * var(--u))"
  gutter: "calc(56 * var(--u))"
  u-64: "calc(64 * var(--u))"
  inset: "calc(120 * var(--u))"
  section: "calc(120 * var(--u))"
  phone-gutter: "22px"
components:
  button-primary:
    backgroundColor: "{colors.cta-red}"
    textColor: "{colors.studio-white}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 calc(28 * var(--u))"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cta-red-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 calc(28 * var(--u))"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.studio-white}"
  button-outline-on-ink:
    backgroundColor: "transparent"
    textColor: "{colors.studio-white}"
  button-outline-on-ink-hover:
    backgroundColor: "{colors.studio-white}"
    textColor: "{colors.ink}"
  nav-pill:
    backgroundColor: "{colors.cta-red}"
    textColor: "{colors.studio-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  nav-pill-hover:
    backgroundColor: "{colors.cta-red-deep}"
  quote-pill:
    backgroundColor: "transparent"
    textColor: "{colors.studio-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "44px"
  quote-pill-hover:
    backgroundColor: "{colors.studio-white}"
    textColor: "{colors.ink}"
  service-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.studio-white}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "0 calc(30 * var(--u))"
    width: "calc(270 * var(--u))"
  menu-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.studio-white}"
    typography: "{typography.menu-link}"
    padding: "calc(28 * var(--u)) calc(56 * var(--u)) calc(48 * var(--u))"
---

# Design System: USA Valet Parking

## Overview

**Creative North Star: "The Studio Floor"**

Every surface is one of two materials: a pure white seamless studio, and the flat black floor band the car stops on. The white is where the subject stands (the car, the valet, the podium, the headline in ink); the black is where the business is explained (services, clients, the footer, the menu). The edge between them is a hard horizontal line, never a gradient, and on the hero it is pinned to the clip's own floor line so the photograph and the page are one plane.

The system is quiet and exact, a launch film rather than a brochure. Type is ink Playfair Display at large sizes against generous white, Inter for everything that informs or acts, and JetBrains Mono for exactly one thing: the speed readout. There is one action colour, CTA red, and its brighter sibling appears only for emphasis and the card sweep. Edges are square, rules are 1px, and nothing casts a shadow. Motion is scrubbed by scroll, never played: the visitor drives the arrival.

All sizing is expressed in `u`, one 1440×960 design pixel, so the composition scales as a whole rather than reflowing piece by piece.

**Key Characteristics:**
- Two materials only: studio white (#fff) above, ink (#000) band below, split on a hard line.
- One action colour (CTA red), one emphasis red, the flag stripe once.
- Playfair Display 700 for anything large; Inter for UI and reading; mono only for the readout.
- Square corners, 1px rules, no shadows, no card chrome.
- Scroll-scrubbed motion on one ease curve; a full still alternative under reduced motion.

## Colors

A black-and-white grade with one red voice; colour is scarce on purpose.

### Primary
- **Curb Red** (cta-red): the only action colour. Filled buttons, the nav "Get a quote" pill, text selection, the underline on inline links in the quote section.
- **Curb Red, Pressed** (cta-red-deep): hover for every red-filled control. Never used at rest.

### Secondary
- **Signal Red** (accent-red): emphasis and motion only. The "Since 2003." line in the strip headline, the leading edge of the card sweep, menu link hover, and the focus ring. Never a fill, never a button.

### Tertiary
- **Flag Red / Studio White / Flag Blue** (flag-red, studio-white, flag-blue): the flag stripe, a three-equal-part hairline across the very top of the page, max(3px, 3u) tall. It also lives in the logo's swoosh. It appears once per page.

### Neutral
- **Studio White** (studio-white): the studio and every light surface: the hero track, the quote section. Pure #fff; never warmed, never off-white, so it reads as the same seamless backdrop as the clip.
- **Floor Black** (ink): the band and every dark surface (strip, clients, footer, menu, page background), and the ink of all type on white. Pure #000, matching the clip's floor.
- **Graphite** (graphite): secondary text on white (the hero facts line, quote-section body).
- **Giant Grey** (giant-grey): the "WHAT WE DO" letters only, and only under `mix-blend-mode: darken` over the white studio.
- **White alphas on ink**: text and rules on the band are white at fixed opacities: 0.72 body, 0.66 lead paragraphs and footer, 0.6 small section labels, 0.5 card tags, 0.12–0.14 for 1px dividers, 0.9 for the quote-pill stroke.
- **Ink alphas on white**: 0.55 for the readout caption, 0.12 for the quote-form frame stroke.

### Named Rules
**The Two Materials Rule.** A surface is studio white or floor black. No greys, tints or gradients as section backgrounds. The only gradient in the system is the hero scene's hard stop, which reproduces the clip's floor line.

**The One Red Rule.** Curb Red is the action and Signal Red is emphasis; a red that is neither is wrong. Each viewport has at most one filled red control besides the nav pill.

**The Flag Once Rule.** The red/white/blue stripe is a single hairline at the top of the page (and inside the logo). It is never a divider, border or background elsewhere.

## Typography

**Display Font:** Playfair Display 700 (with Times New Roman, serif), self-hosted woff2.
**Body Font:** Inter 400–600 variable (with system-ui, -apple-system, Segoe UI, sans-serif), self-hosted woff2.
**Label/Mono Font:** JetBrains Mono 400 (with ui-monospace, monospace), for the speed readout only.

**Character:** A high-contrast editorial serif set heavy and tight, carrying the claim, against a neutral grotesque that does the work. The serif is the voice; Inter is the staff.

### Hierarchy
- **Giant** (700, 330u, line-height 0.8, −0.02em): "WHAT WE DO", the passing letters behind the car. 180u on phones. Never selectable or read by assistive tech.
- **Display** (700, 72u, 1.02, −0.015em, balanced wrap): the hero H1. 44u on phones.
- **Headline** (700, 60u, 1, −0.01em): section heads (the strip lead, "Request a quote"). 40u/40px on phones.
- **Title** (700, 26u, 1.08): card titles, reserved two lines tall (min-height 2.16em) so a row of cards aligns.
- **Client list** (Playfair 700, max(22px, 30u), 1.2): client names set as type, never logos.
- **Menu link** (700, clamp(30px, 54u, 60px), 1.12).
- **Body** (Inter 400, ~12.4–12.5u with a 12px floor, 1.6): card and lead copy on the band; 13u on phones.
- **Body large** (Inter 400, max(15px, 16u), 1.6, 34ch measure): reading copy on white.
- **Facts** (Inter 500, max(13px, 14u), 1.5): the hero facts line, middle-dot separated, each fact kept on one line.
- **Button** (Inter 600, max(14px, 15u), 1).
- **Label** (Inter 500, max(11px, 11u), 0.1em, uppercase): nav items, the outline pill, Close.
- **Tag** (Inter 600, max(10px, 10u), 0.16em, uppercase, white at 0.5): the short qualifier *below* a card title.
- **Readout** (JetBrains Mono 400, 10.5u, 0.06em, tabular figures): "NN MPH". Its caption is Inter 500 10u at ink 0.55.

### Named Rules
**The Serif Carries the Claim Rule.** Anything meant to be remembered (headline, title, client name, menu destination) is Playfair 700. Anything meant to be used (buttons, nav, facts, body) is Inter.

**The Mono Is a Gauge Rule.** JetBrains Mono appears only in the speed readout. It is an instrument, not a texture.

**The Floor Rule.** Every u-scaled UI size carries a px floor (`max(11px, 11u)`, `max(12px, 12.5u)`) so small text never shrinks past legibility on short or narrow screens.

## Layout

**The unit.** `--u: min(100vw / 1440, 100vh / 960)` on wide screens; `min(100vw / 430, 1.4px)` on phones and any portrait screen. Spacing, type and component sizes are written as `calc(N * var(--u))`, so the composition scales as a whole.

**Spatial grid (wide).** Nav and outer gutter 56u. Content inset from the left edge 120u (hero copy, quote section). Vertical section padding 120u. Common internal steps: 14u (button gap, paragraph gap), 26–28u, 34u, 64u (column gap), 120u (strip gap between the lead and the cards).

**Sections on white and black** use a 12-column feel expressed as two-column grids: 4fr/7fr (quote head and form) and 4fr/8fr (clients label and list), collapsing to one column on phones.

**The hero track.** A white `.track` (1 + A + B) viewports tall holds a sticky, full-viewport scene. The clip is `object-fit: cover`-framed on wide screens; the scene's background is white above `--edge-px` and black below it, where `--edge-px` is the clip's floor line (frame y 0.5306 at settle). The band of services sits on that black floor.

**Phones (below 768px, or any portrait screen).**
- Nav 16px 20px; content gutter 22px.
- The clip is 145vw wide at left −0.14w, its floor line held at 36% of the viewport height, so the whole valet and podium show at load and the whole car at settle.
- Hero copy sits on the black floor (22px from the sides, 28px below the opening floor line) in white, never over the subject in the white studio.
- Buttons stack full width with a 10px gap.
- Strip: top 44u, gap 56u, 22px left padding; the lead stacks headline (40u) over a 300u copy column; cards 250u wide.
- No sideways page scroll (`overflow-x: clip`).

## Elevation & Depth

The system is flat. Depth comes from the photograph and from the two-plane split of white studio and black floor, plus one real layering device: the giant letters pass *behind* the car because they are darken-blended over the clip.

There are no drop shadows anywhere. `box-shadow` appears only as an inset 1–1.5px stroke (outline buttons, the outline pill, the form frame) so strokes don't change box size; it never offsets or blurs.

### Named Rules
**The No-Shadow Rule.** Nothing casts a shadow. A stroke is `inset 0 0 0 1px` (or 1.5px on buttons), nothing more.

**The Darken Rule.** Type that must sit behind the photographed subject is a light grey (Giant Grey) with `mix-blend-mode: darken` over the white studio: it shows on the backdrop and disappears behind anything darker. Use it only over the clip's white.

## Shapes

Square everywhere: radius 0 on buttons, pills, frames, panels and the monogram's clear space. Rules are 1px hairlines (white at 0.12–0.14 on ink, ink at 0.12 on white), used vertically between cards and horizontally above the footer and menu meta. Icons are authored line SVGs on a 38px grid, 1.5 stroke, round caps and joins, white on the band. The only non-rectangular forms are the logo and the photograph.

## Components

### Buttons
Blunt, square, confident; the label does the work.
- **Shape:** square (0), minimum height 48px, horizontal padding 28u, minimum width 44px.
- **Primary:** Curb Red fill, white Inter 600 at 15u. Hover moves to Curb Red, Pressed.
- **Outline:** transparent with an inset 1.5px ink stroke and ink text on white; hover fills ink with white text. On ink (phones' hero copy, reduced motion) the stroke and text invert to white, and hover fills white with ink text.
- **Transitions:** background and colour over 0.2s on the system ease.
- **Focus:** the global ring, 2px Signal Red, 3px offset.
- **Pairing:** the hero uses one primary and one outline side by side (14u gap); on phones they stack full width.

### Pills
- **Nav pill** ("Get a quote"): Curb Red fill, white uppercase label type, 14px 20px (14px 14px on phones). Hover to Curb Red, Pressed with no underline.
- **Quote pill**: an outline pill on the band, inset 1px white at 0.9, 44px tall, 22px padding, uppercase label type, centred 36u from the bottom of the scene. It appears only once the clip settles (rises 24px and fades in over 0.6s); hover fills white with ink text.

### Cards (services)
Cards without chrome: a column of content on the black band, separated by hairlines.
- **Corner Style:** none; no background, border box or shadow.
- **Structure:** 38u line icon, Playfair title (two lines reserved), Inter tag below the title (uppercase, 0.16em, white 0.5), Inter body (white 0.72), and a link label in Inter 500 11u ending in a typographic arrow, underlined on hover.
- **Separation:** a 1px white-0.12 rule on the left of every card but the first; 30u side padding; 270u wide (250u on phones).
- **The whole card is one link** to its service page, and keyboard focus scrolls the strip so the focused card is on screen.

### Navigation
- **Bar:** absolute at the top of the hero (it scrolls away with the studio), 28u/56u padding, below the flag hairline. Left: the monogram (46u, min 34px) recoloured for white (no black square, V and key in ink, swoosh in its own colours) and the wordmark as ink SVG (17u high). Right, 34u apart: "Menu →", the phone number, the red pill. Items are uppercase label type in ink; hover underlines at a 5px offset.
- **Phones:** the wordmark hides, the phone number becomes a 20px line phone icon in a 44px target, gap 18px.

### Menu
- **Panel:** full-screen Floor Black, white type, reveals top-down with `clip-path: inset(0 0 100% 0)` to `inset(0)` over 0.7s on the system ease; no transition under reduced motion. The monogram keeps its black badge here.
- **Links:** Playfair 700 menu-link size in two columns (48px gap; one column on phones), pinned to the bottom of the panel; hover turns Signal Red.
- **Meta row:** phone, address and "Get a quote" in Inter 14px at white 0.66, above a 1px white-0.14 rule.
- **Behaviour:** modal dialog, focus moves to Close, Tab is trapped, Escape closes, body scroll locks.

### Quote section
- A white section, 4fr/7fr grid, 120u padding (64px 22px on phones). Left: a Playfair headline and Graphite body large at a 34ch measure, with inline links in ink 600 underlined by an inset 1.5px Curb Red rule. Right: the embedded JotForm in a 1px ink-0.12 frame, at least 720px tall.

### Clients and footer
- On ink. A small Inter 600 label in white 0.6 beside a wrapped list of client names in Playfair 700 (14px 44px gaps), closed by a 1px rule. The footer is Inter 400 14px at white 0.66 with white links (underlined on hover), in three blocks: address, phone and service area, copyright.

### The Arrival (signature: scroll-scrubbed hero)
The visitor's scroll is the car pulling up. Nothing in it plays on its own.
- **Timeline:** phase A = 2.4 viewports scrubs the clip (q = scrollY / (A·vh)); phase B = (strip width + 0.45·vw) / vw × 1.1 viewports slides the services. The track is (1 + A + B) viewports tall.
- **Scrub easing:** each frame the clip time eases toward its target by `cur += (target − cur) × 0.2`, seeking only when the gap exceeds 1/60s and no seek is pending. The video is muted, never played and never faded.
- **Opening copy:** fades and rises 40px out over q 0–0.12 on wide screens (it sits in the studio and must leave before the car reaches it); on phones it sits on the floor and holds until q 0.80–0.92.
- **Settle:** at q ≥ 0.94 the scene sets `--ph: 1`, revealing the speed readout and the quote pill.
- **The sweep:** in phase B the strip translates `vw − r × (stripW + 0.45·vw)` and the giant letters `vw − r × (lettersW + vw)`, so the letters outrun the cards. Each card's title, body and link carry a text gradient (white, then Signal Red at the leading edge, then transparent) whose position follows the card across the screen, so text sweeps in red and resolves to solid white once the card arrives; icon and tag fade in with it.
- **Speed readout:** "NN MPH" from smoothed scroll speed (capped at 99), with the brand's line "Run fast, drive slowly." beneath.
- **Recorder mode** (`?rec=1`): an 11s scripted drive (hold to 4%, ease cubic-bezier(.4,.05,.55,.95) to 96%, hold), deterministic for exporting the promo video.

### Reduced motion
Under `prefers-reduced-motion: reduce` nothing scrubs or slides. The clip becomes the graded final-frame still at full width (16:9) on a white track; the opening copy sits in white on the still's black floor directly beneath the frame (the settled rig spans 17–61% of the width, so copy over it would cover the subject); giant letters and readout are removed; the strip becomes a wrapped grid of cards (up to 320px wide, 40px row gap) on the band with plain white text; the quote pill sits in flow; the menu opens without a transition. All content remains.

## Do's and Don'ts

### Do:
- **Do** build every surface from studio white (#fff) or floor black (#000), split on a hard line.
- **Do** size in `u` (`calc(N * var(--u))`) and give small UI text a px floor with `max()`.
- **Do** use Curb Red for actions only, with Curb Red, Pressed as its hover, and Signal Red only for emphasis, the sweep, hover on menu links and the focus ring.
- **Do** set headlines, titles, client names and menu destinations in Playfair Display 700, and everything functional in Inter.
- **Do** draw strokes as 1px hairlines or inset 1–1.5px box-shadows, and keep every corner square.
- **Do** drive hero motion from scroll on the 0.2 scrub ease and the `cubic-bezier(.16,1,.3,1)` system ease, and ship a complete still alternative under reduced motion.
- **Do** move copy onto the black floor on phones and in reduced motion rather than over the photographed subject.
- **Do** draw icons as line SVGs (1.5 stroke, round caps), never as glyphs or emoji.

### Don't:
- **Don't** add drop shadows, glows, rounded corners or card backgrounds.
- **Don't** introduce greys, tints or gradients as section backgrounds, or warm the white.
- **Don't** use Signal Red as a fill or a button colour, or add a second action colour.
- **Don't** repeat the flag stripe as a divider or decoration; it appears once at the top.
- **Don't** set a kicker or eyebrow label above a heading; the build ships none, and the heading speaks alone.
- **Don't** use JetBrains Mono anywhere but the speed readout.
- **Don't** play, loop or opacity-fade the hero video; it is only scrubbed.
- **Don't** show client logos; client names are type.
