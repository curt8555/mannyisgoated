import { emptyQuote, toPlainText, validate, SERVICES, type QuoteInput } from "@/lib/quote";

/**
 * Quote-request delivery.
 *
 * Configure ONE of these in the hosting environment (never commit them):
 *   RESEND_API_KEY + QUOTE_TO_EMAIL [+ QUOTE_FROM_EMAIL]   → email via Resend
 *   QUOTE_WEBHOOK_URL                                       → JSON POST (Zapier, Make, a CRM, JotForm-compatible relay…)
 *
 * With neither set, the route answers 503 "not_configured" and the form shows
 * the phone number and the existing JotForm quote form instead. It never
 * pretends a request was sent.
 */

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Spam traps: hidden field must stay empty, and a human takes more than 3 seconds.
  const started = Number(body.t);
  if (typeof body.website === "string" && body.website.length > 0) return Response.json({ ok: true });
  if (!Number.isFinite(started) || Date.now() - started < 3000) {
    return Response.json({ ok: false, error: "too_fast" }, { status: 400 });
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const q: QuoteInput = { ...emptyQuote };
  for (const k of Object.keys(emptyQuote) as (keyof QuoteInput)[]) {
    const v = body[k];
    if (typeof v === "string") (q as Record<string, string>)[k] = v.slice(0, 4000);
  }
  const errors = validate(q);
  if (Object.keys(errors).length) return Response.json({ ok: false, error: "invalid", errors }, { status: 422 });

  const text = toPlainText(q);
  const subject = `Quote request: ${SERVICES[q.service as keyof typeof SERVICES]} — ${q.name}`;
  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL, QUOTE_WEBHOOK_URL } = process.env;

  try {
    if (RESEND_API_KEY && QUOTE_TO_EMAIL) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: QUOTE_FROM_EMAIL || "USA Valet Website <onboarding@resend.dev>",
          to: QUOTE_TO_EMAIL.split(",").map((s) => s.trim()),
          reply_to: q.email,
          subject,
          text: `${text}\n\nSent from the quote form at usavaletparking.com`,
        }),
      });
      if (!r.ok) throw new Error(`resend ${r.status}`);
      return Response.json({ ok: true });
    }
    if (QUOTE_WEBHOOK_URL) {
      const r = await fetch(QUOTE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, text, ...q, serviceLabel: SERVICES[q.service as keyof typeof SERVICES], submittedAt: new Date().toISOString() }),
      });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
      return Response.json({ ok: true });
    }
  } catch (err) {
    console.error("[quote] delivery failed", err);
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
}
