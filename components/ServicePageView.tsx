import type { StaticImageData } from "next/image";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { FormSection, PageHead, Photo, SubNav } from "@/components/blocks";
import { FORMS, INSURANCE_LINE, PHONE, PHONE_HREF } from "@/content/site";
import type { ServicePage } from "@/content/services";

const CTA = { href: "#contact", label: "Request a proposal", short: "Proposal" };
const SHORT = { hotels: "Hotels", restaurants: "Restaurants", hospitals: "Hospitals", offices: "Offices", parking: "Parking" } as const;

/** Shared template for hotels, restaurants, hospitals, offices and parking. */
export default function ServicePageView({
  page, image, floor, focusX, anchor, photo,
}: {
  page: ServicePage; image: StaticImageData; floor: number; focusX?: string; anchor?: "left" | "right";
  photo?: { src: StaticImageData; alt: string };
}) {
  const answered = new Set(page.pairs);
  const rest = page.get.items.filter((_, i) => !answered.has(i));
  // the last block before the form sits on black, so the white form reads as its own surface
  const tone = (i: number) => ((page.blocks.length - 1 - i) % 2 === 0 ? "b" : "w");

  return (
    <>
      <a className="skip" href="#solve">Skip to content</a>
      <Nav cta={CTA} />
      <main>
        <PageHead image={image} alt={page.imageAlt} floor={floor} focusX={focusX} anchor={anchor} h1={page.h1} lede={page.lede} proof={page.proof}>
          <a className="btn btn-red" href="#contact">Request a proposal</a>
          <a className="btn btn-line" href={PHONE_HREF}>Call {PHONE}</a>
        </PageHead>

        <SubNav
          name={page.name}
          short={SHORT[page.slug]}
          links={[
            { href: "#solve", label: "What we solve" },
            { href: "#get", label: "What you get" },
            ...page.blocks.map((b) => ({ href: `#${b.id}`, label: b.label })),
          ]}
          cta={CTA}
        />

        <section className="pairs pg" aria-label="What we solve, and what you get">
          <div className="prow phead-row">
            <div className="pw" id="solve">
              <h2 className="h2 after-h2">{page.solve.h2}</h2>
            </div>
            <div className="pb" id="get">
              <h2 className="h2 after-h2">{page.get.h2}</h2>
            </div>
          </div>
          {page.solve.items.map((p, i) => {
            const a = page.get.items[page.pairs[i]];
            return (
              <div className={`prow${i === page.solve.items.length - 1 && !rest.length ? " pairs-end" : ""}`} data-reveal key={p.title}>
                <div className="pw">
                  <h3 className="h3">{p.title}</h3>
                  <p className="body">{p.body}</p>
                </div>
                <div className="pb">
                  <h3 className="h3">{a.title}</h3>
                  <p className="body">{a.body}</p>
                </div>
              </div>
            );
          })}
        </section>

        {rest.length > 0 && (
          <section className="sec b pg rest" aria-label={page.get.h2}>
            <div className="wrap"><ul className="grid3">
              {rest.map((it) => (
                <li className="fact" key={it.title}>
                  <h3 className="h3">{it.title}</h3>
                  <p className="body">{it.body}</p>
                </li>
              ))}
            </ul></div>
          </section>
        )}

        {photo && (
          <section className={`sec pg photo-band ${tone(0) === "b" ? "w" : "b"}`} aria-label="Our team">
            <div className="wrap"><Photo src={photo.src} alt={photo.alt} /></div>
          </section>
        )}

        {page.blocks.map((b, i) => (
          <section className={`sec pg ${tone(i)}`} id={b.id} aria-labelledby={`${b.id}-title`} key={b.id}>
            <div className="wrap">
              <div className="rail">
                <div>
                  <h2 className="h2" id={`${b.id}-title`}>{b.h2}</h2>
                  {b.intro && <p className="lede">{b.intro}</p>}
                </div>
              </div>
              <ul className={b.items.length === 5 ? "grid5" : "grid3"}>
                {b.items.map((it) => (
                  <li className="fact" key={it.title}>
                    <h3 className="h3">{it.title}</h3>
                    <p className="body">{it.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <FormSection
          id="contact"
          h2={page.contactH2}
          formId={FORMS.quote}
          formTitle="USA Valet proposal request form"
          linkLabel="Open the proposal form"
          aside={<p className="small ins">{INSURANCE_LINE}</p>}
        >
          We will walk the property with you and come back with a staffing plan and the numbers.
        </FormSection>
      </main>
      <Reveal />
    </>
  );
}
