import type { BlogSlug } from "@/lib/blog/slugs";

/**
 * Commercial SEO landing pages ("Solutions"). One entry drives the page's metadata,
 * the marketing nav/footer menus, the sitemap, and analytics CTA ids. Keyword
 * ownership and intent rules: docs/SEO-KEYWORD-MAP.md.
 *
 * To add a page: add an entry here, create src/app/(marketing)/<slug>/page.tsx,
 * and add the slug to RESERVED_APP_ROUTE_SLUGS.
 */

export type SolutionKey =
  | "real-estate-software"
  | "drone-software"
  | "client-portal"
  | "crm"
  | "media-delivery"
  | "booking"
  | "invoicing"
  | "video-review"
  | "workflow"
  | "business-management"
  | "website-builder"
  | "property-websites"
  | "local-seo"
  | "team"
  | "analytics"
  | "photo-editor";

/** Menu groups (nav dropdown, mobile panel, footer). */
export type SolutionGroup = "business" | "growth" | "operations" | "experience";

export const SOLUTION_GROUPS: readonly { key: SolutionGroup; label: string }[] = [
  { key: "business", label: "By business" },
  { key: "growth", label: "Get found and earn more" },
  { key: "operations", label: "Run the business" },
  { key: "experience", label: "Client experience" },
];

export type SolutionPage = {
  key: SolutionKey;
  group: SolutionGroup;
  slug: string;
  path: `/${string}`;
  /** Menu label and one-liner. */
  navTitle: string;
  navDescription: string;
  /** <title> without the site suffix (the root template appends " | ShootPortal"). */
  seoTitle: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: readonly string[];
  /** Articles that cover the research/how-to side of this topic. */
  relatedArticles: readonly BlogSlug[];
};

