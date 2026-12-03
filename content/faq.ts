// FAQ page, verbatim from the current site (reference/original-site/content.md).
// An answer is a list of parts: a paragraph, or a list whose items may open with a bold lead.

export type Part = string | { list: (string | [string, string])[]; ordered?: boolean };
export type QA = { q: string; a: Part[] };

export const TEN = [
  { title: "It sets the tone", body: "A uniformed valet at the door is the first thing guests see. It says the evening was planned with care." },
  { title: "Everyone can get to the door", body: "Guests who use a wheelchair, walker or cane, older relatives and anyone in heels are dropped at the entrance, not at the far end of a lot." },
  { title: "Nobody hunts for parking", body: "No circling the block, no reading street signs in the dark, no guessing whether a space is legal." },
  { title: "A safer walk, both ways", body: "No one crosses a poorly lit, unfamiliar lot alone, least of all at the end of the night." },
  { title: "Guests arrive ready to enjoy it", body: "When the goal is fundraising, a frustrating arrival is a bad start. A guest greeted at the curb walks in relaxed and in a generous mood." },
  { title: "Your program starts on time", body: "People arrive at the door when they arrive at the address, so dinner, the ceremony or the auction is not waiting on stragglers." },
  { title: "The same space holds more cars", body: "Valets park tighter and deeper than guests can, so a small lot or a residential street takes far more vehicles." },
  { title: "Good neighbors", body: "At a home, we keep cars out of driveways, off lawns and away from the corner, so the party does not become a complaint." },
  { title: "Weather stops mattering", body: "In rain or summer heat, guests go from car to door in a few steps." },
  { title: "A graceful exit", body: "Cars are brought to the door as guests are ready to leave. The last thing they remember is being looked after, not searching a dark lot." },
];

export const COVERAGE = [
  { fig: "$1,000,000", title: "Garagekeepers legal liability", body: "Covers guests' vehicles while they are in our care, up to $350,000 for any one vehicle." },
  { fig: "$1M / $2M", title: "Commercial general liability", body: "Per occurrence and aggregate, for injury or property damage arising from our work." },
  { fig: "$5,000,000", title: "Excess liability", body: "An additional layer above the primary policies." },
  { fig: "Every valet", title: "Workers' compensation", body: "Our valets are our employees, so an injury on your property is our claim, not yours." },
];

