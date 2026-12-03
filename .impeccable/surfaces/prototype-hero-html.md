---
version: 1
slug: "prototype-hero-html"
primary_target: "prototype/hero.html"
related_targets: ["app/page.tsx","components/Hero.tsx"]
---

# Surface: homepage scroll hero (prototype/hero.html)

Mode: Persuade. Audience: hotel GMs, asset managers and owners first; restaurant owners and private event coordinators one step away. Action: request a proposal or a quote, or reach a service page. Proof: since 2003, own employees, the six services verbatim, insurance figures. Constraints: brand palette, retained logo and copy, Higgsfield clip only (`media/hero/final`, `clip.json`), JotForm forms.

## Direction contract

THESIS: The arrival, told as a product launch. Scroll is the car pulling up: a black sedan stops, a uniformed valet opens the door, the camera pulls back, and the services slide past behind the car. It refuses the category default: a stock photo of a valet with a quote form beside it.

OWN-WORLD: A pure white seamless studio over a flat #000 floor band, where the rest of the site lives. Ink type. CTA red #c40000, with accent red #ff3b3b used only for emphasis and the sweep. The flag stripe appears once as a 3px hairline. Playfair Display 700 for display, Inter for UI, JetBrains Mono only for the speed readout. Square edges, 1px rules, no shadows, no cards with chrome.

STORY: The visitor understands that this operator runs the front door with discipline. They believe it from facts: own employees, since 2003, six services in plain words. They then act: Get a quote, Request a proposal via a card, or call.

FIRST VIEWPORT: The full-bleed clip shows the studio, the podium and the valet, with the floor at 80%. The nav sits on top: the monogram and wordmark at left; Menu, the phone and a red "Get a quote" at right. The H1 "First impressions start at the curb." sits at top left at about 72u, with the facts line under it and two buttons (red filled, ink outline). The primary action is the nav pill plus the hero button.

FORM: Pinned, from docs/hero-prompt.md: "a glossy black, unbranded luxury sedan glides in from the left and stops at a slim black valet podium … Huge light-grey 'WHAT WE DO' letters slide past behind the car". seed: none (pinned)

SIGNATURE: The darken-blended giant letters pass behind the car. The card text sweeps red to white as each card arrives. The MPH readout reads "Run fast, drive slowly."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Recorded adaptations (finish review, round 1)
- **Phone opening copy on the black floor, not 96px from the top in the white.** On a phone the white studio is about 270px tall and holds the podium and valet. Copy placed there would cover the subject.
- **Opening-copy fade.** Wide screens fade over q 0–0.12, not the spec's 0–0.18: the copy sits in the studio and has to leave before the arriving car reaches it. Narrow screens hold the copy on the floor, clear of the car, and fade it over q 0.80–0.92 into the settle pill.
- **Phone framing.** The clip is 145vw wide with left −0.14w, which puts frame x 0.14–0.83 on screen: the whole valet and podium at load, the whole car at settle. This replaces the spec's "40% at mid-screen" formula, which cut the valet in half.
- **Reduced motion.** The opening copy sits on the still's black floor directly beneath the frame, not over it. The final-frame rig spans 17–61% of the width, exactly where the copy would sit.
- **Nav monogram.** Recoloured for white as the spec says: no black square, V and key in ink, swoosh in its own colours. The menu (black) keeps the badge.
- **Quote target.** `#quote` is now a "Request a quote" section that embeds the JotForm quote form 200065780983156. The client list moved to `#clients`.

## Port to Next.js (app/page.tsx)
- The hero is ported as `components/Hero.tsx` with the same constants, timeline, framing and reduced-motion still. The prototype's recorder mode is dropped.
- Below the hero, the homepage carries the rest of content.md's index page as rail sections: clients, why, events, where we work, insurance, quote, already parked and careers. The real team photos are in why and events.
