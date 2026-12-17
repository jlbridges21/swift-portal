import type { ResourceEntry, ResourceId } from "@/lib/resources/registry";
import type { ResourceContent, ResourceGuideBlock } from "@/lib/resources/content";

/**
 * Batch A templates: client emails and letters, plus the proposal template.
 * The template text lives here once: the landing pages render it in their guide sections, and
 * the download builders in scripts/resources/content/* import the same arrays, so the page and
 * the files never drift apart. Product claims follow src/lib/product-facts.ts.
 */

/* ------------------------------------------------------------------ */
/* Shared template text                                                */
/* ------------------------------------------------------------------ */

/** One paragraph, or a bulleted list. */
export type EmailPart = string | { list: string[] };

export type EmailTemplate = {
  id: string;
  title: string;
  /** When to send it, one sentence. */
  when: string;
  subject: string;
  body: EmailPart[];
  /** Sign-off lines, e.g. ["Thanks,", "[Your name]"]. */
  signoff: string[];
};

const SIGN_FULL = ["Thanks,", "[Your name]", "[Business name] | [Phone] | [Website]"];

export const EMAIL_PACK: EmailTemplate[] = [
  {
    id: "booking-confirmation",
    title: "Booking confirmation email",
    when: "Send right after the client books or pays the deposit.",
    subject: "Your [shoot type] is booked for [day, date]",
    body: [
      "Hi [Client first name],",
      "Thanks for booking with [Business name]. Here are the details of your shoot:",
      {
        list: [
          "Date and time: [day, date] at [start time], about [length] on site",
          "Address: [property address]",
          "Services: [services booked]",
          "Price: [total], with [deposit paid] paid and [balance] due [when]",
          "Delivery: [when the client gets the files, e.g. by 6 PM the next business day]",
        ],
      },
      "I'll send a short prep list [two days] before the shoot. If anything changes, reply to this email or call me at [phone]. [Your reschedule policy, e.g. Rescheduling is free with at least 24 hours' notice.]",
    ],
    signoff: SIGN_FULL,
  },
  {
    id: "shoot-reminder",
    title: "Shoot reminder email (24 hours before)",
    when: "Send the day before the shoot, about 24 hours ahead.",
    subject: "Reminder: [shoot type] tomorrow at [time]",
    body: [
      "Hi [Client first name],",
      "A quick reminder that I'll be at [property address] tomorrow, [day], at [start time]. Before I arrive, please check that:",
      {
        list: [
          "I can get in: [lockbox code, gate code, or who will meet me]",
          "Every light is on and the blinds are open",
          "Cars are moved out of the driveway and away from the front of the home",
          "Pets are secured or out of the home",
        ],
      },
      "If the weather affects the [drone / twilight] part of the shoot, I'll let you know by [time] and we'll choose a new time for that part.",
    ],
    signoff: ["See you tomorrow,", "[Your name] | [Phone]"],
  },
  {
    id: "prep-checklist",
    title: "Prep checklist email",
    when: "Send two or three days before the shoot, so the agent can forward it to the sellers.",
    subject: "How to get [property address] ready for photos",
    body: [
      "Hi [Client first name],",
      "Your shoot is on [day, date] at [time]. A little preparation makes a big difference in the photos, so please feel free to forward this list to the [sellers / homeowners]:",
      {
        list: [
          "Clear kitchen and bathroom counters, including soap, towels and dish racks",
          "Make every bed and straighten the pillows",
          "Put away personal photos, mail, medication and valuables",
          "Turn on all lights and replace any burned-out bulbs",
          "Open blinds and curtains to the same height",
          "Close toilet lids and hide trash cans",
          "Mow the lawn, sweep the entry, and put away hoses and toys",
          "Move cars off the driveway and the street in front of the home",
        ],
      },
      "I photograph the home as it is when I arrive, so anything left out may show in the photos. [Your policy on moving items or decluttering time.]",
    ],
    signoff: ["Thanks,", "[Your name]"],
  },
  {
    id: "delivery",
    title: "Photo delivery email",
    when: "Send when the final files are ready.",
    subject: "Your photos for [property address] are ready",
    body: [
      "Hi [Client first name],",
      "The [photos / video / floor plan] for [property address] are ready here: [gallery or download link]",
      {
        list: [
          "[Number] edited photos, in full size and MLS size",
          "[Video: link and length]",
          "[Floor plan, tour or drone files]",
        ],
      },
      "The link works until [date], so please download a copy for your records. [Usage note, e.g. These images are licensed for marketing this listing. Please ask me before using them for anything else.]",
      "If something needs a fix, reply within [number] days and I'll take care of it.",
    ],
    signoff: ["Thanks again,", "[Your name]"],
  },
  {
    id: "payment-receipt",
    title: "Payment receipt note",
    when: "Send when a payment arrives, with the receipt attached or linked.",
    subject: "Payment received for [property address or project], thank you",
    body: [
      "Hi [Client first name],",
      "Thank you, I've received your payment of [amount] on [date] for [project or invoice number].",
      {
        list: [
          "Paid: [amount] by [card / bank transfer / check]",
          "Invoice total: [total]",
          "Balance remaining: [amount, or None, you're paid in full]",
        ],
      },
      "Your receipt is [attached / here: link]. [If a balance remains: The remaining [amount] is due [when].]",
    ],
    signoff: ["Thank you for your business,", "[Your name]"],
  },
  {
    id: "review-request",
    title: "Review request email",
    when: "Send a few days after delivery, once the client has used the photos.",
    subject: "Would you review [Business name]?",
    body: [
      "Hi [Client first name],",
      "I hope the photos for [property address] are working well for you. If you were happy with the shoot, a short review would help other [agents / clients] find me. It takes about a minute: [review link]",
      "A sentence or two on what stood out, such as turnaround, communication or how the photos looked, is plenty.",
      "And if anything wasn't right, I'd rather hear it from you directly so I can fix it.",
    ],
    signoff: ["Thanks,", "[Your name]"],
  },
  {
    id: "reschedule",
    title: "Reschedule email",
    when: "Send as soon as you know a shoot has to move.",
    subject: "New time needed for your [shoot type] on [date]",
    body: [
      "Hi [Client first name],",
      "[Reason, e.g. The forecast for [date] shows rain and strong wind / The sellers asked to move the shoot / I have a scheduling conflict], so I'd like to move your shoot at [property address]. These times are open:",
      { list: ["[Option 1: day, date, time]", "[Option 2: day, date, time]", "[Option 3: day, date, time]"] },
      "Reply with the one that works best and I'll send an updated confirmation. [There is no charge for this change. / Your reschedule terms.]",
      "Sorry for the change, and thank you for your flexibility.",
    ],
    signoff: ["[Your name] | [Phone]"],
  },
];

