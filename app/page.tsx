import Link from "next/link";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import { FormSection, Photo } from "@/components/blocks";
import { CLIENTS, FORMS, formUrl } from "@/content/site";
import team from "@/media/photos/team.jpg";
import valet from "@/media/photos/valet.jpg";

const WHY = [
  { title: "More hands, on short notice", body: "A sold-out weekend, a last-minute banquet, a storm. We staff up quickly from a large team of our own trained employees, not a temp agency." },
  { title: "Local knowledge", body: "We have worked these streets, garages and permit offices since 2003. We know where the cars can go and what the city will allow." },
  { title: "A relentless focus on service", body: "Every door opened, every guest greeted by name. Your guests judge you by the people at your curb, so we train ours as if they worked for you." },
  { title: "Safety first", body: "Our rule is simple: run fast, drive slowly. Every valet is trained and retrained in vehicle and personal safety, and every car is inspected and photographed on arrival." },
];

const EVENT_BENEFITS = [
  { title: "A proper welcome", body: "A uniformed valet opening the door tells guests this evening was planned with care, before they have seen anything else." },
  { title: "Door-to-door access", body: "Guests with limited mobility, older relatives and anyone in formal shoes step out at the entrance instead of crossing a parking lot." },
  { title: "No hunting for parking", body: "Nobody circles the block, reads street signs in the dark or walks in late and flustered." },
  { title: "A safer walk", body: "No one crosses a poorly lit, unfamiliar lot alone at the end of the night." },
  { title: "More cars in the same space", body: "Valets park closer and deeper than guests can, so a small lot or a residential street holds far more." },
  { title: "One less thing on your mind", body: "Parking is handled by people who do it every night, so you can be a host instead of a traffic director." },
];

const STEPS = [
  { title: "1. Tell us about your event", body: "Date, address and a rough guest count. A written quote comes back within one business day." },
  { title: "2. We plan the parking", body: "Where cars go, how many valets you need, and any city permit, which we handle." },
  { title: "3. We arrive with everything", body: "Uniformed valets, a supervisor, podium, signs and cones, ready at your start time." },
  { title: "4. Guests leave as easily as they came", body: "Cars are brought to the door as guests are ready to go." },
];

const AREAS = [
  { title: "Sacramento region", body: "Sacramento, West Sacramento, Roseville, Rancho Cordova and the surrounding area. Home base." },
  { title: "Wine Country", body: "Napa, Santa Rosa and the cities around them." },
  { title: "Bay Area and the Peninsula", body: "Los Altos and neighboring communities." },
  { title: "Central Valley", body: "Modesto and the surrounding cities." },
  { title: "Lake Tahoe and the Sierra", body: "Tahoe weddings, resorts and private events." },
  { title: "The North State", body: "Redding and the cities around it." },
];

const Facts = ({ items }: { items: { title: string; body: string }[] }) => (
  <>
    {items.map((it) => (
      <li className="fact" key={it.title}>
        <h3 className="h3">{it.title}</h3>
        <p className="body">{it.body}</p>
      </li>
    ))}
  </>
);

