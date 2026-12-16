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
          "U.S. towns only. Town lists come from U.S. Census data; the radius is 10 to 100 miles.",
          "Each page's copy comes from a written template library (no AI) and mentions only services you sell, plus local portfolio work, your testimonials, an FAQ and Book a Shoot.",
          "A map of your area with interstates and highway numbers, drawn from Census boundary data with no map fees.",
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
          "Bing and other IndexNow engines are notified of changed pages in batches every 10 minutes. With Search Console connected, your sitemap is resubmitted to Google when pages change.",
        ],
        href: "/local-seo-for-photographers",
      },
      {
        id: "seo-dashboard",
        name: "SEO & Visibility dashboard",
        summary:
          "A checklist, website health and every published page in one place, plus Google Search Console clicks, impressions, positions and top searches once you connect it.",
        details: [
          "With Search Console connected: index status per page and a button to resubmit the sitemap.",
          "A Google Business Profile setup guide and a review link with a QR code.",
          "Connect your Google account to manage a verified Google Business Profile: edit profile details, hours and services, reply to reviews, publish posts and photos, and see performance.",
        ],
        href: "/local-seo-for-photographers",
      },
      {
        id: "portfolio",
        name: "Portfolio from delivered work",
        summary:
          "Delivered projects show up as suggestions, and you publish the photos you choose to your portfolio and the matching city page. Nothing goes public until you publish it.",
        details: ["Property addresses and client names are never shown."],
        href: "/real-estate-photography-website",
      },
      {
        id: "instant-booking",
        name: "Instant Booking",
        summary:
          "After sending a request, clients pick an open time that already accounts for your working hours, service lengths, buffers, existing shoots, calendar busy times and driving time between shoots.",
        details: [
          "Set it to off, optional or required. Clients always send the request first, and booking never requires a payment.",
          "Driving times come from Google route data without live traffic, plus a safety margin you set.",
          "Times are held for 10 minutes while the client finishes, so two clients can't book the same slot.",
          "Owners can override a conflict, with a logged reason.",
          "Or offer up to 3 checked times for the client to choose from before the shoot is confirmed, and send each client a personal booking link.",
        ],
        href: "/photography-booking-software",
      },
      {
        id: "request-form",
        name: "Request form and instant estimate",
        summary:
          "Clients fill in a request with address lookup and your service catalog, and see a preliminary estimate from your prices, including travel fees by driving distance.",
        details: [
          "Travel fees per mile with free miles, or by distance tiers, measured from your business address, with a maximum: a trip that would cost more is quoted by hand.",
          "Addresses outside your area can require a quote.",
          "Address lookup covers U.S. addresses.",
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
          "Send estimates with versions, a \"valid until\" date and a PDF, and the client approves or requests changes online.",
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
          "One client signs each document. There is no signing order and no automatic signing reminder; you can resend the link by hand.",
          "There are no contract templates or contract builder: you bring the PDF.",
        ],
      },
      {
        id: "calendar",
        name: "Calendar",
        summary:
          "Month, week, day and agenda views with drive time between shoots and a color per photographer, with shoots sent to Google Calendar or Outlook.",
        details: [
          "Google Calendar: shoots are written to the calendar you choose, busy times block booking, and your Google events show on the ShootPortal calendar. Each team member can connect a personal Google calendar.",
          "Outlook and Microsoft 365 (one connection for the business): shoots are written to Outlook, your Outlook events show on the calendar, and busy times block the owner's availability.",
          "Shoots sync one way: moving a shoot's event in Google or Outlook does not move the shoot in ShootPortal.",
          "Shoot reminders by email 2, 12, 24 or 48 hours before.",
        ],
        href: "/real-estate-photography-workflow-software",
      },
      {
        id: "pipeline",
        name: "Projects pipeline",
        summary: "Every job moves through 8 fixed stages from New Request to Delivered, with stage names your clients understand.",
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
        summary: "One message thread per client, where each message can be tagged to a project, with email notifications.",
        details: ["Text messages up to 5,000 characters, with no file attachments. Unsend within 3 minutes if it has not been read."],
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
          "Client emails triggered by your own actions show a preview first, and you choose whether each one sends.",
          "Deposits as a percent or a fixed amount.",
          "A follow-up reminder when a proposal, scheduling, review or final payment has waited 24 hours, 3 days or 7 days.",
        ],
        href: "/real-estate-photography-workflow-software",
      },
      {
        id: "photo-editor",
        name: "Photo editor",
        summary:
          "Edit in the browser, open RAW files, merge bracketed shots into HDR, and save back to the project.",
        details: [
          "Opens 38 RAW file types, including CR2, CR3, NEF, ARW, RAF and DNG (DJI and Apple ProRAW), by editing the full-size JPEG the camera stores in the file (not full RAW processing). The RAW original is kept.",
          "HDR merge of 2 to 9 bracketed photos, with auto-align and deghosting.",
          "Copy and paste adjustments across up to 200 photos per session, and compare with the original.",
          "Keeps the original plus the 5 most recent edits.",
        ],
        href: "/real-estate-photo-editor",
      },
      {
        id: "video-review",
        name: "Video review",
        summary:
          "Clients leave time-stamped comments, optionally pinned to a spot on the frame, you reply and resolve them, upload new versions, and the client approves or rejects each deliverable.",
        details: [],
        href: "/video-review-approval-software",
      },
      {
        id: "delivery",
        name: "Media library and delivery",
        summary:
          "Deliver through a branded client portal with full-size (original), MLS-size (2048px) and ZIP downloads, optionally locked until the project is Delivered.",
        details: [
          "Full payment can move a project to Delivered automatically; a deposit alone does not unlock downloads.",
          "Share links for a photo or a folder, with view, download or upload access and an optional expiry.",
          "ZIP downloads skip any single file over 400 MB.",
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
          "Clients pay by card, Apple Pay or Google Pay, or ACH bank transfer when your Stripe account supports it, straight to your own Stripe account, and ShootPortal takes 0% of what they pay.",
        details: [
          "Deposits and balances, payment links that need no login, and PDF receipts.",
          "Optionally pass the card fee to the client, up to 3%. It is never added to ACH payments.",
          "U.S. dollars only. No sales tax lines, payment plans or tips; refunds are issued in Stripe.",
          "Payments are reconciled daily.",
        ],
        href: "/photography-invoicing-software",
      },
      {
        id: "property-websites",
        name: "Property websites",
        summary:
          "Every listing you shoot can become a property website in one of six designs, built from the project's photos, video and tours.",
        details: [
          "Designs: Modern, Luxury, Coastal, Architectural, Showcase and Editorial.",
          "9 sections you can reorder, status labels (For Sale, Coming Soon, Pending, Sold, For Lease), and a view count in the editor.",
          "Each agent's branding is saved, and one switch makes the site unbranded for MLS use.",
          "Visitors contact the agent through phone and email links; there is no lead form or map.",
          "Lives at its own address, such as listings.yourbusiness.com/27-harbor-light-lane, or on your portal address.",
        ],
        href: "/property-websites",
      },
      {
        id: "social-kit",
        name: "Social Media Kit",
        summary:
          "5 posts, 3 Stories, a carousel of up to 10 slides and a US Letter print flyer with a QR code to the property website, in 3 styles, made from the listing and downloaded as PNG, PDF or ZIP.",
        details: [],
        href: "/property-websites",
      },
      {
        id: "add-ons",
        name: "Selling add-ons",
        summary:
          "Include the property website and Social Media Kit free or sell them (defaults $49 and $29); the agent pays by card or adds them to the invoice, and the money goes to you.",
        details: [
          "Set each product to Included, Paid add-on or not offered, with an optional bundle price and overrides per project.",
          "Clients see the offer in their portal once you turn on Show to clients. A refund takes the site offline.",
          "Paying by card needs Stripe connected; otherwise the add-on goes on the invoice.",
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
        summary: "Add photographers and editors with 31 permissions, 4 presets, and assignments per project. Staff accounts are free and unlimited.",
        details: ["Admin seats depend on the plan. Billing, staff management, domains, Stripe and a few other settings stay with admins."],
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
        details: [
          "Covers shoots, late cancels and manual adjustments, so editors are paid through adjustments.",
          "Staff see their own pay. ShootPortal does not send the money.",
        ],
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
          "Import past payments from a Stripe export or any CSV with date and amount columns (for example from Square, PayPal or QuickBooks), matched to existing clients by email.",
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
          "Your client portal installs to a phone's Home Screen under your business's name and icon. Owners and admins can turn on push notifications; clients get email and in-app notifications.",
        details: [],
        href: "/photography-client-portal",
      },
      {
        id: "academy",
        name: "ShootPortal Academy",
        summary: "21 short video lessons in 8 modules that cover every part of the app, plus a client guide, with a certificate.",
        details: [],
      },
      {
        id: "w9",
        name: "W-9",
        summary: "Generate your business's own W-9 and send it to a client through an encrypted link that can be downloaded once and expires after 7 days.",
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
  "No. Clients don't need to create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too. Clients who want a password can set one later. For anyone else, such as a co-listing agent, send a view-only link, or an email invite that can expire.";

/**
 * The one e-sign sentence for marketing copy. Source: src/lib/esign/* (#121): one PDF from a project's
 * Files, owner and client fields, login-free client link, signed copy + certificate saved to Files.
 */
export const ESIGN_SENTENCE =
  "You can e-sign PDFs: upload your own contract to a project's Files, place the fields, and one client signs from a login-free link. There are no contract templates, so you bring the PDF.";

/** What ShootPortal does not do. Stated plainly on /features, /pricing and in llms.txt. */
export const NOT_INCLUDED: readonly string[] = [
  "Contract templates or a contract builder (you can e-sign your own PDF contracts)",
  "Client questionnaires",
  "Print sales and online stores",
  "Zillow Showcase delivery",
  "Syndication to the MLS or Zillow",
  "Full accounting or QuickBooks and Xero sync (keep your accounting app)",
  "Lead-capture forms on property websites (visitors contact the agent by phone and email links)",
  "HEIC photo uploads",
  "Text message (SMS) notifications",
  "Native iOS or Android apps (the portal installs from the browser)",
  "Sales tax, payment plans or currencies other than U.S. dollars",
  "Zapier integration",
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
