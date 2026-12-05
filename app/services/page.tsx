import type { Metadata } from "next";
import Link from "next/link";
import Pic from "@/components/Pic";
import Paperless from "@/components/home/Paperless";
import { Arrow, PageHead } from "@/components/ui";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Valet Parking Services",
  description:
    "Ongoing valet for hotels and restaurants, special event valet for weddings and corporate events, event parking management and paperless valet in Sacramento, Napa and the Peninsula.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        kicker="Services"
        title={["Arrivals,", <em key="e" className="text-silver">by design.</em>]}
        intro="From a restaurant curb every night to a backyard wedding or a downtown gala to a large event lot, each service is planned around the venue, the guests and the occasion."
      />

      <section aria-label="Our services" className="bg-midnight pb-24 md:pb-32">
        <ol className="wrap">
          {services.map((s) => (
            <li key={s.slug} className="border-t border-white/12">
              <Link href={`/services/${s.slug}`} className="group grid gap-8 py-10 md:grid-cols-12 md:items-center md:py-14">
                <span className="numeral text-silver md:col-span-1">{s.index}</span>
                <span className="md:col-span-6">
                  <span className="block font-display text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[0.98] tracking-[-0.02em] transition-colors duration-500 group-hover:text-silver">
                    {s.name}
                  </span>
                  <span className="mt-4 block max-w-md text-ivory/65">{s.short}</span>
                  <span className="mt-6 inline-flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em]">
                    <span className="link-line">{s.cta}</span>
                    <Arrow />
                  </span>
                </span>
                <span className={`block overflow-hidden md:col-span-4 md:col-start-9`} data-reveal="mask">
                  <Pic
                    image={s.image}
                    sizes="(min-width: 768px) 34vw, 100vw"
                    className="block aspect-[4/3]"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-105"
                    alt=""
                  />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <Paperless />

      <section className="bg-ivory text-midnight">
        <div className="wrap flex flex-col gap-10 py-20 md:flex-row md:items-end md:justify-between md:py-28">
          <p className="display-md max-w-[18ch]" data-reveal>
            Not sure which service fits? <em className="text-crimson">Tell us about the occasion.</em>
          </p>
          <div data-reveal>
            <Link href="/quote" className="btn btn-dark">
              Request a Quote <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
