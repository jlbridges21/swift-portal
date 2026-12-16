/**
 * The product fact sheet: one sentence per feature, grouped the way the marketing site tells the
 * story (Get booked, Run the job, Get paid, Grow). It feeds /llms.txt,
 * /llms-full.txt and /features, so every claim lives in one place. Source of truth:
 * docs/marketing/MARKETING-SITE-AUDIT-2026-12.md §2. Keep each fact true of the code on main;
 * never add rankings promises, ratings or customer counts here.
 */

export type ProductFact = {
  /** Stable id, used as the /features anchor. */
  id: string;
  name: string;
  /** One sentence that stands on its own (quotable by search engines and AI assistants). */
  summary: string;
  /** Specifics for /llms-full.txt and the /features detail list. */
  details: readonly string[];
  /** The page that covers this feature in depth, when there is one. */
  href?: `/${string}`;
};

export type ProductFactGroup = {
  key: "win" | "run" | "earn" | "team";
  label: string;
  blurb: string;
  facts: readonly ProductFact[];
};

export const PRODUCT_FACT_GROUPS: readonly ProductFactGroup[] = [
  {
    key: "win",
    label: "Get booked",
    blurb: "Get found on Google, look professional, and let clients book.",
    facts: [
      {
        id: "website",
        name: "Business website",
        summary:
          "Setup builds a business website from your services and branding in one of six designs, and it is live at your ShootPortal address right away.",
        details: [
          "Six designs: Modern, Luxury, Cinematic, Studio, Architectural and Minimal.",
          "Pages: Home, Portfolio, Services, About, FAQ, Service Areas, Contact and Book a Shoot.",
          "Connect your own domain and add up to 30 redirects from an old site.",
          "Up to 24 testimonials, social links, and an optional \"Powered by ShootPortal\" credit you can turn off.",
        ],
        href: "/real-estate-photography-website",
      },
      {
        id: "service-areas",
        name: "Service area pages",
        summary:
          "Pick the towns you serve by ZIP code and radius or by name, and ShootPortal publishes a page for each one, up to 1,000 cities.",
        details: [
          "Town lists come from U.S. Census data; the radius is 10 to 100 miles.",
          "Each page's copy comes from a written template library (no AI) and mentions only services you sell, plus local portfolio work, reviews, an FAQ and Book a Shoot.",
          "A map of your area with interstates and highway numbers, drawn on the server with no map fees.",
        ],
        href: "/local-seo-for-photographers",
      },
      {
        id: "technical-seo",
        name: "Technical SEO",
        summary:
          "Every website gets a sitemap, share images for social posts, and the behind-the-scenes markup search engines read, and search engines are told when pages change.",
        details: [
          "Pages describe your business, services and FAQs in the format Google reads for local businesses.",
          "Bing and other engines are notified the moment a page changes; Google picks changes up from your sitemap.",
        ],
        href: "/local-seo-for-photographers",
      },
      {
        id: "seo-dashboard",
        name: "SEO & Visibility dashboard",
        summary:
          "A checklist, website health and every published page in one place, plus Google Search Console clicks, impressions, positions and top searches once you connect it.",
        details: [
          "Index status per page and a button to resubmit the sitemap.",
          "A Google Business Profile setup guide and a review link with a QR code. Managing the profile inside ShootPortal is not generally available.",
        ],
        href: "/local-seo-for-photographers",
      },
      {
        id: "portfolio",
        name: "Portfolio from delivered work",
        summary:
          "Delivered projects show up as suggestions, and one click publishes the photos you choose to your portfolio and the matching city page.",
        details: ["Property addresses and client names are never shown."],
        href: "/real-estate-photography-website",
      },
      {
        id: "instant-booking",
        name: "Instant Booking",
        summary:
          "Clients pick an open time that already accounts for your working hours, service lengths, buffers, existing shoots, calendar busy times and real drive time between shoots.",
        details: [
          "Set it to off, optional or required.",
          "Times are held for 10 minutes while the client finishes, so two clients can't book the same slot.",
          "Owners can override a conflict, with a logged reason.",
          "Or offer up to 3 checked times for the client to choose from, and give each client a personal booking link.",
        ],
        href: "/photography-booking-software",
      },
      {
        id: "request-form",
        name: "Request form and instant estimate",
        summary:
          "Clients fill in a request with address lookup and your service catalog, and see a preliminary estimate from your prices, including travel fees by driving distance.",
        details: [
          "Travel fees per mile with free miles, or by distance tiers, with a maximum: a trip that would cost more is quoted by hand.",
          "Addresses outside your area can require a quote.",
        ],
        href: "/photography-booking-software",
      },
    ],
  },
  {
    key: "run",
    label: "Run the job",
    blurb: "Every shoot from request to delivery, in one place.",
    facts: [
      {
        id: "proposals",
        name: "Estimates and proposals",
        summary:
          "Send estimates with versions, an expiry date and a PDF, and the client approves or requests changes online.",
        details: ["Discounts per line item or on the whole estimate."],
        href: "/photography-invoicing-software",
      },
      {
        id: "esign",
        name: "PDF e-signatures",
        summary:
          "Upload your own contract or agreement as a PDF to a project's Files, place signature, initials, date, name, text and checkbox fields, and email the client a login-free link to sign it.",
        details: [
          "You can sign your own fields before sending. The client signs from the link without an account.",
          "The signed PDF is saved back to the project's Files with a signature certificate: who signed, when, from which IP address, and the original file's fingerprint.",
          "There are no contract templates or contract builder: you bring the PDF.",
        ],
      },
      {
        id: "calendar",
        name: "Calendar",
        summary:
          "Month, week, day and agenda views with drive time between shoots and a color per photographer, synced with Google Calendar and Outlook.",
        details: [
          "Google Calendar: shoots are written to the calendar you choose, busy times block booking, and your Google events show on the ShootPortal calendar. Each team member can connect a personal Google calendar.",
          "Outlook and Microsoft 365 (owner account): writes events and blocks busy times.",
          "Shoot reminders 2, 12, 24 or 48 hours before.",
        ],
        href: "/real-estate-photography-workflow-software",
      },
      {
        id: "pipeline",
        name: "Projects pipeline",
        summary: "Every job moves through 8 stages from New Request to Delivered, with stage names your clients understand.",
        details: [],
        href: "/real-estate-photography-workflow-software",
      },
      {
        id: "crm",
        name: "Client CRM",
        summary: "Every agent and client with their projects, balances and activity in one record.",
        details: [],
        href: "/real-estate-photography-crm",
      },
      {
        id: "messages",
        name: "Messages",
        summary: "Client and business message threads live on the project, with email notifications.",
        details: [],
        href: "/photography-client-portal",
      },
      {
        id: "client-access",
        name: "Client access without an account",
        summary:
          "Clients never create an account or a password: the link in each project email opens their project in your branded portal, already signed in.",
        details: [
          "From that link the client approves, pays, downloads, messages you and comments on videos. Each link opens only that client's project and works for 45 days.",
          "Payment links and the request form need no login. Clients who want one can set a password later and sign in directly.",
          "For anyone else, send a view-only link or an email invite, one-time or reusable, with an expiry date. Email invitees can comment on videos; view-only visitors can watch and download.",
        ],
        href: "/photography-client-portal",
      },
      {
        id: "automations",
        name: "Automations",
        summary:
          "Client emails, payment links on approval, deposits, receipts, reminders and moving a paid job to Delivered all happen on their own.",
        details: [
          "Hold any automatic email for review before it sends.",
          "Deposits as a percent or a fixed amount.",
          "Reminders after 24 hours, 3 days or 7 days.",
        ],
        href: "/real-estate-photography-workflow-software",
      },
      {
        id: "photo-editor",
        name: "Photo editor",
        summary:
          "Edit in the browser, open RAW files, merge bracketed shots into HDR, and save back to the project.",
        details: [
          "Opens about 40 RAW formats, including CR2, CR3, NEF, ARW, RAF and DNG (DJI and Apple ProRAW), by editing the full-size image the camera stores in the file. The RAW original is kept.",
          "HDR merge of 2 to 9 bracketed photos, with auto-align and deghosting.",
          "Copy and paste adjustments across a batch, and compare before and after.",
          "Keeps the original plus the 5 most recent edits.",
        ],
        href: "/real-estate-photo-editor",
      },
      {
        id: "video-review",
        name: "Video review",
        summary:
          "Clients leave time-stamped comments pinned to the frame, you reply and resolve them, and each deliverable is approved version by version.",
        details: [],
        href: "/video-review-approval-software",
      },
      {
        id: "delivery",
        name: "Media library and delivery",
        summary:
          "Deliver through a branded client portal with full-size (original), MLS-size (2048px) and ZIP downloads, optionally unlocked after payment.",
        details: [
          "Share links for a photo or a folder, with an expiry date.",
          "Public video pages and an embeddable player.",
          "Matterport, Kuula and CloudPano tours, and 3D model embeds.",
        ],
        href: "/photo-video-delivery-software",
      },
    ],
  },
  {
    key: "earn",
    label: "Get paid",
    blurb: "Get paid faster and sell more on every listing.",
    facts: [
      {
        id: "payments",
        name: "Payments",
        summary:
          "Clients pay by card, wallet or optional ACH through Stripe, straight to your own account, and ShootPortal takes 0% of what they pay.",
        details: [
          "Deposits and balances, payment links that need no login, and PDF receipts.",
          "Optionally pass the card fee to the client, up to 3%.",
          "Payments are reconciled daily.",
        ],
        href: "/photography-invoicing-software",
      },
      {
        id: "property-websites",
        name: "Property websites",
        summary:
          "Every delivered listing can become a property website in one of six designs, built from the project's photos, video and tours.",
        details: [
          "Designs: Modern, Luxury, Coastal, Architectural, Showcase and Editorial.",
          "9 sections you can reorder, status labels from Coming Soon to Sold, and view counts.",
          "Each agent's branding is saved, and there is an unbranded, MLS-safe version.",
          "Lives at its own address, such as listings.yourbusiness.com/27-harbor-light-lane, or on your portal address.",
        ],
        href: "/property-websites",
      },
      {
        id: "social-kit",
        name: "Social Media Kit",
        summary:
          "5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with a QR code, made from the listing and downloaded as a ZIP.",
        details: [],
        href: "/property-websites",
      },
      {
        id: "add-ons",
        name: "Selling add-ons",
        summary:
          "Include the property website and Social Media Kit free or sell them (defaults $49 and $29); the agent pays by card or adds them to the invoice, and the money goes to you.",
        details: [
          "Set each product to Included, Paid or Off, with an optional bundle price and overrides per project.",
          "The client sees an offer on delivery. A refund takes the site offline.",
          "Selling is off until you turn it on.",
        ],
        href: "/property-websites",
      },
    ],
  },
  {
    key: "team",
    label: "Grow",
    blurb: "Grow from solo to a team without new software.",
    facts: [
      {
        id: "staff",
        name: "Staff accounts",
        summary: "Add photographers and editors with more than two dozen permissions, presets, and assignments per project. Staff accounts are not limited.",
        details: [],
        href: "/team-scheduling-and-pay",
      },
      {
        id: "team-scheduling",
        name: "Team scheduling",
        summary:
          "Each photographer has a profile and availability, and booking offers the best combined times across your team.",
        details: [],
        href: "/team-scheduling-and-pay",
      },
      {
        id: "team-pay",
        name: "Team pay",
        summary:
          "Pay plans by the hour, shoot, service, percent, drive time or mileage, with pay periods, statements, pay stub PDFs and CSV exports for QuickBooks and Gusto.",
        details: ["Staff see their own pay."],
        href: "/team-scheduling-and-pay",
      },
      {
        id: "analytics",
        name: "Business analytics",
        summary:
          "Revenue, projects, clients and storage with change against the prior period, plus pipeline counts and revenue charts by day, week and month.",
        details: [
          "Revenue counted from payments received or invoices issued.",
          "Pipeline: new requests, quotes, upcoming shoots, editing, in review and awaiting payment.",
          "Projects by service, an activity feed, upcoming shoots and recent messages.",
          "Import past payments from a Stripe or spreadsheet CSV (Square, PayPal, QuickBooks).",
        ],
        href: "/photography-business-analytics",
      },
      {
        id: "branding",
        name: "Branding and domains",
        summary:
          "Your logo and colors on the portal, website, property sites, invoices and emails, with your own domains and email sent from your address.",
        details: [],
      },
      {
        id: "app",
        name: "Installable app",
        summary:
          "Your client portal installs to a phone's Home Screen under your business's name and icon, with push notifications.",
        details: [],
        href: "/photography-client-portal",
      },
      {
        id: "academy",
        name: "ShootPortal Academy",
        summary: "22 short video lessons in 8 modules that cover every part of the app, with a certificate.",
        details: [],
      },
      {
        id: "w9",
        name: "W-9",
        summary: "Generate a W-9 and send it to clients through an encrypted link.",
        details: [],
      },
    ],
  },
];

