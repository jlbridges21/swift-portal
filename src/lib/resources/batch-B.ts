import type { ResourceEntry, ResourceId } from "@/lib/resources/registry";
import type { ResourceContent, ResourceGuideBlock } from "@/lib/resources/content";

/**
 * Batch B templates: order form, receipt, property release, drone pre-flight checklist.
 * The template text lives here once: the landing pages render it in their guide sections, and
 * the download builders in scripts/resources/content/* import the same arrays, so the page and
 * the files never drift apart. Product claims follow src/lib/product-facts.ts.
 *
 * FAA rules were checked against eCFR Title 14 (up to date as of 2026-12-15) and faa.gov on
 * 2026-12-16. Re-check Parts 48, 89, 91 and 107 before editing the drone checklist.
 */

/* ------------------------------------------------------------------ */
/* Shared template text                                                */
/* ------------------------------------------------------------------ */

export const ORDER_SERVICES: string[] = [
  "Listing photos (interior and exterior)",
  "Drone photos",
  "Drone video",
  "Walkthrough video",
  "Vertical video for social media",
  "Twilight photos (on-site at dusk)",
  "Virtual twilight (edited from a daytime photo)",
  "Floor plan",
  "3D or 360 virtual tour",
  "Virtual staging (number of rooms: ____)",
  "Property website",
  "Agent headshots or intro video",
];

export const RELEASE_NOTE =
  "This form is a starting point, not legal advice. Release requirements differ by state and by how the images will be used, so have a local attorney review it before you rely on it.";

export const RELEASE_CLAUSES: string[] = [
  "Permission. I, the Owner named below, give [Photographer / Business name] (the \"Photographer\") permission to photograph, film and record the Property described below, inside and out, including from the air where the flight is lawful, on the date(s) listed.",
  "Uses allowed. The Photographer may use the images and video of the Property for the uses checked in Section 3, in any medium, for the period stated in Section 3.",
  "Ownership. The Photographer owns the copyright in the images and video. This release does not transfer copyright and does not replace any license the Photographer gives the listing agent or client.",
  "Privacy. The Photographer will not publish the street address together with the images for portfolio or advertising use unless the box in Section 3 is checked, and will remove or blur personal items the Owner lists in Section 4 before publishing.",
  "Authority. I am the owner of the Property, or I am authorized to sign for the owner, and no one else's permission is needed for the uses above.",
  "Compensation. In return for this permission I receive: [for example, a copy of selected images, a discount, or no payment].",
  "Withdrawal. I may withdraw permission for future uses by writing to the Photographer. Withdrawal does not apply to images already printed, published or licensed before the Photographer receives it.",
];

export const RELEASE_USES: string[] = [
  "Photographer's portfolio and website",
  "Photographer's social media",
  "Photographer's advertising and print marketing",
  "Contests, awards and publications",
  "Stock licensing to third parties",
  "Commercial use by the Photographer's clients",
  "Street address may be shown with the images",
  "Owner's name may be credited",
];

export type PreflightItem = { text: string; source: string };
export type PreflightGroup = { title: string; items: PreflightItem[] };

