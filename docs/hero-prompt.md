# Prompt: USA Valet Parking scroll hero

Build the **scroll-driven arrival hero** for **USA Valet Parking** (Sacramento,
CA, since 2003). Its buyers are hotel GMs and asset managers, restaurant
owners and private event planners, so the result has to feel Apple-calm and
expensive.

Prototype it first as a single file (`prototype/hero.html`) in plain HTML,
CSS and vanilla JS, with no framework and no build step. Once it is tuned,
port it unchanged in logic to the homepage of the Next.js site as a client
component.

The story is a clean product-render arrival on a white studio page.

1. **Arrival.** A glossy black, unbranded luxury sedan glides in from the left
   and stops at a slim black valet podium. A uniformed valet in the black USA
   Valet polo steps forward and opens the driver's door: *a proper welcome*.
2. **Pull-back.** The camera pulls back and cranes up. A black floor band
   rises until the car sits on its top edge, and the valet stands beside the
   open door.
3. **Services.** Huge light-grey "WHAT WE DO" letters slide past *behind* the
   car while a strip on the black band slides in from the right: a headline,
   then six service cards.

Scrolling drives everything. The scene is one sticky viewport. Below it the
page stays black (`#000`) and the rest of the site continues.

## Media (generated with Higgsfield)

Make one continuous, locked-off shot, roughly 4–5s long. It is **scrubbed,
never played**.

### Generation

1. **Start frame** (GPT Image 2.6, 16:9, 2K):
   - A pure white seamless studio with a flat black floor band whose top
     edge sits at about 83% of the frame height.
   - A slim matte-black valet podium at about 62% of the frame width,
     carrying a thin horizontal red / white / blue stripe and no text.
   - A valet in a black polo and black slacks stands at the podium.
   - The frame is empty on the left, where the car will enter.
   - Soft, even studio light with a faint floor reflection.
   - No logos, plates, signage or brands anywhere.
2. **End frame** (same model, fed the start frame as reference):
   - The same scene, with the camera pulled back and higher.
   - The black band's top edge sits at about 45% of the frame height.
   - A glossy black unbranded luxury sedan is stopped on that edge,
     spanning about 16–64% of the frame width.
   - The driver's door is open and the valet stands beside it, one hand on
     the door.
3. **Video** (Seedance 2.5, image-to-video with the start and end frames,
   1080p, 5s):
   - The car enters from the left and decelerates smoothly to a stop at the
     podium by about 1.6s.
   - The valet steps to the door and opens it between 1.6s and 2.6s.
   - Between 2.6s and 3.8s the camera pulls back and cranes up, so the band
     edge rises.
   - The last ~0.3s holds still.
   - Keep the motion smooth, with no cuts, no camera shake and no people
     other than the one valet.
4. **Cost check:** run `higgsfield generate cost` before each step and keep
   the whole hero under about 80 credits, re-rolls included.

### Finishing (ffmpeg)

- **Trim** to the cleanest continuous ~4.0s.
- **Grade:**
  - the studio background to pure `#fff`;
  - the floor band to pure `#000`;
  - the car's paint and chrome highlights to **no brighter than `#e0`**,
    which the blend trick below depends on.
- **Encode** at 24fps, muted H.264 with `+faststart` and a keyframe every 4
  frames (`-g 4 -keyint_min 4`) for fast seeking:
  - `hero-1080.mp4`;
  - `hero-720.mp4`, used at 900px wide and below;
  - `hero-poster.jpg`, the first frame.
- **Measure, don't assume.** Sample the actual band-edge position at frame 0
  and at the final frame, and the car's horizontal span. Write the values
  into a `CLIP` config object:
  - `edgeStart` (about 0.83);
  - `edgeEnd` (about 0.45);
  - `edgeHoldUntil` (the time the edge starts moving);
  - `rigLeft` and `rigRight`;
  - `settleTime`.

  All layout below reads from that object.

### Rules

- The car and the valet are never drawn or moved in code. All their motion
  is in the clip.
- No opacity transitions on the video. It is never played, only scrubbed.

## Type and colour

The palette is the brand's, unchanged.

- **Playfair Display** 700 for the big type: hero headline, strip headline,
  card titles and the giant letters.
- **Inter** (variable, 400–600) for body, nav, eyebrows and pills.
- **JetBrains Mono** 400 for the speed readout.
- Self-host latin woff2 subsets for all three.
- **Colours:**
  - white `#fff`
  - ink and band `#000`
  - CTA red `#c40000`
  - accent red `#ff3b3b`, which replaces cobalt everywhere
  - flag stripe `#ff0000` / `#fff` / `#0000fe`
  - giant letters `#e9e9e9`
- **Unit:** u = min(100vw/1440, 100vh/960).

## Structure

- **Track:** `.track` (white), whose height is set by JS to (1 + A + B) ×
  viewport.
  - A = 2.4 viewports for the clip.
  - B = (strip width + 0.45 × vw) / vw × 1.1 viewports for the services
    strip.
