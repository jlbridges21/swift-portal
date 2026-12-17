import type { BlogSlug } from "@/lib/blog/slugs";

/**
 * Data for the /compare pages ("ShootPortal vs X"). One entry per competitor drives the page,
 * its metadata, the sitemap, /llms.txt and the Compare menu.
 *
 * Rules:
 * - ShootPortal facts come from docs/marketing/MARKETING-SITE-AUDIT-2026-12.md §2 and
 *   src/lib/product-facts.ts. The ShootPortal price is never written here: "{price}" is replaced
 *   with the live plan price at render time.
 * - Competitor facts come only from the vendor's own pages listed in `sources`, checked on
 *   `checkedAt`. If a vendor doesn't say, we write "Not stated" or leave it out. Never guess.
 * - Be fair. No ratings, customer counts, testimonials or claims about quality we can't source.
 * - Re-check every competitor (and update `checkedAt`) before changing any of its facts.
 */

export type CompareSource = { label: string; url: string };

export type CompareRow = {
  feature: string;
  /** ShootPortal's answer. "{price}" is replaced with the live plan price. */
  shootportal: string;
  them: string;
};

export type ComparePoint = { title: string; body: string };

export type CompareFaq = { q: string; a: string };

export type Competitor = {
  slug:
    | "aryeo"
    | "hdphotohub"
    | "honeybook"
    | "dubsado"
    | "tonomo"
    | "spiro"
    | "pixieset"
    | "shootproof"
    | "pic-time"
    | "studio-ninja"
    | "sprout-studio"
    | "17hats"
    | "iris-works"
    | "vsco-workspace"
    | "frame-io"
    | "fotello"
    | "boxbrownie";
  name: string;
  /**
   * "alongside" marks a tool in a different category (for example an editing service) that photographers use
   * with ShootPortal rather than instead of it. The page says "ShootPortal and X", not "vs", and drops the
   * "Switching from X?" band.
   */
  relation?: "alongside";
  /** Short kind label for the index card. */
  kind: string;
  /** Page <title> before " | ShootPortal" (keep the total at 60 characters or less). */
  title: string;
  /** Meta description, 155 characters or less. */
  description: string;
  /** Short label for the Compare menu. */
  menuDescription: string;
  /** ISO date the competitor facts below were checked on the vendor's own site. */
  checkedAt: string;
  sources: readonly CompareSource[];
  /** One or two sentences: what the product is, in its own terms. */
  summary: string;
  chooseThem: readonly string[];
  chooseUs: readonly string[];
  rows: readonly CompareRow[];
  theyWin: readonly ComparePoint[];
  weWin: readonly ComparePoint[];
  /** ShootPortal limits that matter most against this competitor. */
  limits: readonly string[];
  /** Extra switching notes specific to this competitor (the shared steps are on every page). */
  switchingNote: string;
  faqs: readonly CompareFaq[];
  blog: readonly BlogSlug[];
};

/** Rows every page shares for ShootPortal's side; competitor columns are filled per entry. */
const SP = {
  price: "{price}, one plan with every feature",
  trial: "Free trial, no credit card",
  website: "Yes: six designs, own domain, up to 30 redirects",
  cityPages: "Yes: up to 1,000 service area pages",
  booking: "Book a Shoot form with an instant estimate; Instant Booking of open times or up to 3 offered times",
  travel: "By driving distance: per mile with free miles, or tiers",
  payments: "Stripe, paid to your own account; ShootPortal takes 0%",
  delivery: "Branded portal; full-size, MLS (2048px) and ZIP downloads; downloads can stay locked until delivery or full payment",
  videoReview: "Yes: time-stamped comments with an optional point on the frame, numbered versions, client approval",
  editor: "Yes: edits RAW previews, HDR merge of 2 to 9 shots, copy and paste adjustments across a batch",
  propertySites: "Yes: six designs; include them or sell them to agents",
  team: "Staff accounts are not limited; 31 permissions",
  assign: "Automatic to the best-fit photographer (drive, workload, services), or by hand",
  contracts: "E-signs your own PDF contracts; no contract templates",
  showcase: "No",
} as const;

