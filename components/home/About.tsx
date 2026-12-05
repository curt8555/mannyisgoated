import Pic from "../Pic";
import { Index, Lines, TextLink } from "../ui";
import { img, site } from "@/content/site";

export default function About() {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden bg-graphite">
      <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-16 lg:py-44">
        <div className="relative lg:col-span-5">
          <div className="overflow-hidden" data-reveal="mask">
            <Pic image={img.lamps} sizes="(min-width: 1024px) 40vw, 100vw" className="block aspect-[16/10]" imgClassName="h-full w-full object-cover" />
          </div>
          <div className="ml-auto mt-6 w-[62%] overflow-hidden md:-mt-20 md:mr-[-12%]" data-reveal="mask">
            <Pic image={img.ticket} sizes="(min-width: 1024px) 26vw, 60vw" className="block aspect-[4/5]" imgClassName="h-full w-full object-cover" />
          </div>
          <p aria-hidden="true" className="pointer-events-none absolute -bottom-6 left-0 font-display text-[clamp(6rem,14vw,13rem)] leading-none tracking-[-0.04em] text-white/[0.06] max-lg:hidden">
            {site.founded}
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Index n="04" className="text-silver">
            About USA Valet Parking
          </Index>
          <Lines as="h2" id="about-title" className="display-lg mt-8" lines={["Hospitality in Motion.", <em key="e" className="text-silver">Excellence Since {site.founded}.</em>]} />
          <div className="mt-10 space-y-5 text-ivory/75" data-stagger>
            <p data-reveal className="lede text-ivory">
              From our home in Sacramento, we have spent more than two decades learning what makes an arrival feel effortless.
            </p>
            <p data-reveal>
              It is rarely one thing. It is professional attendants who represent your venue as if it were their own, a plan for where every vehicle goes, clear
              communication with your team, and the dependability to do it the same way every shift.
            </p>
            <p data-reveal>
              Our relationships are personal. We learn how your guests arrive, what your property needs and what your event is meant to feel like, then we
              build the service around it.
            </p>
          </div>
          <div className="mt-10" data-reveal>
            <TextLink href="/about">More about us</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
