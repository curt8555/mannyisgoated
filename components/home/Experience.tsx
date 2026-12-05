"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Pic from "../Pic";
import { Index, Lines } from "../ui";
import { img, type Img } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

const stages: { n: string; title: string; body: string; image: Img }[] = [
  {
    n: "01",
    title: "A welcoming arrival.",
    body: "A uniformed attendant opens the door and greets each guest by name where we can. It is the first moment of the visit, and it sets the tone for the rest.",
    image: img.arrivalPortrait,
  },
  {
    n: "02",
    title: "Professional vehicle handling.",
    body: "Every vehicle is received with care, ticketed and driven by trained attendants. Run fast, drive slowly: speed belongs to the attendant, never to the car.",
    image: img.curbPortrait,
  },
  {
    n: "03",
    title: "Seamless parking coordination.",
    body: "Behind the stand, a plan: where vehicles go, how lanes stay clear and how many attendants each hour needs. Guests never see it. They simply never wait.",
    image: img.trafficPortrait,
  },
  {
    n: "04",
    title: "An effortless departure.",
    body: "The car is brought to the door as guests are ready to leave. The last impression of the evening is as considered as the first.",
    image: img.teamPortrait,
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches || !pinRef.current) return;
    const st = ScrollTrigger.create({
      trigger: pinRef.current,
      start: "top top",
      end: () => `+=${window.innerHeight * (stages.length - 0.4)}`,
      pin: true,
      onUpdate: (self) => setActive(Math.min(stages.length - 1, Math.floor(self.progress * stages.length))),
    });
    return () => st.kill();
  }, []);

  return (
    <section aria-labelledby="exp-title" className="relative bg-ivory text-midnight">
      <div className="wrap pt-24 md:pt-32 lg:pt-44">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Index n="03" className="text-steel">
              The USA Valet Experience
            </Index>
            <Lines as="h2" id="exp-title" className="display-lg mt-8" lines={["Every Arrival.", "Every Detail.", <em key="e" className="text-crimson">Every Impression.</em>]} />
          </div>
          <p className="max-w-sm text-charcoal lg:col-span-4" data-reveal>
            Valet is not only logistics. It is part of how guests experience your venue, from the first door opened to the last car brought round.
          </p>
        </div>
      </div>

      {/* Desktop: pinned sequence */}
      <div ref={pinRef} className="hidden h-[100svh] lg:block">
        <div className="wrap grid h-full grid-cols-12 items-center gap-16 py-16">
          <div className="relative col-span-6 h-[min(76vh,46rem)] overflow-hidden bg-midnight">
            {stages.map((s, i) => (
              <div
                key={s.n}
                className="absolute inset-0 transition-[opacity,transform,clip-path] duration-[1200ms] ease-out-expo"
                style={{
                  opacity: active === i ? 1 : 0,
                  transform: active === i ? "scale(1)" : "scale(1.06)",
                  clipPath: active >= i ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
                }}
              >
                <Pic image={s.image} sizes="50vw" className="block h-full" imgClassName="h-full w-full object-cover" />
              </div>
            ))}
            <p className="numeral absolute bottom-5 left-5 text-ivory/80">
              {stages[active].n} / 04
            </p>
          </div>

          <ol className="col-span-5 col-start-8">
            {stages.map((s, i) => (
              <li key={s.n} className="border-t border-midnight/15 py-6" aria-current={active === i ? "step" : undefined}>
                <div className="flex items-baseline gap-6">
                  <span className={`numeral transition-colors duration-500 ${active === i ? "text-crimson" : "text-steel"}`}>{s.n}</span>
                  <h3 className={`display-sm transition-opacity duration-700 ${active === i ? "opacity-100" : "opacity-30"}`}>{s.title}</h3>
                </div>
                <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${active === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="overflow-hidden pl-[3.25rem] pt-3 leading-relaxed text-charcoal">{s.body}</p>
                </div>
              </li>
            ))}
            <li aria-hidden="true" className="relative h-px bg-midnight/15">
              <span className="absolute inset-y-0 left-0 bg-crimson transition-[width] duration-700 ease-out-expo" style={{ width: `${((active + 1) / stages.length) * 100}%` }} />
            </li>
          </ol>
        </div>
      </div>

      {/* Mobile & tablet: editorial stack */}
      <ol className="wrap grid gap-16 pb-24 pt-16 md:grid-cols-2 md:gap-x-10 md:pb-32 lg:hidden">
        {stages.map((s, i) => (
          <li key={s.n} className={i % 2 ? "md:mt-24" : ""}>
            <div className="overflow-hidden" data-reveal="mask">
              <Pic image={s.image} sizes="(min-width: 768px) 50vw, 100vw" className="block aspect-[4/5]" imgClassName="h-full w-full object-cover" />
            </div>
            <p className="numeral mt-6 text-crimson">{s.n}</p>
            <h3 className="display-sm mt-2">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-charcoal">{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="hidden h-24 lg:block" />
    </section>
  );
}