- **Flag hairline:** a 3u red / white / blue stripe across the very top of
  the page, as on the current site.
- **Nav:** absolute at the top of the track, so it scrolls away.
  - **Left:** the vector monogram from `brand/logo/usa-valet-mark.svg` at
    44u high, recoloured for a white background. The V, key and wordmark
    are ink; the flag swoosh keeps its colours. Next to it, "USA Valet
    Parking" in Inter 600 at 15u, tracking −.01em.
  - **Right:** "Menu →", then "(916) 792-1055" as a `tel:` link, then a
    filled pill "Get a quote" in CTA red with white text. All are Inter
    500, 11u, uppercase, tracking .1em.
  - **Menu panel:** "Menu" opens a full-screen black panel listing every
    page:
    - Hotels
    - Restaurants
    - Weddings and events
    - Hospitals
    - Office buildings
    - Parking management
    - FAQ
    - Parking tickets
    - Careers
- **Opening copy:** top-left in the white area, 120u from the left and
  170u from the top. It is HTML text, so it may fade.
  - Eyebrow "Valet and parking operations · Northern California · Since
    2003" (Inter 600, 11u, tracking .18em, uppercase, CTA red).
  - H1 "First impressions start at the curb." (Playfair 700, 72u,
    line-height 1.02, ink, max 9 words per line).
  - Two buttons:
    - "Get an event quote" (CTA red filled);
    - "Valet for your business" (1.5px ink outline).
  - The block fades and rises 40px out over q 0 → 0.18, so the car enters
    a clean frame.
- **Scene:** `.scene` is sticky at top:0, 100vh (100lvh), overflow hidden.
  Its background is white above and `#000` below a line placed at the clip's
  band edge, which only matters where the clip doesn't cover the screen.
- **Layers, bottom to top:**
  1. **The `<video>`**, absolutely sized by JS.
     - Wide screens: cover (scale = max(vw/1920, vh/1080), centred).
     - Portrait or narrow screens (below 768px, or vw ≤ vh): width 155vw,
       horizontally positioned so 40% of the frame sits at mid-screen, and
       vertically so the final band edge lands at 36% of the viewport.
  2. **Giant letters:** "WHAT WE DO" in Playfair 700 at 330u, line-height
     .8, `#e9e9e9`, nowrap, tracking −.02em.
     - Its bottom sits on the final band edge. JS writes `--edge-px` =
       clip top + `CLIP.edgeEnd` × clip height.
     - It has **`mix-blend-mode: darken`**, so it only shows where the clip
       is white. The black car, the valet and the podium are all darker,
       and the graded highlights stay ≤ `#e0`, so the clip always wins and
       the letters read as behind the scene.
     - Phones: 180u.
  3. **Speed readout:** top-left (26u, 52u), "NN MPH" in mono at 10.5u.
     - It shows the smoothed scroll speed (|Δy|/Δt ÷ 32, capped at 99, two
       digits).
     - Under it, in Inter 10u at ink 55%, the brand's own rule: "Run fast,
       drive slowly."
     - It appears once the car has settled.
  4. **Band:** from `--edge-px` to the bottom, holding the horizontal strip
     and a "Get a quote" outline pill (white, 1px).
     - The pill sits centred 36u from the bottom and links to `#quote`.
     - Once the car settles it fades and rises 24px into place.

## The strip (black band, slides left)

- **Placement:** a flex row, top 76u, gap 120u, white text.
- **Lead block** (gap 64u):
  - Eyebrow "What we do" (Inter 600, 11u, tracking .18em, accent red).
  - Headline "ONE TEAM. / OUR OWN EMPLOYEES. / SINCE 2003." in Playfair
    700 at 60u, line-height 1. The third line is accent red `#ff3b3b`.
  - Beside it, a 260u column of two small paragraphs (Inter 12.5u, white at
    62%):
    - "We run the front door for hotels, restaurants, hospitals and office
      buildings, and we park the cars at weddings, galas and private
      parties."
    - "Most of our work is running valet for hotels, every day of the year.
      Events are how most people first find us. Pick the one that fits."
- **Six cards**, each 270u wide with 30u side padding and a 1px divider
  (white at 12%) on the left; the first has no divider.
  - Each card is a single `<a>` to its page and contains:
    - a 38u white line icon (1.5px stroke, custom inline SVG);
    - a tag in Inter 600 at 10u, uppercase, tracking .16em, white at 50%;
    - a two-line Playfair title at 26u;
    - Inter body at 12.4u;
    - a closing "→ link label" in Inter 500 at 11u.
  - The cards, **verbatim from the current site**:

    | Card | Icon | Tag | Body | Link → page |
    |---|---|---|---|---|
    | **Hotels** | concierge bell | Most of what we do | "Around-the-clock valet run as a revenue department, with audited ticketing and profit-share or cost-plus terms." | Hotel valet → `/hotels` |
    | **Restaurants** | cloche | Every service | "Nightly valet that keeps the curb clear and tables turning. Reach the vehicle floor and it costs the restaurant nothing." | Restaurant valet → `/restaurants` |
    | **Weddings and events** | two champagne glasses | One night | "Galas, fundraisers and private parties, from a three-valet backyard wedding to a forty-valet downtown gala." | Event valet → `/#events` |
    | **Hospitals** | medical cross in a circle | Patients first | "Door-side drop-off for patients and visitors, with a calm, unhurried team." | Hospital valet → `/hospitals` |
    | **Office buildings** | building | More capacity | "Tenant and visitor valet that fits more cars into the garage you already have." | Office valet → `/offices` |
    | **Event parking management** | traffic cone | 20,000+ guests | "Traffic plans, lot staff and revenue collection for large events, funded by the people who park." | Parking management → `/parking` |

