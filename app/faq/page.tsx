import type { Metadata } from "next";
import Link from "next/link";
import Answer from "@/components/Answer";
import Nav from "@/components/Nav";
import { PageHead, SubNav } from "@/components/blocks";
import { COVERAGE, GROUPS, TEN } from "@/content/faq";
import { PHONE, PHONE_HREF } from "@/content/site";
import still from "@/media/pages/graded/faq.jpg";

export const metadata: Metadata = {
  title: "Event valet FAQ",
  description: "What valet does for an event, what we bring, how we're insured, what it costs and what happens on the rare night something goes wrong.",
};

const CTA = { href: "/#quote", label: "Get an event quote", short: "Get a quote" };

export default function Faq() {
  return (
    <>
      <a className="skip" href="#benefits">Skip to content</a>
      <Nav cta={CTA} />
      <main>
        <PageHead
          image={still}
          alt="A USA Valet attendant holding an umbrella over a guest stepping out of a black sedan, beside the valet podium and its umbrella"
          floor={0.1539}
          focusX="70%"
          h1="Everything a first-time host asks us."
          lede="Most people hire a valet once or twice in their life. Here is what it does for your event, what we bring, how we're insured and what happens on the rare night something goes wrong."
        >
          <Link className="btn btn-red" href="/#quote">Get an event quote</Link>
          <a className="btn btn-line" href={PHONE_HREF}>Call {PHONE}</a>
        </PageHead>

        <SubNav
          name="Event valet, explained"
          links={[
            { href: "#benefits", label: "Why valet" },
            { href: "#faq", label: "Questions" },
            { href: "#insurance", label: "Insurance" },
          ]}
          cta={CTA}
        />

        <section className="sec w pg" id="benefits" aria-labelledby="benefits-title">
          <div className="wrap">
            <div className="rail">
              <p className="rlabel">Why hosts add valet</p>
              <h2 className="h2" id="benefits-title">Ten things valet does for an event.</h2>
            </div>
            <ol className="grid5" style={{ rowGap: "calc(64 * var(--u))" }}>
              {TEN.map((t, i) => (
                <li className="fact" key={t.title}>
                  <span className="num" aria-hidden="true">{i + 1}</span>
                  <h3 className="h3">{t.title}</h3>
                  <p className="body">{t.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec b pg" id="insurance" aria-labelledby="insurance-title">
          <div className="wrap">
            <div className="rail">
              <p className="rlabel">Our insurance</p>
              <h2 className="h2" id="insurance-title">What we carry, in plain numbers.</h2>
            </div>
            <ul className="steps">
              {COVERAGE.map((c) => (
                <li className="fact" key={c.title}>
                  <span className="ins-fig">{c.fig}</span>
                  <h3 className="h3">{c.title}</h3>
                  <p className="body">{c.body}</p>
                </li>
              ))}
            </ul>
            <p className="body" style={{ marginTop: 48 }}>Need a certificate of insurance for your venue or planner? Ask when you book and we will send one before the event.</p>
          </div>
        </section>

        <div id="faq">
          {GROUPS.map((g, i) => (
            <section className={`sec pg ${i % 2 ? "b" : "w"}`} id={g.id} aria-labelledby={`${g.id}-title`} key={g.id}>
              <div className="wrap">
                <h2 className="h2" id={`${g.id}-title`}>{g.h2}</h2>
                <dl className="qa">
                  {g.qas.map((qa) => (
                    <div key={qa.q}>
                      <dt>{qa.q}</dt>
                      <dd><Answer parts={qa.a} /></dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          ))}
        </div>

        <section className="sec b pg" aria-labelledby="ask-title">
          <div className="wrap rail">
            <h2 className="h2" id="ask-title">Still have a question? Ask a person.</h2>
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Call <a className="ulink" href={PHONE_HREF}>{PHONE}</a> or send us your date and guest count for a written quote within one business day.
              </p>
              <div className="links"><Link className="btn btn-red" href="/#quote">Get an event quote</Link></div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
