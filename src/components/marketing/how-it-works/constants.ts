export const HOW_IT_WORKS_STAGES = [
  {
    key: "request",
    title: "Request",
    lead: "Client sends the project details.",
    body: "New work comes into ShootPortal with the client and project information already connected.",
    panelTitle: "New request",
    panelHint: "The request form on your website: address, services and a preferred date",
  },
  {
    key: "estimate",
    title: "Estimate",
    lead: "Send pricing without starting another email thread.",
    body: "Create and send the estimate from the project so pricing, approval, and client details stay together.",
    panelTitle: "Estimate sent",
    panelHint: "5205 Shoreline Boulevard · Luxury Listing Package · $895",
  },
  {
    key: "approval",
    title: "Approval",
    lead: "Know when the client is ready to move forward.",
    body: "Once they approve, the job moves forward without you having to chase down a yes.",
    panelTitle: "Approved",
    panelHint: "The client's proposal, with Approve and Request changes",
  },
  {
    key: "schedule",
    title: "Schedule",
    lead: "Put the shoot on the calendar.",
    body: "The client books an open time or picks from times you offer. The shoot is added to your Google or Outlook calendar and stays on the project.",
    panelTitle: "Scheduled",
    panelHint: "Instant Booking: the client picks an open time",
  },
  {
    key: "shoot",
    title: "Shoot",
    lead: "Do the part you actually get paid for.",
    body: "Open the project and see the address, client, services, notes, and everything else you need.",
    panelTitle: "Shoot complete",
    panelHint: "919 Coastal Highway, Lot 4 · shoot scheduled Sat, Nov 21",
  },
  {
    key: "review",
    title: "Review",
    lead: "Keep feedback attached to the work.",
    body: "Clients approve each photo or video, or ask for changes on that file, instead of a messy chain of texts and emails.",
    panelTitle: "In review",
    panelHint: "85 Dune Crest Way · the client approves each photo",
  },
  {
    key: "pay",
    title: "Pay",
    lead: "Send the invoice and collect payment.",
    body: "Clients pay by card, wallet or bank from the portal, straight to your Stripe. Files can stay locked until the job is delivered.",
    panelTitle: "Paid",
    panelHint: "85 Dune Crest Way · Pay Now, $225",
  },
  {
    key: "deliver",
    title: "Deliver",
    lead: "Finish the job professionally.",
    body: "Deliver the final media through the client portal instead of sending another random download link.",
    panelTitle: "Delivered",
    panelHint: "27 Harbor Light Lane · Download All, 10 files",
  },
] as const;

export const HERO_PROJECT_STAGES = [
  "New Request",
  "Estimate Sent",
  "Approved",
  "Scheduled",
  "Shoot Complete",
  "Review",
  "Paid",
  "Delivered",
] as const;

export const BEFORE_TOOLS = [
  "Text messages",
  "Email threads",
  "Calendar apps",
  "Dropbox or Drive",
  "Separate invoices",
  "Payment links",
  "Notes and spreadsheets",
] as const;

export const AFTER_ITEMS = [
  "One client",
  "One project",
  "One schedule",
  "One conversation",
  "One media delivery",
  "One invoice",
  "One payment record",
] as const;

/** Concrete before/after pairs. Each "after" is a shipped feature (src/lib/product-facts.ts). */
export const OUTCOME_CARDS = [
  {
    before: "Lockbox codes and access notes lost in a text thread",
    after: "Notes from the request on the project, and every message in one thread per client",
  },
  {
    before: "Chasing clients for payment after delivery",
    after: "Downloads can stay locked until full payment delivers the job, and receipts go out automatically",
  },
  {
    before: "\u201cWhich folder was that listing in?\u201d",
    after: "One project page per job, with the photos, video and invoice together",
  },
] as const;
