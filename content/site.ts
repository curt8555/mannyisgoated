/**
 * Business information. Everything here is verified from the live site
 * (usavaletparking.com, captured 2026-12-05) or from the client brief.
 * Do not add claims, numbers, clients or contact details that cannot be verified.
 */

export const site = {
  name: "USA Valet Parking",
  legalName: "USA Valet Parking, LLC",
  url: "https://www.usavaletparking.com",
  founded: 2003,
  phone: { display: "(916) 792-1055", href: "tel:+19167921055", e164: "+19167921055" },
  address: {
    street: "500 Capitol Mall, Suite 2350",
    city: "Sacramento",
    region: "CA",
    postalCode: "95814",
    country: "US",
  },
  /** Existing JotForm workflows from the live site. These deliver today. */
  forms: {
    quote: "https://form.jotform.com/200065780983156",
    message: "https://form.jotform.com/211165423358149",
    receipt: "https://form.jotform.com/263336405659059",
    ticket: "https://form.jotform.com/263337274862060",
    careers: "https://form.jotform.com/40365051145142",
  },
  // No verified email address or social profiles are published on the live site.
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export type Img = {
  /** base name in /public/media, e.g. "curb" → curb-1280.webp */
  name: string;
  widths: number[];
  /** intrinsic aspect ratio of the largest file, width / height */
  ratio: number;
  alt: string;
};

export const img = {
  arrival: { name: "arrival", widths: [960, 1600, 2400], ratio: 2400 / 1596, alt: "USA Valet attendants opening car doors for arriving guests along a lamp-lit street in front of a restaurant" },
  arrivalPortrait: { name: "arrival-portrait", widths: [720, 1200], ratio: 1200 / 1535, alt: "A row of guest cars with doors held open by USA Valet attendants" },
  curb: { name: "curb", widths: [800, 1280, 2000], ratio: 2000 / 1337, alt: "A USA Valet attendant with a claim ticket pen moving to an arriving SUV while a colleague assists at the rear" },
  curbPortrait: { name: "curb-portrait", widths: [640, 1000], ratio: 1000 / 1133, alt: "A USA Valet attendant in a company polo at the curb" },
  team: { name: "team", widths: [800, 1280, 2000], ratio: 2400 / 1596, alt: "Three smiling USA Valet Parking team members in company polos outside a restaurant" },
  teamPortrait: { name: "team-portrait", widths: [640, 1000], ratio: 1000 / 1023, alt: "USA Valet Parking team members in company polos" },
  traffic: { name: "traffic", widths: [800, 1280, 2000], ratio: 2400 / 1596, alt: "A USA Valet parking attendant in a high-visibility vest directing traffic with light wands at an outdoor event lot" },
  trafficPortrait: { name: "traffic-portrait", widths: [640, 1000], ratio: 1000 / 1073, alt: "A USA Valet parking attendant directing vehicles with light wands" },
  street: { name: "detail-street", widths: [800, 1400], ratio: 1400 / 1096, alt: "Valet attendants working a line of arriving cars on a historic street" },
  lamps: { name: "detail-lamps", widths: [720, 1200], ratio: 1200 / 644, alt: "Gas lamps and restaurant signage above the valet stand" },
  ticket: { name: "detail-ticket", widths: [640], ratio: 640 / 535, alt: "A USA Valet attendant holding a pen, ready to write a claim ticket" },
  signal: { name: "detail-signal", widths: [720, 1200], ratio: 1200 / 836, alt: "An attendant's light wand signalling the next car into an event lot" },
} satisfies Record<string, Img>;

export type ServiceSlug = "ongoing-valet" | "special-event-valet" | "event-parking-management";

export type Service = {
  slug: ServiceSlug;
  index: string;
  name: string;
  short: string;
  /** keyword-led SEO title */
  seoTitle: string;
  seoDescription: string;
  headline: string;
  lede: string;
  points: { title: string; body: string }[];
  forWho: string[];
  cta: string;
  quoteValue: string;
  image: Img;
  imagePortrait: Img;
};

export const services: Service[] = [
  {
    slug: "ongoing-valet",
    index: "01",
    name: "Ongoing Valet Parking",
    short: "Daily valet that becomes part of your hospitality.",
    seoTitle: "Hotel & Restaurant Valet Parking in Sacramento",
    seoDescription:
      "Ongoing valet parking for hotels, restaurants and commercial properties in Sacramento, Napa and the Peninsula. Professional arrivals and departures since 2003.",
    headline: "An extension of your front door.",
    lede:
      "For hotels, restaurants and commercial properties, the valet is often the first and last person a guest speaks to. We staff that moment every day with uniformed, trained attendants who treat your guests as their own.",
    points: [
      { title: "Professional arrivals and departures", body: "Guests are greeted at the door, their vehicle is received with care, and it is waiting when they are ready to leave." },
      { title: "Consistency, shift after shift", body: "The same standard on a quiet Tuesday as on a sold-out Saturday, so your curb reflects your brand every hour you are open." },
      { title: "Efficient vehicle handling", body: "Our rule is simple: run fast, drive slowly. Every valet is trained in vehicle and personal safety." },
      { title: "Arrangements built around you", body: "Staffing, hours and operating terms are shaped to your property, your volume and the way your guests arrive." },
      { title: "Paperless valet capability", body: "Digital tickets, advance vehicle requests and mobile payment for a quicker, smoother departure." },
      { title: "Guest experience first", body: "Every door opened, every guest welcomed. Your guests judge you by the people at your curb." },
    ],
    forWho: ["Hotels and resorts", "Restaurants", "Office and commercial buildings", "Hospitals and medical centers", "Venues and property managers"],
    cta: "Explore ongoing valet",
    quoteValue: "ongoing",
    image: img.curb,
    imagePortrait: img.curbPortrait,
  },
  {
    slug: "special-event-valet",
    index: "02",
    name: "Special Event Valet",
    short: "The first impression of the evening, handled.",
    seoTitle: "Wedding & Special Event Valet Parking",
    seoDescription:
      "Special event valet parking for weddings, galas, corporate events and private celebrations across Sacramento, Napa and the Peninsula. Request a written quote.",
    headline: "The evening begins at the curb.",
    lede:
      "A guest who circled for parking and crossed a dark lot arrives in a different mood than one who was welcomed at the door. For weddings, galas and private celebrations, that first moment sets the tone for everything after it.",
    points: [
      { title: "A proper welcome", body: "A uniformed valet opening the door tells guests the evening was planned with care, before they have seen anything else." },
      { title: "Door-to-door access", body: "Older relatives, guests with limited mobility and anyone in formal shoes step out at the entrance instead of crossing a lot." },
      { title: "No hunting for parking", body: "Nobody circles the block, reads street signs in the dark or walks in late and flustered." },
      { title: "A safer walk home", body: "No one crosses a poorly lit, unfamiliar lot alone at the end of the night." },
      { title: "More cars in the same space", body: "Valets park closer and deeper than guests can, so a small lot or a residential street holds far more." },
      { title: "One less thing to manage", body: "We plan where the cars go and handle any city permit, so you can be a host instead of a traffic director." },
    ],
    forWho: ["Weddings", "Galas and fundraisers", "Corporate events", "Private celebrations", "Holiday parties and special occasions"],
    cta: "Plan your event",
    quoteValue: "event",
    image: img.team,
    imagePortrait: img.teamPortrait,
  },
  {
    slug: "event-parking-management",
    index: "03",
    name: "Event Parking Management",
    short: "Structure, circulation and control for large events.",
    seoTitle: "Event Parking Management & Traffic Control",
    seoDescription:
      "Event parking management in Northern California: parking logistics, vehicle circulation, ingress and egress planning, lot staffing and revenue collection.",
    headline: "Thousands of cars. One plan.",
    lede:
      "Large events succeed or stall at the entrance. We plan the flow of vehicles in and out, staff the lots and keep traffic moving, so attendees reach the event instead of a queue.",
    points: [
      { title: "Parking logistics", body: "A parking plan built around your site, your attendance and the roads that serve it." },
      { title: "Vehicle circulation", body: "Trained attendants direct every car to a space, keeping lanes clear and lines moving." },
      { title: "Ingress and egress planning", body: "Arrival and departure are planned separately, because the end of an event is when traffic peaks." },
      { title: "Capacity optimization", body: "Lots are laid out and filled methodically so the space you have holds more vehicles." },
      { title: "Large-scale coordination", body: "Staff, signage and supervisors coordinated with your event team from setup to the last car out." },
      { title: "Revenue collection", body: "Where parking is paid, we collect it on site and account for it, so the people who park can help fund it." },
    ],
    forWho: ["Festivals and fairs", "Concerts and sporting events", "Wine country events", "Conferences and expos", "Venues with overflow lots"],
    cta: "Explore parking solutions",
    quoteValue: "parking",
    image: img.traffic,
    imagePortrait: img.trafficPortrait,
  },
];

export const serviceOptions = [
  { value: "ongoing", label: "Ongoing valet parking" },
  { value: "event", label: "Special event valet" },
  { value: "parking", label: "Event parking management" },
  { value: "paperless", label: "Paperless valet technology" },
  { value: "other", label: "Not sure yet" },
] as const;

export const areas = [
  {
    id: "sacramento",
    name: "Sacramento",
    note: "Home base. Downtown, West Sacramento, Roseville, Rancho Cordova and the surrounding region.",
    lat: 38.5816,
    lon: -121.4944,
  },
  {
    id: "napa",
    name: "Napa",
    note: "Wine country estates, wineries, hotels and celebrations across Napa and the surrounding valleys.",
    lat: 38.2975,
    lon: -122.2869,
  },
  {
    id: "peninsula",
    name: "The Peninsula",
    note: "Los Altos and neighboring Peninsula communities.",
    lat: 37.3852,
    lon: -122.1141,
  },
] as const;

/** Further regions listed on the live site. Shown as secondary, never as offices. */
export const alsoServed = ["Lake Tahoe and the Sierra", "The Central Valley", "The North State"];

/** Verified on the live site (usavaletparking.com, "Fully insured"). */
export const insurance = [
  { amount: "$1M", label: "Garagekeepers coverage for vehicles in our care" },
  { amount: "$1M / $2M", label: "General liability, per occurrence / aggregate" },
  { amount: "$5M", label: "Excess liability" },
];
