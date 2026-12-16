/**
 * The Features mega menu and the "Who it's for" menu. Feature links go to the page that covers the
 * feature in depth, or to its anchor on /features when there is no dedicated page. Anchors match the
 * ids in src/lib/product-facts.ts.
 */

export type NavLink = { href: string; title: string; description: string };

export type FeatureMenuColumn = { key: "win" | "run" | "earn" | "team"; label: string; links: readonly NavLink[] };

export const FEATURE_MENU: readonly FeatureMenuColumn[] = [
  {
    key: "win",
    label: "Get booked",
    links: [
      { href: "/real-estate-photography-website", title: "Website", description: "Six designs, live after setup." },
      { href: "/local-seo-for-photographers", title: "City pages & SEO", description: "A page and map for every town you serve." },
      { href: "/photography-booking-software", title: "Instant Booking", description: "Clients pick open times that respect your Google or Outlook calendar." },
    ],
  },
  {
    key: "run",
    label: "Run the job",
    links: [
      { href: "/real-estate-photography-crm", title: "Clients (CRM)", description: "Every agent and job in one place." },
      { href: "/real-estate-photo-editor", title: "Photo editor", description: "Opens RAW files, merges HDR brackets." },
      { href: "/video-review-approval-software", title: "Video review", description: "Time-stamped comments on every version." },
      { href: "/real-estate-photography-workflow-software", title: "Automations", description: "What runs on its own while you shoot." },
    ],
  },
  {
    key: "earn",
    label: "Get paid",
    links: [
      { href: "/photography-invoicing-software", title: "Payments", description: "Estimates, deposits, and payments to your Stripe." },
      { href: "/photography-client-portal", title: "Client portal", description: "Your brand: approvals, payments, downloads." },
      { href: "/photo-video-delivery-software", title: "Delivery", description: "MLS and full-size downloads, locked until delivery if you choose." },
    ],
  },
  {
    key: "team",
    label: "Grow",
    links: [
      { href: "/property-websites", title: "Property websites", description: "Sell a site and social kit for every listing." },
      { href: "/team-scheduling-and-pay", title: "Team & pay", description: "Staff, schedules and pay statements." },
      { href: "/photography-business-analytics", title: "Analytics", description: "Revenue, pipeline and trends." },
    ],
  },
];

export const AUDIENCE_MENU: readonly NavLink[] = [
  { href: "/real-estate-photography-software", title: "Real estate photographers", description: "Listing shoots, agent clients, MLS downloads." },
  { href: "/drone-business-management-software", title: "Drone pilots", description: "Quotes, travel fees, video review, delivery." },
  { href: "/photography-business-management-software", title: "Videographers & commercial", description: "Brand, event and commercial client work." },
];

/** Comparisons: the /compare pages (src/lib/compare/competitors.ts). */
export const COMPARE_MENU: readonly NavLink[] = [
  { href: "/compare/aryeo", title: "vs Aryeo", description: "Listing caps, Showcase, websites." },
  { href: "/compare/hdphotohub", title: "vs HDPhotoHub", description: "Flat price vs per delivery." },
  { href: "/compare/honeybook", title: "vs HoneyBook", description: "CRM vs shoot-to-delivery." },
  { href: "/compare", title: "All comparisons", description: "Pixieset, Studio Ninja, Frame.io and more." },
];

export const RESOURCE_MENU: readonly NavLink[] = [
  { href: "/blog", title: "Blog", description: "Guides on pricing, delivery and running the business." },
  { href: "/tools", title: "Free tools", description: "Pricing calculators and a quote builder." },
  { href: "/resources", title: "Templates", description: "Price sheets, quotes, invoices and checklists." },
];