/** Every regulatory item cites 14 CFR or an faa.gov page. "Good practice" items are not FAA rules. */
export const PREFLIGHT_GROUPS: PreflightGroup[] = [
  {
    title: "Pilot and paperwork",
    items: [
      { text: "Remote pilot certificate current: initial test or recurrent training passed within the previous 24 calendar months", source: "14 CFR 107.65" },
      { text: "Remote pilot certificate and photo ID with you", source: "14 CFR 107.7(a)" },
      { text: "Drone registered under Part 107 (valid 3 years) and registration certificate with you, paper or digital", source: "14 CFR 107.13, 91.203(a)(2); FAA How to Register Your Drone" },
      { text: "Registration number legible on an external surface of the drone", source: "14 CFR 48.200, 48.205" },
      { text: "Remote ID: Standard Remote ID drone, or a broadcast module listed on the registration", source: "14 CFR 89.105, 89.110, 89.115" },
      { text: "Fit to fly: no alcohol within 8 hours, under 0.04 alcohol concentration, no impairing drugs", source: "14 CFR 107.27, 91.17" },
    ],
  },
  {
    title: "Airspace and restrictions",
    items: [
      { text: "Airspace class checked for the whole flight area", source: "14 CFR 107.49(a)(2)" },
      { text: "Class B, C, D or airport surface-area Class E: ATC authorization in hand (LAANC or FAADroneZone)", source: "14 CFR 107.41; FAA LAANC page" },
      { text: "Authorization number, altitude limit and time window written down: ________", source: "Good practice" },
      { text: "NOTAMs and TFRs checked for the date and time of the flight", source: "14 CFR 107.47; FAA TFR page" },
      { text: "No prohibited or restricted area without permission from the controlling agency", source: "14 CFR 107.45" },
      { text: "Flight will not interfere with airport, heliport or seaplane base traffic", source: "14 CFR 107.43" },
    ],
  },
  {
    title: "Weather",
    items: [
      { text: "Flight visibility at least 3 statute miles from the control station", source: "14 CFR 107.51(c)" },
      { text: "Can stay at least 500 ft below and 2,000 ft horizontally from clouds", source: "14 CFR 107.51(d)" },
      { text: "Wind, gusts, temperature and precipitation within the manufacturer's limits", source: "14 CFR 107.49(a)(1); limits: manufacturer" },
      { text: "Twilight or night flight: anti-collision light visible for 3 statute miles, switched on; night also needs the updated test or training (after April 6, 2021)", source: "14 CFR 107.29" },
    ],
  },
  {
    title: "Site survey",
    items: [
      { text: "People and property on the ground located; plan avoids flying over anyone not taking part", source: "14 CFR 107.39, 107.49(a)(3)" },
      { text: "Ground and aerial hazards noted: wires, trees, towers, roof lines, water", source: "14 CFR 107.49(a)(4)" },
      { text: "Takeoff and landing area clear, with a backup landing spot", source: "Good practice" },
      { text: "Not flying from a moving vehicle, unless over a sparsely populated area", source: "14 CFR 107.25" },
      { text: "Property owner or agent approved the takeoff and landing spot; state and local rules checked", source: "Good practice; rules vary by state" },
    ],
  },
  {
    title: "Crew briefing",
    items: [
      { text: "Remote pilot in command named", source: "14 CFR 107.19(a)" },
      { text: "Everyone taking part briefed on conditions, emergency and contingency procedures, roles and hazards", source: "14 CFR 107.49(b)" },
      { text: "Visual observer (if used) can see the drone and has a way to talk to the pilot at all times", source: "14 CFR 107.33" },
    ],
  },
  {
    title: "Aircraft and equipment",
    items: [
      { text: "Drone checked and in condition for safe operation: frame, arms, propellers, gimbal, battery latch", source: "14 CFR 107.15(a)" },
      { text: "Enough battery power for the planned flight time (controller and phone charged too)", source: "14 CFR 107.49(d)" },
      { text: "Control link working between the controller and the drone", source: "14 CFR 107.49(c)" },
      { text: "Anything attached or carried is secure and does not affect handling", source: "14 CFR 107.49(e)" },
      { text: "Remote ID broadcasting before takeoff", source: "14 CFR 89.110(a), 89.115(a)(3)" },
      { text: "Firmware, compass and GPS lock checked; return-to-home altitude set above obstacles", source: "Good practice" },
      { text: "Memory card formatted with space for the shoot; lenses and filters clean", source: "Good practice" },
    ],
  },
  {
    title: "Limits in flight",
    items: [
      { text: "Stay at or below 400 ft above ground, or within 400 ft of a structure and no higher than 400 ft above its top", source: "14 CFR 107.51(b)" },
      { text: "Groundspeed at or below 87 knots (100 mph)", source: "14 CFR 107.51(a)" },
      { text: "Keep the drone in visual line of sight, unaided except for corrective lenses", source: "14 CFR 107.31" },
      { text: "Give way to all other aircraft and airborne vehicles", source: "14 CFR 107.37" },
      { text: "Land as soon as practicable if Remote ID stops broadcasting", source: "14 CFR 89.110(a)(2), 89.115(a)(4)" },
      { text: "Stop the flight if the drone is no longer safe to fly", source: "14 CFR 107.15(b)" },
    ],
  },
  {
    title: "After the flight",
    items: [
      { text: "Flight logged: date, location, flight time, battery, any issues", source: "Good practice" },
      { text: "Report to the FAA within 10 calendar days after a serious injury, loss of consciousness, or damage to other property over $500 (repair cost, or value if a total loss)", source: "14 CFR 107.9" },
      { text: "Batteries cooled before charging; files backed up before leaving the site", source: "Good practice" },
    ],
  },
];

export const PREFLIGHT_NOTE =
  "Rule references are to Title 14 of the Code of Federal Regulations (eCFR, checked December 16, 2026) and faa.gov. This checklist does not replace the regulations, your aircraft manual, or any waiver or authorization terms. Check the current rules before each flight.";

/* ------------------------------------------------------------------ */
/* Registry entries                                                    */
/* ------------------------------------------------------------------ */