- **Card reveal:** title, body and link text use a background-clip:text
  gradient: white up to (s − 34%), accent red `#ff3b3b` at (s − 6%),
  transparent at (s + 26%).
  - Here s = clamp((0.98 − cardLeft/vw) / 0.3, −0.4, 1.6) × 100%, so each
    card's text sweeps in from red to white as it travels in from the
    right.
  - The icon and tag fade from 0 to 1 over the same range.

## Scroll mapping (JS, one rAF loop)

- **Clip time:** q = clamp(scrollY / (A·vh)), and target time = q ×
  (duration − 1/48).
  - Ease toward it each frame: cur += (target − cur) × 0.2.
  - Seek only when the video isn't already seeking and the difference is
    more than 1/60s, and re-seek on `seeked`.
- **Opening copy:** opacity and translateY driven by q over 0 → 0.18, as
  above.
- **Settled flag:** when q ≥ 0.94, set `--ph = 1`. This shows the readout
  and the pill.
- **Strip:** r = clamp((scrollY − A·vh) / (B·vh)).
  - Strip translateX = vw − r × (stripWidth + 0.45·vw).
  - Giant letters translateX = vw − r × (lettersWidth + vw).
- **Recorder mode (`?rec=1`):** an 11s Web Animation drives progress (hold
  to 4%, ease cubic-bezier(.4,.05,.55,.95) to 96%, then hold).
  `window.__recTime(video, t)` scrolls to that progress, updates the
  readout from the scripted speed, and returns the clip time, so a
  frame-by-frame recorder is deterministic. We will use this to export a
  promo video of the hero.

## Phones (below 768px, or any portrait screen)

- u = min(100vw/430, 1.4px). The clip is framed as above, with white above
  and black below it.
- **Opening copy:** 22px side padding, 96px from the top, H1 at 44u. The
  buttons stack full-width with a 48px minimum height.
- **Strip:** top 44u, gap 56u, 22px left padding. The lead block stacks the
  headline (40u) over the paragraphs (300u wide, 13u).
- **Cards:** 250u wide, titles 26u, body 13u.
- **Readout:** 11px at (20px, 22px).
- **Nav:** hides the phone number text and keeps a phone icon button, so it
  shows the mark, the phone icon, "Menu" and "Get a quote".
- **Overflow:** no sideways scroll.

## Accessibility and quality bar

- **Reduced motion:** under `prefers-reduced-motion: reduce`, nothing
  scrubs or slides.
  - Show the graded final frame as a still with the opening copy over it.
  - The services strip becomes a normal wrapped grid on the black band.
  - All the content is still present.
- **Semantics:**
  - The H1 and all card text are real HTML.
  - Cards are focusable links with a visible focus ring (2px accent red,
    3px offset).
  - The giant letters are `aria-hidden`.
- **Video:** the `<video>` is muted, `playsinline` and `preload="auto"`,
  `aria-hidden`, and uses the poster until the first seek. Pick 720p or
  1080p by viewport width at load.
- **Performance:**
  - The scene is the only sticky layer.
  - Use transforms only for movement and no layout reads inside the rAF
    loop: cache sizes on resize.
  - The fonts preload, with `font-display: swap`.
- **Contrast:** body text meets WCAG AA on its background. White at 62% on
  `#000` passes.

## Acceptance check (1440×960)

- **On load:** a white studio with the podium and valet, the black floor
  band low in frame, the USA Valet nav and flag hairline on top, and the
  opening headline and two CTAs at top-left.
- **Arrival:** scrolling brings the black sedan in to a smooth stop, the
  valet opens the door, and the camera pulls back until the car sits on the
  black band.
- **Services:** "WHAT WE DO" then slides past behind the car, with no
  letters showing through the car, the valet or the podium.
  - The red-accented headline enters from the right, followed by the six
    cards sweeping from red to white.
  - The MPH number follows scroll speed, with "Run fast, drive slowly."
    beneath it.
- **Scrubbing:** scrolling back reverses everything.
- **Content:** every line in the strip matches
  `reference/original-site/content.md` word for word.
- **Brands:** no real brands, logos or plates appear in the media. The only
  logo is USA Valet's own.
- **Responsive:** it works at 1440×960, 1280×800, 390×844 and 768×1024 with
  no horizontal scroll.