export const GROUPS: { id: string; h2: string; qas: QA[] }[] = [
  {
    id: "bring",
    h2: "What we bring",
    qas: [
      {
        q: "What shows up on the day?",
        a: [
          "Everything needed to run the curb. You don't supply anything.",
          { list: [
            "Uniformed, trained valets who are our own employees",
            "An on-site supervisor who is your single point of contact for the night",
            "A valet podium with locked key storage and a podium umbrella",
            "Cones and signs to mark the drop-off lane",
            "Claim tickets for every car",
            "Personal umbrellas when rain is in the forecast",
          ] },
          "Depending on the event, we may also add text-for-your-car retrieval and radios between the curb and the parking area. We will tell you in your quote whether your event calls for them.",
        ],
      },
      {
        q: "What do your valets wear?",
        a: [
          "A black USA Valet polo at every event, so guests can tell at a glance who has their keys.",
          { list: [
            ["Fall, winter and spring:", "black slacks and the black USA Valet polo, with a black USA Valet jacket when it is cold."],
            ["Summer:", "khaki shorts and the black USA Valet polo."],
          ] },
        ],
      },
      { q: "Where do the cars go?", a: ["We work that out with you before the event: the venue's lot, a nearby lot or garage, or legal street parking. For a home, we plan it so the neighbors' driveways and mailboxes stay clear."] },
      { q: "Do we need a permit?", a: ["Some cities, including Sacramento, require a permit to run valet from a public street. If your event needs one we prepare and file it, including the route map the city asks for. In the City of Sacramento the permit is $100 per event, and we need a week's notice to file it."] },
      {
        q: "How early do you arrive, and when do you leave?",
        a: [
          "We are ready to park the first car at your announced start time. To do that we schedule ourselves 15 to 45 minutes ahead, depending on the event: about 15 minutes for an open house, about 45 for a wedding.",
          "Setup itself is quick and quiet. Placing the podium, umbrella and signs takes a few minutes, so we are not in the way of your other vendors. We stay until the last car has gone home.",
        ],
      },
    ],
  },
  {
    id: "booking",
    h2: "Booking and price",
    qas: [
      {
        q: "Where do you work?",
        a: [
          "All of Northern California. We are based in Sacramento and our crews travel, including to:",
          { list: [
            "Sacramento, Roseville and the surrounding region",
            "Napa, Santa Rosa and Wine Country",
            "Los Altos, the Peninsula and the Bay Area",
            "Modesto and the Central Valley",
            "Lake Tahoe and the Sierra",
            "Redding and the North State",
          ] },
          "Distance from Sacramento is one of the things that goes into your price.",
        ],
      },
      {
        q: "What does it cost?",
        a: [
          "We price by the event, not by the hour. You get one number in writing before you book. Our minimum booking is 3 hours.",
          "What goes into that number:",
          { list: [
            "How many valets the event needs",
            "Distance from Sacramento",
            "Day of the week",
            "Where the cars will be stored and what that space costs",
            "Whether a city permit is required",
            "The liability involved in the site and the vehicles",
            "How full our calendar already is for that date",
          ] },
          "Most events range from $500 to $1,500.",
        ],
      },
      {
        q: "How many valets will I need?",
        a: [
          "Our starting point is one valet for about every 10 vehicles, but the setting changes that more than the guest count does. Two real examples:",
          { list: [
            "A wedding for 300 in a residential area with plenty of free parking nearby can run well with 3 valets. Guests arrive as couples and families, and the cars go a short distance.",
            "A hosted downtown event with little or no parking, where guests each drive alone from the office and arrive at the same moment, can take up to 40.",
          ] },
          "Most events land in between. The number of cars also shifts with weather, time of day, the type of event and how your crowd tends to travel. Tell us about the event and we will recommend a number and explain how we got there.",
        ],
      },
      {
        q: "How far ahead should I book?",
        a: [
          "As early as you can. The more lead time, the lower the price: our rates rise as a date fills up.",
          "We can often still help on short notice, but once our weekly staff schedule is published, a new event carries a surcharge. That money goes to the valets as premium pay for giving up plans they had already made. If your event is soon, call us at (916) 792-1055.",
        ],
      },
      {
        q: "Do my guests pay or tip?",
        a: [
          "For a hosted event your guests pay nothing for the service itself. Tipping is always optional, and you choose how it works:",
          { list: [
            ["On your invoice.", "We add a gratuity to your invoice so it is handled in advance."],
            ["In person.", "You hand it to the valets yourself on the night."],
            ["The traditional way.", "Guests tip as they collect their cars. The average is about $5 a vehicle."],
          ] },
        ],
      },
      { q: "Should I feed the valets?", a: ["That is always optional too. Like a tip, it is never expected and always appreciated."] },
      {
        q: "What if my event runs long?",
        a: [
          "We stay as long as you ask us to. Overtime happens only at your request, and you pay only for the labor you actually use:",
          { list: [
            "It is billed by labor hours, in 15-minute increments.",
            "As cars leave, we send valets home and drop to a minimal crew, so the cost shrinks as the night winds down.",
            "You are billed only for the valets who stay and the time they stay.",
            "Your contract lists the overtime rate, so you know it before you sign and there are no surprises on the final invoice.",
          ] },
        ],
      },
      { q: "How do I reserve my date, and when do I pay?", a: ["A 50% deposit books your date. The balance is due 7 days before the event."] },
      {
        q: "What if plans change or it rains?",
        a: [
          "We work in any weather, and bring umbrellas when it rains.",
          "If you need to cancel:",
          { list: [
            ["More than 3 days before the event:", "your payment is refunded."],
            ["1 to 3 days before:", "we refund 50% of the total price."],
            ["The day of the event:", "no refund."],
          ] },
        ],
      },
    ],
  },
  {
    id: "claims",
    h2: "If something goes wrong",
    qas: [
      {
        q: "How are damage claims handled?",
        a: [
          "Claims are rare, and the process is built so that neither side has to guess.",
          { ordered: true, list: [
            ["At arrival", "the valet walks around every car and photographs any existing dings or scratches before moving it."],
            ["At pickup", "take a moment to look your car over before you drive away."],
            ["If something looks wrong", "tell the valet or the supervisor right there and ask for our claim form. Staff provide it on request, and every claim goes through that form."],
            ["Afterward", "we respond to every written claim within 48 hours."],
          ] },
          "The claim form has to be requested on site, before the car leaves, because that is the one moment when you and we can look at the vehicle together. Claims made after a car has been driven away are not accepted.",
        ],
      },
      { q: "What isn't covered?", a: ["Valuables and loose items left in the car, and damage caused by someone else, such as another driver or a break-in. Please take valuables with you."] },
      { q: "Who are your valets?", a: ["Every valet is a USA Valet employee, not a temp or a contractor. Each one passes a license and driving-record check and a driving evaluation, then completes our training before working an event."] },
    ],
  },
];
