import { site } from "@/content/site";
import { TextLink } from "../ui";

const ledger = [
  { k: `Est. ${site.founded}`, v: "More than two decades welcoming guests at the curb." },
  { k: "Professional valet", v: "Uniformed, trained attendants who represent your venue." },
  { k: "Paperless technology", v: "Digital tickets, advance vehicle requests and mobile payment." },
  { k: "Personalized plans", v: "Staffing and logistics shaped to each property and event." },
  { k: "Northern California", v: "Sacramento, Napa, the Peninsula and surrounding areas." },
];

export default function Intro() {
  return (
    <section id="intro" aria-label="About USA Valet Parking" className="relative bg-ivory text-midnight">
      <div className="wrap py-24 md:py-32 lg:py-44">
        <div className="grid gap-12 lg:grid-cols-12">
          <p className="numeral text-steel lg:col-span-2 lg:pt-4" data-reveal>
            ( Since {site.founded} )
          </p>
          <div className="lg:col-span-10">
            <h2 className="display-md max-w-[22ch] text-balance lg:max-w-none" data-reveal>
              For more than twenty years, USA Valet Parking has handled the moment guests arrive, and the moment they leave, for{" "}
              <em className="text-crimson">hotels, restaurants and celebrations</em> across Northern California.
            </h2>
            <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-[1.0625rem] leading-relaxed text-charcoal" data-reveal>
                We are a hospitality partner first. Professional attendants, a parking plan built around your venue and modern paperless valet come together
                so the first and last impression of your guests is the one you intended.
              </p>
              <div data-reveal>
                <TextLink href="/about">Our story</TextLink>
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-20 grid border-t border-midnight/15 md:mt-28 md:grid-cols-5" data-stagger>
          {ledger.map((row, i) => (
            <li
              key={row.k}
              data-reveal
              className={`flex gap-6 border-b border-midnight/15 py-7 md:flex-col md:gap-10 md:border-b-0 md:py-9 md:pr-6 ${i > 0 ? "md:border-l md:pl-6" : ""}`}
            >
              <span aria-hidden="true" className="numeral w-8 shrink-0 pt-1 text-steel md:w-auto md:pt-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[1.7rem] leading-tight">{row.k}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-charcoal">{row.v}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
