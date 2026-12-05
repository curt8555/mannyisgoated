import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Pic from "@/components/Pic";
import QuoteSection from "@/components/QuoteSection";
import { Arrow, Lines } from "@/components/ui";
import { insurance, services, site, type ServiceSlug } from "@/content/site";
import type { QuoteInput } from "@/lib/quote";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  if (!svc) return {};
  return {
    title: svc.seoTitle,
    description: svc.seoDescription,
    alternates: { canonical: `/services/${svc.slug}` },
    openGraph: { title: `${svc.name} | USA Valet Parking`, description: svc.seoDescription, images: [`/media/${svc.image.name}-1280.webp`] },
  };
}

const process: Partial<Record<ServiceSlug, { title: string; body: string }[]>> = {
  "special-event-valet": [
    { title: "Tell us about your event", body: "Date, address and a rough guest count. We reply with a written quote." },
    { title: "We plan the parking", body: "Where cars go, how many valets you need, and any city permit, which we handle." },
    { title: "We arrive with everything", body: "Uniformed valets, a supervisor, podium, signs and cones, ready at your start time." },
    { title: "Guests leave as easily as they came", body: "Cars are brought to the door as guests are ready to go." },
  ],
  "ongoing-valet": [
    { title: "We walk your property", body: "Entrances, drop-off space, parking capacity and how guests arrive at different hours." },
    { title: "We design the operation", body: "Staffing levels, hours, vehicle storage and the guest-facing details that match your brand." },
    { title: "We train for your venue", body: "Attendants learn your property, your standards and the way you want guests welcomed." },
    { title: "We stay accountable", body: "Clear communication with your team and the same standard on every shift." },
  ],
  "event-parking-management": [
    { title: "Site and traffic assessment", body: "Lots, access roads, entrances and the expected arrival curve for your event." },
    { title: "A written parking plan", body: "Circulation, staffing, signage, and separate ingress and egress plans." },
    { title: "Staffed on the day", body: "Attendants and supervisors direct every vehicle, coordinated with your event team." },
    { title: "The last car out", body: "Egress managed as carefully as arrival, with revenue collected and accounted for where applicable." },
  ],
};

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  if (!svc) notFound();
  const others = services.filter((s) => s.slug !== svc.slug);
  const steps = process[svc.slug] ?? [];
  const showInsurance = svc.slug !== "ongoing-valet";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.name,
    serviceType: svc.name,
    description: svc.seoDescription,
    provider: { "@id": `${site.url}/#business` },
    areaServed: ["Sacramento, CA", "Napa, CA", "San Francisco Peninsula"],
    url: `${site.url}/services/${svc.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Opener */}
      <section className="grain relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-midnight">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-x-0 -top-[10%] -bottom-[10%]" data-parallax="0.15">
            <Pic image={svc.image} portrait={svc.imagePortrait} sizes="100vw" priority className="hero-media block h-full" imgClassName="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,29,0.6)_0%,rgba(10,16,29,0.15)_35%,rgba(10,16,29,0.92)_100%)]" />
        </div>
        <div className="wrap pb-14 pt-40 md:pb-20">
          <nav aria-label="Breadcrumb" className="label text-ivory/70 enter" style={{ animationDelay: "0.2s" }}>
            <Link href="/services" className="hover:text-ivory">
              Services
            </Link>
            <span className="mx-3 text-steel">/</span>
            <span aria-current="page">{svc.name}</span>
          </nav>
          <h1 className="display-xl mt-8 max-w-[13ch]">
            <span className="line-mask">
              <span style={{ animationDelay: "0.3s" }}>{svc.name}</span>
            </span>
          </h1>
          <p className="lede mt-8 max-w-2xl text-ivory/80 enter" style={{ animationDelay: "0.6s" }}>
            {svc.short}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 enter" style={{ animationDelay: "0.75s" }}>
            <a href="#quote" className="btn btn-primary">
              Request a Quote <Arrow />
            </a>
            <a href={site.phone.href} className="btn btn-ghost">
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="bg-ivory text-midnight">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:py-40">
          <p className="numeral text-steel lg:col-span-2" data-reveal>
            {svc.index}
          </p>
          <div className="lg:col-span-9">
            <Lines as="h2" className="display-lg" lines={[svc.headline]} />
            <p className="lede mt-10 max-w-3xl text-charcoal" data-reveal>
              {svc.lede}
            </p>
          </div>
        </div>

        {/* What's included: numbered ledger */}
        <div className="wrap pb-24 md:pb-32 lg:pb-40">
          <h2 className="label text-steel" data-reveal>
            What it includes
          </h2>
          <ol className="mt-8 grid border-t border-midnight/15 md:grid-cols-2 lg:grid-cols-3" data-stagger>
            {svc.points.map((p, i) => (
              <li key={p.title} data-reveal className="border-b border-midnight/15 py-8 md:pr-10 lg:min-h-64">
                <span className="numeral text-crimson">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display-sm mt-4">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* For whom + process */}
      <section className="bg-midnight">
        <div className="wrap grid gap-16 py-24 md:py-32 lg:grid-cols-12 lg:py-40">
          <div className="lg:col-span-4">
            <h2 className="label text-silver" data-reveal>
              Ideal for
            </h2>
            <ul className="mt-8 font-display text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.15]" data-stagger>
              {svc.forWho.map((w, i) => (
                <li key={w} data-reveal className={i % 2 ? "italic text-silver" : ""}>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="label text-silver" data-reveal>
              How it works
            </h2>
            <ol className="mt-8" data-stagger>
              {steps.map((s, i) => (
                <li key={s.title} data-reveal className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-white/12 py-7 md:grid-cols-[5rem_1fr]">
                  <span className="font-display text-4xl leading-none text-steel">{i + 1}</span>
                  <div>
                    <h3 className="text-xl">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-ivory/65">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {showInsurance && (
          <div className="wrap pb-24 md:pb-32">
            <div className="grid gap-10 border-t border-white/12 pt-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="display-sm" data-reveal>
                  Fully insured.
                </h2>
                <p className="mt-3 text-ivory/65" data-reveal>
                  Every car is covered while we have the keys.
                </p>
              </div>
              <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-8" data-stagger>
                {insurance.map((c) => (
                  <div key={c.label} data-reveal>
                    <dt className="font-display text-5xl tracking-tight">{c.amount}</dt>
                    <dd className="mt-3 text-sm leading-relaxed text-ivory/60">{c.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
      </section>

      <QuoteSection defaultService={svc.quoteValue as QuoteInput["service"]} />

      {/* Other services */}
      <section aria-labelledby="more-services" className="bg-graphite">
        <div className="wrap py-20 md:py-28">
          <h2 id="more-services" className="label text-silver">
            More services
          </h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group grid grid-cols-[7rem_1fr] items-center gap-6 border-t border-white/12 pt-6 md:grid-cols-[10rem_1fr]">
                  <span className="block overflow-hidden">
                    <Pic image={o.image} sizes="10rem" className="block aspect-[4/3]" imgClassName="h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105" alt="" />
                  </span>
                  <span>
                    <span className="numeral text-steel">{o.index}</span>
                    <span className="mt-1 flex items-center gap-4 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight">
                      {o.name} <Arrow className="shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
