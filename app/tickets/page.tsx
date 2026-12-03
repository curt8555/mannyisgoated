import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { FormSection, SubNav } from "@/components/blocks";
import { FORMS } from "@/content/site";

export const metadata: Metadata = {
  title: "Parking tickets and bus-camera citations",
  description: "Got a ticket in the mail after using our valet? What we cover, how Sacramento's bus-camera program works, and how to contest a citation.",
};

const CTA = { href: "#send", label: "Send us your ticket", short: "Send ticket" };

const TIMELINE = [
  { when: "State law", text: "California Assembly Bill 917 allows transit agencies to use forward-facing bus cameras to enforce parking violations in transit zones." },
  { when: "December 2024", text: "SacRT and the city launch the Bus Stop Enforcement Program. For the first 60 days, drivers receive warnings only." },
  { when: "February 18, 2025", text: "The city begins issuing citations with fines for vehicles stopped in bus stops." },
  { when: "April 14, 2025", text: "Enforcement expands to bike lanes, starting with warnings. Sacramento is the first U.S. city to enforce bike lanes from bus-mounted cameras." },
  { when: "June 13, 2025", text: "Bike-lane warnings end and the city begins issuing citations for vehicles stopped in bike lanes." },
  { when: "July 1, 2026", text: "The bike-lane penalty goes up. The total on a citation rises from $112.50 to $162.50." },
];

const CITY_LINKS = [
  { href: "https://www.cityofsacramento.gov/public-works/parking/citation-services", label: "City of Sacramento: pay or contest a citation, and view the photos" },
  { href: "https://www.cityofsacramento.gov/public-works/parking/contact-parking-services/parking-enforcement", label: "City of Sacramento: how the contest process works" },
  { href: "https://www.cityofsacramento.gov/public-works/parking/contact-parking-services/parking-enforcement/administrative-hearings", label: "City of Sacramento: administrative hearings" },
  { href: "https://www.sacrt.com/?p=18319", label: "SacRT: about the Bus Stop Enforcement Program" },
];

