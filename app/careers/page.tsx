import type { Metadata } from "next";
import Pic from "@/components/Pic";
import { Arrow, PageHead } from "@/components/ui";
import { img, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers: Valet Attendant Jobs in Sacramento",
  description: "Join USA Valet Parking. Hourly pay plus tips, flexible shifts and a team that trains you and promotes from within. Apply online.",
  alternates: { canonical: "/careers" },
};

const qualities = [
  { t: "Professionalism", b: "You take pride in how you look, how you speak and how you represent the venue you are working for." },
  { t: "Customer service", b: "You enjoy people. A warm welcome and a genuine thank-you come naturally to you." },
  { t: "Teamwork", b: "Busy nights are won together: covering a door, running a car, keeping the line moving." },
  { t: "Attention to detail", b: "You notice things. The right keys, the right car, the guest who needs a little extra help." },
];

// Verified from the live site's careers section.
const offered = ["Hourly pay plus tips", "Perks and performance bonuses", "Flexible shifts", "Training from day one", "A team that promotes from within"];

export default function CareersPage() {
  return (
    <>
      <PageHead
        kicker="Careers"
        title={["Be Part of the", <em key="e" className="text-silver">First Impression.</em>]}
        intro="Every guest's evening begins with one of us. If you take pride in professionalism and enjoy making people feel welcome, we would like to meet you."
      >
        <div className="mt-10 flex flex-wrap gap-3 enter" style={{ animationDelay: "0.7s" }}>
          <a href={site.forms.careers} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Apply Online <Arrow />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={site.phone.href} className="btn btn-ghost">
            Call {site.phone.display}
          </a>
        </div>
      </PageHead>

      <section className="bg-ivory text-midnight">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:py-40">
          <div className="lg:col-span-5">
            <div className="overflow-hidden" data-reveal="mask">
              <Pic image={img.teamPortrait} sizes="(min-width: 1024px) 40vw, 100vw" className="block aspect-[4/5]" imgClassName="h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="display-md" data-reveal>
              What we look for
            </h2>
            <ol className="mt-10" data-stagger>
              {qualities.map((q, i) => (
                <li key={q.t} data-reveal className="grid grid-cols-[3rem_1fr] border-t border-midnight/15 py-6">
                  <span className="numeral pt-2 text-crimson">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="display-sm">{q.t}</h3>
                    <p className="mt-2 leading-relaxed text-charcoal">{q.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-midnight">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-md" data-reveal>
              What we offer
            </h2>
            <p className="mt-6 max-w-md text-ivory/70" data-reveal>
              Shifts at hotels, restaurants and events across the region. Specific roles, schedules and pay are discussed when you apply.
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7" data-stagger>
            {offered.map((o) => (
              <li key={o} data-reveal className="border-t border-white/12 py-5 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight">
                {o}
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap pb-24 md:pb-32">
          <div className="flex flex-col gap-8 border-t border-white/12 pt-12 md:flex-row md:items-center md:justify-between">
            <p className="display-sm max-w-xl" data-reveal>
              Ready to apply? The application takes a few minutes.
            </p>
            <div data-reveal>
              <a href={site.forms.careers} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Start Your Application <Arrow />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
