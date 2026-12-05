# USA Valet Parking site: launch notes

Next.js 16.5 (App Router) + Tailwind 4, GSAP/ScrollTrigger + Lenis for motion.

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before launch: connect the quote form

`/api/quote` delivers quote requests. Set **one** of these in the hosting
environment (never commit them):

| Option | Variables |
| --- | --- |
| Email via Resend | `RESEND_API_KEY`, `QUOTE_TO_EMAIL` (comma-separated), optional `QUOTE_FROM_EMAIL` on a verified domain |
| Webhook (Zapier, Make, CRM) | `QUOTE_WEBHOOK_URL` (receives JSON: all fields + `subject` + `text`) |

With neither set, the form does **not** pretend to send. It tells the visitor
the request was not sent and offers the phone number and the existing JotForm
quote form (`form.jotform.com/200065780983156`).

Spam protection: hidden honeypot field, minimum fill time, per-IP rate limit
(in memory, per server instance), server-side validation.

## Where things live

- `content/site.ts`: business facts, services copy, service areas, image list, JotForm links. Edit here.
- `app/globals.css`: design tokens (colors, type scale, buttons).
- `components/Motion.tsx`: all scroll motion (opt in with `data-reveal`, `data-parallax`).
- `brand/photo-build/grade.py`: re-grades `brand/photo-source/*.jpg` into `public/media/`.

## Items that need client input

- **Photography:** the site uses the four authentic photos from the old site, regraded. New professional shoots (evening arrivals, events, paperless in use) would lift it most.
- **Testimonials:** none are verified, so the section is omitted. Add real, attributable quotes to `content/site.ts` and a section can be enabled.
- **Client names/logos:** the old homepage listed hotels and restaurants. Not shown until permission is confirmed.
- **Email and social links:** none are published on the old site, so none are shown.
- **Insurance figures** ($1M / $1M–$2M / $5M) are copied from the old site. Confirm they are current.
- **Privacy policy:** plain-language draft. Have counsel review it.