export const PRICE_LETTERS: EmailTemplate[] = [
  {
    id: "warm",
    title: "Warm price increase letter",
    when: "For long-time clients you work with often.",
    subject: "An update to my prices starting [effective date]",
    body: [
      "Hi [Client first name],",
      "Thank you for trusting me with your [listings / projects] [this past year]. Working with you has been one of the best parts of my business.",
      "I'm writing to let you know that my prices will change on [effective date]. [One-sentence reason, e.g. My costs for equipment, insurance and editing have gone up, and I want to keep the same quality and turnaround.] Here's what changes:",
      {
        list: [
          "[Package or service 1]: [current price] to [new price]",
          "[Package or service 2]: [current price] to [new price]",
          "[What stays the same, e.g. travel fees, turnaround and payment terms]",
        ],
      },
      "Anything you book before [effective date] keeps the current price, even if the shoot is after that date.",
      "If you'd like to talk through which package fits your [listings / projects] best, reply here or call me at [phone].",
    ],
    signoff: ["Thank you again,", "[Your name]", "[Business name]"],
  },
  {
    id: "direct",
    title: "Direct price increase letter",
    when: "For occasional clients, or as a short notice on your website and price sheet.",
    subject: "New prices from [effective date]",
    body: [
      "Hi [Client first name],",
      "From [effective date], my prices are changing. The new rates are below and on my website at [link].",
      {
        list: [
          "[Package or service 1]: [new price] (currently [current price])",
          "[Package or service 2]: [new price] (currently [current price])",
          "[Add-ons and travel]: [new prices, or unchanged]",
        ],
      },
      "Shoots booked before [effective date] keep the current price. [Deposit and payment terms are unchanged.]",
      "Reply with any questions.",
    ],
    signoff: ["[Your name]", "[Business name] | [Phone]"],
  },
  {
    id: "volume",
    title: "Price increase letter for brokerages and volume clients",
    when: "For brokerages, teams and builders who book many shoots, ideally before a call.",
    subject: "[Year] pricing for [brokerage or team name]",
    body: [
      "Hi [Client first name],",
      "Thank you for the [number] [listings / projects] [brokerage or team name] sent my way [over the past 12 months]. I'm updating my prices on [effective date], and I want you to have the details first.",
      {
        list: [
          "[Standard package]: [current price] to [new price]",
          "[Volume rate, e.g. teams booking [number] or more shoots a month]: [rate]",
          "[What stays the same, e.g. turnaround, monthly billing and priority scheduling]",
        ],
      },
      "Because of the work your team sends me, I'd like to offer [your option, e.g. current prices until [date] / the volume rate above for [period]].",
      "Could we set up a short call [week or dates]? I'll walk through the changes and send an updated price sheet you can share with your agents.",
    ],
    signoff: ["Thanks,", "[Your name]", "[Business name] | [Phone]"],
  },
];

