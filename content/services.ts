// The five service pages, verbatim from the current site
// (reference/original-site/content.md). `pairs` sets which "What you get"
// item answers each "What we solve" problem; the remaining items follow it.

export type Item = { title: string; body: string };
export type Block = { label: string; id: string; h2: string; intro?: string; items: Item[] };

export type ServicePage = {
  slug: "hotels" | "restaurants" | "hospitals" | "offices" | "parking";
  name: string;
  metaTitle: string;
  description: string;
  h1: string;
  lede: string;
  imageAlt: string;
  proof: { label: string; items: string[] };
  solve: { h2: string; items: Item[] };
  get: { h2: string; items: Item[] };
  pairs: number[];
  blocks: Block[];
  contactH2: string;
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "hotels",
    name: "Hotel valet and parking",
    metaTitle: "Hotel valet",
    description: "Hotel valet run as an ancillary revenue line, with digital ticketing, audits, Opera integration and profit-share or cost-plus terms.",
    h1: "A front drive that lifts NOI and guest scores together.",
    lede: "Parking is one of the few hotel departments with margin still on the table. We run it as an ancillary revenue line with full audit controls, and we never trade the arrival experience to get there.",
    imageAlt: "A USA Valet attendant beside a brass luggage cart and the valet podium, with a black sedan's trunk open behind him",
    proof: { label: "Running the front drive at", items: ["The Citizen Hotel", "Hyatt Centric", "Hyatt House"] },
    solve: {
      h2: "Three places a hotel parking operation leaks value.",
      items: [
        { title: "Revenue leakage", body: "Every vehicle gets a digital ticket at the curb, so each car is matched to a charge. Detailed audits close the gap between cars parked and revenue posted." },
        { title: "Labor that doesn't flex", body: "Hour-by-hour arrival and departure data lets us schedule to the demand curve instead of a fixed roster, which brings down labor cost per vehicle." },
        { title: "Inventory you aren't monetizing", body: "Stacked parking fits more cars into the space you have. Where that isn't enough, we find and negotiate leases on underused parking nearby." },
      ],
    },
    get: {
      h2: "An operating partner, not a staffing vendor.",
      items: [
        { title: "Digital valet ticket tracking", body: "A complete record for every vehicle, from arrival to departure, that supports detailed audits and tight revenue controls." },
        { title: "Opera integration", body: "We can integrate with Opera so parking is part of the guest's stay, not a separate transaction at the curb." },
        { title: "Analytics you can act on", body: "Detailed data on volume, revenue and labor, so asset managers and the GM can see how the department performs: capture rate, parking revenue per occupied room, cars per labor hour, labor as a percentage of revenue, comp and validation tracking, ticket audit and exception reports, folio reconciliation, and a monthly department P&L with budget and year-over-year comparisons." },
        { title: "Capacity and lease sourcing", body: "We hunt for underused parking, negotiate the rate, and create space others miss with stacked parking." },
        { title: "Relentless training", body: "Valets are trained and retrained in safety and hospitality. The guest experience comes first, and the numbers follow from it." },
        { title: "A team with skin in the game", body: "Our valets earn profit-sharing bonuses, so the people at your door are rewarded for running it efficiently and well." },
      ],
    },
    pairs: [0, 2, 3],
    blocks: [
      {
        label: "Where the NOI comes from",
        id: "levers",
        h2: "Five levers, one department.",
        intro: "Each one is measurable in the ticket data, so you can see what moved and why.",
        items: [
          { title: "Revenue capture", body: "Every car ticketed, every charge posted, every exception audited." },
          { title: "Yield", body: "Rates that respond to demand on event nights and peak periods." },
          { title: "Labor efficiency", body: "Staffing matched to the arrival curve, measured in cars per labor hour." },
          { title: "Capacity", body: "More sellable spaces through stacking and leased overflow." },
          { title: "Guest experience", body: "A faster, friendlier arrival raises valet use and protects your review scores." },
        ],
      },
      {
        label: "Deal structures",
        id: "terms",
        h2: "Aligned incentives, structured the way you prefer.",
        items: [
          { title: "Profit share", body: "We operate the department and share the profit with ownership. We earn more only when the asset does." },
          { title: "Labor cost-plus", body: "You keep the revenue and pay our labor cost plus an agreed fee. Fully transparent, with the data to back every invoice." },
          { title: "Negotiable", body: "We are glad to structure terms around your management agreement, brand standards and ownership goals." },
        ],
      },
    ],
    contactH2: "Tell us about your property.",
  },
  {
    slug: "restaurants",
    name: "Restaurant valet",
    metaTitle: "Restaurant valet",
    description: "Nightly restaurant valet that keeps the curb clear and tables turning. Reach the vehicle floor and it costs the restaurant nothing.",
    h1: "Valet that keeps your tables turning.",
    lede: "A guest who can't find parking goes somewhere else. We keep your curb clear and your door moving, every service.",
    imageAlt: "A USA Valet attendant at the podium handing a claim ticket to a couple who have just stepped out of a black sedan",
    proof: { label: "At the curb nightly at", items: ["Ella Dining Room & Bar", "The Firehouse", "Fleming's", "Pietro's"] },
    solve: {
      h2: "Parking decides where people eat.",
      items: [
        { title: "Guests who never make it in", body: "Downtown diners pick the restaurant they can reach. Valet takes parking out of the decision." },
        { title: "Late arrivals", body: "A party circling the block is a reservation running behind. Valet gets them to the host stand on time." },
        { title: "The first and last minute", body: "We greet guests by name, open the car door and the restaurant door, and have the car waiting when they leave." },
      ],
    },
    get: {
      h2: "Part of your service, not a separate business out front.",
      items: [
        { title: "Staffed for your service hours", body: "Coverage matched to your reservations book, with extra hands for rushes and private events." },
        { title: "Pay inside or at the stand", body: "Guests can hand their ticket to the server and settle valet with the check, or pay us at the curb." },
        { title: "District-wide valet", body: "On a block with several restaurants, one shared stand can serve all of them. The neighbors meet the floor together and split any shortfall, so each pays less than it would alone." },
        { title: "City permit handled", body: "We prepare and file the valet permit and keep it current." },
        { title: "A named supervisor", body: "One person who knows your managers, your regulars and your busy nights." },
        { title: "Our employees, our training", body: "Every valet is on our payroll, uniformed and trained by us." },
      ],
    },
    pairs: [2, 0, 1],
    blocks: [
      {
        label: "How the cost works",
        id: "cost",
        h2: "Reach the floor and valet costs the restaurant nothing.",
        items: [
          { title: "Guests pay for valet", body: "Diners pay the valet fee, and that revenue funds the operation." },
          { title: "A minimum vehicle floor", body: "We agree on a nightly minimum. Reach it and the restaurant pays nothing. Fall short and the restaurant is billed only for the difference: with a 10-car floor and 8 cars parked, that is 2 cars." },
          { title: "Revenue share at volume", body: "When volume and margins run high enough, the restaurant can share in the valet revenue." },
        ],
      },
    ],
    contactH2: "Tell us about your restaurant.",
  },
  {
    slug: "hospitals",
    name: "Hospital and medical valet",
    metaTitle: "Hospital valet",
    description: "Door-side valet for patients and visitors, with validations, digital ticket tracking and a calm, unhurried team.",
    h1: "The hardest part of an appointment shouldn't be the parking garage.",
    lede: "Patients arrive anxious, unwell or with limited mobility. Valet gets them from the car to the front door in a few steps and to their appointment on time.",
    imageAlt: "A USA Valet attendant steadying a wheelchair and offering his arm to an older man stepping out of a black SUV",
    proof: { label: "What a new program is built on", items: ["In business since 2003", "Digital ticket tracking and audits", "Our own trained employees", "$5,000,000 excess coverage"] },
    solve: {
      h2: "What parking costs a hospital.",
      items: [
        { title: "Patients who struggle to walk in", body: "A long walk from the far end of a garage is a real barrier for someone on a walker, in pain or just out of a procedure." },
        { title: "Late and missed appointments", body: "Time spent hunting for a space is time taken out of the schedule. Door-side drop-off gets patients inside on time." },
        { title: "Close-in spaces that fill by mid-morning", body: "Valets park tighter and farther out, which frees the nearest spaces for the people who need them most." },
      ],
    },
    get: {
      h2: "A calm, patient front door.",
      items: [
        { title: "Door-side drop-off and pickup", body: "Patients and visitors hand over the keys at the entrance and collect the car in the same place." },
        { title: "Staff trained for the setting", body: "Unhurried, respectful valets, trained and retrained in safety and hospitality." },
        { title: "Validations", body: "Patients, visitors or specific departments can be validated the way you choose." },
        { title: "Digital ticket tracking", body: "A record for every vehicle, with the data to show how the service is used and when it peaks." },
        { title: "Our employees, our training", body: "Every valet is on our payroll, uniformed and trained by us." },
      ],
    },
    pairs: [0, 1, 3],
    blocks: [
      {
        label: "How the cost works",
        id: "cost",
        h2: "Set up around who you want to pay.",
        items: [
          { title: "Complimentary", body: "The hospital covers valet as a patient service." },
          { title: "Patient-paid", body: "A flat fee, with validation for the patients and visitors you choose." },
          { title: "By department", body: "Offered at specific entrances, such as oncology or outpatient surgery, where it matters most." },
        ],
      },
    ],
    contactH2: "Tell us about your facility.",
  },
  {
    slug: "offices",
    name: "Office building valet",
    metaTitle: "Office building valet",
    description: "Tenant and visitor valet that fits more cars into the garage you already have, with validations, monthly programs and digital ticket tracking.",
    h1: "More cars in the garage you already have.",
    lede: "Valet lets a full garage take more vehicles and gives tenants and their visitors a front-door arrival, without building a single new space.",
    imageAlt: "Three black sedans parked bumper to bumper while a USA Valet attendant walks past with a key toward the podium",
    proof: { label: "What a new program is built on", items: ["In business since 2003", "Digital ticket tracking and audits", "Our own trained employees", "$5,000,000 excess coverage"] },
    solve: {
      h2: "What a full garage costs a building.",
      items: [
        { title: "Full by nine", body: "When the garage fills early, late arrivals and visitors are turned away. Valets stack and tandem-park to fit more cars in the same footprint." },
        { title: "Visitors with nowhere to go", body: "A client who can't park is a bad start to your tenant's meeting. Valet gives visitors a simple arrival at the door." },
        { title: "Leasing against newer buildings", body: "Parking is one of the first things a prospective tenant asks about. Valet is an amenity you can add without construction." },
      ],
    },
    get: {
      h2: "Run as part of your building.",
      items: [
        { title: "Tenant and visitor valet", body: "At the lobby or the garage entrance, during the hours your building needs it." },
        { title: "Stacked parking", body: "Attendant-parked cars use aisles and tandem spaces that self-parkers can't." },
        { title: "Validations and monthly programs", body: "Tenants validate their visitors. Monthly parkers are handled the way you choose." },
        { title: "Digital ticket tracking", body: "A record for every vehicle, with audits and revenue controls built in." },
        { title: "Our employees, our training", body: "Every valet is on our payroll, uniformed and trained by us." },
      ],
    },
    pairs: [1, 0, 2],
    blocks: [
      {
        label: "How the cost works",
        id: "cost",
        h2: "Set up around your building's parking program.",
        items: [
          { title: "Building amenity", body: "The owner or manager covers valet as a tenant service." },
          { title: "Tenant- or visitor-paid", body: "Daily fees and tenant validations fund the service." },
          { title: "Revenue share or lease", body: "A revenue share where the garage serves the public, or a lease where valet has exclusive use of the space." },
        ],
      },
    ],
    contactH2: "Tell us about your building.",
  },
  {
    slug: "parking",
    name: "Event parking management",
    metaTitle: "Event parking management",
    description: "Traffic plans, lot staff and revenue collection for large events, funded by the people who park. Lot and garage management too.",
    h1: "Keep control of your event's parking, and get paid for it.",
    lede: "You set the price to park. We plan the traffic, staff the lots and collect the revenue, pay for the operation out of what is collected, and hand you the remainder. The people parking fund it, so there is no cost to the property owner.",
    imageAlt: "A USA Valet attendant in a safety vest directing a black sedan with lit traffic batons beside a line of cones",
    proof: { label: "Where we do it", items: ["Rancho Cordova 4th of July Spectacular, 20,000+ guests", "Surface lots and garages in downtown Sacramento"] },
    solve: {
      h2: "What goes wrong when event parking is an afterthought.",
      items: [
        { title: "Parking that only costs money", body: "Staff, cones and signs come out of the event budget and nothing comes back. When parkers pay, the operation funds itself and the remainder comes to you." },
        { title: "Traffic backed up onto the street", body: "We design the routes in and out and the layout of each lot before the day, so cars keep moving and neighbors and police stay happy." },
        { title: "Cash with no controls", body: "Revenue is collected with controls matched to the site, so what was parked and what was collected can be reconciled afterward." },
      ],
    },
    get: {
      h2: "The whole parking operation, run for you.",
      items: [
        { title: "A traffic and parking plan", body: "Routes in and out, lot layout and capacity, worked out before the event." },
        { title: "Trained staff", body: "Traffic directors, lot attendants and cashiers who are our own employees." },
        { title: "Revenue collection", body: "We collect parking fees on site, with event pricing set with you in advance." },
        { title: "Revenue controls", body: "Infrastructure and controls scaled to the site, from a one-day field to a permanent lot." },
        { title: "Valet where it helps", body: "A valet lane for VIPs, sponsors or guests who need door-side access." },
      ],
    },
    pairs: [2, 0, 3],
    blocks: [
      {
        label: "Also available",
        id: "lots",
        h2: "Parking lot and garage management.",
        intro: "For owners with a lot or garage that could be doing more, we can run it day to day. The tools are the same ones we use for events and valet.",
        items: [
          { title: "Variable and event pricing", body: "Rates that rise with demand on event nights and busy periods." },
          { title: "Stacked parking", body: "Attendant parking that fits more cars into the same footprint." },
          { title: "Monthly permits", body: "Steady income from regular parkers." },
          { title: "Enforcement", body: "Keeping non-paying vehicles out of paid spaces." },
          { title: "Staffing on demand", body: "Attendants when the volume justifies them, not when it doesn't." },
          { title: "Controls sized to the term", body: "Infrastructure matched to the site and to how long the agreement runs." },
        ],
      },
      {
        label: "Deal structures",
        id: "terms",
        h2: "Three structures, depending on the use.",
        items: [
          { title: "Profit share for events", body: "You set the parking price. Our staffing and margin come out of the revenue collected and the remainder is yours, at no cost to the property owner." },
          { title: "Revenue share for public parking", body: "For lots and garages open to the public, we share the revenue collected." },
          { title: "Lease for exclusive valet use", body: "Where the space is used only for our valet operation, we lease it from you." },
        ],
      },
    ],
    contactH2: "Tell us about your event or property.",
  },
];

export const getService = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);
