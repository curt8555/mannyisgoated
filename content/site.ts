// Facts shared across pages. Every line comes from the current site
// (reference/original-site/content.md); nothing here is invented.

export const PHONE = "(916) 792-1055";
export const PHONE_HREF = "tel:+19167921055";
export const ADDRESS = ["500 Capitol Mall, Suite 2350", "Sacramento, CA 95814"];

export const FORMS = {
  quote: "200065780983156",
  receipt: "263336405659059",
  message: "211165423358149",
  careers: "40365051145142",
  ticket: "263337274862060",
} as const;
export const formUrl = (id: string) => `https://form.jotform.com/${id}`;

export const CLIENTS = [
  "The Citizen Hotel",
  "Hyatt Centric",
  "Hyatt House",
  "Ella Dining Room & Bar",
  "The Firehouse",
  "Fleming's",
  "Pietro's",
  "Westfield Galleria",
];

export const INSURANCE_LINE =
  "Insured with $1,000,000 garagekeepers, $1,000,000 / $2,000,000 general liability and $5,000,000 excess. Every valet is our employee, covered by our workers' compensation.";

export type Service = {
  key: "hotels" | "restaurants" | "events" | "hospitals" | "offices" | "parking";
  href: string;
  title: string;
  tag: string;
  body: string;
  link: string;
};

export const SERVICES: Service[] = [
  { key: "hotels", href: "/hotels", title: "Hotels", tag: "Most of what we do", body: "Around-the-clock valet run as a revenue department, with audited ticketing and profit-share or cost-plus terms.", link: "Hotel valet" },
  { key: "restaurants", href: "/restaurants", title: "Restaurants", tag: "Every service", body: "Nightly valet that keeps the curb clear and tables turning. Reach the vehicle floor and it costs the restaurant nothing.", link: "Restaurant valet" },
  { key: "events", href: "/#events", title: "Weddings and events", tag: "One night", body: "Galas, fundraisers and private parties, from a three-valet backyard wedding to a forty-valet downtown gala.", link: "Event valet" },
  { key: "hospitals", href: "/hospitals", title: "Hospitals", tag: "Patients first", body: "Door-side drop-off for patients and visitors, with a calm, unhurried team.", link: "Hospital valet" },
  { key: "offices", href: "/offices", title: "Office buildings", tag: "More capacity", body: "Tenant and visitor valet that fits more cars into the garage you already have.", link: "Office valet" },
  { key: "parking", href: "/parking", title: "Event parking management", tag: "20,000+ guests", body: "Traffic plans, lot staff and revenue collection for large events, funded by the people who park.", link: "Parking management" },
];

/** Every destination, for the menu and the footer. */
export const PAGES = [
  { href: "/hotels", label: "Hotels" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/#events", label: "Weddings and events" },
  { href: "/hospitals", label: "Hospitals" },
  { href: "/offices", label: "Office buildings" },
  { href: "/parking", label: "Parking management" },
  { href: "/#area", label: "Where we work" },
  { href: "/faq", label: "FAQ" },
  { href: "/tickets", label: "Parking tickets" },
  { href: "/#careers", label: "Careers" },
];