export const QUOTE_FOLLOW_UPS: EmailTemplate[] = [
  {
    id: "24-hours",
    title: "Follow-up 1: 24 hours after the quote",
    when: "Send one day after the quote, to confirm it arrived and answer questions.",
    subject: "Any questions about your quote for [project or property]?",
    body: [
      "Hi [Client first name],",
      "I sent the quote for [project or property] yesterday and wanted to make sure it came through. It covers [one-line scope] for [total].",
      "Quote: [link, or see attached]",
      "If it looks good, you can [approve it here: link / reply to confirm], and I'll [hold the date and send the deposit invoice]. Happy to answer any questions.",
    ],
    signoff: ["Thanks,", "[Your name] | [Phone]"],
  },
  {
    id: "3-days",
    title: "Follow-up 2: 3 days after the quote",
    when: "Send three days after the quote, with the date or scope as the reason to reply.",
    subject: "Holding [date] for [project]?",
    body: [
      "Hi [Client first name],",
      "Following up on the quote for [project]. I have [date] open for the shoot right now, but I can't hold it until the quote is approved[ and the deposit is paid].",
      "If the scope or budget needs adjusting, tell me what you have in mind. I can [remove an add-on / suggest a smaller package / split the work into two visits].",
      "Quote: [link]",
    ],
    signoff: ["Thanks,", "[Your name]"],
  },
  {
    id: "7-days",
    title: "Follow-up 3: 7 days after the quote",
    when: "Send one week after the quote, making it easy to say yes, not yet, or no.",
    subject: "Quote for [project]: still on your list?",
    body: [
      "Hi [Client first name],",
      "I haven't heard back about the quote for [project], so I wanted to check in once more. Plans change, and that's fine. A one-line reply helps me plan my calendar:",
      {
        list: [
          "Ready to book? Approve here: [link]",
          "Still deciding? Tell me when to follow up.",
          "Going another way? Just let me know.",
        ],
      },
      "The quote is valid until [date].",
    ],
    signoff: ["Thanks,", "[Your name]"],
  },
  {
    id: "closing",
    title: "Final email: closing the loop",
    when: "Send around the quote's valid-until date, usually about two weeks after the quote.",
    subject: "Closing out your quote for [project]",
    body: [
      "Hi [Client first name],",
      "Since I haven't heard back, I'll close out the quote for [project] and release [date] on my calendar. No problem at all.",
      "If you need [photos / drone / video] later, reply to this email and I'll send an updated quote. [Prices may change after [date].]",
      "Thank you for considering [Business name].",
    ],
    signoff: ["[Your name]", "[Business name] | [Phone]"],
  },
];

/** Proposal template content shared by the page and the Word/PDF files. */
export const PROPOSAL = {
  overview:
    "[Client name] is listing [property address], a [size, e.g. 3,200 sq ft, 4-bedroom home on 2 acres]. The goal is [goal, e.g. listing photos, aerials that show the lot and the lake, and a short video for social media, ready before the listing goes live on [date]].",
  scope: [
    "Interior and exterior photography",
    "Aerial photos (drone)",
    "Aerial or walkthrough video",
    "Twilight exterior photos",
    "Floor plan",
    "3D or 360 virtual tour",
    "[Other service]",
  ],
  deliverables: [
    ["Edited photos", "[25 to 35]", "JPEG, full size and MLS size", "[Next business day]"],
    ["Aerial photos", "[8 to 10]", "JPEG, full size and MLS size", "[Next business day]"],
    ["Walkthrough video", "[1, 60 to 90 seconds]", "MP4, [1080p / 4K], [16:9 and 9:16]", "[3 business days]"],
    ["Floor plan", "[1]", "PDF and JPEG", "[2 business days]"],
  ],
  timeline: [
    ["Proposal approved and deposit paid", "[Date]"],
    ["Shoot date (backup date)", "[Date] ([backup date])"],
    ["Photos delivered", "[Date]"],
    ["Video draft for review", "[Date]"],
    ["Final video and all files", "[Date]"],
  ],
  pricing: [
    ["[Example: Standard photo package, up to 3,500 sq ft]", "1", "[Rate]", "[Amount]"],
    ["[Example: Aerial photos add-on]", "1", "[Rate]", "[Amount]"],
    ["[Example: Walkthrough video]", "1", "[Rate]", "[Amount]"],
    ["[Example: Floor plan]", "1", "[Rate]", "[Amount]"],
    ["[Example: Travel beyond [number] miles]", "[Miles]", "[Rate per mile]", "[Amount]"],
  ],
  terms: [
    "Deposit: [percent or amount] is due when you approve this proposal and reserves the shoot date. [Refundable or not, and when.]",
    "Balance: the remaining [amount] is due [before delivery / within [number] days of the invoice]. [Files are released when the balance is paid.]",
    "Rescheduling: free with at least [24 hours'] notice. Later changes or a missed appointment: [fee].",
    "Weather and drone flights: aerial work depends on weather, airspace and the pilot's judgment. If conditions aren't safe, we'll move that part of the shoot to the next open date at no charge.",
    "Property access and preparation: [the client] provides access and has the property ready at the start time. [Your policy on waiting time.]",
    "Revisions: [number] round of revisions to edited files is included. More changes are billed at [rate].",
    "Usage: you may use the delivered files to [market this property / your stated purpose]. [Business name] keeps the copyright and may use the work in its portfolio [unless you ask otherwise].",
    "Valid until: this proposal's prices hold until [date].",
  ],
  acceptance:
    "By signing below, [client name] accepts this proposal, including the scope, price and terms summarized above. [The full terms are in the attached agreement, [agreement name].]",
} as const;

