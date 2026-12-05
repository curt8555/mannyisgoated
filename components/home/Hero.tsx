import Link from "next/link";
import Pic from "../Pic";
import { Arrow } from "../ui";
import { img, site } from "@/content/site";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-midnight">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 -top-[10%] -bottom-[10%]" data-parallax="0.18">
          <Pic
            image={img.arrival}
            portrait={img.arrivalPortrait}
            sizes="100vw"
            priority
            className="hero-media block h-full w-full"
            imgClassName="h-full w-full object-cover object-[50%_40%]"
          />
        </div>
        {/* cinematic overlay: readable lower-left, light kept in the upper right */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,29,0.62)_0%,rgba(10,16,29,0.12)_28%,rgba(10,16,29,0.35)_58%,rgba(10,16,29,0.94)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,rgba(10,16,29,0.85)_0%,rgba(10,16,29,0)_60%)]" />
      </div>

      <div className="wrap relative pb-14 pt-36 md:pb-20 lg:pb-24">
        <p className="label flex items-center gap-4 text-ivory/80 enter" style={{ animationDelay: "0.3s" }}>
          <span className="h-px w-10 bg-ivory/50" />
          Valet Parking &amp; Parking Management · Est. {site.founded}
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <h1 id="hero-title" className="display-xl lg:col-span-8">
            <span className="line-mask">
              <span style={{ animationDelay: "0.35s" }}>Exceptional Service</span>
            </span>
            <span className="line-mask">
              <span style={{ animationDelay: "0.47s" }}>
                Begins <em className="text-silver">at Arrival.</em>
              </span>
            </span>
          </h1>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-ivory/80 enter" style={{ animationDelay: "0.8s" }}>
              Professional valet parking and seamless parking management, delivering exceptional first and lasting impressions since {site.founded}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 enter" style={{ animationDelay: "0.95s" }}>
              <Link href="/quote" className="btn btn-primary">
                Request a Quote <Arrow />
              </Link>
              <Link href="/services" className="btn btn-ghost text-ivory">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex items-end justify-between border-t border-white/15 pt-5 text-ivory/60 enter md:mt-20" style={{ animationDelay: "1.15s" }}>
          <p className="numeral">Sacramento · Napa · The Peninsula</p>
          <a href="#intro" className="group flex items-center gap-3" aria-label="Scroll to introduction">
            <span className="label hidden sm:inline">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/15">
              <span className="scroll-cue absolute inset-0 bg-ivory" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
