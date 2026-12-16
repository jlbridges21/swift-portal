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
  slug: "aryeo" | "hdphotohub" | "honeybook" | "dubsado" | "tonomo" | "spiro";
  name: string;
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
  delivery: "Branded portal; full-size, MLS (2048px) and ZIP downloads; optional unlock after payment",
  videoReview: "Yes: time-stamped comments on the frame, numbered versions, approval",
  editor: "Yes: RAW files, HDR merge, batch adjustments",
  propertySites: "Yes: six designs; include them or sell them to agents",
  team: "Staff accounts are not limited; about 25 permissions",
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
      "You shoot video and want clients to comment on the frame instead of by text.",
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
      { title: "Video review", body: "Clients leave time-stamped comments pinned to the frame, and you post numbered versions until they approve." },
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
        a: "No. Aryeo delivers media for Zillow Showcase listings and ShootPortal does not. ShootPortal delivers full-size and MLS-size files and builds its own property websites, with an unbranded version for the MLS.",
      },
      {
        q: "Can agents order and pay in ShootPortal like they do in Aryeo?",
        a: "Yes. Agents use the Book a Shoot form on your website, see an instant estimate, and can pick an open time with Instant Booking. They pay by card from a link with no login, and downloads can unlock after payment.",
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
      { title: "Video review and editing", body: "Frame-pinned comments and numbered versions for video, and a browser photo editor with RAW files and HDR merge." },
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
        a: "No. HDPhotoHub doesn't charge for them either. ShootPortal staff accounts are not limited, with about 25 permissions and presets.",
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
    checkedAt: "2026-12-03",
    sources: [{ label: "HoneyBook pricing", url: "https://www.honeybook.com/pricing" }],
    summary:
      "HoneyBook is a client management tool for creative and service businesses, with proposals, contracts, invoices, payments, a scheduler and automations. It doesn't deliver photo galleries itself; it connects to Pic-Time.",
    chooseThem: [
      "You need contracts signed before every job, like weddings or portraits.",
      "Your work is sessions and events, not listings and aerial jobs.",
      "You want QuickBooks Online sync for invoices.",
    ],
    chooseUs: [
      "You shoot real estate, drone or commercial jobs and deliver photos and video yourself.",
      "You want your website, booking, delivery and payments on one project, without a separate gallery tool.",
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
      { feature: "Photo and video delivery", shootportal: SP.delivery, them: "No native galleries; Pic-Time integration" },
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
      { title: "Delivery is built in", body: "Upload photos, video, tours and 3D embeds to the project. Clients download full-size or MLS files, and downloads can unlock after payment." },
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
      { title: "Delivery and payment together", body: "Photos, video, tours and 3D embeds live on the project, and downloads can unlock when the client pays." },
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
      { title: "Hands-on setup", body: "Both Tonomo plans include personalized setup and support. ShootPortal is self-serve, with 22 Academy video lessons." },
    ],
    weWin: [
      { title: "Lower price, no caps", body: "{price}, with no listing limit and staff accounts that are not limited." },
      { title: "Try it first", body: "Start a free trial without a credit card or a sales call." },
      { title: "Your website and local pages", body: "A business website plus a page for each town you serve, built during setup." },
      { title: "Video review and editing", body: "Frame-pinned comments and numbered versions for video, and a browser photo editor with RAW files and HDR merge." },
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
        a: "Yes. Tonomo includes branded and unbranded listing websites. ShootPortal builds a property website in one of six designs for each delivered listing, with an unbranded version, and you can sell it to the agent.",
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
      "You shoot video and want clients to comment on the frame.",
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
      { title: "Video review and editing", body: "Frame-pinned comments and numbered versions for video, and a browser photo editor with RAW files and HDR merge." },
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
        a: "No. Clients pay by card, Apple Pay, Google Pay or optional ACH through your own Stripe account, from a link with no login.",
      },
      {
        q: "Do both build property websites?",
        a: "Yes. Spiro includes property websites and marketing kits. ShootPortal builds a property website in six designs plus a social kit, and lets you sell them to agents.",
      },
    ],
    blog: ["best-real-estate-photography-software", "best-aryeo-alternatives", "best-hdphotohub-alternatives"],
  },
];

export const COMPARE_INDEX = {
  path: "/compare",
  title: "Compare ShootPortal to Aryeo, HoneyBook & More",
  description:
    "Fair, dated comparisons of ShootPortal with Aryeo, HDPhotoHub, HoneyBook, Dubsado, Tonomo and Spiro: prices, features, and where each one wins.",
} as const;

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