/**
 * The one answer to "Do clients need an account?", used by every FAQ on the site. Source:
 * src/lib/client-access-link.ts (the emailed link signs the client in), src/lib/portal-activation.ts
 * (password is optional), src/app/pay/[token] (login-free pay page), src/app/view/[token] (view-only
 * links) and src/lib/project-page-access.ts (email-share invitees can open video review).
 */
export const CLIENT_ACCESS_ANSWER =
  "No. Clients never create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too. Clients who want a password can set one later. For anyone else, such as a co-listing agent, send a view-only link or an email invite with an expiry date.";

/**
 * The one e-sign sentence for marketing copy. Source: src/lib/esign/* (#121): one PDF from a project's
 * Files, owner and client fields, login-free client link, signed copy + certificate saved to Files.
 */
export const ESIGN_SENTENCE =
  "You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and the client signs from a login-free link. There are no contract templates, so you bring the PDF.";

/** What ShootPortal does not do. Stated plainly on /features, /pricing and in llms.txt. */
export const NOT_INCLUDED: readonly string[] = [
  "Contract templates or a contract builder (you can e-sign your own PDF contracts)",
  "Client questionnaires",
  "Print sales and online stores",
  "Zillow Showcase delivery",
  "Syndication to the MLS or Zillow",
  "Full accounting (keep QuickBooks or Xero)",
  "Managing your Google Business Profile inside the app (in beta, not generally available)",
  "Lead-capture forms on property websites (visitors contact the agent by phone and email links)",
  "HEIC photos in the photo editor",
];

export type PriceFacts = {
  monthly: string | null;
  annual: string | null;
  trialDays: number;
  storageGb: number | null;
  /** True when the plan has no monthly project cap. */
  unlimitedProjects: boolean;
};

/** One plain-text pricing sentence built from the live plan. */
export function pricingSentence(p: PriceFacts): string {
  const parts: string[] = [];
  if (p.monthly) {
    parts.push(
      p.annual && p.annual !== p.monthly
        ? `ShootPortal costs ${p.monthly} per month, or ${p.annual} per month billed annually`
        : `ShootPortal costs ${p.monthly} per month`,
    );
  } else {
    parts.push("ShootPortal has one plan");
  }
  if (p.trialDays > 0) parts.push(`with a ${p.trialDays}-day free trial and no credit card`);
  const includes = [
    ...(p.unlimitedProjects ? ["unlimited projects and clients"] : []),
    ...(p.storageGb ? [`${p.storageGb} GB of storage`] : []),
    "no per-project fees",
    "0% of client payments",
  ];
  return `${parts.join(", ")}. One plan includes every feature: ${includes.slice(0, -1).join(", ")} and ${includes.at(-1)}. Cancel anytime.`;
}
