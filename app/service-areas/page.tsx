import type { Metadata } from "next";
import Link from "next/link";
import AreaMap from "@/components/AreaMap";
import { Arrow, PageHead } from "@/components/ui";
import { alsoServed, areas, services, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Service Areas: Sacramento, Napa & the Peninsula",
  description:
    "Valet parking and event parking management in Sacramento, Napa, the Peninsula and surrounding Northern California communities. Ask about service at your location.",
  alternates: { canonical: "/service-areas" },
};

export default function AreasPage() {
  return (
    <>
      <PageHead
        kicker="Service Areas"
        title={["Sacramento, Napa", <em key="e" className="text-silver">&amp; the Peninsula.</em>]}
        intro="Based downtown at Capitol Mall, our crews serve hotels, restaurants, venues and events across the region and its surrounding communities."
      />

      <section className="bg-midnight">
        <div className="wrap grid gap-16 pb-24 md:pb-32 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <AreaMap />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ul data-stagger>
              {areas.map((a, i) => (
                <li key={a.id} data-reveal className="border-t border-white/12 py-8">
                  <span className="numeral text-silver">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="display-sm mt-3">
                    {a.name === "Sacramento" ? "Sacramento valet parking" : a.name === "Napa" ? "Napa valet parking" : "Peninsula valet parking"}
                  </h2>
                  <p className="mt-3 leading-relaxed text-ivory/65">{a.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-navy">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display-md" data-reveal>
              Find valet services <em className="text-silver">for your location.</em>
            </h2>
            <p className="mt-6 max-w-lg text-ivory/70" data-reveal>
              Our crews travel for the right property or event. Beyond our core areas we also work in {alsoServed.slice(0, -1).join(", ").replace(/^T/, "t")} and{" "}
              {alsoServed[alsoServed.length - 1].replace(/^T/, "t")}. If your venue is somewhere else, ask us. We will tell you honestly whether we can serve it.
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal>
              <Link href="/quote" className="btn btn-primary">
                Check Availability <Arrow />
              </Link>
              <a href={site.phone.href} className="btn btn-ghost">
                Call {site.phone.display}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="label text-silver" data-reveal>
              Services available
            </h2>
            <ul className="mt-6" data-stagger>
              {services.map((s) => (
                <li key={s.slug} data-reveal>
                  <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 border-t border-white/12 py-5">
                    <span className="font-display text-2xl">{s.name}</span>
                    <Arrow className="shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-steel">
              Our office: {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
