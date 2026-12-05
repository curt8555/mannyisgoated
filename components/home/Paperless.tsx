"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow, Index, Lines } from "../ui";

const steps = [
  {
    k: "Arrival",
    title: "A digital ticket, not a paper stub.",
    body: "Guests hand over their keys and keep a convenient paperless ticket, with nothing to lose in a coat pocket.",
  },
  {
    k: "Request",
    title: "Request the car before reaching the door.",
    body: "Advance vehicle retrieval requests let guests ask for their car ahead of time, so it is ready when they step outside.",
  },
  {
    k: "Payment",
    title: "Pay from the phone.",
    body: "Mobile payment means no fumbling for cash or cards at the stand, and a quicker exit for everyone behind them.",
  },
  {
    k: "Departure",
    title: "The car is waiting. The evening ends well.",
    body: "Less waiting at the curb, a smoother departure and a lasting impression that matches the rest of the experience.",
  },
];

export default function Paperless() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id="paperless" aria-labelledby="paperless-title" className="relative overflow-hidden bg-navy">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[20vw] top-0 h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(167,173,182,0.12),transparent)]" />
      <div className="wrap relative py-24 md:py-32 lg:py-44">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Index n="02" className="text-silver">
              Paperless Valet
            </Index>
            <Lines as="h2" id="paperless-title" className="display-lg mt-8" lines={["Modern Technology.", <em key="e" className="text-silver">Effortless Hospitality.</em>]} />
          </div>
          <p className="max-w-md self-end text-ivory/70 lg:col-span-4 lg:col-start-9" data-reveal>
            Technology should disappear into the experience. Our paperless valet makes arrival, retrieval and payment simpler for guests, and quieter at your door.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Phone */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(50vh-19rem)]">
              <Phone active={active} />
              <p className="mt-5 text-center text-xs text-steel">Illustrative interface. Not a functioning app.</p>
              {/* Mobile step tabs */}
              <div role="tablist" aria-label="Guest journey" className="mx-auto mt-6 flex max-w-xs justify-between lg:hidden">
                {steps.map((s, i) => (
                  <button
                    key={s.k}
                    role="tab"
                    type="button"
                    aria-selected={active === i}
                    aria-controls={`pl-step-${i}`}
                    onClick={() => setActive(i)}
                    className={`numeral min-h-11 min-w-11 border-b px-2 transition-colors ${active === i ? "border-ivory text-ivory" : "border-white/15 text-steel"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Steps */}
          <ol className="lg:col-span-6 lg:col-start-7">
            {steps.map((s, i) => (
              <li
                key={s.k}
                id={`pl-step-${i}`}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`border-t border-white/12 py-10 transition-opacity duration-700 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:py-0 ${
                  active === i ? "opacity-100" : "max-lg:hidden lg:opacity-45"
                }`}
              >
                <p className="numeral text-silver">
                  {String(i + 1).padStart(2, "0")} / {s.k}
                </p>
                <h3 className="display-sm mt-4 max-w-[20ch]">{s.title}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-ivory/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-white/12 pt-10 lg:mt-8" data-reveal>
          <Link href="/quote?service=paperless" className="btn btn-primary">
            Ask about paperless valet <Arrow />
          </Link>
          <p className="max-w-md text-sm text-steel">Available as part of ongoing valet programs and events. Tell us about your venue and we will explain how it works there.</p>
        </div>
      </div>
    </section>
  );
}

function Phone({ active }: { active: number }) {
  return (
    <div className="relative mx-auto aspect-[9/19] w-[min(72vw,19rem)]" aria-hidden="true">
      <div className="absolute inset-0 rounded-[2.6rem] bg-gradient-to-b from-[#3a3f48] via-[#1e2229] to-[#2b3038] p-[3px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
        <div className="relative h-full w-full overflow-hidden rounded-[2.45rem] bg-[#0c1220]">
          <div className="absolute left-1/2 top-3 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          {[TicketScreen, RequestScreen, PayScreen, ReadyScreen].map((S, i) => (
            <div
              key={i}
              className={`absolute inset-0 px-5 pb-6 pt-14 transition-all duration-700 ease-out-expo ${
                active === i ? "translate-y-0 opacity-100" : active > i ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0"
              }`}
            >
              <S />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScreenHead({ step }: { step: string }) {
  return (
    <div className="flex items-center justify-between text-[0.6rem] uppercase tracking-[0.2em] text-steel">
      <span>Valet</span>
      <span>{step}</span>
    </div>
  );
}

function TicketScreen() {
  return (
    <div className="flex h-full flex-col">
      <ScreenHead step="Ticket" />
      <p className="mt-8 font-display text-3xl leading-none">Welcome.</p>
      <p className="mt-2 text-xs text-silver">Your vehicle is in our care.</p>
      <div className="mt-8 border border-white/12 p-4">
        <p className="text-[0.6rem] uppercase tracking-[0.2em] text-steel">Ticket</p>
        <p className="mt-1 font-mono text-2xl tracking-widest">• • • •</p>
        <div className="mt-4 h-px bg-white/10" />
        <div className="mt-4 grid grid-cols-2 gap-3 text-[0.65rem] text-silver">
          <span>Checked in</span>
          <span className="text-right">— : —</span>
          <span>Vehicle</span>
          <span className="text-right">Sedan</span>
        </div>
      </div>
      <div className="mt-auto h-11 border border-white/20 text-center text-[0.65rem] uppercase leading-[2.75rem] tracking-[0.2em]">Request vehicle</div>
    </div>
  );
}

function RequestScreen() {
  return (
    <div className="flex h-full flex-col">
      <ScreenHead step="Request" />
      <p className="mt-8 font-display text-3xl leading-none">Ready when you are.</p>
      <p className="mt-2 text-xs text-silver">Choose when you would like your car.</p>
      <div className="mt-8 space-y-2 text-xs">
        {["Now", "In 5 minutes", "In 10 minutes"].map((t, i) => (
          <div key={t} className={`flex items-center justify-between border px-4 py-3 ${i === 1 ? "border-ivory bg-white/5" : "border-white/12 text-silver"}`}>
            <span>{t}</span>
            <span className={`h-3 w-3 rounded-full border ${i === 1 ? "border-ivory bg-ivory" : "border-white/30"}`} />
          </div>
        ))}
      </div>
      <div className="mt-auto h-11 bg-ivory text-center text-[0.65rem] font-semibold uppercase leading-[2.75rem] tracking-[0.2em] text-midnight">Send request</div>
    </div>
  );
}

function PayScreen() {
  return (
    <div className="flex h-full flex-col">
      <ScreenHead step="Payment" />
      <p className="mt-8 font-display text-3xl leading-none">Settle up.</p>
      <p className="mt-2 text-xs text-silver">Pay from your phone, tip if you like.</p>
      <div className="mt-8 border border-white/12 p-4 text-xs text-silver">
        <div className="flex justify-between">
          <span>Valet</span>
          <span>$ —</span>
        </div>
        <div className="mt-3 flex justify-between">
          <span>Gratuity</span>
          <span>Optional</span>
        </div>
        <div className="mt-4 h-px bg-white/10" />
        <div className="mt-4 flex justify-between text-ivory">
          <span>Total</span>
          <span>$ —</span>
        </div>
      </div>
      <div className="mt-auto h-11 bg-ivory text-center text-[0.65rem] font-semibold uppercase leading-[2.75rem] tracking-[0.2em] text-midnight">Pay</div>
    </div>
  );
}

function ReadyScreen() {
  return (
    <div className="flex h-full flex-col">
      <ScreenHead step="Departure" />
      <div className="mt-14 flex h-20 w-20 items-center justify-center rounded-full border border-ivory/40">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </div>
      <p className="mt-8 font-display text-3xl leading-none">Your car is at the door.</p>
      <p className="mt-3 text-xs text-silver">Thank you for visiting. Safe travels.</p>
      <div className="mt-auto text-center text-[0.6rem] uppercase tracking-[0.2em] text-steel">Paperless · No stub required</div>
    </div>
  );
}