/* ------------------------------------------------------------------ */
/* Guide helpers                                                       */
/* ------------------------------------------------------------------ */

/** The complete email as page copy: when to send, subject, body, sign-off. */
export function emailGuideBlocks(e: EmailTemplate, heading = true): ResourceGuideBlock[] {
  const blocks: ResourceGuideBlock[] = [];
  if (heading) blocks.push({ type: "h3", text: e.title });
  blocks.push({ type: "p", text: `When to send: ${e.when}` });
  blocks.push({ type: "p", text: `Subject: ${e.subject}` });
  for (const part of e.body) {
    blocks.push(typeof part === "string" ? { type: "p", text: part } : { type: "list", items: part.list });
  }
  const [first, ...rest] = e.signoff;
  blocks.push({ type: "p", text: rest.length ? `${first} ${rest.join(" | ")}` : first });
  return blocks;
}

/* ------------------------------------------------------------------ */
/* Registry entries                                                    */
/* ------------------------------------------------------------------ */

export const RESOURCES_A: ResourceEntry[] = [
  {
    id: "photography-email-templates",
    slug: "photography-email-templates",
    path: "/resources/photography-email-templates",
    name: "Photography email templates",
    seoTitle: "Photography Email Templates: 7 Free Client Emails",
    description:
      "Free photography email templates for booking confirmations, shoot reminders, prep lists, delivery, receipts, reviews and reschedules. Copy or download them.",
    primaryKeyword: "photography email templates",
    category: "client-communication",
    audience: "Real estate and drone photographers who email clients before and after every shoot",
    summary: "Seven client emails, from booking confirmation to review request.",
    solution: "workflow",
    tools: [],
    articles: ["how-to-deliver-real-estate-photos", "how-to-get-reviews-from-real-estate-agents", "get-paid-before-delivering-real-estate-photos"],
  },
  {
    id: "photography-price-increase-letter",
    slug: "photography-price-increase-letter",
    path: "/resources/photography-price-increase-letter",
    name: "Photography price increase letter",
    seoTitle: "Photography Price Increase Letter: 3 Free Templates",
    description:
      "Three photography price increase letter templates (warm, direct, and for brokerages and volume clients), plus when to send them and how much notice to give.",
    primaryKeyword: "photography price increase letter",
    category: "client-communication",
    audience: "Photographers raising prices for agents, brokerages and repeat clients",
    summary: "Three letters in different tones, plus timing advice.",
    solution: "crm",
    tools: ["real-estate-pricing"],
    articles: ["real-estate-photography-pricing-guide", "real-estate-photography-client-management"],
  },
  {
    id: "photography-quote-follow-up-email",
    slug: "photography-quote-follow-up-email",
    path: "/resources/photography-quote-follow-up-email",
    name: "Photography quote follow-up emails",
    seoTitle: "Photography Quote Follow Up Email: 4 Free Templates",
    description:
      "Photography quote follow up email templates to send 24 hours, 3 days and 7 days after a quote, plus a final email that closes the loop. Copy them or download.",
    primaryKeyword: "photography quote follow up email",
    category: "client-communication",
    audience: "Photographers and drone pilots whose quotes go quiet after sending",
    summary: "Follow-ups at 24 hours, 3 days and 7 days, plus a closing email.",
    solution: "invoicing",
    tools: ["quote-builder"],
    articles: ["payment-link-when-quote-approved", "real-estate-photography-client-management", "late-payment-email-templates-photographers"],
  },
  {
    id: "photography-proposal",
    slug: "photography-proposal-template",
    path: "/resources/photography-proposal-template",
    name: "Photography proposal template",
    seoTitle: "Photography Proposal Template: Free Word and PDF",
    description:
      "A free photography proposal template for real estate and drone work: scope, deliverables, timeline, pricing table, terms summary and acceptance. Word and PDF.",
    primaryKeyword: "photography proposal template",
    category: "pricing-quotes",
    audience: "Real estate photographers and drone pilots pitching larger or custom jobs",
    summary: "Scope, deliverables, timeline, pricing and terms in one document.",
    solution: "invoicing",
    tools: ["quote-builder", "drone-pricing"],
    articles: ["photography-contract-template", "payment-link-when-quote-approved", "drone-photography-pricing-guide"],
  },
];

/* ------------------------------------------------------------------ */
/* Page copy                                                           */
/* ------------------------------------------------------------------ */