export default function Home() {
  return (
    <>
      <a className="skip" href="#services">Skip to services</a>
      <Nav cta={{ href: "#quote", label: "Get a quote" }} />
      <main>
        <Hero />

        <section className="sec b pg clients" id="clients" aria-labelledby="clients-title">
          <div className="wrap rail">
            <h2 className="rlabel" id="clients-title">At the curb every day at</h2>
            <ul>{CLIENTS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <section className="sec w pg" id="why" aria-labelledby="why-title">
          <div className="wrap">
            <div className="rail">
              <p className="rlabel">Why USA Valet</p>
              <h2 className="h2" id="why-title">Four things our clients hire us for.</h2>
            </div>
            <div className="media2">
              <Photo src={team} alt="Three USA Valet team members in black company polos" />
              <ul className="grid2" style={{ marginTop: 0 }}><Facts items={WHY} /></ul>
            </div>
          </div>
        </section>

        <section className="sec b pg" id="events" aria-labelledby="events-title">
          <div className="wrap">
            <div className="rail">
              <p className="rlabel">Planning an event?</p>
              <div>
                <h2 className="h2" id="events-title">The night begins before anyone walks in.</h2>
                <p className="lede">A guest who hunted for a space and walked through a dark, unfamiliar lot arrives in a different mood than one who was greeted at the door. If the goal of the evening is giving, celebrating or impressing, that mood matters.</p>
              </div>
            </div>
            <div className="media2">
              <Photo src={valet} alt="A USA Valet attendant in the black company polo working a line of arriving cars" />
              <ul className="grid2" style={{ marginTop: 0 }}><Facts items={EVENT_BENEFITS} /></ul>
            </div>
            <ol className="steps" aria-label="How booking works"><Facts items={STEPS} /></ol>
            <div className="cta-row">
              <a className="btn btn-red" href="#quote">Get an event quote</a>
              <Link className="ulink body" style={{ margin: 0 }} href="/faq">Pricing, insurance and all ten ways valet helps an event</Link>
            </div>
          </div>
        </section>

        <section className="sec w pg" id="area" aria-labelledby="area-title">
          <div className="wrap">
            <div className="rail">
              <p className="rlabel">Where we work</p>
              <div>
                <h2 className="h2" id="area-title">Based in Sacramento. Working all of Northern California.</h2>
                <p className="lede">Our crews travel. If your property or event is anywhere from the Bay Area to the Oregon border, we cover it.</p>
              </div>
            </div>
            <ul className="grid3"><Facts items={AREAS} /></ul>
          </div>
        </section>

        <section className="sec b pg" id="insured" aria-labelledby="insured-title">
          <div className="wrap">
            <div className="rail">
              <p className="rlabel">Fully insured</p>
              <h2 className="h2" id="insured-title">Every car is covered while we have the keys.</h2>
            </div>
            <ul className="figs">
              <li className="fact"><b>$1M</b><span className="body">Garagekeepers coverage for vehicles in our care</span></li>
              <li className="fact"><b>$1M / $2M</b><span className="body">General liability, per occurrence / aggregate</span></li>
              <li className="fact"><b>$5M</b><span className="body">Excess liability on top</span></li>
            </ul>
            <p className="body" style={{ marginTop: 40 }}>
              <Link className="ulink" href="/faq#insurance">Read the full coverage and how claims work</Link>
            </p>
          </div>
        </section>

        <FormSection
          id="quote"
          label="Get a quote"
          h2="Tell us about your event or property."
          formId={FORMS.quote}
          formTitle="USA Valet quote request form"
          linkLabel="Open the quote form"
        >
          A written reply within one business day, no obligation.
        </FormSection>

        <section className="sec b pg" id="parked" aria-labelledby="parked-title">
          <div className="wrap rail">
            <h2 className="h2" id="parked-title">Already parked with us?</h2>
            <div>
              <p className="lede" style={{ marginTop: 0 }}>Need a receipt, have a question about a visit, or received a parking ticket in the mail after using our valet?</p>
              <div className="links">
                <a className="btn btn-line" href={formUrl(FORMS.receipt)} target="_blank" rel="noopener">Request a receipt</a>
                <Link className="btn btn-line" href="/tickets">Parking tickets</Link>
                <a className="btn btn-line" href={formUrl(FORMS.message)} target="_blank" rel="noopener">Send us a message</a>
              </div>
            </div>
          </div>
        </section>

        <section className="sec w pg" id="careers" aria-labelledby="careers-title">
          <div className="wrap rail">
            <h2 className="h2" id="careers-title">Now hiring valets</h2>
            <div>
              <p className="lede" style={{ marginTop: 0 }}>Hourly pay plus tips, perks and performance bonuses. Flexible shifts at the region&rsquo;s best hotels and restaurants, and a team that trains you and promotes from within.</p>
              <div className="links">
                <a className="btn btn-red" href={formUrl(FORMS.careers)} target="_blank" rel="noopener">Apply to drive</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
