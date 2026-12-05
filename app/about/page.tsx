import type { Metadata } from "next";
import Link from "next/link";
import Pic from "@/components/Pic";
import { Arrow, Lines, PageHead } from "@/components/ui";
import { img, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "USA Valet Parking has provided professional valet parking and parking management in Sacramento and Northern California since 2003.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Professionalism", b: "Uniformed, trained attendants who represent your venue the way you would. Your guests judge you by the people at your curb." },
  { t: "Dependability", b: "Efficient, consistent service on every shift, and the capacity to staff up when a weekend sells out or a banquet is added late." },
  { t: "Personal relationships", b: "We learn your property, your guests and your standards, and we build the service around them rather than the other way round." },
  { t: "Clear communication", b: "Straightforward answers, a responsive team and a plan you can see before the first car arrives." },
  { t: "Safety", b: "Run fast, drive slowly. Every valet is trained and retrained in vehicle and personal safety, and every car is inspected on arrival." },
  { t: "Guest satisfaction", b: "Every door opened, every guest welcomed. The measure of a good night is that no one remembers the parking, only the welcome." },
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        kicker="About USA Valet Parking"
        title={["Hospitality in Motion.", <em key="e" className="text-silver">Excellence Since {site.founded}.</em>]}
      />

      <section className="relative bg-midnight">
        <div className="relative h-[70svh] min-h-[26rem] overflow-hidden" data-reveal="mask">
          <div className="absolute inset-x-0 -top-[10%] -bottom-[10%]" data-parallax="0.15">
            <Pic image={img.team} portrait={img.teamPortrait} sizes="100vw" className="block h-full" imgClassName="h-full w-full object-cover object-[40%_30%]" />
          </div>
        </div>
      </section>

      <section className="bg-ivory text-midnight">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:py-40">
          <p className="numeral text-steel lg:col-span-3" data-reveal>
            Sacramento, since {site.founded}
          </p>
          <div className="lg:col-span-8">
            <Lines as="h2" className="display-md" lines={["We have spent more than two decades", <em key="e" className="text-crimson">at the curb.</em>]} />
            <div className="mt-10 grid gap-6 text-[1.0625rem] leading-relaxed text-charcoal md:grid-cols-2 md:gap-10" data-stagger>
              <p data-reveal>
                USA Valet Parking, LLC has provided valet parking and parking management from Sacramento since {site.founded}. In that time we have learned the streets,
                garages and permit offices of the region, and what the city will and will not allow.
              </p>
              <p data-reveal>
                Most of all, we have learned that valet is hospitality. The attendant at the door is often the first and last person a guest speaks to, and that moment
                belongs to our clients&apos; reputation as much as ours. We train our team accordingly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-midnight">
        <div className="wrap py-24 md:py-32 lg:py-40">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 id="values-title" className="display-lg lg:col-span-5" data-reveal>
              What we hold <em className="text-silver">ourselves to.</em>
            </h2>
            <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7" data-stagger>
              {values.map((v, i) => (
                <li key={v.t} data-reveal className="border-t border-white/12 py-8">
                  <span className="numeral text-silver">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display-sm mt-3">{v.t}</h3>
                  <p className="mt-3 leading-relaxed text-ivory/65">{v.b}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-graphite">
        <div className="wrap grid items-center gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="overflow-hidden lg:col-span-6" data-reveal="mask">
            <Pic image={img.curb} sizes="(min-width: 1024px) 50vw, 100vw" className="block aspect-[3/2]" imgClassName="h-full w-full object-cover" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="display-md" data-reveal>
              Ready when your guests are.
            </p>
            <p className="mt-6 text-ivory/70" data-reveal>
              Whether it is a nightly program for your property or a single evening that has to be perfect, we would be glad to hear about it.
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal>
              <Link href="/quote" className="btn btn-primary">
                Request a Quote <Arrow />
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