export const COMPETITORS: readonly Competitor[] = [
  {
    slug: "aryeo",
    name: "Aryeo",
    kind: "Real estate media delivery and ordering",
    title: "ShootPortal vs Aryeo: Features and Pricing",
    description:
      "ShootPortal vs Aryeo for real estate photographers: pricing, listing caps, booking, delivery, property websites and Zillow Showcase, checked on Aryeo.",
    menuDescription: "Listing caps, Showcase, websites.",
    checkedAt: "2026-12-03",
    sources: [
      { label: "Aryeo pricing", url: "https://www.aryeo.com/pricing" },
      { label: "Aryeo orders", url: "https://www.aryeo.com/products/orders" },
    ],
    summary:
      "Aryeo is a real estate media platform with a free Lite plan for delivery and paid Pro tiers for scheduling, invoicing and marketing. It connects to Zillow, including delivery for Zillow Showcase listings.",
    chooseThem: [
      "Your agents need media delivered for Zillow Showcase listings.",
      "You only need free delivery pages and an agent login (Aryeo Lite).",
      "You want promo codes and automatic sales tax at checkout.",
    ],
    chooseUs: [
      "You want your own business website, city pages and booking in the same tool.",
      "You deliver more than your Aryeo tier allows, or you want a larger team without changing tiers.",
      "You shoot video and want clients to leave time-stamped comments instead of notes by email.",
      "You want to sell property websites and social kits to agents at your own price.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Lite free. Pro $49, $99 or $179 a month. Enterprise custom." },
      { feature: "Listing limits", shootportal: "None", them: "Pro: 100, 250 or 500 listings a year by tier" },
      { feature: "Team members", shootportal: SP.team, them: "Pro: 1, 3 or 5 by tier" },
      { feature: "Trial", shootportal: SP.trial, them: "Lite is free forever. Pro is sold through a demo." },
      { feature: "Business website and city pages", shootportal: SP.website, them: "Not stated" },
      { feature: "Ordering and booking", shootportal: SP.booking, them: "Online order forms with a product catalog; advanced scheduling on Pro" },
      { feature: "Payments", shootportal: SP.payments, them: "Upfront, deposit or invoice on delivery; promo codes; automatic sales tax" },
      { feature: "Delivery", shootportal: SP.delivery, them: "Branded delivery pages, content dashboard, agent login portal" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Photo editor", shootportal: SP.editor, them: "Not stated" },
      { feature: "Property websites and marketing", shootportal: SP.propertySites, them: "Marketing center on Pro" },
      { feature: "Zillow Showcase delivery", shootportal: SP.showcase, them: "Yes" },
      { feature: "Mobile app", shootportal: "Installable web app under your business name", them: "Aryeo Go app on Pro; branded app add-on $179 a month" },
    ],
    theyWin: [
      { title: "Zillow Showcase", body: "Aryeo delivers media for Zillow Showcase listings. ShootPortal doesn't. If your agents ask for Showcase, that alone may decide it." },
      { title: "A free plan", body: "Aryeo Lite costs nothing and covers delivery pages and an agent login. ShootPortal has a free trial, not a free plan." },
      { title: "Checkout extras", body: "Aryeo lists promo codes and automatic sales tax by location on its order forms. ShootPortal has no promo codes at checkout." },
      { title: "Zillow integrations", body: "Aryeo lists Zillow 3D Home, Virtual Staging AI and other Zillow features on Pro. ShootPortal has no Zillow integration." },
    ],
    weWin: [
      { title: "No listing caps", body: "One flat plan for any number of listings and staff. Aryeo Pro tiers cap annual listings and team members." },
      { title: "Your website and local pages", body: "ShootPortal builds your business website and a page for each town you serve, with Book a Shoot on every page." },
      { title: "Video review", body: "Clients leave time-stamped comments, optionally pinned to a spot on the frame, and you post numbered versions until they approve." },
      { title: "Marketing you can sell", body: "Each listing gets a property website and social kit. Include them, or sell them to the agent and get paid to your own Stripe." },
    ],
    limits: [
      "No Zillow Showcase delivery and no syndication to the MLS or Zillow.",
      "No contract templates (it e-signs PDFs you upload).",
      "No promo codes at checkout.",
      "Payments run through Stripe only.",
    ],
    switchingNote:
      "Keep Aryeo running for any listings already delivered there, and send new orders to your ShootPortal Book a Shoot page.",
    faqs: [
      {
        q: "Is ShootPortal cheaper than Aryeo?",
        a: "Aryeo Lite is free if you only need delivery pages. Every Aryeo Pro tier costs more than ShootPortal: Pro starts at $49 a month for 100 listings a year, and ShootPortal is {price}, with no listing cap.",
      },
      {
        q: "Does ShootPortal deliver to Zillow Showcase?",
        a: "No. Aryeo delivers media for Zillow Showcase listings and ShootPortal does not. ShootPortal delivers full-size and MLS-size files and builds its own property websites, with an unbranded mode for the MLS.",
      },
      {
        q: "Can agents order and pay in ShootPortal like they do in Aryeo?",
        a: "Yes. Agents use the Book a Shoot form on your website, see an instant estimate, and can pick an open time with Instant Booking. They pay by card from a link with no login, and downloads can unlock when the balance is paid.",
      },
      {
        q: "Can I keep my old website address when I switch?",
        a: "Yes. Connect your own domain to your ShootPortal website and add up to 30 redirects from old page addresses.",
      },
    ],
    blog: ["shootportal-vs-aryeo-vs-hdphotohub", "best-aryeo-alternatives", "best-real-estate-photography-software"],
  },
  {
    slug: "hdphotohub",
    name: "HDPhotoHub",
    kind: "Pay-per-delivery listing platform",
    title: "ShootPortal vs HDPhotoHub: Features & Pricing",
    description:
      "ShootPortal vs HDPhotoHub: flat monthly price vs $5 to $10 per delivery, plus booking, payments, property sites and video review, side by side.",
    menuDescription: "Flat price vs per delivery.",
    checkedAt: "2026-12-03",
    sources: [
      { label: "HDPhotoHub pricing", url: "https://hdphotohub.com/learn-paygpricing" },
      { label: "HDPhotoHub home page", url: "https://hdphotohub.com" },
    ],
    summary:
      "HDPhotoHub is a real estate media platform with no subscription. You pay per delivery, and the Full Delivery tier adds a marketing kit with property sites, flyers and social graphics.",
    chooseThem: [
      "You deliver a small or uneven number of listings and want to pay only when you deliver.",
      "You want Square as well as Stripe, or tips and promo codes at checkout.",
      "You want a white-label mobile app for your clients.",
    ],
    chooseUs: [
      "You deliver steady volume and want one flat price that doesn't grow with each listing.",
      "You want a business website and city pages in the same tool.",
      "You want to charge agents for property websites instead of paying per delivery for them.",
      "You shoot video and run revision rounds with clients.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "$5 per Basic Delivery, $10 per Full Delivery (USD). No subscription." },
      { feature: "Team members", shootportal: SP.team, them: "Unlimited, no extra cost" },
      { feature: "Trial", shootportal: SP.trial, them: "Free account; trial terms not stated" },
      { feature: "Business website and city pages", shootportal: SP.website, them: "Not stated" },
      { feature: "Ordering and booking", shootportal: SP.booking, them: "Shopping cart with add-on suggestions; scheduling that weighs drive time, duration and traffic" },
      { feature: "Payments", shootportal: SP.payments, them: "Stripe or Square; deposits, sales tax, tips, promo codes" },
      { feature: "Delivery", shootportal: SP.delivery, them: "White-label, login-free delivery page; MLS resizing; Pay to Download" },
      { feature: "3D tours", shootportal: "Matterport, Kuula, CloudPano and 3D model embeds", them: "Matterport, iGUIDE, Zillow 3D or any embed link" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Photo editor", shootportal: SP.editor, them: "Not stated" },
      { feature: "Property websites and marketing", shootportal: SP.propertySites, them: "Full Delivery: property sites, flyers, social graphics, reels, weekly traffic report" },
      { feature: "Mobile app", shootportal: "Installable web app under your business name", them: "White-label app (fee not stated on the pages we checked)" },
    ],
    theyWin: [
      { title: "No monthly bill", body: "If you deliver only a few listings a month, $5 or $10 per delivery can cost less than any subscription." },
      { title: "More checkout options", body: "HDPhotoHub supports Stripe or Square, tips and promo codes. ShootPortal uses Stripe only and has no tips or promo codes." },
      { title: "Video reels in the kit", body: "Full Delivery includes automatic video reels and teaser videos. ShootPortal's social kit has posts, Stories, a carousel and a flyer, not video reels." },
      { title: "A white-label app", body: "HDPhotoHub offers a white-label mobile app. ShootPortal's portal installs to the Home Screen as a web app instead." },
    ],
    weWin: [
      { title: "A price that stays flat", body: "{price} for any number of deliveries. At $10 per Full Delivery, the cost keeps growing with every listing you deliver." },
      { title: "Marketing that pays you", body: "Set each property website and social kit to Included or Paid. Agents buy it at your price, paid to your Stripe." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, built during setup." },
      { title: "Video review and editing", body: "Time-stamped comments and numbered versions for video, and a browser photo editor with RAW previews and HDR merge." },
    ],
    limits: [
      "Payments run through Stripe only. No Square, tips or promo codes.",
      "No video reels in the social kit.",
      "No contract templates (it e-signs PDFs you upload).",
      "No Zillow Showcase delivery and no syndication to the MLS or Zillow.",
    ],
    switchingNote:
      "Since HDPhotoHub has no subscription, you can run both while you move. Deliver new listings in ShootPortal and leave old ones where they are.",
    faqs: [
      {
        q: "When is ShootPortal cheaper than HDPhotoHub?",
        a: "HDPhotoHub charges $5 per Basic Delivery or $10 per Full Delivery. ShootPortal is {price} for any number of deliveries. Divide the ShootPortal price by $10 to find how many Full Deliveries a month it takes to break even.",
      },
      {
        q: "Does ShootPortal have a marketing kit like HDPhotoHub?",
        a: "Yes. Each delivered listing can get a property website in one of six designs, five social posts, three Stories, a carousel and a print flyer with a QR code. You can include it or sell it to the agent.",
      },
      {
        q: "Can I use Square with ShootPortal?",
        a: "No. ShootPortal takes payments through Stripe, paid to your own Stripe account. You can import past Square payments from a CSV so your revenue history stays complete.",
      },
      {
        q: "Do I pay more for team members?",
        a: "No. HDPhotoHub doesn't charge for them either. ShootPortal staff accounts are not limited, with 31 permissions and 4 presets.",
      },
    ],
    blog: ["shootportal-vs-aryeo-vs-hdphotohub", "best-hdphotohub-alternatives", "best-real-estate-photography-delivery-software"],
  },
  {
    slug: "honeybook",
    name: "HoneyBook",
    kind: "CRM for creative businesses",
    title: "ShootPortal vs HoneyBook: Features and Pricing",
    description:
      "ShootPortal vs HoneyBook for real estate and drone photographers: contracts, booking, delivery, payments and pricing, compared on their official pages.",
    menuDescription: "CRM vs shoot-to-delivery.",
    checkedAt: "2026-12-16",
    sources: [
      { label: "HoneyBook pricing", url: "https://www.honeybook.com/pricing" },
      { label: "HoneyBook galleries launch", url: "https://www.honeybook.com/blog/the-new-honeybook-for-photographers-is-here" },
    ],
    summary:
      "HoneyBook is a client management tool for creative and service businesses, with proposals, contracts, invoices, payments, a scheduler and automations. Since July 2026 it also has its own client photo galleries.",
    chooseThem: [
      "You need contracts signed before every job, like weddings or portraits.",
      "Your work is sessions and events, not listings and aerial jobs.",
      "You want QuickBooks Online sync for invoices.",
    ],
    chooseUs: [
      "You shoot real estate, drone or commercial jobs and deliver photos and video yourself.",
      "You want your website, booking, MLS-ready delivery and payments on one project, with travel priced from real driving distance.",
      "You want to sell property websites and social kits to agents.",
      "You want a full team without moving to a higher plan.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Starter $29, Essentials $49, Premium $109 a month, billed annually. See their site for monthly billing." },
      { feature: "Trial", shootportal: SP.trial, them: "30 days, no credit card" },
      { feature: "Team members", shootportal: SP.team, them: "Up to 2 on Essentials; unlimited on Premium" },
      { feature: "Contracts", shootportal: SP.contracts, them: "Proposals and contracts on every plan" },
      { feature: "Business website and city pages", shootportal: SP.website, them: "Not stated; lead forms (2, 10 or unlimited by plan)" },
      { feature: "Booking", shootportal: SP.booking, them: "Calendar on Starter; scheduler from Essentials" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Not stated" },
      { feature: "Payments", shootportal: SP.payments, them: "Invoices and payments through HoneyBook, with its own processing fees" },
      { feature: "Photo and video delivery", shootportal: SP.delivery, them: "Native photo galleries since July 2026 (unlimited storage on Essentials and up)" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Property websites", shootportal: SP.propertySites, them: "Not stated" },
      { feature: "Accounting", shootportal: "Past payment CSV import; Team pay CSV for QuickBooks and Gusto", them: "QuickBooks Online from Essentials" },
    ],
    theyWin: [
      { title: "Contract templates", body: "HoneyBook includes contract templates on every plan. ShootPortal e-signs a PDF you upload, but you write the contract yourself, so HoneyBook is easier if you build contracts often." },
      { title: "Built for sessions and events", body: "Proposals, contracts, lead forms and SMS reminders suit wedding, portrait and event work." },
      { title: "Accounting sync", body: "QuickBooks Online integration from Essentials. ShootPortal doesn't sync invoices to accounting software." },
      { title: "Several businesses", body: "Premium supports multiple companies on one account." },
    ],
    weWin: [
      { title: "Delivery is built in", body: "Upload photos, video, tours and 3D embeds to the project. Clients download full-size or MLS files, and downloads can unlock when the balance is paid." },
      { title: "Made for listings and aerial jobs", body: "Travel fees by driving distance, Instant Booking with drive time between shoots, and MLS-size downloads." },
      { title: "Your website and local pages", body: "A business website and a page for each town you serve, with Book a Shoot on every page." },
      { title: "One price for the whole team", body: "{price}, and staff accounts are not limited." },
    ],
    limits: [
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires.",
      "No print sales or online store.",
      "Not full accounting. Keep QuickBooks or Xero for your books.",
    ],
    switchingNote:
      "Export your HoneyBook contracts as PDFs. In ShootPortal you upload one to the project and the client e-signs it from a link; everything from request to delivery moves over too.",
    faqs: [
      {
        q: "Does ShootPortal have contracts like HoneyBook?",
        a: "Partly. ShootPortal e-signs PDFs: upload your contract to the project, place the fields, and the client signs from a login-free link, with a signature certificate saved to Files. It has no contract templates or builder, which HoneyBook does.",
      },
      {
        q: "Is HoneyBook good for real estate photography?",
        a: "It handles clients, invoices and payments, but it doesn't deliver photo galleries itself and doesn't state MLS sizing or travel fees. ShootPortal covers booking, delivery and payments for listing work in one project.",
      },
      {
        q: "How do the prices compare?",
        a: "HoneyBook Starter is $29 a month billed annually, and the scheduler, automations and team members start on Essentials at $49 a month billed annually. ShootPortal is {price} with every feature and staff accounts that are not limited.",
      },
      {
        q: "Can I bring my payment history from HoneyBook?",
        a: "You can import past payments from a spreadsheet CSV into ShootPortal's revenue history. Export your payments from HoneyBook or your payment processor first.",
      },
    ],
    blog: ["best-photography-crm-software", "best-photography-invoicing-software", "photography-workflow-automation"],
  },
  {
    slug: "dubsado",
    name: "Dubsado",
    kind: "Customizable client management",
    title: "ShootPortal vs Dubsado: Features and Pricing",
    description:
      "ShootPortal vs Dubsado for photographers: contracts and forms vs booking, delivery and property websites, with prices checked on their official pages.",
    menuDescription: "Forms and workflows vs delivery.",
    checkedAt: "2026-12-03",
    sources: [
      { label: "Dubsado pricing", url: "https://www.dubsado.com/pricing" },
      { label: "Dubsado home page", url: "https://www.dubsado.com" },
    ],
    summary:
      "Dubsado is a client management tool built around forms, contracts, invoices and automated workflows. It has a client portal and scheduler, and doesn't mention photo galleries or file delivery.",
    chooseThem: [
      "You want contracts with e-signatures and questionnaires in your process.",
      "You like designing every form and automated step yourself.",
      "You run more than one brand from one account.",
    ],
    chooseUs: [
      "You deliver photos and video to clients and want that on the same project as payment.",
      "You shoot listings or aerial jobs and need travel fees and MLS-size downloads.",
      "You want a business website and city pages without a separate builder.",
      "You'd rather start from a ready workflow than build one.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Starter $335 a year, Premier $525 a year" },
      { feature: "Trial", shootportal: SP.trial, them: "21 days of Premier, no credit card" },
      { feature: "Team members", shootportal: SP.team, them: "3 extra users free, then paid tiers from $25 a month" },
      { feature: "Contracts", shootportal: SP.contracts, them: "Contracts with e-signatures" },
      { feature: "Forms and questionnaires", shootportal: "Book a Shoot request form only", them: "Questionnaires and forms; lead forms (1 on Starter, unlimited on Premier)" },
      { feature: "Business website and city pages", shootportal: SP.website, them: "Not stated" },
      { feature: "Booking", shootportal: SP.booking, them: "Scheduler on Premier; Starter connects a calendar only" },
      { feature: "Automations", shootportal: "Built in: client emails, reminders, payment link on approval, receipts", them: "Automated workflows on Premier" },
      { feature: "Payments", shootportal: SP.payments, them: "Invoices and payment plans; Tap to Pay in person" },
      { feature: "Photo and video delivery", shootportal: SP.delivery, them: "Not stated" },
      { feature: "Property websites", shootportal: SP.propertySites, them: "Not stated" },
      { feature: "Integrations", shootportal: "Google Calendar, Outlook, Stripe", them: "Zapier and bookkeeping integration on Premier" },
    ],
    theyWin: [
      { title: "Contracts and questionnaires", body: "Dubsado has contract templates with e-signatures and questionnaires. ShootPortal e-signs PDFs you upload, but has no contract templates or questionnaires." },
      { title: "Deep customization", body: "You can design your own forms and workflows step by step. ShootPortal's automations are on/off settings, not a workflow builder." },
      { title: "Multiple brands", body: "Dubsado sells extra brands for $10 a month each. ShootPortal is one business per account." },
      { title: "Zapier", body: "Premier includes a Zapier integration. ShootPortal has no Zapier integration." },
    ],
    weWin: [
      { title: "Delivery and payment together", body: "Photos, video, tours and 3D embeds live on the project, and downloads can unlock when the client pays in full." },
      { title: "Made for shoot work", body: "Instant estimates, travel fees by driving distance, drive time between shoots, and MLS-size downloads." },
      { title: "Ready on day one", body: "Setup builds your website, services and booking form. You don't have to design a workflow before your first job." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve." },
    ],
    limits: [
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires.",
      "No custom workflow builder or Zapier integration.",
      "One business per account.",
    ],
    switchingNote:
      "Write down which Dubsado workflow steps you use. Most map to ShootPortal's automation settings. Contracts move over as PDFs you send for e-signature; questionnaires need another tool.",
    faqs: [
      {
        q: "Does ShootPortal have contracts and questionnaires like Dubsado?",
        a: "Partly. ShootPortal has online estimate approval, a Book a Shoot request form and e-signing for PDFs you upload, but no contract templates or questionnaires.",
      },
      {
        q: "Can Dubsado deliver photos?",
        a: "Dubsado's own pages don't mention photo galleries or file delivery. ShootPortal delivers photos, video, tours and 3D embeds on the project, with full-size, MLS and ZIP downloads.",
      },
      {
        q: "How do the prices compare?",
        a: "Dubsado Starter is $335 a year and Premier is $525 a year. Workflows and the scheduler are on Premier. ShootPortal is {price} with every feature.",
      },
      {
        q: "Do I have to build my own workflow in ShootPortal?",
        a: "No. Client emails, reminders, the payment link on approval and receipts are built in. You turn each one on or off.",
      },
    ],
    blog: ["best-photography-crm-software", "best-photography-client-portals", "photography-workflow-automation"],
  },
  {
    slug: "tonomo",
    name: "Tonomo",
    kind: "Booking and dispatch for media teams",
    title: "ShootPortal vs Tonomo: Features and Pricing",
    description:
      "ShootPortal vs Tonomo for real estate media teams: pricing, listing caps, auto-assignment, booking, payments and listing websites, side by side.",
    menuDescription: "Team dispatch vs all-in-one.",
    checkedAt: "2026-12-03",
    sources: [{ label: "Tonomo pricing", url: "https://www.tonomo.io/pricing" }],
    summary:
      "Tonomo is an operations platform for real estate media businesses. It auto-assigns shoots by time and skills, calculates drive time and travel fees, and includes listing websites, with every feature on both plans.",
    chooseThem: [
      "You want two-way Google Calendar sync.",
      "You want Square as well as Stripe, or QuickBooks and Xero invoice sync.",
      "You want a personalized setup with a product specialist.",
    ],
    chooseUs: [
      "You're a solo shooter or small team and want a lower monthly price with no listing cap.",
      "You want a free trial instead of a demo.",
      "You want your business website, city pages and video review in the same tool.",
      "You want to sell property websites and social kits to agents.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "$140 a month or $250 a month, month to month" },
      { feature: "Listing limits", shootportal: "None", them: "200 or 425 listings a year by plan" },
      { feature: "Photographers", shootportal: SP.team, them: "1 on the $140 plan; unlimited on the $250 plan" },
      { feature: "Trial", shootportal: SP.trial, them: "No free trial listed; free 30-minute demo" },
      { feature: "Branding", shootportal: "Your logo, colors and domains; optional \"Powered by\" credit", them: "\"Powered by Tonomo\" footer on $140; fully white-label on $250" },
      { feature: "Business website and city pages", shootportal: SP.website, them: "Not stated" },
      { feature: "Scheduling", shootportal: SP.booking, them: "Drive time; two-way Google Calendar sync" },
      { feature: "Team assignment", shootportal: SP.assign, them: "Automatic, by time and skills" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Calculated" },
      { feature: "Payments", shootportal: SP.payments, them: "Stripe and Square; pay to unlock files" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Property websites", shootportal: SP.propertySites, them: "Branded and unbranded listing websites" },
      { feature: "Accounting", shootportal: "Past payment CSV import; Team pay CSV for QuickBooks and Gusto", them: "QuickBooks and Xero invoice sync" },
    ],
    theyWin: [
      { title: "Two-way Google Calendar sync", body: "Tonomo lists two-way Google Calendar sync. ShootPortal writes shoots to Google and shows your Google events, but editing an event in Google doesn't move the shoot." },
      { title: "Accounting sync", body: "Tonomo syncs invoices to QuickBooks and Xero. ShootPortal doesn't sync invoices to accounting software." },
      { title: "Square support", body: "Tonomo takes Stripe and Square. ShootPortal takes Stripe only." },
      { title: "Hands-on setup", body: "Both Tonomo plans include personalized setup and support. ShootPortal is self-serve, with 21 Academy video lessons." },
    ],
    weWin: [
      { title: "Lower price, no caps", body: "{price}, with no listing limit and staff accounts that are not limited." },
      { title: "Try it first", body: "Start a free trial without a credit card or a sales call." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, built during setup." },
      { title: "Video review and editing", body: "Time-stamped comments and numbered versions for video, and a browser photo editor with RAW previews and HDR merge." },
    ],
    limits: [
      "Payments run through Stripe only.",
      "No accounting sync. Keep QuickBooks or Xero for your books.",
      "No Zillow Showcase delivery and no syndication to the MLS or Zillow.",
    ],
    switchingNote:
      "Set up each photographer's profile and availability in ShootPortal first, so Instant Booking offers times that fit your whole team.",
    faqs: [
      {
        q: "Is ShootPortal cheaper than Tonomo?",
        a: "Tonomo is $140 a month for 200 listings a year and one photographer, or $250 a month for 425 listings and unlimited photographers. ShootPortal is {price} with no listing limit.",
      },
      {
        q: "Do both assign shoots to photographers automatically?",
        a: "Yes. Tonomo assigns by time and skills. In ShootPortal, when a client books an open time, the shoot goes to the best-fit photographer by drive distance, workload and the services they're set up for. You can also assign by hand.",
      },
      {
        q: "Do both have listing websites?",
        a: "Yes. Tonomo includes branded and unbranded listing websites. ShootPortal builds a property website in one of six designs for each delivered listing, with an unbranded mode, and you can sell it to the agent.",
      },
      {
        q: "Can I try either one before paying?",
        a: "Tonomo offers a free demo; no free trial is listed on its pricing page. ShootPortal has a free trial with no credit card.",
      },
    ],
    blog: ["best-real-estate-photography-booking-software", "best-aryeo-alternatives", "best-real-estate-photography-software"],
  },
  {
    slug: "spiro",
    name: "Spiro",
    kind: "Per-listing real estate media platform",
    title: "ShootPortal vs Spiro: Features and Pricing",
    description:
      "ShootPortal vs Spiro (spiro.media): flat monthly price vs $5 per listing, plus ordering, assignment, property websites and delivery, side by side.",
    menuDescription: "Flat price vs $5 per listing.",
    checkedAt: "2026-12-03",
    sources: [
      { label: "Spiro home page", url: "https://www.spiro.media" },
      { label: "Titus help center (pay at close with Spiro)", url: "https://knowledge.gotitus.com/email-your-agent-network-spiro" },
    ],
    summary:
      "Spiro (spiro.media) is a real estate media platform priced at $5 per listing with no subscription. It covers ordering, scheduling, photographer assignment, a CRM, property websites and marketing kits. It isn't related to Spiro.ai, a sales CRM.",
    chooseThem: [
      "You want to pay per listing instead of a monthly plan.",
      "You want marketing kits included in the per-listing price.",
      "Your agents want to pay at closing through Titus.",
    ],
    chooseUs: [
      "You deliver steady volume and want a price that doesn't grow with each listing.",
      "You want your business website and city pages in the same tool.",
      "You shoot video and want clients to leave time-stamped comments on it.",
      "You want to sell property websites and social kits to agents at your own price.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "$5 per listing. No subscription." },
      { feature: "Trial", shootportal: SP.trial, them: "\"Get started, it's free\"; terms not stated" },
      { feature: "Business website and city pages", shootportal: SP.website, them: "Not stated" },
      { feature: "Ordering", shootportal: SP.booking, them: "Custom order pages; browser-based mobile ordering" },
      { feature: "Team assignment", shootportal: SP.assign, them: "Automated scheduling; assignment by photographer skill and service area" },
      { feature: "Payments", shootportal: SP.payments, them: "Flexible invoicing; pay at close through a Titus integration" },
      { feature: "Client CRM", shootportal: "Yes: clients, projects, balances and activity", them: "Yes" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Photo editor", shootportal: SP.editor, them: "Not stated" },
      { feature: "Property websites and marketing", shootportal: SP.propertySites, them: "Property websites and marketing kits" },
      { feature: "Photographer access", shootportal: SP.team, them: "Photographer portal" },
    ],
    theyWin: [
      { title: "Pay per listing", body: "At $5 per listing with no subscription, Spiro costs less than a monthly plan when your volume is low." },
      { title: "Marketing kits in the per-listing price", body: "Spiro lists property websites and marketing kits as part of its $5 per listing. There's no separate tier to buy." },
      { title: "Pay at close", body: "Agents can pay at closing through Spiro's Titus integration. ShootPortal takes payment by card or ACH through Stripe." },
    ],
    weWin: [
      { title: "A price that stays flat", body: "{price} for any number of listings, so the cost per job falls as you grow." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, with Book a Shoot on every page." },
      { title: "Video review and editing", body: "Time-stamped comments and numbered versions for video, and a browser photo editor with RAW previews and HDR merge." },
      { title: "Marketing that pays you", body: "Set each property website and social kit to Included or Paid, and agents buy it at your price." },
    ],
    limits: [
      "No pay at close.",
      "No contract templates (it e-signs PDFs you upload).",
      "No Zillow Showcase delivery and no syndication to the MLS or Zillow.",
    ],
    switchingNote:
      "Spiro has no subscription, so you can deliver new listings in ShootPortal while older ones stay on Spiro.",
    faqs: [
      {
        q: "When is ShootPortal cheaper than Spiro?",
        a: "Spiro is $5 per listing. ShootPortal is {price} for any number of listings. Divide the ShootPortal price by $5 to find the monthly break-even.",
      },
      {
        q: "Is Spiro the same as Spiro.ai?",
        a: "No. This page compares Spiro at spiro.media, a real estate media platform. Spiro.ai is an unrelated sales CRM.",
      },
      {
        q: "Does ShootPortal offer pay at close?",
        a: "No. Clients pay by card (with Apple Pay and Google Pay where supported) or, if your Stripe account has it, ACH bank payment, through your own Stripe account from a link with no login.",
      },
      {
        q: "Do both build property websites?",
        a: "Yes. Spiro includes property websites and marketing kits. ShootPortal builds a property website in six designs plus a social kit, and lets you sell them to agents.",
      },
    ],
    blog: ["best-real-estate-photography-software", "best-aryeo-alternatives", "best-hdphotohub-alternatives"],
  },
  {
    slug: "pixieset",
    name: "Pixieset",
    kind: "Client galleries and print sales",
    title: "ShootPortal vs Pixieset: Features and Pricing",
    description:
      "ShootPortal vs Pixieset: print-selling galleries from $8 a month vs booking, MLS-size delivery and payment for listing work, checked on Pixieset's pages.",
    menuDescription: "Print galleries vs listing delivery.",
    checkedAt: "2026-12-16",
    sources: [
      { label: "Pixieset Client Gallery pricing", url: "https://pixieset.com/pricing/" },
      { label: "Pixieset Suite pricing", url: "https://pixieset.com/pricing-suite/" },
      { label: "Pixieset Studio Manager pricing", url: "https://pixieset.com/pricing-studio-manager/" },
    ],
    summary:
      "Pixieset makes client galleries with a built-in print store, plus a website builder and a Studio Manager for invoices, contracts and booking. Every product has a free plan, and the Pixieset Suite bundles them.",
    chooseThem: [
      "Your clients buy prints, products or digital downloads from the gallery.",
      "You want a free plan to start, and upgrade later.",
      "You shoot portraits or weddings and want contracts and questionnaires next to your galleries.",
    ],
    chooseUs: [
      "Your clients are agents and businesses who need MLS-size files, not prints.",
      "You want booking with an instant estimate and travel fees by driving distance.",
      "You shoot video and want clients to leave time-stamped comments on it.",
      "You want to sell property websites and social kits to agents.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Client Gallery free, or $8 to $40 a month billed annually ($10 to $50 monthly). Suite $28, $38 or $55 a month billed annually." },
      { feature: "Trial", shootportal: SP.trial, them: "Free plan on every product, no credit card" },
      { feature: "Print and product sales", shootportal: "No", them: "Gallery store with automatic fulfillment, coupons and gift cards. 15% commission on Free, none on paid plans." },
      { feature: "Contracts and questionnaires", shootportal: `${SP.contracts}; no questionnaires`, them: "Contracts with e-signatures, quotes and questionnaires in Studio Manager (3 each on Free, unlimited on Plus)" },
      { feature: "Booking", shootportal: SP.booking, them: "Booking and scheduling site in Studio Manager, by session type" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Not stated" },
      { feature: "Delivery", shootportal: SP.delivery, them: "Branded galleries with full-resolution download on paid plans; RAW photos from Pro" },
      { feature: "Video in galleries", shootportal: SP.videoReview, them: "30 minutes to 5 hours of video by plan; extra hours $5 a month each. Comments not stated." },
      { feature: "Business website", shootportal: SP.website, them: "Website builder; URL redirects on Suite Pro and Ultimate" },
      { feature: "Property websites", shootportal: SP.propertySites, them: "Not stated" },
      { feature: "Photo editor", shootportal: SP.editor, them: "Photo Editor add-on, $12 a month: RAW editing, batch editing and culling" },
      { feature: "Mobile app", shootportal: "Installable web app under your business name", them: "Mobile Gallery App: 3 apps on Free, unlimited on paid plans" },
    ],
    theyWin: [
      { title: "A print store in every gallery", body: "Clients order prints and products from the gallery, and Pixieset handles fulfillment. ShootPortal has no print sales or online store." },
      { title: "A free plan", body: "Pixieset has a free plan for galleries, the website and Studio Manager. ShootPortal has a free trial, not a free plan." },
      { title: "Contracts and questionnaires", body: "Studio Manager has contracts with e-signatures, quotes and questionnaires. ShootPortal e-signs PDFs you upload, but has no contract templates or questionnaires." },
      { title: "Gallery apps for clients", body: "Pixieset turns a gallery into a mobile gallery app for the client. ShootPortal's portal installs to the Home Screen as a web app instead." },
    ],
    weWin: [
      { title: "Made for listing work", body: "MLS-size (2048px) downloads next to full size, travel fees by driving distance, and drive time between shoots." },
      { title: "Paid before download", body: "Downloads can stay locked until the client pays the balance through your own Stripe account. ShootPortal takes 0% of the payment." },
      { title: "Video review", body: "Clients leave time-stamped comments, optionally pinned to a spot on the frame, and you post numbered versions until they approve." },
      { title: "Marketing you can sell", body: "Each listing gets a property website and social kit. Include them, or sell them to the agent at your price." },
    ],
    limits: [
      "No print sales, online store or lab fulfillment.",
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires.",
      "No free plan: a free trial, then one paid plan.",
    ],
    switchingNote:
      "Keep Pixieset for any clients who buy prints. Run listing and commercial jobs in ShootPortal, and leave delivered galleries on Pixieset.",
    faqs: [
      {
        q: "Can ShootPortal sell prints like Pixieset?",
        a: "No. ShootPortal has no print store or lab fulfillment. It sells the shoot itself, plus add-ons like property websites and social kits for listings. If prints are your income, stay with a gallery store such as Pixieset.",
      },
      {
        q: "Is Pixieset good for real estate photography?",
        a: "It delivers galleries well, but its pricing pages don't mention MLS-size downloads, travel fees or listing websites. ShootPortal is built for that work: booking, MLS and full-size downloads, payment before download and property websites on one project.",
      },
      {
        q: "How do the prices compare?",
        a: "Pixieset Client Gallery is free or $8 to $40 a month billed annually, and the Suite with Studio Manager and the website is $28 to $55 a month billed annually. ShootPortal is {price}.",
      },
      {
        q: "Does ShootPortal have contracts like Pixieset Studio Manager?",
        a: "Partly. You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF.",
      },
    ],
    blog: ["pixieset-alternatives", "best-photo-video-delivery-platforms", "photography-sales-software"],
  },
  {
    slug: "shootproof",
    name: "ShootProof",
    kind: "Client galleries and print sales",
    title: "ShootPortal vs ShootProof: Features & Pricing",
    description:
      "ShootPortal vs ShootProof: commission-free print galleries from $9.99 a month vs booking, MLS-size delivery and payment for real estate and drone work.",
    menuDescription: "0% print sales vs listing delivery.",
    checkedAt: "2026-12-16",
    sources: [{ label: "ShootProof pricing", url: "https://www.shootproof.com/pricing/" }],
    summary:
      "ShootProof is a client gallery platform with commission-free print and download sales. Paid plans add invoices and contracts, and online booking is an add-on.",
    chooseThem: [
      "Your clients buy prints and digital downloads from the gallery.",
      "You want 0% commission on sales on every plan.",
      "You want contracts and invoices from the same company as your galleries.",
    ],
    chooseUs: [
      "Your clients are agents and businesses who need MLS-size files, not prints.",
      "You want booking with an instant estimate built in, not as an add-on.",
      "You shoot video and want clients to leave time-stamped comments on it.",
      "You want your business website and city pages in the same tool.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Free (100 photos). Starter $9.99, Standard $19.99, Professional $31.99, Premium $60 a month; $8.33 to $50 billed annually." },
      { feature: "Commission on sales", shootportal: "ShootPortal takes 0% of client payments", them: "0% on every plan" },
      { feature: "Print and download sales", shootportal: "No print sales; downloads can unlock when the balance is paid", them: "Gallery store for prints and digital downloads" },
      { feature: "Contracts and invoices", shootportal: SP.contracts, them: "Contracts and invoices on paid plans" },
      { feature: "Booking", shootportal: SP.booking, them: "Online booking, a $6.99 a month add-on" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Not stated" },
      { feature: "Delivery", shootportal: SP.delivery, them: "Unlimited galleries; MLS sizes not stated" },
      { feature: "Video", shootportal: SP.videoReview, them: "Video up to 4K on paid plans; 50GB on Professional, 150GB on Premium. Comments not stated." },
      { feature: "Business website and city pages", shootportal: SP.website, them: "Not stated" },
      { feature: "Property websites", shootportal: SP.propertySites, them: "Not stated" },
    ],
    theyWin: [
      { title: "Commission-free print sales", body: "ShootProof sells prints and downloads from the gallery and says it never takes a commission. ShootPortal has no print sales." },
      { title: "A free plan", body: "ShootProof has a free plan for up to 100 photos. ShootPortal has a free trial, not a free plan." },
      { title: "Contracts with your galleries", body: "Paid plans include contracts and invoices. ShootPortal e-signs PDFs you upload, but has no contract templates." },
    ],
    weWin: [
      { title: "Booking built in", body: "Book a Shoot with an instant estimate, travel fees and Instant Booking come with the plan. ShootProof sells online booking as an add-on." },
      { title: "Made for listing work", body: "MLS-size (2048px) downloads next to full size, and drive time between shoots on the calendar." },
      { title: "Video review", body: "Clients leave time-stamped comments, optionally pinned to a spot on the frame, and you post numbered versions until they approve." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, with Book a Shoot on every page." },
    ],
    limits: [
      "No print sales, online store or lab fulfillment.",
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires.",
      "No free plan: a free trial, then one paid plan.",
    ],
    switchingNote:
      "Keep ShootProof for clients who order prints. Run listing and commercial jobs in ShootPortal, and leave delivered galleries on ShootProof.",
    faqs: [
      {
        q: "Can ShootPortal sell prints like ShootProof?",
        a: "No. ShootPortal has no print store or lab fulfillment. It sells the shoot and add-ons like property websites and social kits. If print sales matter, keep a gallery store such as ShootProof.",
      },
      {
        q: "Do both take 0% of sales?",
        a: "Yes, in different ways. ShootProof says it takes no commission on gallery sales on any plan. ShootPortal takes 0% of client payments, which go to your own Stripe account.",
      },
      {
        q: "How do the prices compare?",
        a: "ShootProof is free for 100 photos, then $9.99 to $60 a month, with online booking at $6.99 a month extra. ShootPortal is {price}, with booking included.",
      },
      {
        q: "Does ShootPortal have contracts like ShootProof?",
        a: "Partly. You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF.",
      },
    ],
    blog: ["pixieset-alternatives", "photography-sales-software", "best-photo-video-delivery-platforms"],
  },
  {
    slug: "pic-time",
    name: "Pic-Time",
    kind: "Client galleries and print sales",
    title: "ShootPortal vs Pic-Time: Features and Pricing",
    description:
      "ShootPortal vs Pic-Time: sales-focused galleries with 30+ print labs vs booking, MLS-size delivery and payment for listing work, checked on Pic-Time.",
    menuDescription: "Gallery sales vs listing delivery.",
    checkedAt: "2026-12-16",
    sources: [{ label: "Pic-Time pricing", url: "https://www.pic-time.com/pricing" }],
    summary:
      "Pic-Time is a client gallery platform built around sales: a print store with 30+ labs, automated sales campaigns, album design and video galleries. It has a permanent free plan and a 30-day trial of its top plan.",
    chooseThem: [
      "Print, album and download sales are a big part of your income.",
      "You want automated sales campaigns, coupons and gift cards.",
      "You cull and edit in Lightroom and want client selections synced back to it.",
    ],
    chooseUs: [
      "Your clients are agents and businesses who need MLS-size files, not prints.",
      "You want booking, proposals and payment on the same project as delivery.",
      "You shoot video and want clients to leave time-stamped comments on it.",
      "You want your business website and city pages in the same tool.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Free. Beginner $7, Professional $21, Advanced $42 a month billed annually ($8, $25 or $50 monthly)." },
      { feature: "Trial", shootportal: SP.trial, them: "30 days of Advanced, no credit card; then a paid plan or Free" },
      { feature: "Print sales", shootportal: "No", them: "Print store with 30+ labs, automatic fulfillment and an album builder" },
      { feature: "Commission", shootportal: "ShootPortal takes 0% of client payments", them: "On your markup only; none on self-collected payments on Professional and Advanced" },
      { feature: "Sales tools", shootportal: "Property website and social kit offered on delivery, at your price", them: "Automated marketing campaigns, coupons and gift cards" },
      { feature: "Booking and proposals", shootportal: SP.booking, them: "Through CRM integrations: HoneyBook, Studio Ninja, Iris Works, Light Blue, Pixifi" },
      { feature: "Payments", shootportal: SP.payments, them: "Online payments for store orders" },
      { feature: "Delivery", shootportal: SP.delivery, them: "Galleries with download permissions by user type; MLS sizes not stated" },
      { feature: "Video", shootportal: SP.videoReview, them: "1GB to 60GB of video by plan, up to 4K. Comments not stated." },
      { feature: "Editing workflow", shootportal: SP.editor, them: "Lightroom integration: upload from Lightroom, sync selections and favorites" },
      { feature: "Brands", shootportal: "One business per account", them: "Extra brands $6 a month each" },
    ],
    theyWin: [
      { title: "Sales automation", body: "Pic-Time's print store, 30+ labs, sales campaigns, coupons and gift cards are its core. ShootPortal has no print sales." },
      { title: "A free plan", body: "Pic-Time has a permanent free plan after a 30-day trial. ShootPortal has a free trial, not a free plan." },
      { title: "Lightroom integration", body: "Upload from Lightroom and sync client selections back to it. ShootPortal has its own browser editor instead." },
      { title: "Several brands", body: "Add a brand for $6 a month. ShootPortal is one business per account." },
    ],
    weWin: [
      { title: "The whole job in one place", body: "Request, estimate, booking, payment and delivery live on one project. Pic-Time connects to a separate CRM for that." },
      { title: "Made for listing work", body: "MLS-size (2048px) downloads next to full size, travel fees by driving distance, and drive time between shoots." },
      { title: "Video review", body: "Clients leave time-stamped comments, optionally pinned to a spot on the frame, and you post numbered versions until they approve." },
      { title: "Marketing you can sell", body: "Each listing gets a property website and social kit. Include them, or sell them to the agent at your price." },
    ],
    limits: [
      "No print sales, online store or lab fulfillment.",
      "No Lightroom plugin.",
      "One business per account.",
      "Payments run through Stripe only.",
    ],
    switchingNote:
      "Keep Pic-Time for print-selling galleries. Run listing and commercial jobs in ShootPortal, and leave delivered galleries on Pic-Time.",
    faqs: [
      {
        q: "Can ShootPortal sell prints like Pic-Time?",
        a: "No. ShootPortal has no print store or lab fulfillment. If print sales are your income, Pic-Time is built for them. ShootPortal sells the shoot and listing add-ons like property websites and social kits.",
      },
      {
        q: "Does Pic-Time handle booking and invoices?",
        a: "Pic-Time's pricing page lists integrations with HoneyBook, Studio Ninja, Iris Works, Light Blue and Pixifi for studio management. ShootPortal has booking, proposals, invoices and payment built in.",
      },
      {
        q: "How do the prices compare?",
        a: "Pic-Time has a free plan, and paid plans run $7 to $42 a month billed annually. ShootPortal is {price}, with booking and payments included.",
      },
      {
        q: "Which is better for video?",
        a: "Pic-Time stores 1GB to 60GB of video by plan in gallery form. ShootPortal adds review: clients comment at the exact moment in the video, and you post numbered versions until they approve.",
      },
    ],
    blog: ["pixieset-alternatives", "dropbox-vs-picdrop-vs-pic-time", "photography-sales-software"],
  },
  {
    slug: "studio-ninja",
    name: "Studio Ninja",
    kind: "Studio management (CRM)",
    title: "ShootPortal vs Studio Ninja: Features, Price",
    description:
      "ShootPortal vs Studio Ninja: contracts, questionnaires and workflows from $16 a month vs booking, delivery and property websites in one tool, side by side.",
    menuDescription: "Contracts and workflows vs delivery.",
    checkedAt: "2026-12-16",
    sources: [
      { label: "Studio Ninja pricing", url: "https://www.studioninja.co/pricing/" },
      { label: "Studio Ninja features", url: "https://www.studioninja.co/features/" },
    ],
    summary:
      "Studio Ninja is a studio management app for photographers and videographers: leads, quotes, contracts, questionnaires, invoices, online booking and workflow automation. It connects to Pic-Time and ShootProof for galleries.",
    chooseThem: [
      "You want contract and questionnaire templates in every job.",
      "You want Xero or QuickBooks integration.",
      "You already deliver through Pic-Time or ShootProof and only need the CRM.",
    ],
    chooseUs: [
      "You deliver photos and video yourself and want that on the same project as payment.",
      "You shoot listings or aerial jobs and need travel fees and MLS-size downloads.",
      "You want a business website and city pages without a separate builder.",
      "You want a full team without moving to a higher plan.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Starter $16, Pro $27, Master $40 a month (USD); or $160, $270, $400 a year" },
      { feature: "Trial", shootportal: SP.trial, them: "7 days, no credit card" },
      { feature: "Team members", shootportal: SP.team, them: "1, 3 or unlimited users by plan" },
      { feature: "Job limits", shootportal: "None", them: "5 active jobs on Starter; unlimited on Pro and Master" },
      { feature: "Contracts", shootportal: SP.contracts, them: "Contracts, with sample contract templates" },
      { feature: "Questionnaires", shootportal: "None; the Book a Shoot request form only", them: "Questionnaires, with sample templates" },
      { feature: "Booking", shootportal: SP.booking, them: "Online booking forms on Pro (3) and Master (unlimited)" },
      { feature: "Automations", shootportal: "Built in: client emails, reminders, payment link on approval, receipts", them: "Pre-built or custom workflows on Pro and Master" },
      { feature: "Payments", shootportal: SP.payments, them: "Stripe; payment schedules and reminders" },
      { feature: "Photo and video delivery", shootportal: SP.delivery, them: "Through Pic-Time or ShootProof integrations" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Accounting", shootportal: "Past payment CSV import; Team pay CSV for QuickBooks and Gusto", them: "Xero and QuickBooks integrations" },
      { feature: "Brands", shootportal: "One business per account", them: "1 brand; 3 on Master" },
    ],
    theyWin: [
      { title: "Contract and questionnaire templates", body: "Studio Ninja includes sample contract and questionnaire templates. ShootPortal e-signs PDFs you upload, but has no contract templates or questionnaires." },
      { title: "Accounting integrations", body: "Studio Ninja connects to Xero and QuickBooks. ShootPortal doesn't sync invoices to accounting software." },
      { title: "A lower starting price", body: "Starter is $16 a month, though it caps you at 5 active jobs and has no workflow automation." },
      { title: "Help moving over", body: "Studio Ninja lists free data migration and free one-on-one training. ShootPortal is self-serve, with 21 Academy video lessons." },
    ],
    weWin: [
      { title: "Delivery is built in", body: "Upload photos, video, tours and 3D embeds to the project. Clients download full-size or MLS files, and downloads can unlock when the balance is paid." },
      { title: "Made for shoot work", body: "Instant estimates, travel fees by driving distance, drive time between shoots, and automatic assignment to the best-fit photographer." },
      { title: "Your website and local pages", body: "A business website and a page for each town you serve, with Book a Shoot on every page." },
      { title: "One price for the whole team", body: "{price}, with no job limit and staff accounts that are not limited." },
    ],
    limits: [
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires.",
      "No accounting sync. Keep QuickBooks or Xero for your books.",
      "One business per account.",
    ],
    switchingNote:
      "Export your Studio Ninja contracts as PDFs to send for e-signature in ShootPortal. Questionnaires need another tool.",
    faqs: [
      {
        q: "Does ShootPortal have contracts and questionnaires like Studio Ninja?",
        a: "Partly. You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF, and there are no questionnaires.",
      },
      {
        q: "Can Studio Ninja deliver photos?",
        a: "Studio Ninja connects to Pic-Time and ShootProof for galleries. ShootPortal delivers photos, video, tours and 3D embeds on the project itself, with full-size, MLS and ZIP downloads.",
      },
      {
        q: "How do the prices compare?",
        a: "Studio Ninja is $16, $27 or $40 a month (USD), and Starter has 5 active jobs, one user and no workflow automation. ShootPortal is {price} with every feature. Add a gallery tool to Studio Ninja if you deliver files.",
      },
      {
        q: "Is Studio Ninja good for real estate photography?",
        a: "It's built for session work: contracts, questionnaires and booking forms. Its pages don't mention MLS-size downloads or travel fees. ShootPortal covers booking, delivery and payment for listing work in one project.",
      },
    ],
    blog: ["best-photography-crm-software", "honeybook-alternatives", "best-photography-client-portals"],
  },
  {
    slug: "sprout-studio",
    name: "Sprout Studio",
    kind: "Studio management with galleries",
    title: "ShootPortal vs Sprout Studio: Features, Price",
    description:
      "ShootPortal vs Sprout Studio: a CRM with galleries and print lab from $19 a month vs booking, MLS-size delivery and property websites for listing work.",
    menuDescription: "CRM and print galleries vs delivery.",
    checkedAt: "2026-12-16",
    sources: [{ label: "Sprout Studio pricing", url: "https://getsproutstudio.com/pricing/" }],
    summary:
      "Sprout Studio is an all-in-one studio manager for photographers: CRM, contracts, questionnaires, invoicing, scheduling, email marketing, and galleries with print lab fulfillment and album proofing.",
    chooseThem: [
      "You sell prints and albums and want galleries and a CRM from one company.",
      "You want contract and questionnaire templates.",
      "You want bookkeeping tools like expenses, mileage and sales tax reports.",
    ],
    chooseUs: [
      "Your clients are agents and businesses who need MLS-size files, not prints.",
      "You want booking with an instant estimate and travel fees by driving distance.",
      "You shoot video and want clients to leave time-stamped comments on it.",
      "You want your business website and city pages in the same tool.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Lite $19 to $24, Basic $36 to $46, Pro $51 to $66, Unlimited $69 to $89 a month (USD; two prices shown per plan)" },
      { feature: "Trial", shootportal: SP.trial, them: "30 days, no credit card" },
      { feature: "Team and brands", shootportal: `${SP.team}; one business per account`, them: "3 users and 2 brands; unlimited on Unlimited" },
      { feature: "Active jobs", shootportal: "No limit", them: "10 or 20 active shoots on Lite and Basic; unlimited on Pro and Unlimited" },
      { feature: "Contracts", shootportal: SP.contracts, them: "Contract templates (2 on Lite, unlimited above) and booking proposals" },
      { feature: "Questionnaires", shootportal: "None; the Book a Shoot request form only", them: "Yes, including embeddable questionnaires" },
      { feature: "Galleries and print sales", shootportal: "Branded delivery; no print sales", them: "Galleries with self or lab fulfillment; commission-free" },
      { feature: "Booking", shootportal: SP.booking, them: "Online scheduling and public booking pages" },
      { feature: "Calendar", shootportal: "Google Calendar and Outlook: shoots written to your calendar, busy times block booking", them: "Two-way Google Calendar sync" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Not stated; mileage logging" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Bookkeeping", shootportal: "Revenue analytics and past payment import; not full accounting", them: "Expenses, mileage, general ledger and sales tax reports" },
    ],
    theyWin: [
      { title: "Galleries, prints and CRM together", body: "Sprout Studio includes galleries with lab fulfillment and album proofing next to the CRM. ShootPortal has no print sales." },
      { title: "Contract and questionnaire templates", body: "Sprout lists hundreds of templates for emails, contracts and questionnaires. ShootPortal e-signs PDFs you upload, but has no templates or questionnaires." },
      { title: "Bookkeeping tools", body: "Expense tracking, mileage logging, a general ledger and sales tax reports. ShootPortal is not accounting software." },
      { title: "Two-way Google Calendar sync", body: "ShootPortal writes shoots to Google and shows your Google events, but editing an event in Google doesn't move the shoot." },
    ],
    weWin: [
      { title: "Made for listing work", body: "MLS-size (2048px) downloads next to full size, travel fees by driving distance, and drive time between shoots." },
      { title: "No job caps", body: "{price}, with no limit on active jobs and staff accounts that are not limited." },
      { title: "Video review", body: "Clients leave time-stamped comments, optionally pinned to a spot on the frame, and you post numbered versions until they approve." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, with Book a Shoot on every page." },
    ],
    limits: [
      "No print sales, online store or lab fulfillment.",
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires.",
      "Not full accounting. Keep QuickBooks or Xero for your books.",
    ],
    switchingNote:
      "Keep Sprout Studio for print and album clients if you have them. Export contracts as PDFs to send for e-signature in ShootPortal.",
    faqs: [
      {
        q: "Does ShootPortal have galleries like Sprout Studio?",
        a: "It delivers photos, video, tours and 3D embeds in a branded portal with full-size, MLS and ZIP downloads, and downloads can unlock when the balance is paid. It has no print store or album proofing, which Sprout Studio does.",
      },
      {
        q: "How do the prices compare?",
        a: "Sprout Studio's plans run from $19 to $89 a month (USD), with active shoot limits on Lite and Basic. ShootPortal is {price}, with no job limit.",
      },
      {
        q: "Does ShootPortal have contracts and questionnaires?",
        a: "Partly. You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF, and there are no questionnaires.",
      },
      {
        q: "Which is better for real estate photographers?",
        a: "Sprout Studio is built for session photographers who sell prints and albums. ShootPortal is built for listing, drone and commercial jobs: instant estimates, travel fees, MLS-size files and property websites.",
      },
    ],
    blog: ["photography-sales-software", "best-photography-crm-software", "pixieset-alternatives"],
  },
  {
    slug: "17hats",
    name: "17hats",
    kind: "All-in-one small business CRM",
    title: "ShootPortal vs 17hats: Features and Pricing",
    description:
      "ShootPortal vs 17hats: contracts, questionnaires and bookkeeping at $60 a month vs booking, delivery and payment for photo and video jobs, side by side.",
    menuDescription: "Contracts and bookkeeping vs delivery.",
    checkedAt: "2026-12-16",
    sources: [{ label: "17hats pricing", url: "https://www.17hats.com/pricing" }],
    summary:
      "17hats is an all-in-one business tool for small service businesses, with contracts, questionnaires, quotes, invoices, bookkeeping, scheduling and workflows. It sells one all-inclusive plan, monthly, yearly or for two years.",
    chooseThem: [
      "You want contracts and questionnaires with templates in every job.",
      "You want simple bookkeeping and profit and loss reports in the same tool.",
      "You want Stripe or Square, with tips and recurring billing.",
    ],
    chooseUs: [
      "You deliver photos and video and want that on the same project as payment.",
      "You shoot listings or aerial jobs and need travel fees and MLS-size downloads.",
      "You want a business website and city pages in the same tool.",
      "You want to sell property websites and social kits to agents.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "$60 a month, $600 a year or $800 for two years (USD)" },
      { feature: "Trial", shootportal: SP.trial, them: "7 days; 30-day money-back guarantee" },
      { feature: "Contracts", shootportal: SP.contracts, them: "Contracts with e-signatures and document templates" },
      { feature: "Questionnaires", shootportal: "None; the Book a Shoot request form only", them: "Automated questionnaires" },
      { feature: "Booking", shootportal: SP.booking, them: "Online scheduling; pay on booking in the Advanced scheduling module" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Not stated" },
      { feature: "Payments", shootportal: SP.payments, them: "Stripe or Square; tips, saved cards and recurring billing" },
      { feature: "Photo and video delivery", shootportal: SP.delivery, them: "Not stated" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Business website", shootportal: SP.website, them: "Not stated; lead capture forms" },
      { feature: "Bookkeeping", shootportal: "Revenue analytics and past payment import; not full accounting", them: "Bookkeeping, profit and loss and receivables reports; bank connect $5 a month" },
      { feature: "Integrations", shootportal: "Google Calendar, Outlook, Stripe", them: "Google and Apple calendars; Zapier" },
    ],
    theyWin: [
      { title: "Contracts and questionnaires", body: "17hats has contract templates with e-signatures and automated questionnaires. ShootPortal e-signs PDFs you upload, but has no templates or questionnaires." },
      { title: "Bookkeeping", body: "Categorize transactions and run profit and loss and receivables reports. ShootPortal is not accounting software." },
      { title: "More ways to get paid", body: "Stripe or Square, tips, saved cards and recurring billing. ShootPortal uses Stripe only and has no tips." },
      { title: "Zapier", body: "17hats connects to other apps through Zapier. ShootPortal has no Zapier integration." },
    ],
    weWin: [
      { title: "Delivery is built in", body: "Upload photos, video, tours and 3D embeds to the project. Clients download full-size or MLS files, and downloads can unlock when the balance is paid." },
      { title: "Made for shoot work", body: "Instant estimates, travel fees by driving distance, drive time between shoots, and MLS-size downloads." },
      { title: "Your website and local pages", body: "A business website and a page for each town you serve, with Book a Shoot on every page." },
      { title: "Marketing you can sell", body: "Each listing gets a property website and social kit. Include them, or sell them to the agent at your price." },
    ],
    limits: [
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires.",
      "Payments run through Stripe only. No Square or tips.",
      "Not full accounting. Keep QuickBooks or Xero for your books.",
    ],
    switchingNote:
      "Export your 17hats contracts as PDFs to send for e-signature in ShootPortal. Questionnaires and bookkeeping need another tool.",
    faqs: [
      {
        q: "Does ShootPortal have contracts and questionnaires like 17hats?",
        a: "Partly. You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF, and there are no questionnaires.",
      },
      {
        q: "Can 17hats deliver photos?",
        a: "17hats' pricing page doesn't mention photo galleries or file delivery. ShootPortal delivers photos, video, tours and 3D embeds on the project, with full-size, MLS and ZIP downloads.",
      },
      {
        q: "How do the prices compare?",
        a: "17hats is $60 a month, $600 a year or $800 for two years. ShootPortal is {price} with every feature.",
      },
      {
        q: "Can I use Square with ShootPortal?",
        a: "No. ShootPortal takes payments through Stripe, paid to your own Stripe account. You can import past Square payments from a CSV so your revenue history stays complete.",
      },
    ],
    blog: ["honeybook-alternatives", "dubsado-alternatives", "best-photography-crm-software"],
  },
  {
    slug: "iris-works",
    name: "Iris Works",
    kind: "CRM for portrait and wedding photographers",
    title: "ShootPortal vs Iris Works: Features & Pricing",
    description:
      "ShootPortal vs Iris Works: a photography CRM with contracts and questionnaires from $14.95 a month vs booking, delivery and payment for listing work.",
    menuDescription: "Session CRM vs listing delivery.",
    checkedAt: "2026-12-16",
    sources: [
      { label: "Iris Works pricing", url: "https://www.iris-works.com/pricing" },
      { label: "Iris Works integrations", url: "https://www.iris-works.com/integrations" },
      { label: "Iris Works galleries", url: "https://www.iris-works.com/galleries" },
    ],
    summary:
      "Iris Works is a CRM for portrait and wedding photographers, with online booking, e-contracts with templates, questionnaires, invoices, workflows and email marketing. Client galleries are built in, with 3 GB of storage on every plan.",
    chooseThem: [
      "You shoot portraits, families or weddings and want contract and questionnaire templates for them.",
      "You want Square, Stripe or PayPal.",
      "You want QuickBooks integration or email marketing in the same tool.",
    ],
    chooseUs: [
      "You deliver video as well as photos, with time-stamped client review.",
      "You shoot listings or aerial jobs and need travel fees and MLS-size downloads.",
      "You want a business website and city pages in the same tool.",
      "You want a team on one plan, with assignment and team pay.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Starter $14.95, Basic $29.95, Pro $39.95, Pro Plus $49.95 a month; $149 to $499 a year" },
      { feature: "Trial", shootportal: SP.trial, them: "14 days, no credit card" },
      { feature: "Contracts", shootportal: SP.contracts, them: "E-contracts on every plan; free templates from Basic" },
      { feature: "Questionnaires", shootportal: "None; the Book a Shoot request form only", them: "Yes, with free questionnaire templates" },
      { feature: "Booking", shootportal: SP.booking, them: "Online booking on Starter and Pro Plus; Pro has booking or email marketing; not listed on Basic" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Not stated" },
      { feature: "Payments", shootportal: SP.payments, them: "Square (preferred partner), Stripe or PayPal" },
      { feature: "Galleries", shootportal: SP.delivery, them: "3 GB included; more from $8.95 a month. Print store and video delivery listed as coming." },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Calendar", shootportal: "Google Calendar and Outlook", them: "Checks iCloud, Google, Office 365, Exchange and Outlook calendars" },
      { feature: "Accounting", shootportal: "Past payment CSV import; Team pay CSV for QuickBooks and Gusto", them: "QuickBooks integration" },
    ],
    theyWin: [
      { title: "Templates for session work", body: "Iris Works offers contract templates and questionnaires for family, newborn, portrait and wedding clients. ShootPortal e-signs PDFs you upload, but has no templates or questionnaires." },
      { title: "A lower starting price", body: "Starter is $14.95 a month for online booking, e-contracts and payments." },
      { title: "Payment choice", body: "Square, Stripe or PayPal. ShootPortal uses Stripe only." },
      { title: "QuickBooks and email marketing", body: "Iris Works links to QuickBooks, and its Pro and Pro Plus plans include email marketing. ShootPortal doesn't sync invoices to accounting software." },
    ],
    weWin: [
      { title: "Video delivery and review", body: "Deliver video next to photos, and clients leave time-stamped comments, optionally pinned to a spot on the frame. Iris Works lists video delivery as coming." },
      { title: "Made for listing work", body: "MLS-size (2048px) downloads, travel fees by driving distance, and drive time between shoots." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, with Book a Shoot on every page." },
      { title: "Room for a team", body: "Staff accounts are not limited, with automatic assignment and team pay statements." },
    ],
    limits: [
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires.",
      "Payments run through Stripe only.",
      "No email marketing campaigns.",
    ],
    switchingNote:
      "Export your Iris Works contracts as PDFs to send for e-signature in ShootPortal. Questionnaires need another tool.",
    faqs: [
      {
        q: "Does ShootPortal have contracts and questionnaires like Iris Works?",
        a: "Partly. You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF, and there are no questionnaires.",
      },
      {
        q: "Can Iris Works deliver galleries?",
        a: "Yes. Every Iris Works plan includes galleries with 3 GB of storage, and more is an add-on. Its galleries page lists a print store and video delivery as coming. ShootPortal delivers photos, video, tours and 3D embeds today.",
      },
      {
        q: "How do the prices compare?",
        a: "Iris Works runs $14.95 to $49.95 a month, or $149 to $499 a year, plus gallery storage beyond 3 GB. ShootPortal is {price} with every feature.",
      },
      {
        q: "Can I use Square or PayPal with ShootPortal?",
        a: "No. ShootPortal takes payments through Stripe, paid to your own Stripe account. You can import past Square or PayPal payments from a CSV so your revenue history stays complete.",
      },
    ],
    blog: ["best-photography-crm-software", "honeybook-alternatives", "best-photography-client-portals"],
  },
  {
    slug: "vsco-workspace",
    name: "VSCO Workspace",
    kind: "Studio management (formerly Táve)",
    title: "ShootPortal vs VSCO Workspace (Táve) Compared",
    description:
      "ShootPortal vs VSCO Workspace, formerly Táve: deep CRM automation in VSCO One at $499.99 a year vs booking, delivery and payment for listing work.",
    menuDescription: "Táve's CRM vs shoot-to-delivery.",
    checkedAt: "2026-12-16",
    sources: [
      { label: "VSCO Workspace", url: "https://www.vsco.co/workspace" },
      { label: "VSCO plans", url: "https://www.vsco.co/subscribe/plans" },
    ],
    summary:
      "VSCO Workspace is the studio manager formerly called Táve, which VSCO acquired in May 2025. Full access comes with the VSCO One plan, along with VSCO's editing presets and client galleries.",
    chooseThem: [
      "You want detailed, custom workflows and automations.",
      "You want contracts, questionnaires and two-way texting with clients.",
      "You already edit with VSCO presets and want the business tools in the same plan.",
    ],
    chooseUs: [
      "You shoot listings or aerial jobs and need travel fees and MLS-size downloads.",
      "You shoot video and want clients to leave time-stamped comments on it.",
      "You want your business website and city pages in the same tool.",
      "You want a free trial before you pay.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "VSCO One: $499.99 a year ($41.67 a month) or $49.99 monthly" },
      { feature: "Trial", shootportal: SP.trial, them: "No free trial for One; full refund if you cancel within 30 days" },
      { feature: "Team and brands", shootportal: `${SP.team}; one business per account`, them: "6 users and 4 brands on One" },
      { feature: "Contracts and questionnaires", shootportal: `${SP.contracts}; no questionnaires`, them: "Contracts, quotes and questionnaires" },
      { feature: "Automations", shootportal: "Built in: client emails, reminders, payment link on approval, receipts", them: "Automations and custom workflows" },
      { feature: "Client texting", shootportal: "Not included", them: "Two-way text messaging (U.S. and Canada)" },
      { feature: "Booking", shootportal: SP.booking, them: "Online scheduling for consults and sessions" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Not stated" },
      { feature: "Payments", shootportal: SP.payments, them: "Square or Stripe; sales tax handling" },
      { feature: "Galleries", shootportal: SP.delivery, them: "VSCO Galleries; ShootProof and Pic-Time integrations" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
      { feature: "Calendar", shootportal: "Google Calendar and Outlook", them: "Apple Calendar, Google Calendar and Outlook" },
      { feature: "Moving over", shootportal: "Self-serve setup; past payment CSV import", them: "Free migration with the annual plan" },
    ],
    theyWin: [
      { title: "Deep automation", body: "Workspace lists automations and custom workflows you build around your process. ShootPortal's automations are on/off settings, not a workflow builder." },
      { title: "Contracts, questionnaires and texting", body: "Contracts, questionnaires and two-way texting are built in. ShootPortal e-signs PDFs you upload, but has no templates, questionnaires or texting." },
      { title: "Editing in the same plan", body: "VSCO One includes VSCO's presets and batch editing. ShootPortal has its own browser editor." },
      { title: "Free migration", body: "VSCO migrates your contacts, contracts, invoices and automations on the annual plan. ShootPortal is self-serve." },
    ],
    weWin: [
      { title: "Made for listing work", body: "Instant estimates, travel fees by driving distance, drive time between shoots, and MLS-size downloads." },
      { title: "Video review", body: "Clients leave time-stamped comments, optionally pinned to a spot on the frame, and you post numbered versions until they approve." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, with Book a Shoot on every page." },
      { title: "Try it first", body: "Start a free trial without a credit card. VSCO One has a 30-day refund window instead of a free trial." },
    ],
    limits: [
      "No contract templates (it e-signs PDFs you upload).",
      "No client questionnaires or text messaging.",
      "No custom workflow builder.",
      "One business per account.",
    ],
    switchingNote:
      "Write down which Workspace automations you rely on. Most client emails and reminders map to ShootPortal's automation settings; contracts move over as PDFs you send for e-signature.",
    faqs: [
      {
        q: "Is VSCO Workspace the same as Táve?",
        a: "Yes. VSCO says Táve's studio manager became VSCO Workspace after VSCO acquired it in May 2025, and Workspace launched in August 2025.",
      },
      {
        q: "How do the prices compare?",
        a: "Full Workspace comes with VSCO One at $499.99 a year or $49.99 monthly. ShootPortal is {price} with every feature.",
      },
      {
        q: "Does ShootPortal have contracts and questionnaires like Workspace?",
        a: "Partly. You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF, and there are no questionnaires.",
      },
      {
        q: "Which is better for real estate photography?",
        a: "Workspace is built for session and event studios that want deep automation. ShootPortal is built for listing, drone and commercial jobs: instant estimates, travel fees, MLS-size files, video review and property websites.",
      },
    ],
    blog: ["best-photography-crm-software", "honeybook-alternatives", "dubsado-alternatives"],
  },
  {
    slug: "frame-io",
    name: "Frame.io",
    kind: "Video review for creative teams",
    title: "ShootPortal vs Frame.io: Client Video Review",
    description:
      "ShootPortal vs Frame.io: team video review from $15 per member a month vs client review on the same project as booking, invoice and delivery.",
    menuDescription: "Team review vs client review.",
    checkedAt: "2026-12-16",
    sources: [
      { label: "Frame.io pricing", url: "https://frame.io/pricing" },
      { label: "Frame.io Camera to Cloud", url: "https://frame.io/c2c" },
      { label: "Frame.io integrations", url: "https://frame.io/integrations" },
    ],
    summary:
      "Frame.io, from Adobe, is a review and approval platform for video and creative teams, with frame-accurate comments, version stacks, editing-app integrations and Camera to Cloud uploads from set.",
    chooseThem: [
      "Your editors work in Premiere Pro, Final Cut Pro or After Effects and review inside them.",
      "You want files uploaded straight from the camera with Camera to Cloud.",
      "You run a post-production team with internal comments and restricted projects.",
    ],
    chooseUs: [
      "You sell shoots to clients and want review on the same project as the booking and invoice.",
      "You want clients to review without creating an account.",
      "You want downloads to unlock when the client pays in full.",
      "You want one flat price instead of paying per member.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Free (2 members, 2GB). Pro $15 and Team $25 per member a month; annual billing saves 13%." },
      { feature: "Members", shootportal: SP.team, them: "Up to 2, 5 or 15 by plan; Enterprise custom" },
      { feature: "Video review", shootportal: SP.videoReview, them: "Frame-accurate and range-based comments, annotations, version stacks, comparison viewer" },
      { feature: "Client access", shootportal: "No account needed: the emailed link opens the client's project", them: "Share links; passphrases, expiry and download controls on Pro" },
      { feature: "Editing-app integrations", shootportal: "None", them: "Premiere Pro, Final Cut Pro and After Effects; Lightroom connection" },
      { feature: "Camera to Cloud", shootportal: "No", them: "Yes, on every plan" },
      { feature: "Booking and estimates", shootportal: SP.booking, them: "Not stated" },
      { feature: "Payments", shootportal: SP.payments, them: "Not stated" },
      { feature: "Delivery", shootportal: SP.delivery, them: "Downloads from shares; can be turned off per share on Pro" },
      { feature: "Business website", shootportal: SP.website, them: "Not stated" },
      { feature: "Security", shootportal: "Share links with an expiry date; view-only links", them: "SOC 2 Type 2; watermarking on Pro and up; SSO and DRM on Enterprise" },
    ],
    theyWin: [
      { title: "Editing-app integrations", body: "Frame.io lists Premiere Pro, Final Cut Pro and After Effects integrations and a Lightroom connection. ShootPortal has none." },
      { title: "Camera to Cloud", body: "Takes upload from supported cameras and devices as they're shot, on every plan. ShootPortal has nothing like it." },
      { title: "Tools for post teams", body: "Annotations, range comments, internal comments, restricted folders and a comparison viewer suit editing teams." },
      { title: "Enterprise security", body: "SOC 2 Type 2, watermarking, and SSO and DRM on Enterprise. ShootPortal offers expiring and view-only links." },
    ],
    weWin: [
      { title: "Review where the invoice is", body: "Comments, versions, approval, payment and downloads sit on the same project as the booking and proposal." },
      { title: "No client accounts", body: "Clients open their project from the emailed link, already signed in, and leave time-stamped comments." },
      { title: "Paid before download", body: "Downloads can stay locked until the client pays the balance through your own Stripe account." },
      { title: "One price for the team", body: "{price}, and staff accounts are not limited. Frame.io charges per member." },
    ],
    limits: [
      "No Premiere Pro, Final Cut Pro or DaVinci Resolve integration.",
      "No Camera to Cloud.",
      "No on-screen drawing tools or internal-only comments.",
      "Payments run through Stripe only.",
    ],
    switchingNote:
      "Keep Frame.io for your editors if they review inside their editing app. Send finished cuts to clients from the ShootPortal project, where they comment, approve and pay.",
    faqs: [
      {
        q: "Can ShootPortal replace Frame.io?",
        a: "For client review, often yes: clients leave time-stamped comments, you post numbered versions, and they approve on the same project as the invoice. For a post team that reviews inside Premiere Pro or Final Cut Pro, keep Frame.io.",
      },
      {
        q: "Do clients need an account to review videos?",
        a: "No. Clients don't need an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos.",
      },
      {
        q: "How do the prices compare?",
        a: "Frame.io is free for 2 members, then $15 or $25 per member a month. ShootPortal is {price}, with staff accounts that are not limited.",
      },
      {
        q: "Does ShootPortal integrate with Premiere Pro?",
        a: "No. Export from your editing app and upload the file to the project. Frame.io's Premiere Pro and Final Cut Pro integrations are its main advantage for editors.",
      },
    ],
    blog: ["frame-io-alternatives", "best-video-review-approval-software", "how-to-share-videos-with-clients"],
  },
  {
    slug: "fotello",
    name: "Fotello",
    kind: "AI editing with a free media platform",
    title: "ShootPortal vs Fotello: Features and Pricing",
    description:
      "ShootPortal vs Fotello: AI editing priced per listing with free booking and delivery vs one flat plan with city pages, video review and team pay.",
    menuDescription: "AI editing vs one flat plan.",
    checkedAt: "2026-12-16",
    sources: [
      { label: "Fotello pricing", url: "https://www.fotello.co/pricing" },
      { label: "Fotello home page", url: "https://www.fotello.co/" },
      { label: "Fotello payments", url: "https://www.fotello.co/features/payments" },
      { label: "Fotello website", url: "https://www.fotello.co/features/website" },
    ],
    summary:
      "Fotello is an AI editing service for real estate photos, virtual staging, twilights and video. It also offers a free platform for ordering, scheduling, delivery, payments and property websites, and charges per listing for editing.",
    chooseThem: [
      "You want AI editing, virtual staging and twilights from the same tool that delivers.",
      "You want booking and delivery free, and to pay only for edits.",
      "You want agents to request photo revisions inside the gallery.",
    ],
    chooseUs: [
      "You edit yourself or work with your own editor, and don't want an editing plan.",
      "You want a page for each town you serve, built for you.",
      "You shoot video and want clients to leave time-stamped comments on it.",
      "You run a team and want assignment by drive time and team pay statements.",
    ],
    rows: [
      { feature: "Price", shootportal: SP.price, them: "Platform free. AI editing free up to 30 photos a listing with Fotello branding; Essential $16 and Ultimate $18 per listing, billed monthly based on 75 listings." },
      { feature: "Photo editing", shootportal: "You edit in the browser: RAW previews, HDR merge, copy and paste adjustments", them: "AI edits, with unlimited human revisions on paid plans; pay as you go $0.50 a photo" },
      { feature: "Virtual staging and twilight", shootportal: "No", them: "Yes; 2 of each per listing on Ultimate, otherwise $1 per creation" },
      { feature: "AI listing video", shootportal: "No", them: "Yes; $28 for 3 videos up to 60 seconds" },
      { feature: "Ordering", shootportal: SP.booking, them: "Online order form with packages, add-ons and square-footage pricing" },
      { feature: "Scheduling and team", shootportal: SP.assign, them: "Team calendar with drag and drop; unlimited team members; AI smart scheduling on Partner" },
      { feature: "Travel fees", shootportal: SP.travel, them: "Not stated" },
      { feature: "Payments", shootportal: SP.payments, them: "Stripe; pay upfront, on delivery or split; no platform fee" },
      { feature: "Delivery", shootportal: SP.delivery, them: "Co-branded portal, or fully yours on Ultimate; MLS (2560px), print and original sizes; pay to unlock" },
      { feature: "Property websites", shootportal: SP.propertySites, them: "Property website; premium templates $2 per listing" },
      { feature: "Business website and city pages", shootportal: `${SP.website}; ${SP.cityPages.toLowerCase()}`, them: "Website builder filled in from your Google profile; city pages not stated" },
      { feature: "Video review with comments", shootportal: SP.videoReview, them: "Not stated" },
    ],
    theyWin: [
      { title: "Editing in the same tool", body: "Fotello edits your photos with AI, with human revisions, and delivers them from the same place. ShootPortal's editor is one you run yourself." },
      { title: "A free platform", body: "Fotello says booking, delivery and invoicing cost nothing; you pay for editing. ShootPortal is one paid plan after a free trial." },
      { title: "Staging, twilights and AI video", body: "Virtual staging, virtual twilight and AI listing videos are built in. ShootPortal has none of these." },
      { title: "Split payments", body: "Charge upfront, on delivery, or split between order and closing. ShootPortal takes deposits and balances, not payment at closing." },
    ],
    weWin: [
      { title: "No editing plan to buy", body: "{price} for any number of listings, whoever edits the photos. Fotello's paid plans are priced per listing." },
      { title: "Your website and local pages", body: "A business website plus up to 1,000 service area pages, one for each town you serve, with Book a Shoot on every page." },
      { title: "Video review", body: "Clients leave time-stamped comments, optionally pinned to a spot on the frame, and you post numbered versions until they approve." },
      { title: "Built for a team", body: "Instant Booking with driving-route travel times, automatic assignment to the best-fit photographer, and team pay statements." },
    ],
    limits: [
      "No AI or done-for-you editing service.",
      "No virtual staging, virtual twilight or AI video.",
      "No free plan: a free trial, then one paid plan.",
      "Payments run through Stripe only.",
    ],
    switchingNote:
      "You can keep Fotello for editing: download the finished photos and upload them to the ShootPortal project, where the client pays and downloads.",
    faqs: [
      {
        q: "Is Fotello's platform really free?",
        a: "Fotello's pricing page says booking, delivery and invoicing are free, and its Free plan includes AI editing of up to 30 photos a listing with Fotello branding. Paid plans are for editing, priced per listing.",
      },
      {
        q: "Does ShootPortal edit photos?",
        a: "Yes, but you do the editing. The browser editor opens RAW files (it edits the camera's embedded full-size preview), merges 2 to 9 bracketed shots into HDR and copies adjustments across a batch. It has no AI editing service, virtual staging or twilight.",
      },
      {
        q: "Can I use Fotello for editing and ShootPortal for the business?",
        a: "Yes. Edit in Fotello, download the finished files, and upload them to the ShootPortal project for review, payment and delivery.",
      },
      {
        q: "How do the prices compare?",
        a: "Fotello's paid editing plans are priced per listing, such as $16 per listing on Essential, billed monthly based on 75 listings. ShootPortal is {price} for any number of listings, with no editing included.",
      },
    ],
    blog: ["best-real-estate-photo-editing-software", "outsourcing-real-estate-photo-editing", "best-real-estate-photography-delivery-software"],
  },
  {
    slug: "boxbrownie",
    name: "BoxBrownie",
    relation: "alongside",
    kind: "Editing service (works alongside)",
    title: "ShootPortal and BoxBrownie: Use Them Together",
    description:
      "BoxBrownie edits property photos per image; ShootPortal runs booking, delivery and payment. How the two fit together, with prices checked on BoxBrownie.",
    menuDescription: "Editing service plus business tool.",
    checkedAt: "2026-12-16",
    sources: [
      { label: "BoxBrownie pricing", url: "https://www.boxbrownie.com/pricing" },
      { label: "BoxBrownie home page", url: "https://www.boxbrownie.com/" },
    ],
    summary:
      "BoxBrownie is a pay-per-image editing service for property photos, done by human editors: image enhancement, virtual staging, day to dusk, item removal, floor plans and renders. It doesn't book, deliver or bill your shoots, so it works alongside ShootPortal rather than replacing it.",
    chooseThem: [
      "You want people, not you, to edit your photos and send them back within 24 hours.",
      "You need virtual staging, day to dusk, floor plans or renders.",
      "You want to pay per image, with no subscription.",
    ],
    chooseUs: [
      "You need the business side: website, booking, estimates, delivery and payment.",
      "You want clients to pay before they download.",
      "You'd rather edit some jobs yourself, with RAW previews and HDR merge in the browser.",
      "You want to sell property websites and social kits to agents.",
    ],
    rows: [
      { feature: "What it is", shootportal: "Business software: website, booking, delivery and payment", them: "An editing service: you upload photos, their editors send them back" },
      { feature: "Price", shootportal: SP.price, them: "Per image, no subscription. Image enhancement US$1.60, day to dusk US$4, virtual staging US$24 on the pricing page we checked." },
      { feature: "Getting started", shootportal: SP.trial, them: "Free account with 3 image enhancements and 1 day to dusk, no credit card" },
      { feature: "Photo editing", shootportal: "You edit in the browser: RAW previews, HDR merge, copy and paste adjustments", them: "Human editors; standard edits in 24 hours, virtual staging in 48" },
      { feature: "Virtual staging and day to dusk", shootportal: "No", them: "Yes" },
      { feature: "Floor plans and renders", shootportal: "No", them: "Floor plan redraws from US$24; renders from US$280" },
      { feature: "Booking and estimates", shootportal: SP.booking, them: "No" },
      { feature: "Delivery to your client", shootportal: SP.delivery, them: "No; you download edited files from your account" },
      { feature: "Client payments", shootportal: SP.payments, them: "No; you pay BoxBrownie for the edits" },
      { feature: "Property websites", shootportal: SP.propertySites, them: "No" },
    ],
    theyWin: [
      { title: "Editing done for you", body: "BoxBrownie's editors return standard edits in 24 hours and correct a standard edit at no cost if something isn't right. ShootPortal's editor is one you run yourself." },
      { title: "Staging and day to dusk", body: "Virtual staging, day to dusk, item removal and virtual renovation are priced per image. ShootPortal doesn't do any of these." },
      { title: "Floor plans, renders and copy", body: "BoxBrownie also redraws floor plans, makes renders and site plans, and writes listing copy." },
      { title: "No subscription", body: "You pay only for the images you send. ShootPortal is a monthly plan." },
    ],
    weWin: [
      { title: "The business around the edit", body: "Booking with an instant estimate, a proposal the client approves, the shoot on your calendar, then payment and delivery on one project." },
      { title: "Paid before download", body: "Downloads can stay locked until the client pays the balance through your own Stripe account. ShootPortal takes 0% of the payment." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, with Book a Shoot on every page." },
      { title: "Marketing you can sell", body: "Each listing gets a property website and social kit. Include them, or sell them to the agent at your price." },
    ],
    limits: [
      "No done-for-you editing service.",
      "No virtual staging, day to dusk, floor plans or renders.",
      "No direct BoxBrownie connection: download the edits and upload them to the project.",
      "Payments run through Stripe only.",
    ],
    switchingNote:
      "After the shoot, send your photos to BoxBrownie, download the finished files and upload them to the ShootPortal project. Add staging or day to dusk as services in your catalog so they show on the estimate at your price.",
    faqs: [
      {
        q: "Is ShootPortal a BoxBrownie alternative?",
        a: "No. They do different jobs. BoxBrownie edits your photos; ShootPortal runs your website, booking, delivery and payments. Many photographers use an editing service and business software together.",
      },
      {
        q: "Can I deliver BoxBrownie edits through ShootPortal?",
        a: "Yes. Download the edited files from BoxBrownie and upload them to the project. The client gets full-size, MLS-size and ZIP downloads, and downloads can unlock when the balance is paid.",
      },
      {
        q: "Does ShootPortal do virtual staging or day to dusk?",
        a: "No. ShootPortal's editor opens RAW previews, merges HDR brackets and copies adjustments across a batch, but it has no virtual staging or day to dusk. Use a service like BoxBrownie for those.",
      },
      {
        q: "Can I charge agents for staging I outsource?",
        a: "Yes. Add virtual staging as a service in your catalog at your own price. It shows on the estimate and invoice, and the agent pays you through Stripe.",
      },
    ],
    blog: ["best-real-estate-photo-editing-software", "outsourcing-real-estate-photo-editing", "virtual-staging-for-real-estate-photographers"],
  },
];

export const COMPARE_INDEX = {
  path: "/compare",
  title: "Compare ShootPortal to Aryeo, HoneyBook & More",
  description:
    "Fair, dated comparisons of ShootPortal with Aryeo, HoneyBook, Pixieset, Studio Ninja, Frame.io and 12 more: prices, features, and where each one wins.",
} as const;

/** "ShootPortal vs X", or "ShootPortal and X" for tools that work alongside ShootPortal. */
export function compareHeading(c: Pick<Competitor, "name" | "relation">): string {
  return c.relation === "alongside" ? `ShootPortal and ${c.name}` : `ShootPortal vs ${c.name}`;
}

export function comparePath(slug: Competitor["slug"]): `/compare/${Competitor["slug"]}` {
  return `/compare/${slug}`;
}

export function getCompetitor(slug: string): Competitor | undefined {
  return COMPETITORS.find((c) => c.slug === slug);
}

/** "2026-12-03" → "December 3, 2026". */
export function formatCheckedDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** The live price phrase used for "{price}", e.g. "$29 a month, or $24 a month billed annually". */
export function priceText(monthly: string | null, annual: string | null): string {
  if (!monthly) return "one flat monthly price";
  return annual && annual !== monthly ? `${monthly} a month, or ${annual} a month billed annually` : `${monthly} a month`;
}

export function fillPrice(text: string, price: string): string {
  return text.replaceAll("{price}", price);
}
