import Link from "next/link";
import Pic from "../Pic";
import { Arrow, Index, Lines } from "../ui";
import { services } from "@/content/site";

const [ongoing, events, parking] = services;

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-midnight">
      <div className="wrap pt-24 md:pt-32 lg:pt-44">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Index n="01" className="text-silver">
              Services
            </Index>
            <Lines as="h2" id="services-title" className="display-lg mt-8" lines={["Three ways we", <em key="e" className="text-silver">shape the arrival.</em>]} />
          </div>
          <p className="max-w-md text-ivory/70 lg:col-span-4 lg:col-start-9" data-reveal>
            Every engagement is planned around the venue, the guests and the occasion. Choose the service that fits, or tell us what you have in mind.
          </p>
        </div>
      </div>

      {/* 01 — Ongoing valet: image left, copy right */}
      <article aria-labelledby="svc-ongoing" className="wrap grid gap-10 pt-20 md:pt-28 lg:grid-cols-12 lg:gap-16 lg:pt-36">
        <div className="relative overflow-hidden lg:col-span-7" data-reveal="mask">
          <div className="aspect-[4/5] overflow-hidden md:aspect-[3/2]">
            <Pic image={ongoing.image} portrait={ongoing.imagePortrait} sizes="(min-width: 1024px) 58vw, 100vw" imgClassName="h-full w-full object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-end lg:col-span-5 lg:pb-4">
          <ServiceCopy svc={ongoing} id="svc-ongoing" />
        </div>
      </article>

      {/* 02 — Events: full-bleed cinema frame with overlaid occasions */}
      <article aria-labelledby="svc-events" className="relative mt-28 md:mt-36 lg:mt-48">
        <div className="relative h-[78svh] min-h-[32rem] overflow-hidden" data-reveal="mask">
          <div className="absolute inset-x-0 -top-[12%] -bottom-[12%]" data-parallax="0.2">
            <Pic image={events.image} portrait={events.imagePortrait} sizes="100vw" className="block h-full" imgClassName="h-full w-full object-cover object-[20%_35%]" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(10,16,29,0.92)_0%,rgba(10,16,29,0.55)_42%,rgba(10,16,29,0.05)_78%)] max-md:bg-[linear-gradient(0deg,rgba(10,16,29,0.92)_0%,rgba(10,16,29,0.2)_70%)]" />
          <div className="wrap relative flex h-full flex-col justify-end pb-32 md:items-end md:justify-center md:pb-0 md:text-right">
            <p className="numeral text-silver">{events.index}</p>
            <ul aria-label="Occasions we serve" className="mt-6 font-display text-[clamp(2.4rem,6.5vw,6.5rem)] leading-[0.98] tracking-[-0.02em]" data-stagger>
              {["Weddings.", "Galas.", "Corporate evenings.", "Private celebrations."].map((o, i) => (
                <li key={o} data-reveal className={i % 2 ? "italic text-silver" : ""}>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap -mt-20 grid md:-mt-28 lg:grid-cols-12">
          <div className="relative bg-ivory p-8 text-midnight md:p-12 lg:col-span-6 lg:p-14" data-reveal>
            <ServiceCopy svc={events} id="svc-events" light />
          </div>
        </div>
      </article>

      {/* 03 — Parking management: copy left, image right with planning overlay */}
      <article aria-labelledby="svc-parking" className="wrap grid gap-10 pb-28 pt-28 md:pb-36 md:pt-36 lg:grid-cols-12 lg:gap-16 lg:pb-48 lg:pt-48">
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-5 lg:pb-4">
          <ServiceCopy svc={parking} id="svc-parking" />
        </div>
        <div className="relative order-1 overflow-hidden lg:order-2 lg:col-span-7" data-reveal="mask">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/2]">
            <Pic image={parking.image} portrait={parking.imagePortrait} sizes="(min-width: 1024px) 58vw, 100vw" imgClassName="h-full w-full object-cover" />
            <FlowOverlay />
          </div>
        </div>
      </article>
    </section>
  );
}

function ServiceCopy({ svc, id, light }: { svc: (typeof services)[number]; id: string; light?: boolean }) {
  const muted = light ? "text-charcoal" : "text-ivory/70";
  return (
    <div data-stagger>
      <p className={`numeral ${light ? "text-steel" : "text-silver"}`} data-reveal>
        {svc.index} — {svc.name}
      </p>
      <h3 id={id} className="display-md mt-5" data-reveal>
        {svc.headline}
      </h3>
      <p className={`mt-6 leading-relaxed ${muted}`} data-reveal>
        {svc.lede}
      </p>
      <ul className={`mt-8 grid gap-x-8 sm:grid-cols-2 ${light ? "border-midnight/15" : "border-white/12"}`} data-reveal>
        {svc.points.slice(0, 4).map((p) => (
          <li key={p.title} className={`border-t py-3 text-[0.9375rem] ${light ? "border-midnight/15" : "border-white/12"}`}>
            {p.title}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" data-reveal>
        <Link href={`/services/${svc.slug}`} className={`btn ${light ? "btn-dark" : "btn-primary"}`}>
          {svc.cta} <Arrow />
        </Link>
        <Link href={`/quote?service=${svc.quoteValue}`} className={`text-[0.75rem] font-semibold uppercase tracking-[0.2em] link-line ${light ? "" : "text-ivory/85"}`}>
          Request a quote
        </Link>
      </div>
    </div>
  );
}

/** Thin planning lines over the parking photo: suggests ingress / egress design. */
function FlowOverlay() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full text-ivory" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0a101d" stopOpacity="0" />
          <stop offset="1" stopColor="#0a101d" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#fade)" />
      <g fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="4 6">
        <path d="M-10 330 C 140 330, 210 300, 300 300 S 470 330, 610 320" />
        <path d="M-10 360 C 160 360, 230 340, 320 340 S 480 362, 610 356" />
      </g>
      <g fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.5" opacity="0.8">
        <text x="24" y="318">INGRESS →</text>
        <text x="500" y="378">← EGRESS</text>
      </g>
    </svg>
  );
}