export const RESOURCES_B: ResourceEntry[] = [
  {
    id: "real-estate-photography-order-form",
    slug: "real-estate-photography-order-form",
    path: "/resources/real-estate-photography-order-form",
    name: "Real estate photography order form",
    seoTitle: "Real Estate Photography Order Form (Free Word + PDF)",
    description: "A free real estate photography order form: agent, property, lockbox and access, occupancy, size, services, twilight and drone notes, deadlines and billing.",
    primaryKeyword: "real estate photography order form",
    category: "operations",
    audience: "Real estate photographers taking orders from listing agents",
    summary: "Everything an agent needs to tell you before the shoot, on one form.",
    solution: "booking",
    tools: ["real-estate-pricing"],
    articles: ["how-to-prepare-home-for-real-estate-photos", "set-up-booking-system-real-estate-photography", "real-estate-photography-client-management"],
  },
  {
    id: "photography-receipt",
    slug: "photography-receipt-template",
    path: "/resources/photography-receipt-template",
    name: "Photography receipt template",
    seoTitle: "Photography Receipt Template: Free Excel + PDF",
    description: "A free photography receipt template for deposits and final payments, with balance formulas and a payment log. Excel and PDF, plus what every receipt needs.",
    primaryKeyword: "photography receipt template",
    category: "pricing-quotes",
    audience: "Photographers, videographers and drone pilots confirming payments",
    summary: "Receipt for deposits and final payments, with a running balance and payment log.",
    solution: "invoicing",
    tools: ["quote-builder"],
    articles: ["collect-deposits-online-photographers", "get-paid-before-delivering-real-estate-photos", "photography-deposit-and-cancellation-policy"],
  },
  {
    id: "property-release-form",
    slug: "property-release-form",
    path: "/resources/property-release-form",
    name: "Property release form",
    seoTitle: "Property Release Form for Photographers (Word + PDF)",
    description: "A free property release form for photographers: owner permission to use photos of a property in your portfolio, marketing or stock. Full text, Word and PDF.",
    primaryKeyword: "property release form",
    category: "operations",
    audience: "Photographers and videographers who want to reuse property images",
    summary: "Owner permission to use property photos beyond the listing.",
    solution: "real-estate-software",
    tools: [],
    articles: ["real-estate-photo-copyright", "photography-contract-template", "fly-drone-over-private-property"],
  },
  {
    id: "drone-preflight-checklist",
    slug: "drone-preflight-checklist",
    path: "/resources/drone-preflight-checklist",
    name: "Drone pre-flight checklist (Part 107)",
    seoTitle: "Drone Preflight Checklist: Part 107 Rules + Free PDF",
    description: "A free Part 107 drone preflight checklist: airspace and LAANC, NOTAMs and TFRs, weather, Remote ID, registration, batteries and the site, with FAA citations.",
    primaryKeyword: "drone preflight checklist",
    category: "operations",
    audience: "Part 107 remote pilots flying commercial photo and video jobs",
    summary: "Pre-flight checks with the FAA rule behind each one.",
    solution: "drone-software",
    tools: ["drone-pricing"],
    articles: ["laanc-explained", "remote-id-drone-requirements", "drone-operations-over-people"],
  },
];

/* ------------------------------------------------------------------ */
/* Page copy                                                           */
/* ------------------------------------------------------------------ */

const orderServicesList: ResourceGuideBlock = { type: "list", items: ORDER_SERVICES.map((s) => `[ ] ${s}`) };

const preflightTables: ResourceGuideBlock[] = PREFLIGHT_GROUPS.map((g, i) => ({
  type: "table",
  caption: `${i + 1}. ${g.title}`,
  columns: ["Check", "Rule or source"],
  rows: g.items.map((it) => [it.text, it.source]),
}));

