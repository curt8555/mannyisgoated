/** Shared quote-request schema and validation (used by the form and the API route). */

export type ServiceValue = "ongoing" | "event" | "parking" | "paperless" | "other";

export type QuoteInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: ServiceValue | "";
  date: string;
  address: string;
  venueType: string;
  guests: string;
  start: string;
  end: string;
  details: string;
};

export const emptyQuote: QuoteInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  address: "",
  venueType: "",
  guests: "",
  start: "",
  end: "",
  details: "",
};

export const SERVICES: Record<ServiceValue, string> = {
  ongoing: "Ongoing valet parking",
  event: "Special event valet",
  parking: "Event parking management",
  paperless: "Paperless valet technology",
  other: "Not sure yet",
};

export const VENUE_TYPES = ["Hotel or resort", "Restaurant", "Office or commercial building", "Hospital or medical center", "Event venue", "Other"];

/** Which optional groups appear for each service. */
export function fieldsFor(service: QuoteInput["service"]) {
  const isEvent = service === "event" || service === "parking";
  const isOngoing = service === "ongoing" || service === "paperless";
  return {
    venueType: isOngoing,
    guests: isEvent,
    times: isEvent,
    dateRequired: isEvent,
    dateLabel: isEvent ? "Event date" : "Desired start date",
    guestsLabel: service === "parking" ? "Expected attendance or vehicles" : "Estimated number of guests",
    addressLabel: isEvent ? "Event address" : "Venue address",
  };
}

const LIMITS: Partial<Record<keyof QuoteInput, number>> = { details: 3000, address: 300 };

export type Errors = Partial<Record<keyof QuoteInput, string>>;

export function validate(q: QuoteInput): Errors {
  const e: Errors = {};
  const f = fieldsFor(q.service);
  if (q.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(q.email.trim())) e.email = "Please enter a valid email address, like name@example.com.";
  const digits = q.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) e.phone = "Please enter a phone number with area code.";
  if (!q.service || !(q.service in SERVICES)) e.service = "Please choose the service you need.";
  if (f.dateRequired && !q.date) e.date = "Please choose the event date.";
  if (q.date) {
    const d = new Date(q.date + "T23:59:59");
    if (Number.isNaN(d.getTime())) e.date = "Please choose a valid date.";
    else if (d.getTime() < Date.now() - 86400000) e.date = "Please choose a date that has not passed.";
  }
  if (q.address.trim().length < 4) e.address = "Please enter the address or city of the venue.";
  if (f.guests && q.guests && !/^\d{1,6}$/.test(q.guests.trim())) e.guests = "Please enter a number, for example 150.";
  if (f.times && q.start && q.end && q.start === q.end) e.end = "The end time should differ from the start time.";
  for (const [k, max] of Object.entries(LIMITS)) {
    if ((q[k as keyof QuoteInput] || "").length > max!) e[k as keyof QuoteInput] = `Please keep this under ${max} characters.`;
  }
  return e;
}

export function toPlainText(q: QuoteInput) {
  const f = fieldsFor(q.service);
  const rows: [string, string][] = [
    ["Name", q.name],
    ["Company / organization", q.company],
    ["Email", q.email],
    ["Phone", q.phone],
    ["Service", q.service ? SERVICES[q.service] : ""],
    [f.dateLabel, q.date],
    [f.addressLabel, q.address],
  ];
  if (f.venueType) rows.push(["Venue type", q.venueType]);
  if (f.guests) rows.push([f.guestsLabel, q.guests]);
  if (f.times) rows.push(["Start time", q.start], ["End time", q.end]);
  rows.push(["Details", q.details]);
  return rows
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `${k}: ${v.trim()}`)
    .join("\n");
}
