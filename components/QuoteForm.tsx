"use client";

import { useEffect, useRef, useState } from "react";
import { emptyQuote, fieldsFor, validate, VENUE_TYPES, type Errors, type QuoteInput } from "@/lib/quote";
import { serviceOptions, site } from "@/content/site";
import { Arrow } from "./ui";

type Status = "idle" | "sending" | "sent" | "not_configured" | "failed";

const ORDER: (keyof QuoteInput)[] = ["name", "company", "email", "phone", "service", "venueType", "date", "address", "guests", "start", "end", "details"];

export default function QuoteForm({ tone = "light", defaultService = "" }: { tone?: "light" | "dark"; defaultService?: QuoteInput["service"] }) {
  const [q, setQ] = useState<QuoteInput>({ ...emptyQuote, service: defaultService });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof QuoteInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState(false);
  const started = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const hp = useRef<HTMLInputElement>(null);
  const f = fieldsFor(q.service);

  useEffect(() => {
    started.current = Date.now();
    const s = new URLSearchParams(window.location.search).get("service");
    // Read the query after mount so server and client markup match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (s && serviceOptions.some((o) => o.value === s)) setQ((p) => ({ ...p, service: s as QuoteInput["service"] }));
  }, []);

  const set = (k: keyof QuoteInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...q, [k]: e.target.value };
    setQ(next);
    if (touched[k] || submitted) setErrors(validate(next));
  };
  const blur = (k: keyof QuoteInput) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(q));
  };
  const err = (k: keyof QuoteInput) => (touched[k] || submitted ? errors[k] : undefined);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const v = validate(q);
    setErrors(v);
    const first = ORDER.find((k) => v[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...q, website: hp.current?.value || "", t: started.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) setStatus("sent");
      else if (data.error === "not_configured") setStatus("not_configured");
      else if (data.error === "invalid" && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
      } else setStatus("failed");
    } catch {
      setStatus("failed");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const dark = tone === "dark";
  const base = dark ? "border-white/20 text-ivory placeholder:text-steel focus:border-ivory" : "border-midnight/20 text-midnight placeholder:text-steel focus:border-midnight";
  const labelCls = `label ${dark ? "text-silver" : "text-charcoal"}`;
  const input = `mt-3 block w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[1.0625rem] outline-none transition-colors ${base} aria-[invalid=true]:border-crimson-2`;

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-10 outline-none">
        <p className="numeral text-crimson">Received</p>
        <p className="display-md mt-4">Thank you, {q.name.split(" ")[0]}.</p>
        <p className={`mt-6 max-w-lg leading-relaxed ${dark ? "text-ivory/75" : "text-charcoal"}`}>
          Your request has been sent to our team. We will reply to {q.email} as soon as possible. If your event is soon, call us at{" "}
          <a href={site.phone.href} className="link-line">
            {site.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="quote-note" className="relative">
      {submitted && errorCount > 0 && (
        <div role="alert" className="mb-10 border-l-2 border-crimson-2 pl-4 text-[0.9375rem]">
          Please check {errorCount === 1 ? "one field" : `${errorCount} fields`} below.
        </div>
      )}

      <div className="grid gap-x-10 gap-y-9 md:grid-cols-2">
        <Field id="name" label="Full name" required error={err("name")} labelCls={labelCls}>
          <input id="name" name="name" autoComplete="name" value={q.name} onChange={set("name")} onBlur={blur("name")} className={input} {...aria("name", err("name"))} required />
        </Field>
        <Field id="company" label="Company or organization" hint="Optional" labelCls={labelCls}>
          <input id="company" name="company" autoComplete="organization" value={q.company} onChange={set("company")} className={input} />
        </Field>
        <Field id="email" label="Email address" required error={err("email")} labelCls={labelCls}>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={q.email} onChange={set("email")} onBlur={blur("email")} className={input} {...aria("email", err("email"))} required />
        </Field>
        <Field id="phone" label="Phone number" required error={err("phone")} labelCls={labelCls}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={q.phone} onChange={set("phone")} onBlur={blur("phone")} className={input} {...aria("phone", err("phone"))} required />
        </Field>

        <Field id="service" label="Service required" required error={err("service")} labelCls={labelCls} className="md:col-span-2">
          <div className="relative">
            <select id="service" name="service" value={q.service} onChange={set("service")} onBlur={blur("service")} className={`${input} cursor-pointer appearance-none pr-8 ${dark ? "[&>option]:bg-navy" : ""}`} {...aria("service", err("service"))} required>
              <option value="" disabled>
                Choose a service
              </option>
              {serviceOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-1 text-steel">
              ↓
            </span>
          </div>
        </Field>

        {f.venueType && (
          <Field id="venueType" label="Type of venue" labelCls={labelCls}>
            <div className="relative">
              <select id="venueType" name="venueType" value={q.venueType} onChange={set("venueType")} className={`${input} cursor-pointer appearance-none pr-8 ${dark ? "[&>option]:bg-navy" : ""}`}>
                <option value="">Select</option>
                {VENUE_TYPES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
              <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-1 text-steel">
                ↓
              </span>
            </div>
          </Field>
        )}

        <Field id="date" label={f.dateLabel} required={f.dateRequired} hint={f.dateRequired ? undefined : "Optional"} error={err("date")} labelCls={labelCls}>
          <input id="date" name="date" type="date" value={q.date} onChange={set("date")} onBlur={blur("date")} className={`${input} ${dark ? "[color-scheme:dark]" : "[color-scheme:light]"}`} {...aria("date", err("date"))} />
        </Field>

        <Field id="address" label={f.addressLabel} required error={err("address")} labelCls={labelCls} className={f.venueType ? "md:col-span-2" : ""}>
          <input id="address" name="address" autoComplete="street-address" value={q.address} onChange={set("address")} onBlur={blur("address")} placeholder="Street, city" className={input} {...aria("address", err("address"))} required />
        </Field>

        {f.guests && (
          <Field id="guests" label={f.guestsLabel} hint="Optional" error={err("guests")} labelCls={labelCls}>
            <input id="guests" name="guests" inputMode="numeric" value={q.guests} onChange={set("guests")} onBlur={blur("guests")} placeholder="e.g. 150" className={input} {...aria("guests", err("guests"))} />
          </Field>
        )}

        {f.times && (
          <div className="grid grid-cols-2 gap-6">
            <Field id="start" label="Start time" hint="Optional" labelCls={labelCls}>
              <input id="start" name="start" type="time" value={q.start} onChange={set("start")} className={`${input} ${dark ? "[color-scheme:dark]" : "[color-scheme:light]"}`} />
            </Field>
            <Field id="end" label="End time" hint="Optional" error={err("end")} labelCls={labelCls}>
              <input id="end" name="end" type="time" value={q.end} onChange={set("end")} onBlur={blur("end")} className={`${input} ${dark ? "[color-scheme:dark]" : "[color-scheme:light]"}`} {...aria("end", err("end"))} />
            </Field>
          </div>
        )}

        <Field id="details" label="Additional details" hint="Optional" error={err("details")} labelCls={labelCls} className="md:col-span-2">
          <textarea
            id="details"
            name="details"
            rows={4}
            value={q.details}
            onChange={set("details")}
            onBlur={blur("details")}
            placeholder={q.service === "ongoing" ? "Days and hours of operation, current parking setup, number of spaces…" : "Parking available on site, number of entrances, anything we should know…"}
            className={`${input} resize-y`}
            {...aria("details", err("details"))}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input ref={hp} id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <button type="submit" disabled={status === "sending"} className={`btn ${dark ? "btn-primary" : "btn-dark"} min-w-60 disabled:cursor-wait disabled:opacity-70`}>
          {status === "sending" ? (
            <>
              <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border border-current border-t-transparent" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Request a Quote <Arrow />
            </>
          )}
        </button>
        <p id="quote-note" className={`max-w-sm text-sm ${dark ? "text-steel" : "text-steel"}`}>
          We use your details only to respond to this request. See our{" "}
          <a href="/privacy" className="link-line">
            privacy policy
          </a>
          .
        </p>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {status === "not_configured" && (
          <Notice dark={dark} title="Online requests are not connected yet.">
            Your details were <strong>not</strong> sent. Please call us at{" "}
            <a href={site.phone.href} className="link-line font-semibold">
              {site.phone.display}
            </a>{" "}
            or use our{" "}
            <a href={site.forms.quote} target="_blank" rel="noopener noreferrer" className="link-line font-semibold">
              secure quote form
            </a>
            .
          </Notice>
        )}
        {status === "failed" && (
          <Notice dark={dark} title="Your request could not be sent.">
            Please try again in a moment, call{" "}
            <a href={site.phone.href} className="link-line font-semibold">
              {site.phone.display}
            </a>
            , or use our{" "}
            <a href={site.forms.quote} target="_blank" rel="noopener noreferrer" className="link-line font-semibold">
              secure quote form
            </a>
            .
          </Notice>
        )}
      </div>
    </form>
  );
}

function aria(id: string, error?: string) {
  return { "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined } as const;
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
  className = "",
  labelCls,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
  labelCls: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={`${labelCls} flex items-baseline justify-between gap-3`}>
        <span>
          {label}
          {required && (
            <span aria-hidden="true" className="ml-1 text-crimson-2">
              *
            </span>
          )}
          {required && <span className="sr-only"> (required)</span>}
        </span>
        {hint && <span className="normal-case tracking-normal text-steel">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-crimson-2">
          {error}
        </p>
      )}
    </div>
  );
}

function Notice({ title, children, dark }: { title: string; children: React.ReactNode; dark: boolean }) {
  return (
    <div role="alert" className={`mt-8 border-l-2 border-crimson-2 py-1 pl-5 ${dark ? "text-ivory/85" : "text-charcoal"}`}>
      <p className="font-semibold">{title}</p>
      <p className="mt-1">{children}</p>
    </div>
  );
}