export default function Tickets() {
  return (
    <>
      <a className="skip" href="#policy">Skip to content</a>
      <Nav cta={CTA} />
      <main>
        <header className="w pg">
          <div className="wrap phead phead-plain">
            <h1 id="page-title" style={{ font: "700 max(38px, calc(76 * var(--u)))/1.02 var(--serif)", letterSpacing: "-.015em", margin: 0, maxWidth: "18ch", textWrap: "balance" }}>
              Got a ticket in the mail after using our valet?
            </h1>
            <p className="lede">You are not the first. Sacramento now issues parking citations from cameras mounted on city buses, and the notice goes by mail to the vehicle&rsquo;s registered owner, often weeks later. Here is what we cover, how the program works, and how to contest a ticket.</p>
            <div className="btns" style={{ marginTop: "calc(40 * var(--u))" }}>
              <a className="btn btn-red" href="#send">Send us your ticket</a>
            </div>
          </div>
        </header>

        <SubNav
          name="Parking tickets"
          links={[
            { href: "#policy", label: "Our policy" },
            { href: "#how", label: "How the cameras work" },
            { href: "#contest", label: "Contest a ticket" },
          ]}
          cta={CTA}
        />

        <section className="pg" id="policy" aria-labelledby="policy-title">
          <div className="sec w wrap rail" style={{ paddingBottom: "calc(72 * var(--u))" }}>
            <p className="rlabel">Our policy</p>
            <div>
              <h2 className="h2" id="policy-title">If your car was in our system, the ticket is ours.</h2>
              <p className="lede">Every vehicle we handle is checked in and checked out digitally, with a time stamp for each. That record decides who is responsible.</p>
            </div>
          </div>
          <div className="split">
            <div className="b">
              <h3 className="h3">We pay it</h3>
              <p className="body">The citation was issued between the moment we checked your vehicle in and the moment we returned it to you. If it has not been paid yet, we pay the city directly. If you already paid it before telling us, we reimburse you.</p>
            </div>
            <div className="w" style={{ boxShadow: "inset 0 1px 0 rgba(0,0,0,.12)" }}>
              <h3 className="h3">It stays with the driver</h3>
              <p className="body">The citation was issued before you checked in with a valet, or after your vehicle was returned to you. At those times the driver is in control of the vehicle.</p>
            </div>
          </div>
          <div className="sec w wrap" style={{ paddingTop: "calc(56 * var(--u))" }}>
            <p className="lede" style={{ marginTop: 0 }}>Not sure which applies? Send it to us. We will compare the time on the citation with our records and tell you, within 72 hours. Please send it as soon as it arrives: the city only allows 21 days to contest.</p>
          </div>
        </section>

        <section className="sec b pg" id="how" aria-labelledby="how-title">
          <div className="wrap">
            <div className="rail">
              <p className="rlabel">How the program works</p>
              <div>
                <h2 className="h2" id="how-title">A bus drives by. A camera does the rest.</h2>
                <p className="lede">The program is run by Sacramento Regional Transit (SacRT) and the City of Sacramento. About 100 SacRT buses carry front-facing cameras that detect vehicles stopped in bus stops and bike lanes. The footage goes to the city, a parking official reviews it, and a citation is mailed to the registered owner.</p>
              </div>
            </div>
            <ol className="tl" aria-label="How the program came about">
              {TIMELINE.map((t) => (
                <li key={t.when}><span className="when">{t.when}</span><p>{t.text}</p></li>
              ))}
            </ol>
            <div className="rail" style={{ marginTop: "calc(96 * var(--u))" }}>
              <span aria-hidden="true" />
              <div>
                <h3 className="h3">Why valet guests get caught in it</h3>
                <p className="lede" style={{ marginTop: 16 }}>A driver pulling up to a valet stand instinctively moves out of the travel lane so the traffic behind can pass. The space they move into is the bike lane. That moment of courtesy is exactly what the bus cameras record, and nobody is standing there to tell the driver it is a violation.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec w pg" id="city" aria-labelledby="city-title">
          <div className="wrap rail">
            <p className="rlabel">Working with the city</p>
            <div className="prose">
              <h2 className="h2" id="city-title" style={{ marginBottom: "calc(32 * var(--u))" }}>We support clear bike lanes. We are asking the city for fair warning.</h2>
              <p>The goals of the program are good ones. Our concern is how drivers find out. Parking officers used to walk up to a car and tell the driver to move or be ticketed, and in our experience the driver moved at once. That achieved the goal: a clear lane. A notice that arrives by mail weeks later does not clear the lane. It surprises an out-of-town visitor who had no sign and no signal that they were doing anything wrong, and who often assumes the valet must have caused it.</p>
              <p>We have asked the City Manager&rsquo;s office, the city&rsquo;s Parking Services Division, the Downtown Sacramento Partnership and members of the City Council for two things:</p>
              <ol>
                <li>Prominent, obvious signs at affected curbs that warn drivers of the risk and show them how to avoid it.</li>
                <li>A warning, not a fine, for a first offense.</li>
              </ol>
              <p>So far the city has adopted neither, and has not engaged with us on other solutions. The one exception: we asked for a clearly marked bike lane with green paint, and the city painted a single white line.</p>
              <p>In the meantime we are doing what we can ourselves. We have put up our own signs at our own cost. Our valets are trained to break off a check-in and hurry to any car that has stopped in the bike lane to warn the driver. And every member of staff gets a daily reminder about it.</p>
            </div>
          </div>
        </section>

        <section className="sec b pg" id="contest" aria-labelledby="contest-title">
          <div className="wrap rail">
            <p className="rlabel">Contesting a ticket yourself</p>
            <div className="prose">
              <h2 className="h2" id="contest-title" style={{ marginBottom: "calc(32 * var(--u))" }}>You have 21 days, and it costs nothing to contest.</h2>
              <ul>
                <li>A contest must be submitted within 21 calendar days of the citation&rsquo;s issue date.</li>
                <li>You need the citation number printed on the notice.</li>
                <li>No payment or court appearance is required to contest, and fees are frozen while it is under review.</li>
                <li>If the first review upholds the citation, you can request an administrative hearing.</li>
              </ul>
              <ul style={{ listStyle: "none", padding: 0, marginTop: "calc(40 * var(--u))" }}>
                {CITY_LINKS.map((l) => (
                  <li key={l.href} style={{ margin: "0 0 .7em" }}>
                    <a className="ulink" href={l.href} target="_blank" rel="noopener">{l.label}</a>
                  </li>
                ))}
              </ul>
              <p>City Revenue Division: <a className="ulink" href="tel:+19168088500">(916) 808-8500</a></p>
            </div>
          </div>
        </section>

        <FormSection
          id="send"
          label="Send us your ticket"
          h2="We will check it against our records."
          formId={FORMS.ticket}
          formTitle="USA Valet parking ticket form"
          linkLabel="Open the ticket form"
        >
          A photo of the citation is all we need to start. If your vehicle was in our system when it was issued, we take it from there.
        </FormSection>
      </main>
    </>
  );
}
