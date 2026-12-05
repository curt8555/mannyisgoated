import QuoteForm from "./QuoteForm";
import { Lines } from "./ui";
import { site } from "@/content/site";
import type { QuoteInput } from "@/lib/quote";

export default function QuoteSection({ headingLevel = "h2", defaultService, className = "" }: { headingLevel?: "h1" | "h2"; defaultService?: QuoteInput["service"]; className?: string }) {
  return (
    <section id="quote" aria-labelledby="quote-title" className={`relative bg-ivory text-midnight ${className}`}>
      <div className="wrap grid gap-16 py-24 md:py-32 lg:grid-cols-12 lg:py-40">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="label text-steel" data-reveal>
              Request a Quote
            </p>
            <Lines as={headingLevel} id="quote-title" className="display-lg mt-8" lines={["Let’s Make", "Your Next Arrival", <em key="e" className="text-crimson">Exceptional.</em>]} />
            <p className="mt-8 max-w-sm leading-relaxed text-charcoal" data-reveal>
              Tell us about your event, venue, or parking requirements, and let us help create a seamless experience for your guests.
            </p>
            <div className="mt-12 border-t border-midnight/15 pt-6" data-reveal>
              <p className="label text-steel">Prefer to talk?</p>
              <a href={site.phone.href} className="mt-3 inline-block font-display text-4xl tracking-tight link-line">
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <QuoteForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
