import Link from "next/link";
import AreaMap from "../AreaMap";
import { Arrow, Index, Lines } from "../ui";
import { areas } from "@/content/site";

export default function Areas() {
  return (
    <section aria-labelledby="areas-title" className="relative overflow-hidden bg-navy">
      <div className="wrap grid gap-16 py-24 md:py-32 lg:grid-cols-12 lg:py-44">
        <div className="min-w-0 lg:col-span-5">
          <Index n="06" className="text-silver">
            Service Areas
          </Index>
          <Lines as="h2" id="areas-title" className="display-lg mt-8" lines={["Rooted in", <em key="e" className="text-silver">Sacramento.</em>]} />
          <p className="mt-8 max-w-md text-ivory/70" data-reveal>
            Based downtown at Capitol Mall, our crews serve properties and events throughout the region, from the capital to wine country and the Peninsula.
          </p>

          <ul className="mt-12 border-t border-white/12" data-stagger>
            {areas.map((a) => (
              <li key={a.id} className="border-b border-white/12 py-5" data-reveal>
                <h3 className="font-display text-[1.85rem] leading-tight">{a.name}</h3>
                <p className="mt-1 text-[0.9375rem] text-ivory/60">{a.note}</p>
              </li>
            ))}
            <li className="border-b border-white/12 py-5" data-reveal>
              <h3 className="font-display text-[1.85rem] leading-tight text-silver">And surrounding areas</h3>
              <p className="mt-1 text-[0.9375rem] text-ivory/60">Outside these areas? Ask us. We will tell you honestly whether we can serve your location.</p>
            </li>
          </ul>

          <div className="mt-10" data-reveal>
            <Link href="/service-areas" className="btn btn-primary">
              Find Valet Services for Your Location <Arrow />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-24" data-reveal>
          <AreaMap />
        </div>
      </div>
    </section>
  );
}
