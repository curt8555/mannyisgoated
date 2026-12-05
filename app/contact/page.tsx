import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, PageHead } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact USA Valet Parking: 500 Capitol Mall, Suite 2350, Sacramento, CA 95814. Call (916) 792-1055 or request a quote online.",
  alternates: { canonical: "/contact" },
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`)}`;

export default function ContactPage() {
  return (
    <>
      <PageHead kicker="Contact" title={["We would love", <em key="e" className="text-silver">to hear from you.</em>]} />

      <section className="bg-midnight">
        <div className="wrap grid gap-px pb-24 md:grid-cols-3 md:pb-32">
          <div className="border-t border-white/12 py-10 md:pr-10" data-reveal>
            <h2 className="label text-silver">Call</h2>
            <a href={site.phone.href} className="mt-6 block font-display text-[clamp(2.2rem,3.6vw,3.5rem)] leading-none tracking-tight link-line w-fit">
              {site.phone.display}
            </a>
            <p className="mt-4 text-ivory/60">The fastest way to reach us, especially for events coming up soon.</p>
          </div>
          <div className="border-t border-white/12 py-10 md:px-10" data-reveal>
            <h2 className="label text-silver">Visit</h2>
            <address className="mt-6 font-display text-[1.9rem] not-italic leading-tight">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </address>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-[0.75rem] font-semibold uppercase tracking-[0.2em] link-line">
              Open in Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="border-t border-white/12 py-10 md:pl-10" data-reveal>
            <h2 className="label text-silver">Write</h2>
            <p className="mt-6 text-ivory/70">For quotes, use our quote request. For anything else, send us a message through our secure form.</p>
            <div className="mt-6 flex flex-col items-start gap-4">
              <Link href="/quote" className="btn btn-primary">
                Request a Quote <Arrow />
              </Link>
              <a href={site.forms.message} target="_blank" rel="noopener noreferrer" className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] link-line">
                Send a message<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="guests" aria-labelledby="guests-title" className="bg-ivory text-midnight">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="guests-title" className="display-md" data-reveal>
              Already parked <em className="text-crimson">with us?</em>
            </h2>
            <p className="mt-6 max-w-md text-charcoal" data-reveal>
              Need a receipt, have a question about a visit, or received a parking ticket in the mail after using our valet? We will sort it out.
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7" data-stagger>
            {[
              { href: site.forms.receipt, t: "Request a receipt", b: "For a recent visit at one of our valet locations." },
              { href: site.forms.ticket, t: "Parking ticket after valet", b: "Received a citation for a car that was in our care? Send it to us." },
              { href: site.forms.message, t: "Something else", b: "Questions, feedback or anything about a visit." },
            ].map((l) => (
              <li key={l.t} data-reveal>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-6 border-t border-midnight/15 py-6">
                  <span>
                    <span className="display-sm block">{l.t}</span>
                    <span className="mt-2 block text-charcoal">{l.b}</span>
                  </span>
                  <span aria-hidden="true" className="mt-2 text-xl transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