export const CONTENT_A: Partial<Record<ResourceId, ResourceContent>> = {
  "photography-email-templates": {
    h1: "Photography email templates for every step of a shoot",
    intro:
      "These photography email templates cover the seven messages most shoots need: the booking confirmation, a reminder the day before, a prep checklist for the home, the delivery email, a payment receipt note, a review request and a reschedule. Copy any of them from this page, or download the Word file and save them as drafts or canned replies in your email app. Replace everything in [brackets] before you send.",
    guide: [
      {
        id: "before-the-shoot",
        title: "Emails to send before the shoot",
        blocks: [
          {
            type: "p",
            text: "Three emails do most of the work before shoot day: a confirmation that puts the details in writing, a prep list the agent can forward to the sellers, and a short reminder the day before.",
          },
          ...EMAIL_PACK.slice(0, 3).flatMap((e) => emailGuideBlocks(e)),
        ],
      },
      {
        id: "after-the-shoot",
        title: "Emails to send after the shoot",
        blocks: [
          {
            type: "p",
            text: "After the shoot, clients want three things: the files, proof they've paid, and an easy way to tell others about you. If you take payment before delivery, our guide on [getting paid before delivering photos](/blog/get-paid-before-delivering-real-estate-photos) covers the order of those emails.",
          },
          ...EMAIL_PACK.slice(3, 6).flatMap((e) => emailGuideBlocks(e)),
        ],
      },
      {
        id: "when-plans-change",
        title: "When plans change: the reschedule email",
        blocks: [
          {
            type: "p",
            text: "Offer specific times instead of asking when the client is free. Two or three options get a faster answer than an open question.",
          },
          ...emailGuideBlocks(EMAIL_PACK[6], false),
        ],
      },
    ],
    inside: [
      { title: "Seven ready-to-send emails", body: "Booking confirmation, 24-hour reminder, prep checklist, delivery, payment receipt note, review request and reschedule." },
      { title: "Subject lines included", body: "Each email has a subject line written to be clear in a busy inbox." },
      { title: "When to send each one", body: "A one-line note on timing above every email." },
      { title: "Editable Word file and PDF", body: "Open the .docx in Word or Google Docs and paste each email into your email app's drafts or templates." },
    ],
    steps: [
      "Download the Word file, or copy the emails from this page.",
      "Fill in the parts that never change: your name, business name, phone, website, and your reschedule and usage policies.",
      "Save each email as a draft, a canned reply or an email template in your email app.",
      "Before each send, replace the remaining [brackets] with that job's date, address and links.",
      "Check the client's name and the address once more before you send.",
    ],
    tips: [
      { title: "Put the details in a list", body: "Date, time, address, services and price as a short list are easier to check than the same facts in a paragraph." },
      { title: "Say what happens next", body: "End every email with the next step and when it happens, so the client doesn't need to ask." },
      { title: "Keep the review request separate", body: "A review request in its own email gets more attention than a line at the bottom of the delivery email. Check each review site's rules before offering anything in return." },
    ],
    faq: [
      { q: "Can I use these photography email templates for drone or video work?", a: "Yes. Swap the listing details for the job site and the deliverables you're sending. The structure, with the details as a list and the next step at the end, works for any shoot." },
      { q: "Should I send the reminder by email or text?", a: "Use whatever your clients answer fastest. The reminder works as a text if you shorten it to the time, the address and the access note." },
      { q: "When should I ask for a review?", a: "A few days after delivery, once the client has used the photos. Asking on the same day as delivery often comes before they've had a chance to look." },
      { q: "What should a photo delivery email include?", a: "The link, what's in it, how long the link works, any usage terms, and how long the client has to ask for fixes." },
    ],
    productBridge: {
      title: "Let the routine emails send themselves",
      body: "In ShootPortal, ten client emails have editable templates, including the request confirmation, shoot confirmed, deliverables ready, payment request and payment received. Shoot reminders go out by email 2, 12, 24 or 48 hours before, and receipts send automatically after a payment. There are no text message (SMS) reminders, and the review request and prep list are still yours to send.",
    },
  },

  "photography-price-increase-letter": {
    h1: "Photography price increase letter templates",
    intro:
      "A photography price increase letter tells clients what's changing, when it starts, and what happens to work they've already booked. Below are three versions: a warm letter for long-time clients, a short direct notice, and a letter for brokerages and teams that book in volume. Copy the one that fits, or download all three as a Word file.",
    guide: [
      {
        id: "timing",
        title: "When to send a price increase letter",
        blocks: [
          {
            type: "p",
            text: "There's no rule for how much notice to give, but clients plan listings and budgets ahead, so give them time to adjust. Many photographers give about 30 to 60 days' notice, and more to brokerages that set budgets for the year.",
          },
          {
            type: "list",
            items: [
              "Pick a clear start date, such as the first of a month, and use the same date in every letter.",
              "Keep the current price for anything already booked or quoted. It's the simplest rule for clients to understand.",
              "Tell your biggest clients first, ideally by phone, then send the letter so they have the numbers in writing.",
              "Update your website, price sheet and quote templates on the day the letter goes out, so every source shows the same prices.",
              "Send each letter to one client at a time, with their name, rather than as one group email.",
            ],
          },
          {
            type: "p",
            text: "Before you send anything, check that the new prices cover your costs. The [real estate photography pricing calculator](/tools/real-estate-photography-pricing-calculator) works out a price from your hours and costs, and the [pricing template](/resources/real-estate-photography-pricing-template) turns it into a new price sheet.",
          },
        ],
      },
      {
        id: "warm-letter",
        title: "Template 1: warm price increase letter",
        blocks: [
          { type: "p", text: "Use this for clients you work with often. It thanks them first, gives one reason, and makes the effect on their next booking clear." },
          ...emailGuideBlocks(PRICE_LETTERS[0], false),
        ],
      },
      {
        id: "direct-letter",
        title: "Template 2: direct price increase notice",
        blocks: [
          { type: "p", text: "Use this for occasional clients, or as the notice on your website. It states the new prices and the start date, and nothing more." },
          ...emailGuideBlocks(PRICE_LETTERS[1], false),
        ],
      },
      {
        id: "volume-letter",
        title: "Template 3: letter for brokerages and volume clients",
        blocks: [
          { type: "p", text: "Use this for a brokerage, team or builder that sends you regular work. It asks for a short call, because volume clients often want to discuss a rate rather than just receive one." },
          ...emailGuideBlocks(PRICE_LETTERS[2], false),
        ],
      },
    ],
    inside: [
      { title: "Three letters in different tones", body: "Warm, direct, and one for brokerages and volume clients, each with a subject line." },
      { title: "Old and new price lines", body: "A short list format that shows each change clearly." },
      { title: "Booked-work wording", body: "A sentence that tells clients what happens to shoots booked before the start date." },
      { title: "Timing checklist", body: "Notice period, start date and the order to tell clients in." },
    ],
    steps: [
      "Set your new prices and a start date first.",
      "Choose the letter that fits each client: warm, direct or volume.",
      "Fill in the [brackets], including the old and new price for each service that client uses.",
      "Call your largest clients before the letter reaches them.",
      "Send the letters, then update your website, price sheet and quote templates the same day.",
    ],
    tips: [
      { title: "Give one reason, not five", body: "One honest sentence about why prices are changing reads better than a long explanation or an apology." },
      { title: "Show only what applies", body: "List the services that client actually books, not your whole menu." },
      { title: "Decide on exceptions before you write", body: "If you'll hold prices for a key client for a few months, make that offer in the letter rather than after they push back." },
    ],
    faq: [
      { q: "How much notice should I give before raising photography prices?", a: "There's no fixed rule. Many photographers give about 30 to 60 days, and more for brokerages that plan budgets for the year. Whatever you choose, keep the current price for anything already booked." },
      { q: "Should I explain why my prices are going up?", a: "A short reason helps, such as higher costs or more included in each shoot. Keep it to one sentence and don't apologize for it." },
      { q: "Should I raise prices for everyone at once?", a: "One start date for everyone is simplest. Some photographers give long-time or volume clients a later date, which the brokerage letter allows for." },
      { q: "What if a client pushes back?", a: "Listen, restate what's included, and offer a smaller package if budget is the issue. Decide your limits before you send the letters." },
      { q: "Can I send the letter by email?", a: "Yes. Email gives the client the new prices in writing. For your biggest clients, a phone call first is a good idea." },
    ],
    productBridge: {
      title: "Keep new prices in one place",
      body: "In ShootPortal, your prices live in your service catalog, which feeds the request form's automatic preliminary estimates and the proposals you build. Each client record shows their projects, lifetime revenue and outstanding balance, which helps you decide who gets the volume letter. ShootPortal doesn't write or send the letter for you; send it from your own email.",
    },
  },

  "photography-quote-follow-up-email": {
    h1: "Photography quote follow-up email templates",
    intro:
      "Most quotes that go quiet aren't a no; the client got busy. These four photography quote follow up email templates give you a plan: a check-in 24 hours after the quote, a nudge at 3 days, a last question at 7 days, and a final email that closes the loop and frees your calendar. Copy them from this page or download the Word file.",
    guide: [
      {
        id: "schedule",
        title: "When to follow up on a photography quote",
        blocks: [
          {
            type: "table",
            caption: "Quote follow-up schedule",
            columns: ["Email", "When", "Goal"],
            rows: [
              ["Follow-up 1", "24 hours after the quote", "Confirm it arrived and answer questions"],
              ["Follow-up 2", "3 days after the quote", "Give a reason to decide: the date you're holding"],
              ["Follow-up 3", "7 days after the quote", "Make yes, not yet, and no equally easy"],
              ["Closing email", "Around the valid-until date", "Close the quote and release the date"],
            ],
            note: "Adjust the timing to the job. A listing that goes live next week needs faster follow-up than a project months away.",
          },
          {
            type: "p",
            text: "Stop as soon as the client replies, even if the answer is no. A clear no lets you offer the date to someone else.",
          },
        ],
      },
      {
        id: "first-follow-ups",
        title: "Follow-ups at 24 hours and 3 days",
        blocks: QUOTE_FOLLOW_UPS.slice(0, 2).flatMap((e) => emailGuideBlocks(e)),
      },
      {
        id: "last-follow-ups",
        title: "The 7-day follow-up and the closing email",
        blocks: [
          ...QUOTE_FOLLOW_UPS.slice(2).flatMap((e) => emailGuideBlocks(e)),
          {
            type: "p",
            text: "If the client approves, send the deposit request straight away. Our guide on [sending a payment link when a quote is approved](/blog/payment-link-when-quote-approved) covers that step. For invoices that are already overdue, use the [late payment email templates](/blog/late-payment-email-templates-photographers) instead.",
          },
        ],
      },
    ],
    inside: [
      { title: "Four follow-up emails", body: "At 24 hours, 3 days and 7 days after the quote, plus a closing email." },
      { title: "Subject lines included", body: "Short subject lines that name the project, so the client knows which quote you mean." },
      { title: "A follow-up schedule", body: "When to send each email and what it should achieve." },
      { title: "Editable Word file and PDF", body: "Save each email as a draft or template in your email app." },
    ],
    steps: [
      "Send your quote with a valid-until date on it.",
      "Put reminders in your calendar for 1, 3 and 7 days later, and for the valid-until date.",
      "When a reminder comes up and the client hasn't replied, send the matching email.",
      "Stop the sequence the moment the client answers.",
      "Send the closing email around the valid-until date and release the date you were holding.",
    ],
    tips: [
      { title: "Reply in the same thread", body: "Send follow-ups as replies to the original quote email, so the client sees the quote just below your message." },
      { title: "Give a real reason", body: "The date you're holding, or a change to the scope, is a better reason to write than just checking in." },
      { title: "Make no easy to say", body: "A client who can say no politely often tells you why, which helps your next quote." },
    ],
    faq: [
      { q: "How many times should I follow up on a photography quote?", a: "Three follow-ups and a closing email is a common plan. After that, stop and wait for the client to come back." },
      { q: "How soon should I follow up after sending a quote?", a: "About 24 hours later, to check the quote arrived. Then 3 days and 7 days after the quote if you still haven't heard back." },
      { q: "Should I offer a discount in a follow-up?", a: "Usually not. Offer to adjust the scope instead, such as removing an add-on, so your prices stay consistent." },
      { q: "What if the client says the price is too high?", a: "Thank them, then offer a smaller package or ask what budget they had in mind. If it still doesn't fit, let it go politely." },
      { q: "Should I follow up by phone instead?", a: "For a large job or a client you know well, a call at the 3-day mark can work better. Send an email afterward with the quote link." },
    ],
    productBridge: {
      title: "Let the first reminder send itself",
      body: "In ShootPortal, proposals show a valid-until date and the client approves or requests changes online. You can turn on one automatic follow-up reminder for a proposal that has waited 24 hours, 3 days or 7 days; it sends once and doesn't repeat, so the other emails here are still yours to send. The valid-until date is shown to the client but doesn't block a late approval, and an approval can create the deposit payment link.",
    },
  },

  "photography-proposal": {
    h1: "Photography proposal template for real estate and drone work",
    intro:
      "A photography proposal template lays out what you'll shoot, what the client receives and when, what it costs, and the terms, with a place to accept. This one is written for real estate and drone jobs and comes as a Word file and a PDF. The full sample text is below, so you can see each section filled in before you download.",
    guide: [
      {
        id: "what-to-include",
        title: "What to include in a photography proposal",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Project overview: the property or site, and what the client wants to achieve.",
              "Scope of work: the services you'll provide, and what isn't included.",
              "Deliverables: each item with quantity, format and delivery time.",
              "Timeline: from approval to final delivery, with a backup shoot date.",
              "Investment: a pricing table with subtotal, any discount, total, and the deposit.",
              "Terms summary: deposit, balance, rescheduling, weather, revisions and usage.",
              "Acceptance: a signature and date, and a valid-until date for the prices.",
            ],
          },
          {
            type: "p",
            text: "A proposal is longer than a quote. Use a [quote](/resources/drone-photography-quote-template) for a standard listing shoot, and a proposal when the job is larger, custom, or needs approval from more than one person.",
          },
        ],
      },
      {
        id: "sample-text",
        title: "Sample proposal text",
        blocks: [
          { type: "h3", text: "Project overview" },
          { type: "p", text: PROPOSAL.overview },
          { type: "h3", text: "Scope of work" },
          { type: "p", text: "[Business name] will provide the following services at [property address] on [shoot date]:" },
          { type: "list", items: PROPOSAL.scope.slice(0, 6).map((s) => `[${s}]`) },
          { type: "p", text: "Not included: [anything the client might assume, e.g. virtual staging, extra edits after delivery, or flights where the airspace doesn't allow them]." },
          {
            type: "table",
            caption: "Deliverables",
            columns: ["Deliverable", "Quantity", "Format", "Delivered"],
            rows: PROPOSAL.deliverables.map((r) => [...r]),
            note: "Bracketed values are examples. Use your own counts and turnaround.",
          },
          {
            type: "table",
            caption: "Timeline",
            columns: ["Step", "Date"],
            rows: PROPOSAL.timeline.map((r) => [...r]),
          },
        ],
      },
      {
        id: "pricing-table",
        title: "The pricing table",
        blocks: [
          {
            type: "p",
            text: "List each service on its own line, so the client can see what each part costs and you can remove an add-on without rewriting the proposal. The labels below are examples, and the prices are left for you to fill in.",
          },
          {
            type: "table",
            caption: "Investment (example labels)",
            columns: ["Service", "Qty", "Rate", "Amount"],
            rows: [...PROPOSAL.pricing.map((r) => [...r]), ["Total", "", "", "[Total]"], ["Deposit due on approval", "", "", "[Amount]"]],
            note: "Labels are examples, not recommended services or prices.",
          },
          {
            type: "p",
            text: "To work out the numbers, use the [drone photography pricing calculator](/tools/drone-photography-pricing-calculator) or the [real estate photography pricing calculator](/tools/real-estate-photography-pricing-calculator). The [photography quote builder](/tools/photography-quote-builder) turns them into a PDF quote.",
          },
        ],
      },
      {
        id: "terms-and-acceptance",
        title: "Terms summary and acceptance",
        blocks: [
          {
            type: "p",
            text: "Keep the terms short and point to your full agreement. A proposal summary isn't a contract on its own; see our [photography contract template guide](/blog/photography-contract-template) for what the full agreement covers.",
          },
          { type: "list", items: [...PROPOSAL.terms] },
          { type: "p", text: PROPOSAL.acceptance },
          { type: "p", text: "Client signature: __________ Name: __________ Date: __________" },
          {
            type: "p",
            text: "For drone work in the U.S., commercial flights are flown under the FAA's small drone rules in 14 CFR part 107 (see ecfr.gov and faa.gov). The proposal doesn't need to list those rules, but your weather and airspace terms should allow for them. This template is not legal advice; have a local attorney review your terms.",
          },
        ],
      },
    ],
    inside: [
      { title: "Project overview and scope", body: "The property, the client's goal, the services included, and what isn't included." },
      { title: "Deliverables and timeline tables", body: "Quantity, format and delivery time for each item, and the dates from approval to final files." },
      { title: "Pricing table", body: "Line items with example labels, subtotal, discount, total and deposit due on approval." },
      { title: "Terms summary and acceptance", body: "Deposit, balance, rescheduling, weather, revisions and usage, with signature and date lines." },
    ],
    steps: [
      "Download the Word file and add your logo and business details.",
      "Write the project overview in the client's words: what they're selling or showing, and by when.",
      "Tick the services in scope and fill in the deliverables and timeline tables.",
      "Replace the example labels in the pricing table with your services and prices.",
      "Edit the terms summary to match your full agreement, set a valid-until date, and send it as a PDF.",
    ],
    tips: [
      { title: "Say what isn't included", body: "One line on exclusions prevents most disputes about extra edits, staging or flights that can't happen." },
      { title: "Set a valid-until date", body: "A date on the prices gives the client a reason to decide and protects you if your costs change." },
      { title: "Follow up on a schedule", body: "Send the proposal, then follow up at 24 hours, 3 days and 7 days. The [quote follow-up emails](/resources/photography-quote-follow-up-email) are written for that." },
    ],
    faq: [
      { q: "What's the difference between a photography proposal and a quote?", a: "A quote lists services and prices. A proposal adds the client's goal, the scope, deliverables, a timeline and a terms summary, which suits larger or custom jobs." },
      { q: "Is a signed proposal the same as a contract?", a: "Not necessarily. A proposal summarizes the terms; many photographers also have the client sign a full agreement. This template is not legal advice, so have a local attorney review your terms." },
      { q: "Should I include prices in the proposal?", a: "Yes. A pricing table with a line per service lets the client see what each part costs and approve without another round of emails." },
      { q: "Can I use it for drone-only jobs?", a: "Yes. Tick only the aerial services, and keep the weather and airspace term so the client knows flights depend on conditions." },
      { q: "Does it work in Google Docs?", a: "Yes. Upload the .docx to Google Drive and open it with Google Docs." },
    ],
    productBridge: {
      title: "Send proposals clients approve online",
      body: "In ShootPortal, proposals are built from your service catalog, with versions, line-item discounts, a valid-until date and a PDF, and the client approves or requests changes in your branded portal. Approval can create the deposit payment link automatically. Proposals are approved with a click, not signed, and there are no contract templates: to get a signature, upload your own agreement as a PDF to the project's Files and the client e-signs it from a login-free link.",
    },
  },
};