export const SOLUTION_PAGES: readonly SolutionPage[] = [
  {
    key: "website-builder",
    group: "growth",
    slug: "real-estate-photography-website",
    path: "/real-estate-photography-website",
    navTitle: "Website builder",
    navDescription: "Six designs, booking built in, live in minutes.",
    seoTitle: "Real Estate Photography Website Builder",
    description:
      "A website for your photography business in minutes: six designs, portfolio, city pages and a Book a Shoot button that starts the job. Included.",
    primaryKeyword: "real estate photography website",
    secondaryKeywords: [
      "real estate photographer website builder",
      "photography website builder with booking",
      "drone photography website",
      "real estate photography website template",
    ],
    relatedArticles: [
      "best-website-builder-for-real-estate-photographers",
      "how-to-get-real-estate-photography-clients",
      "how-to-start-real-estate-photography-business",
    ],
  },
  {
    key: "local-seo",
    group: "growth",
    slug: "local-seo-for-photographers",
    path: "/local-seo-for-photographers",
    navTitle: "Local SEO & service areas",
    navDescription: "A page and a map for every city you serve.",
    seoTitle: "Local SEO for Photographers: City Pages & Maps",
    description:
      "A page and a map for every city you serve, structured data, search-engine notification and an SEO dashboard with Google Search Console. Included.",
    primaryKeyword: "local seo for photographers",
    secondaryKeywords: [
      "real estate photography seo",
      "photographer service area pages",
      "seo for drone photography business",
    ],
    relatedArticles: [
      "local-seo-for-real-estate-photographers",
      "how-to-get-real-estate-photography-clients",
      "how-to-start-drone-photography-business",
    ],
  },
  {
    key: "property-websites",
    group: "growth",
    slug: "property-websites",
    path: "/property-websites",
    navTitle: "Property websites",
    navDescription: "A site for every listing, included or sold as an add-on.",
    seoTitle: "Single Property Websites for Photographers",
    description:
      "Property websites built from your delivered listings in six designs, with a social media kit and flyer. Include them or sell them to agents and keep 100%.",
    primaryKeyword: "single property website",
    secondaryKeywords: [
      "property website for realtors",
      "real estate listing website",
      "property websites for real estate photographers",
      "listing marketing kit",
    ],
    relatedArticles: [
      "how-to-sell-property-websites-to-agents",
      "how-to-deliver-real-estate-photos",
      "best-aryeo-alternatives",
    ],
  },
  {
    key: "real-estate-software",
    group: "business",
    slug: "real-estate-photography-software",
    path: "/real-estate-photography-software",
    navTitle: "Real estate photographers",
    navDescription: "Listing shoots, from agent request to MLS download.",
    seoTitle: "Real Estate Photography Software for Listings",
    description:
      "Real estate photography software for listing shoots: agent records, travel fees, deposits, MLS-size downloads you can lock until paid, and property websites to sell.",
    primaryKeyword: "real estate photography software",
    secondaryKeywords: [
      "real estate photography business software",
      "real estate photography management software",
      "real estate media software",
      "software for real estate photographers",
      "real estate media business management",
    ],
    relatedArticles: [
      "best-real-estate-photography-software",
      "shootportal-vs-aryeo-vs-hdphotohub",
      "real-estate-photography-automation",
    ],
  },
  {
    key: "drone-software",
    group: "business",
    slug: "drone-business-management-software",
    path: "/drone-business-management-software",
    navTitle: "Drone pilots",
    navDescription: "The client side of commercial drone work.",
    seoTitle: "Drone Business Management Software",
    description:
      "Drone business software for client work: a website and city pages, quotes with travel fees, scheduling, video review, payments and delivery.",
    primaryKeyword: "drone business management software",
    secondaryKeywords: [
      "drone photography business software",
      "drone client management software",
      "drone photography CRM",
      "software for commercial drone pilots",
      "drone videography business software",
    ],
    relatedArticles: [
      "best-drone-business-management-software",
      "drone-photography-pricing-guide",
      "how-to-start-drone-photography-business",
    ],
  },
  {
    key: "client-portal",
    group: "experience",
    slug: "photography-client-portal",
    path: "/photography-client-portal",
    navTitle: "Client portal",
    navDescription: "One branded link for every client and job.",
    seoTitle: "Client Portal for Photographers: Branded, No Login",
    description:
      "A photography client portal with your logo and domain where clients approve estimates, confirm shoot times, review media, pay, and download. Start free.",
    primaryKeyword: "client portal for photographers",
    secondaryKeywords: [
      "client portal for photographers",
      "branded photography client portal",
      "client portal for videographers",
      "photography client delivery portal",
    ],
    relatedArticles: [
      "best-photography-client-portals",
      "how-to-create-photography-client-portal",
      "how-to-deliver-real-estate-photos",
    ],
  },
  {
    key: "crm",
    group: "operations",
    slug: "real-estate-photography-crm",
    path: "/real-estate-photography-crm",
    navTitle: "Client management",
    navDescription: "Agents, properties, and history in one record.",
    seoTitle: "CRM for Real Estate Photographers & Drone Businesses",
    description:
      "A real estate photography CRM that keeps every agent, property, project, message and balance on one record. Built for repeat listing work. Try it free.",
    primaryKeyword: "CRM for real estate photographers",
    secondaryKeywords: [
      "CRM for real estate photographers",
      "real estate photography client management",
      "real estate media client management",
      "photographer CRM software",
    ],
    relatedArticles: [
      "best-photography-crm-software",
      "real-estate-photography-client-management",
      "how-to-get-real-estate-photography-clients",
    ],
  },
  {
    key: "media-delivery",
    group: "experience",
    slug: "photo-video-delivery-software",
    path: "/photo-video-delivery-software",
    navTitle: "Photo & video delivery",
    navDescription: "Galleries, review rounds, and paid downloads.",
    seoTitle: "Photo and Video Delivery Software",
    description:
      "Photo and video delivery with branded galleries, time-stamped video review, full-size or MLS downloads, and downloads that unlock on full payment. Free trial.",
    primaryKeyword: "photo and video delivery software",
    secondaryKeywords: [
      "photo delivery software",
      "video delivery platform",
      "photography client delivery software",
      "professional photo delivery",
      "media delivery platform",
    ],
    relatedArticles: [
      "best-photo-video-delivery-platforms",
      "how-to-send-large-video-files-to-clients",
      "google-drive-vs-dropbox-photo-delivery",
    ],
  },
  {
    key: "booking",
    group: "operations",
    slug: "photography-booking-software",
    path: "/photography-booking-software",
    navTitle: "Booking & scheduling",
    navDescription: "From client request to confirmed shoot.",
    seoTitle: "Photography Booking Software: Instant Booking",
    description:
      "Clients request a shoot, get an instant estimate, then pick a real open time checked against your hours, drive time and Google or Outlook calendar.",
    primaryKeyword: "photography booking software",
    secondaryKeywords: [
      "photography scheduling software",
      "photographer scheduling software",
      "photography appointment booking",
      "client booking software for photographers",
    ],
    relatedArticles: [
      "best-real-estate-photography-booking-software",
      "photography-workflow-automation",
      "how-to-get-real-estate-photography-clients",
    ],
  },
  {
    key: "invoicing",
    group: "operations",
    slug: "photography-invoicing-software",
    path: "/photography-invoicing-software",
    navTitle: "Invoicing & payments",
    navDescription: "Estimates, deposits, and card payments per job.",
    seoTitle: "Photography Invoicing & Payment Software",
    description:
      "Photography invoicing that ties estimates, deposits, payment links and receipts to each project, paid to your own Stripe account. ShootPortal takes 0%.",
    primaryKeyword: "photography invoicing software",
    secondaryKeywords: [
      "photography payment software",
      "invoicing software for photographers",
      "photographer invoice management",
      "real estate photography invoicing",
      "drone photography invoicing software",
    ],
    relatedArticles: [
      "best-photography-invoicing-software",
      "get-paid-before-delivering-real-estate-photos",
      "real-estate-photography-pricing-guide",
    ],
  },
  {
    key: "video-review",
    group: "experience",
    slug: "video-review-approval-software",
    path: "/video-review-approval-software",
    navTitle: "Video review & approval",
    navDescription: "Time-stamped client feedback and versions.",
    seoTitle: "Video Review and Approval Software for Clients",
    description:
      "Video review software where clients leave time-stamped comments, you post new versions, and clients approve the final cut in their portal. Free trial.",
    primaryKeyword: "video review and approval software",
    secondaryKeywords: [
      "video approval software",
      "client video review platform",
      "video feedback software",
      "time-stamped video comments",
      "video review software for videographers",
    ],
    relatedArticles: [
      "best-video-review-approval-software",
      "how-to-send-large-video-files-to-clients",
      "best-photo-video-delivery-platforms",
    ],
  },
  {
    key: "workflow",
    group: "operations",
    slug: "real-estate-photography-workflow-software",
    path: "/real-estate-photography-workflow-software",
    navTitle: "Workflow automation",
    navDescription: "Every step that runs on its own, and when.",
    seoTitle: "Real Estate Photography Workflow Software",
    description:
      "What runs on its own: estimates, status emails, payment links, receipts, reminders and downloads that unlock on payment. When each fires. Free trial.",
    primaryKeyword: "real estate photography workflow software",
    secondaryKeywords: [
      "real estate photography workflow automation",
      "automated real estate photography workflow",
      "real estate media workflow software",
      "photography business automation",
    ],
    relatedArticles: [
      "real-estate-photography-automation",
      "photography-workflow-automation",
      "best-real-estate-photography-software",
    ],
  },
  {
    key: "business-management",
    group: "business",
    slug: "photography-business-management-software",
    path: "/photography-business-management-software",
    navTitle: "Photography businesses",
    navDescription: "For video, commercial, and brand client work.",
    seoTitle: "All-in-One Photography Business Software",
    description:
      "Photography business management software for videographers and commercial shooters: proposals, deposits, video review and large file delivery.",
    primaryKeyword: "all-in-one photography business software",
    secondaryKeywords: [
      "all-in-one photography business software",
      "photography studio management software",
      "photographer business software",
      "photography project management software",
      "business management for photographers",
    ],
    relatedArticles: [
      "best-photography-crm-software",
      "how-to-start-real-estate-photography-business",
      "how-to-start-drone-photography-business",
    ],
  },
  {
    key: "team",
    group: "operations",
    slug: "team-scheduling-and-pay",
    path: "/team-scheduling-and-pay",
    navTitle: "Team & pay",
    navDescription: "Staff, team schedules and pay statements.",
    seoTitle: "Photography Team Scheduling & Pay Software",
    description:
      "Add photographers and editors with their own permissions, book shoots across your team, and pay photographers with pay plans, statements and pay stub PDFs.",
    primaryKeyword: "photography team management software",
    secondaryKeywords: [
      "pay photographers per shoot",
      "photographer pay statements",
      "real estate photography team scheduling",
      "second shooter pay",
    ],
    relatedArticles: [
      "how-to-start-real-estate-photography-business",
      "photography-workflow-automation",
      "real-estate-photography-client-management",
    ],
  },
  {
    key: "analytics",
    group: "operations",
    slug: "photography-business-analytics",
    path: "/photography-business-analytics",
    navTitle: "Business analytics",
    navDescription: "Revenue, pipeline and trends at a glance.",
    seoTitle: "Photography Business Analytics Dashboard",
    description:
      "See revenue against the prior period, your pipeline from new request to awaiting payment, projects by service, and revenue by day, week or month.",
    primaryKeyword: "photography business analytics",
    secondaryKeywords: [
      "photography business dashboard",
      "photography revenue tracking",
      "real estate photography KPIs",
    ],
    relatedArticles: [
      "real-estate-photography-pricing-guide",
      "get-paid-before-delivering-real-estate-photos",
      "how-to-start-real-estate-photography-business",
    ],
  },
  {
    key: "photo-editor",
    group: "operations",
    slug: "real-estate-photo-editor",
    path: "/real-estate-photo-editor",
    navTitle: "Photo editor",
    navDescription: "Opens RAW files and merges HDR in the browser.",
    seoTitle: "Real Estate Photo Editor: RAW & HDR Merge",
    description:
      "Edit listing photos in the browser: open RAW files from 38 camera formats via their embedded JPEG, merge HDR brackets, paste edits across a batch, save to the project.",
    primaryKeyword: "real estate photo editing software",
    secondaryKeywords: [
      "HDR merge online",
      "edit RAW photos in browser",
      "real estate HDR editing",
      "DJI DNG editor",
    ],
    relatedArticles: [
      "how-to-deliver-real-estate-photos",
      "real-estate-photography-pricing-guide",
      "photography-workflow-automation",
    ],
  },
];

export function solutionsInGroup(group: SolutionGroup): SolutionPage[] {
  return SOLUTION_PAGES.filter((p) => p.group === group);
}

export function getSolutionPage(key: SolutionKey): SolutionPage {
  const page = SOLUTION_PAGES.find((p) => p.key === key);
  if (!page) throw new Error(`Unknown solution page: ${key}`);
  return page;
}

export type CtaPlacement = "hero" | "demo" | "mid" | "pricing" | "final";

/** Analytics CTA id convention: seo:<page-key>:<placement>. */
export function solutionCtaId(key: SolutionKey, placement: CtaPlacement): string {
  return `seo:${key}:${placement}`;
}
