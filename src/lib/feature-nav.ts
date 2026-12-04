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
    label: "Win the job",
    links: [
      { href: "/real-estate-photography-website", title: "Website", description: "Six designs, live after setup." },
      { href: "/local-seo-for-photographers", title: "Service areas & SEO", description: "A page and map for every city." },
      { href: "/photography-booking-software", title: "Instant Booking", description: "Clients pick a real open time." },
      { href: "/features#portfolio", title: "Portfolio", description: "Publish delivered work in one click." },
    ],
  },
  {
    key: "run",
    label: "Run the job",
    links: [
      { href: "/features#proposals", title: "Estimates & proposals", description: "Versions, PDF, online approval." },
      { href: "/features#calendar", title: "Calendar", description: "Drive time, Google and Outlook." },
      { href: "/real-estate-photography-crm", title: "Clients (CRM)", description: "Every agent and job in one place." },
      { href: "/real-estate-photo-editor", title: "Photo editor", description: "RAW and HDR merge in the browser." },
      { href: "/video-review-approval-software", title: "Video review", description: "Comments pinned to the frame." },
      { href: "/photo-video-delivery-software", title: "Delivery", description: "Branded portal, MLS and ZIP downloads." },
      { href: "/real-estate-photography-workflow-software", title: "Automations", description: "What runs on its own while you shoot." },
    ],
  },
  {
    key: "earn",
    label: "Earn more",
    links: [
      { href: "/photography-invoicing-software", title: "Payments", description: "Paid to your Stripe. 0% to us." },
      { href: "/property-websites", title: "Property websites", description: "Six designs to sell to agents." },
      { href: "/features#social-kit", title: "Social media kit", description: "Posts, Stories and a flyer." },
    ],
  },
  {
    key: "team",
    label: "Team & business",
    links: [
      { href: "/team-scheduling-and-pay", title: "Team & pay", description: "Staff, schedules and pay statements." },
      { href: "/photography-business-analytics", title: "Analytics", description: "Revenue, pipeline and trends." },
      { href: "/photography-client-portal", title: "Client portal", description: "Your brand: approvals, payments, downloads." },
    ],
  },
];

export const AUDIENCE_MENU: readonly NavLink[] = [
  { href: "/real-estate-photography-software", title: "Real estate photographers", description: "Listings from request to MLS download." },
  { href: "/drone-business-management-software", title: "Drone pilots", description: "Quotes, travel fees, video review, delivery." },
  { href: "/photography-business-management-software", title: "Photography businesses", description: "Any client-commissioned photo or video work." },
];

/** Comparisons: the /compare pages (src/lib/compare/competitors.ts). */
export const COMPARE_MENU: readonly NavLink[] = [
  { href: "/compare/aryeo", title: "vs Aryeo", description: "Listing caps, Showcase, websites." },
  { href: "/compare/hdphotohub", title: "vs HDPhotoHub", description: "Flat price vs per delivery." },
  { href: "/compare/honeybook", title: "vs HoneyBook", description: "CRM vs shoot-to-delivery." },
  { href: "/compare", title: "All comparisons", description: "Dubsado, Tonomo, Spiro and more." },
];

export const RESOURCE_MENU: readonly NavLink[] = [
  { href: "/blog", title: "Blog", description: "Guides on pricing, delivery and running the business." },
  { href: "/tools", title: "Free tools", description: "Pricing calculators and a quote builder." },
  { href: "/resources", title: "Templates", description: "Price sheets, quotes, invoices and checklists." },
];