export const CONTENT_B: Partial<Record<ResourceId, ResourceContent>> = {
  "real-estate-photography-order-form": {
    h1: "Real estate photography order form",
    intro:
      "A real estate photography order form collects everything you need from the listing agent before the shoot: the property, how to get in, who lives there, the home's size, the services ordered, twilight and drone details, the deadline, and who pays. This free form comes as an editable Word file and a printable PDF, and the full form is on this page so you can copy it into your own booking form.",
    guide: [
      {
        id: "form-text",
        title: "The order form, section by section",
        blocks: [
          { type: "p", text: "Copy these fields into your own form, or download the Word file and add your logo. Placeholders are in [brackets]." },
          { type: "h3", text: "1. Ordering agent" },
          { type: "list", items: ["Agent name and brokerage", "Email and mobile phone", "Co-listing agent or assistant (name, email)", "Who should receive the final files?"] },
          { type: "h3", text: "2. Property" },
          {
            type: "list",
            items: [
              "Street address, city, state, ZIP",
              "MLS number (if listed)",
              "Property type: house, condo, townhome, land, multifamily, commercial",
              "Bedrooms and bathrooms",
              "Approximate size: under 1,500 sq ft / 1,500 to 2,499 / 2,500 to 3,999 / 4,000 to 5,999 / 6,000 or more / land only",
              "Detached structures (garage, guest house, barn, pool house)",
              "Gated community or HOA rules to know about",
            ],
          },
          { type: "h3", text: "3. Access and occupancy" },
          {
            type: "list",
            items: [
              "Vacant / owner-occupied / tenant-occupied (tenant has been notified)",
              "Agent or seller on site? Pets on the property?",
              "Lockbox type and code, or key pickup",
              "Gate, alarm or garage code",
              "On-site contact and phone, and parking instructions",
              "Rooms or areas NOT to photograph",
            ],
          },
          { type: "h3", text: "4. Services ordered" },
          orderServicesList,
          { type: "p", text: "Add a line for the package name and one for other add-ons or special requests." },
          { type: "h3", text: "5. Twilight and drone details" },
          {
            type: "list",
            items: [
              "Twilight: preferred date (the shoot starts around sunset) and which exterior, fireplace or pool lights to turn on",
              "Drone: features to show (lot lines, water, views, nearby amenities) and any HOA or neighbor concerns",
              "Drone and airspace notes (photographer completes): airspace class, nearby airports or heliports, whether an FAA airspace authorization is needed, and any temporary flight restrictions. Aerial work is weather and airspace dependent and may be rescheduled.",
            ],
          },
          { type: "h3", text: "6. Scheduling and deadlines" },
          { type: "list", items: ["First and second choice date and time window", "Listing goes live (date) and open house date", "Rush delivery needed? Yes / No", "Photos must be ready by (date and time)"] },
          { type: "h3", text: "7. Billing" },
          {
            type: "list",
            items: [
              "Bill to: agent, brokerage, seller or title company",
              "Billing contact name and email, purchase order or reference",
              "Payment due: at booking, before delivery, or at closing",
              "Deposit amount (if any)",
              "Confirmation line: \"By submitting this order you confirm the property will be ready at the scheduled time and that the owner or occupant has agreed to the shoot. Reschedule and cancellation terms: [your terms].\"",
            ],
          },
        ],
      },
      {
        id: "why-each-field",
        title: "Why each field matters",
        blocks: [
          {
            type: "list",
            items: [
              "Size band. It sets the package and how long you book. A size band is easier for an agent to answer than an exact square footage. If you need a number, our guide on [how to measure square footage](/blog/how-to-measure-square-footage) explains the common methods.",
              "Occupancy. Occupied homes take longer to prepare, and tenants usually need notice before anyone comes in. Asking up front avoids a locked door on shoot day.",
              "Rooms not to photograph. A child's room, a home office with documents, or a room under repair. Write it down so nothing is missed.",
              "Twilight date. Twilight shoots run on the sun's schedule, so the date matters more than the time. The free [twilight photo time calculator](/tools/twilight-photo-time-calculator) gives sunset, civil twilight and blue hour for any place and date.",
              "Drone notes. You check the airspace, not the agent. The agent tells you what to show and any HOA concerns; you confirm whether the flight needs an FAA authorization. Our [drone pre-flight checklist](/resources/drone-preflight-checklist) lists every check with its rule.",
              "Billing contact. When the brokerage or seller pays, the invoice needs to reach the right person the first time.",
            ],
          },
        ],
      },
    ],
    inside: [
      { title: "Agent and property", body: "Contact details, address, MLS number, property type, beds and baths, and a size band to check." },
      { title: "Access and occupancy", body: "Lockbox and codes, on-site contact, parking, occupancy, pets, and rooms not to photograph." },
      { title: "Services and add-ons", body: "Twelve common services with tick boxes, plus package and special-request lines." },
      { title: "Twilight and drone details", body: "Lights to turn on, features to show from the air, and an airspace notes box you complete." },
      { title: "Deadlines and billing", body: "Preferred dates, listing date, delivery deadline, who pays, and when payment is due." },
    ],
    steps: [
      "Download the Word file and add your logo and business name.",
      "Change the service list to match your price sheet, and write your reschedule and cancellation terms in the last line.",
      "Send it to agents as a fillable document, or copy the fields into your online booking form.",
      "When an order comes in, check the airspace for any drone work and confirm the date with the agent.",
      "Keep the completed form with the project so the details are there on shoot day.",
    ],
    tips: [
      { title: "Ask for the deadline, not just the date", body: "The date the listing goes live tells you how much room you have if weather moves the shoot." },
      { title: "Keep codes out of group emails", body: "Lockbox and alarm codes belong on the order, not in a thread copied to everyone." },
      { title: "Match the form to your price sheet", body: "If a service is on the form, its price should be on your price sheet, so agents never order something you have not priced." },
    ],
    faq: [
      { q: "What should a real estate photography order form include?", a: "The agent's contact details, the property address and type, a size band, access and lockbox details, occupancy, services and add-ons, twilight and drone details, the deadline, and who pays the invoice." },
      { q: "Can agents fill in the form digitally?", a: "Yes. Send the Word file to fill in, or upload it to Google Drive and open it as a Google Doc. The PDF is for printing." },
      { q: "Who checks the airspace for drone shots?", a: "The remote pilot. The form asks the agent what to show from the air and about HOA concerns, and leaves an airspace notes box for you to fill in after you check." },
      { q: "Should I ask for square footage or a size band?", a: "A size band is easier for agents to answer and is enough to pick a package. Ask for the exact figure only if your pricing needs it." },
      { q: "Does ShootPortal's request form ask all of these questions?", a: "No. ShootPortal's request form collects the client's contact details, the address, the services they choose from your catalog, a preferred date and notes. It does not ask for square footage, access details or custom questions, so agents add those in the notes, or you send this form." },
    ],
    productBridge: {
      title: "Let agents order from your service catalog",
      body: "ShootPortal's branded request form has address lookup and your service catalog, shows the agent a preliminary estimate from your prices including travel fees by driving distance, and creates the project and client record when they submit. Access codes, square footage and other details go in the notes field, since the form has no custom questions.",
    },
  },

  "photography-receipt": {
    h1: "Photography receipt template",
    intro:
      "A photography receipt confirms that a client paid you: how much, when, how, and what it was for. This free template covers deposits and final payments, works out the total paid and the balance remaining, and includes a payment log so every receipt number is used once. Download the Excel version with formulas or the printable PDF.",
    guide: [
      {
        id: "what-goes-on",
        title: "What goes on a photography receipt",
        blocks: [
          { type: "p", text: "A receipt is different from an invoice. The invoice asks for money; the receipt confirms you received it. Here is the full template text, with placeholders in [brackets]." },
          {
            type: "table",
            caption: "Receipt fields",
            columns: ["Field", "Example or note"],
            rows: [
              ["Your business name, address, phone, email, website", "[Business name], [City, State]"],
              ["Receipt no.", "RCPT-0001, then the next number in your log"],
              ["Date received", "The date the money arrived, not the shoot date"],
              ["Invoice or quote no.", "So the payment matches the invoice"],
              ["Received from", "[Client name], [Company or brokerage], [Email]"],
              ["Project / property", "[Property address or project name], [Shoot date(s)], [Services covered]"],
              ["Payment for", "Deposit, balance, full payment, or add-on"],
              ["Payment method", "Card, ACH bank transfer, check, cash, other"],
              ["Reference", "Last 4 digits of the card, check number, or transaction ID"],
              ["Invoice or order total", "[Total]"],
              ["Paid before this receipt", "[Earlier payments, such as the deposit]"],
              ["Amount received today", "[Amount]"],
              ["Total paid to date", "Paid before + amount received today"],
              ["Balance remaining", "Invoice total - total paid to date"],
              ["Status", "\"Paid in full. Thank you!\" or \"Balance due by: [date]\""],
              ["Notes", "What the deposit covers, or when final files are delivered"],
              ["Received by", "[Your name]"],
            ],
          },
          { type: "p", text: "Never write a full card or bank account number on a receipt. The last 4 digits are enough for the client to recognize the payment." },
        ],
      },
      {
        id: "deposit-vs-final",
        title: "Deposit receipt vs. final payment receipt",
        blocks: [
          {
            type: "p",
            text: "Send a receipt for every payment, not only the last one. A deposit receipt shows the deposit, the balance still due, and when it is due. A final receipt shows the full amount paid and a zero balance. The spreadsheet does the math: enter the invoice total, anything paid before, and today's amount.",
          },
          {
            type: "table",
            caption: "Example only: two receipts for one job",
            columns: ["Receipt", "Invoice total", "Paid before", "Received today", "Balance remaining"],
            rows: [
              ["RCPT-0041 (deposit)", "$400.00", "$0.00", "$100.00", "$300.00"],
              ["RCPT-0047 (final payment)", "$400.00", "$100.00", "$300.00", "$0.00"],
            ],
            note: "Illustrative numbers to show the math. Your deposit amount and terms are your own.",
          },
          {
            type: "p",
            text: "Say on the deposit receipt what the deposit does, such as holding the date, and point to your terms. Our guide to a [photography deposit and cancellation policy](/blog/photography-deposit-and-cancellation-policy) covers the wording.",
          },
        ],
      },
    ],
    inside: [
      { title: "Receipt with formulas", body: "Enter the invoice total, earlier payments and today's amount; total paid and balance remaining calculate on their own." },
      { title: "Paid in full status", body: "The receipt shows \"Paid in full\" when the balance reaches zero, or a balance-due line when it doesn't." },
      { title: "Payment method list", body: "Pick card, ACH, check, cash or other, and add a reference the client will recognize." },
      { title: "Payment log", body: "A second tab with one row per payment, so receipt numbers stay unique and match your invoices." },
      { title: "Printable PDF", body: "The same layout to fill in by hand or attach to an email." },
    ],
    steps: [
      "Download the Excel file and open it in Excel, Google Sheets or Numbers.",
      "Fill in your business details once and save a copy as your blank receipt.",
      "For each payment, take the next number from the Payment log, then fill in the client, project and amounts.",
      "Save the receipt as a PDF and send it to the client the same day.",
      "Add the payment to the log so your records match your bank deposits.",
    ],
    tips: [
      { title: "Use the money-in date", body: "Date the receipt for the day the payment arrived. It is the date your records will need later." },
      { title: "Tie it to the invoice", body: "Put the invoice number on every receipt so a client with several jobs knows which one was paid." },
      { title: "Tax rules are local", body: "Whether sales tax applies to photography depends on where you work. This template has no tax line; add one only if it applies to you." },
    ],
    faq: [
      { q: "What is the difference between an invoice and a receipt?", a: "An invoice asks the client to pay and shows what is owed. A receipt confirms a payment was received and shows what is left, if anything. Our free photography invoice template covers the first step." },
      { q: "Do I need to send a receipt for a deposit?", a: "It is good practice. A deposit receipt confirms the date is held and shows the balance still due, which avoids questions later." },
      { q: "Can I use the template in Google Sheets?", a: "Yes. Upload the .xlsx file to Google Drive and open it with Google Sheets. The formulas and the payment method list carry over." },
      { q: "What should I write for a cash payment?", a: "Choose Cash as the method, enter the amount and date, and write your name in Received by. A reference number is optional." },
      { q: "Is this template tax advice?", a: "No. It is a practical layout. Receipt and sales tax rules differ by location, so check what applies to your business." },
    ],
    productBridge: {
      title: "Receipts that send themselves",
      body: "In ShootPortal, clients pay deposits and balances by card, Apple Pay, Google Pay or ACH through your own Stripe account, and by default a receipt with your logo goes out automatically, with a permanent receipt page and PDF. You can also record cash or checks on the project. ShootPortal works in U.S. dollars only and has no sales tax lines.",
    },
  },

  "property-release-form": {
    h1: "Property release form for photographers",
    intro:
      "A property release form is the owner's written permission for you to use photos or video of their property beyond the job you were hired for, such as your portfolio, your own advertising, or stock licensing. This free release comes as an editable Word file and a printable PDF, and the full text is below. It is a starting point, not legal advice: have a local attorney review it before you rely on it.",
    guide: [
      {
        id: "release-vs-listing",
        title: "Property release vs. listing agreement",
        blocks: [
          {
            type: "p",
            text: "When an agent hires you to shoot a listing, your agreement with the agent covers how the agent can use the photos. The listing agreement is between the seller and the brokerage, and you are not a party to it. Neither one gives you, the photographer, the owner's permission to put the home in your own marketing or sell the images as stock. That is what a property release is for.",
          },
          {
            type: "list",
            items: [
              "Your client agreement or license: what the agent or client may do with the images. Our [photography contract template](/blog/photography-contract-template) guide covers it.",
              "The listing agreement: between the seller and the brokerage. Not your document.",
              "The property release: between you and the owner, for your own uses of the images.",
            ],
          },
          {
            type: "p",
            text: "A release does not change who owns the photos. Under U.S. law, copyright protects a work from the moment it is created (U.S. Copyright Office, copyright.gov). Our guide to [real estate photo copyright](/blog/real-estate-photo-copyright) explains who owns listing photos and how licensing works.",
          },
          {
            type: "p",
            text: "Stock agencies set their own rules. For example, Adobe Stock's contributor guidelines ask for a property release signed by the owner for identifiable private homes and buildings. Check the agency's current requirements before you upload.",
          },
        ],
      },
      {
        id: "release-text",
        title: "Property release form text",
        blocks: [
          { type: "p", text: "Header: [Photographer / Business name], address, phone and email; Owner name (or company and signer's title), mailing address, phone and email; release number, shoot date(s) and job reference." },
          { type: "h3", text: "Section 1. Property" },
          { type: "p", text: "Property address; property type (home, rental, commercial, land, venue); areas included (interior, exterior, grounds, aerial)." },
          { type: "h3", text: "Section 2. Release terms" },
          { type: "list", ordered: true, items: RELEASE_CLAUSES },
          { type: "h3", text: "Section 3. Permitted uses (check each use the Owner agrees to; anything unchecked is not permitted)" },
          { type: "list", items: RELEASE_USES.map((u) => `[ ] ${u}`) },
          { type: "p", text: "Duration: [for example, 5 years, or no end date]. Other limits or conditions: [ ]." },
          { type: "h3", text: "Section 4. Items to remove or blur" },
          { type: "p", text: "[Family photos, artwork, documents, security systems, license plates, house numbers, or anything else the Owner does not want shown.]" },
          { type: "h3", text: "Section 5. Signatures" },
          { type: "p", text: "Owner signature, printed name and title (if signing for a company), date. Photographer signature, printed name, date." },
          { type: "p", text: RELEASE_NOTE },
        ],
      },
    ],
    inside: [
      { title: "Owner and property details", body: "Who is signing, their authority, the address, and which areas are included." },
      { title: "Seven plain-language terms", body: "Permission, uses, ownership, privacy, authority, compensation and withdrawal." },
      { title: "Permitted uses checklist", body: "Portfolio, social, advertising, contests, stock, client use, address and credit, with a duration line." },
      { title: "Items to remove or blur", body: "A box for personal items the owner does not want shown." },
      { title: "Signature block", body: "Owner and photographer signatures with printed names and dates." },
    ],
    steps: [
      "Download the Word file and add your business name in the header and the Permission clause.",
      "Have a local attorney review the wording for your state and the way you plan to use the images.",
      "Before the shoot, ask the owner which uses they agree to and tick only those boxes.",
      "Have the owner sign, and sign it yourself. Keep the signed copy with the project.",
      "Before you publish an image, check the release for the uses, the duration and the items to blur.",
    ],
    tips: [
      { title: "Ask the owner, not the agent", body: "The listing agent can usually only speak for their own use of the photos. The owner signs the release, or someone the owner has authorized." },
      { title: "Keep the address private by default", body: "Many owners are happy for their home to appear in a portfolio but not with the street address. The release makes that a choice." },
      { title: "Releases for people are separate", body: "This form covers the property. If a recognizable person is in the shot, a model release is a separate document." },
    ],
    faq: [
      { q: "Do I need a property release to photograph a listing?", a: "A release is about how you use the images afterwards, not about taking them for the job. Your agreement with the agent covers the listing use. For your own portfolio, advertising or stock, a signed release from the owner gives you written permission. Have a local attorney advise on your situation." },
      { q: "Who should sign the property release?", a: "The property owner, or a person authorized to sign for the owner, such as an officer of a company that owns the building. A tenant or listing agent may not have that authority." },
      { q: "Does a property release transfer copyright?", a: "No. This release says the photographer keeps the copyright. It only records the owner's permission for the uses checked." },
      { q: "Can the owner change their mind later?", a: "This template lets the owner withdraw permission for future uses in writing, but not for images already printed, published or licensed. Your attorney may suggest different wording for your state." },
      { q: "Is this form legal advice?", a: "No. It is a starting point. Release rules differ by state and by use, so have a local attorney review it before you rely on it." },
    ],
    productBridge: {
      title: "Get the release e-signed on the project",
      body: "You can e-sign PDFs in ShootPortal: upload your own release to a project's Files, place the signature, name and date fields, and the client signs from a login-free link. The signed copy is saved back to Files with a signature certificate. One client signs each document, so if the owner is not your client, have them sign the Word or PDF version directly. There is no automatic signing reminder, and there are no contract templates, so you bring the PDF.",
    },
  },

  "drone-preflight-checklist": {
    h1: "Drone pre-flight checklist for Part 107 pilots",
    intro:
      "A drone preflight checklist covers the checks to make before every commercial flight: certificate and registration, Remote ID, airspace and LAANC, NOTAMs and TFRs, weather, the site, the crew, the aircraft, and the limits in flight. This free checklist puts the FAA rule next to every item, so you can see which checks are required and which are good practice. Download the PDF or the editable Word version.",
    guide: [
      {
        id: "checklist",
        title: "The Part 107 pre-flight checklist with FAA citations",
        blocks: [
          {
            type: "p",
            text: "Rules checked against the eCFR and faa.gov on December 16, 2026. \"Good practice\" items are not FAA rules.",
          },
          ...preflightTables,
        ],
      },
      {
        id: "rules-explained",
        title: "The rules behind the checklist",
        blocks: [
          {
            type: "p",
            text: "Part 107 puts the pre-flight assessment on the remote pilot in command. 14 CFR 107.49 lists what to assess before each flight (weather, airspace and flight restrictions, people and property on the ground, other hazards), plus the crew briefing, control link, power and payload checks. 14 CFR 107.15 adds a check that the aircraft is in condition for safe operation. Weather minimums, altitude and registration details are in the tables above; see also [drone wind limits](/blog/drone-wind-limits) and [Part 107 recurrent training](/blog/part-107-recurrent-training).",
          },
          {
            type: "list",
            items: [
              "Airspace. Flying in Class B, C or D airspace, or the surface area of Class E airspace for an airport, needs prior ATC authorization (14 CFR 107.41). The FAA's LAANC page notes that LAANC gives authorizations only: you still check NOTAMs and weather. See [LAANC explained](/blog/laanc-explained) and the [best LAANC apps](/blog/best-laanc-apps).",
              "Remote ID. Since September 16, 2023, drones that must be registered fly with a Standard Remote ID drone or a broadcast module, unless flying inside an FAA-Recognized Identification Area (14 CFR 89.105, 89.115). Read [Remote ID requirements](/blog/remote-id-drone-requirements).",
              "Over people. Flying over people who are not taking part needs one of the operational categories in Subpart D, or the person must be under a covered structure or inside a stationary vehicle (14 CFR 107.39). See [drone operations over people](/blog/drone-operations-over-people).",
            ],
          },
          {
            type: "p",
            text: "Part 108, the FAA's proposed rule for beyond visual line of sight flights, was not yet final when this list was checked. Check for changes before you rely on it.",
          },
        ],
      },
      {
        id: "sources",
        title: "Official sources",
        blocks: [
          {
            type: "p",
            text: "eCFR, Title 14 of the Code of Federal Regulations: Part 107 (small unmanned aircraft systems), Part 89 (Remote ID), Part 48 (registration and marking), and sections 91.17 and 91.203 (ecfr.gov). FAA pages: How to Register Your Drone, Remote ID, LAANC, and Temporary Flight Restrictions (faa.gov/uas).",
          },
        ],
      },
    ],
    inside: [
      { title: "Eight check groups", body: "From pilot paperwork and airspace to limits in flight and after landing." },
      { title: "A citation on every item", body: "The 14 CFR section or FAA page behind each check, or \"Good practice\" where there is no rule." },
      { title: "Airspace and LAANC lines", body: "Space for the authorization number, altitude limit and time window." },
      { title: "Flight record", body: "Airspace, NOTAM check time, weather, crew, times and batteries." },
      { title: "Editable Word version", body: "Add your aircraft, company procedures or client requirements." },
    ],
    steps: [
      "Download the PDF, or the Word file to add your own procedures.",
      "The day before the job, work through Pilot and paperwork, Airspace, and the weather forecast.",
      "On site, finish the survey, briefing and aircraft checks.",
      "Keep the Limits in flight list in view while you fly.",
      "After landing, fill in the flight record.",
    ],
    tips: [
      { title: "Check airspace when you quote", body: "Knowing a site needs an authorization before you confirm avoids a cancelled flight." },
      { title: "Re-check NOTAMs on the day", body: "TFRs can appear at short notice. Check again before you leave for the site." },
      { title: "Keep your own limits", body: "Add your personal wind and battery limits to the Word version." },
    ],
    faq: [
      { q: "Does the FAA require a pre-flight checklist?", a: "Part 107 requires the checks, not a specific form. 14 CFR 107.49 lists the pre-flight assessment and 14 CFR 107.15 requires a check that the aircraft is safe to operate. A written checklist makes sure you do them every time." },
      { q: "Do I need LAANC for every flight?", a: "No. You need prior ATC authorization only in Class B, C or D airspace, or the surface area of Class E airspace for an airport (14 CFR 107.41). LAANC is one way to get it; FAADroneZone is another." },
      { q: "Can I fly at twilight under Part 107?", a: "Yes, with anti-collision lighting visible for at least 3 statute miles (14 CFR 107.29). Night flights also need the knowledge test or training completed after April 6, 2021. Our Part 107 night flying rules guide covers the details." },
      { q: "When do I have to report a drone accident to the FAA?", a: "Within 10 calendar days of an operation that caused a serious injury or loss of consciousness, or damage to property other than the drone over $500 in repair cost or value (14 CFR 107.9)." },
    ],
    productBridge: {
      title: "Keep the flight on the same project as the job",
      body: "ShootPortal does not check airspace or keep flight logs. It runs the business side of a drone job: the request and estimate, the shoot on your calendar, the deposit and balance, and delivery in your branded portal. Upload your completed checklist to the project's Files to keep it with the job.",
    },
  },
};
