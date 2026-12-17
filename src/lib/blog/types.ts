import type { ReactNode } from "react";

/**
 * Blog content model. One article = one module in src/content/blog/ that
 * exports a `BlogArticle`. Routing, metadata, JSON-LD, sitemap entries, TOC,
 * related links, and CTAs are all derived from this object, so adding an
 * article never touches the route files.
 */

export const BLOG_CATEGORIES = [
  {
    slug: "software-comparisons",
    label: "Software Comparisons",
    description: "Side-by-side looks at the platforms media businesses actually evaluate.",
    hubTitle: "Photography software comparisons",
    seoTitle: "Photography Software Comparisons and Alternatives",
    metaDescription:
      "Honest comparisons of photography business software: CRMs, delivery, booking and invoicing tools, with prices checked on each vendor's site and dated.",
    intro:
      "These guides compare the software real estate photographers, drone pilots and videographers actually shortlist: CRMs, delivery platforms, booking and invoicing tools, and alternatives to Aryeo, HDPhotoHub, HoneyBook and Dubsado. Every price comes from the vendor's own site, with the date we checked it, and every guide names what the other tools do better. ShootPortal is our product, so each comparison carries a disclosure.",
    links: [
      { href: "/compare", label: "ShootPortal compared with each alternative" },
      { href: "/features", label: "Every ShootPortal feature" },
    ],
  },
  {
    slug: "drone-business",
    label: "Drone Business",
    description: "Running the business behind the footage: pricing, clients, and operations.",
    hubTitle: "Drone business guides",
    seoTitle: "Drone Business Guides: Part 107, Pricing and Clients",
    metaDescription:
      "Guides for drone pilots running a business: starting out, Part 107, pricing aerial work, finding clients and running jobs from quote to paid delivery.",
    intro:
      "Flying is the easy part. These guides cover the business side of drone work: getting started and licensed, pricing real estate, inspection and video jobs, charging for travel, and running each job from the quote to the paid download. They're written for solo pilots and small aerial teams.",
    links: [
      { href: "/drone-business-management-software", label: "Drone business management software" },
      { href: "/tools/drone-photography-pricing-calculator", label: "Drone photography pricing calculator" },
    ],
  },
  {
    slug: "drone-flying",
    label: "Drone Rules & Flying",
    description: "FAA rules, flying skills, apps and gear for drone pilots.",
    hubTitle: "Drone rules, flying skills and gear",
    seoTitle: "Drone Rules, Flying Tips and Gear Guides",
    metaDescription:
      "Plain guides to FAA drone rules, registration, Remote ID and waivers, plus flying skills, camera settings, apps and gear for working drone pilots.",
    intro:
      "Everything that happens before and during the flight: FAA registration, the TRUST test, Remote ID, night and over-people rules, waivers and state laws, plus flying skills, camera settings, apps and gear. Every rule links to the FAA or the agency that publishes it, because rules change and the official page is the final word.",
    links: [
      { href: "/tools/part-107-practice-test", label: "Free Part 107 practice test" },
      { href: "/drone-business-management-software", label: "Drone business management software" },
    ],
  },
  {
    slug: "real-estate-photography",
    label: "Real Estate Photography",
    description: "Workflows for shooting, booking, and delivering listing media.",
    hubTitle: "Real estate photography business guides",
    seoTitle: "Real Estate Photography Business Guides",
    metaDescription:
      "Guides for real estate photographers: starting a business, finding agent clients, local SEO, websites and selling property websites as an add-on.",
    intro:
      "Guides for building a real estate photography business: starting out, getting your first agent clients, showing up on Google in the towns you serve, building a website that books shoots, and selling property websites and other add-ons to agents.",
    links: [
      { href: "/real-estate-photography-software", label: "Real estate photography software" },
      { href: "/tools/real-estate-photography-pricing-calculator", label: "Real estate photography pricing calculator" },
    ],
  },
  {
    slug: "shooting-editing",
    label: "Shooting & Editing",
    description: "Cameras, lighting, shot lists and editing for listing photos and video.",
    hubTitle: "Real estate photography shooting and editing guides",
    seoTitle: "Real Estate Photography Tips: Shooting and Editing",
    metaDescription:
      "How to shoot and edit real estate photos and video: gear, camera settings, HDR and flambient, twilight, shot lists, Lightroom edits and MLS photo sizes.",
    intro:
      "Practical guides to the craft side of listing media: which camera and lens to use, the settings that work indoors, HDR and flambient lighting, twilight shoots, small rooms, shot lists, editing in Lightroom and Photoshop, and getting files the right size for the MLS.",
    links: [
      { href: "/resources/real-estate-photography-shot-list", label: "Real estate photography shot list" },
      { href: "/real-estate-photo-editor", label: "Real estate photo editing software" },
    ],
  },
  {
    slug: "client-management",
    label: "Client Management",
    description: "CRMs, client portals, and keeping every client relationship organized.",
    hubTitle: "Client management for photographers",
    seoTitle: "Client Management Guides for Photographers",
    metaDescription:
      "How photographers keep agents and clients organized: CRMs, client portals, repeat clients and what to automate, for real estate, drone and video work.",
    intro:
      "How to keep every agent, client and job organized once you have more than a handful: what a CRM should track for listing and aerial work, how client portals work, and how to make repeat clients easy to serve.",
    links: [
      { href: "/real-estate-photography-crm", label: "CRM for real estate photographers" },
      { href: "/photography-client-portal", label: "Client portal for photographers" },
    ],
  },
  {
    slug: "getting-clients",
    label: "Getting Clients & Marketing",
    description: "Finding agents, getting reviews, and marketing a photography business.",
    hubTitle: "How to get photography clients",
    seoTitle: "Getting Photography Clients: Marketing Guides",
    metaDescription:
      "Marketing guides for real estate photographers and drone pilots: emailing agents, Instagram, Google Business Profile, reviews, upsells and your portfolio.",
    intro:
      "Guides to finding and keeping clients: emailing and pitching agents and brokerages, Instagram, your Google Business Profile and reviews, building a portfolio that sells, and raising your average order with add-ons.",
    links: [
      { href: "/local-seo-for-photographers", label: "Local SEO for photographers" },
      { href: "/real-estate-photography-website", label: "Real estate photography website builder" },
    ],
  },
  {
    slug: "media-delivery",
    label: "Media Delivery",
    description: "Galleries, video handoff, downloads, and revisions done professionally.",
    hubTitle: "Photo and video delivery guides",
    seoTitle: "Photo and Video Delivery Guides for Photographers",
    metaDescription:
      "How to deliver photos and video to clients: delivery platforms, Dropbox and Google Drive compared, large video files, pay-to-download and MLS sizes.",
    intro:
      "How to hand off finished work so it looks professional and gets paid for: delivery platforms compared, Dropbox and Google Drive for client delivery, sending large video files, client review and approval, and unlocking downloads when the invoice is paid.",
    links: [
      { href: "/photo-video-delivery-software", label: "Photo and video delivery software" },
      { href: "/video-review-approval-software", label: "Video review and approval software" },
    ],
  },
  {
    slug: "pricing-payments",
    label: "Pricing & Payments",
    description: "What to charge, how to quote, and how to get paid on time.",
    hubTitle: "Photography pricing and payment guides",
    seoTitle: "Photography Pricing and Getting Paid: Guides",
    metaDescription:
      "What to charge for real estate, drone and video work, how to build packages and travel fees, take deposits and get paid before you deliver the files.",
    intro:
      "What to charge and how to get paid: pricing real estate, drone and video work, building packages and travel fees, taking deposits, invoicing, and getting paid before you deliver the files.",
    links: [
      { href: "/photography-invoicing-software", label: "Photography invoicing software" },
      { href: "/tools/photography-quote-builder", label: "Free photography quote builder" },
    ],
  },
  {
    slug: "business-automation",
    label: "Business Automation",
    description: "Booking, scheduling, reminders, and the admin work you can stop doing by hand.",
    hubTitle: "Photography business automation guides",
    seoTitle: "Photography Business Automation Guides",
    metaDescription:
      "How photographers automate booking, scheduling, reminders, invoicing and delivery, stage by stage, so admin stops eating the hours between shoots.",
    intro:
      "The admin between shoots adds up. These guides show what to automate at each stage, from the booking request and scheduling with drive time to reminders, invoices and delivery, and what is still worth doing by hand.",
    links: [
      { href: "/real-estate-photography-workflow-software", label: "Real estate photography workflow software" },
      { href: "/photography-booking-software", label: "Photography booking software" },
    ],
  },
  {
    slug: "answers",
    label: "Quick Answers",
    description: "Short, direct answers to specific questions photographers ask.",
    hubTitle: "Quick answers for photography businesses",
    seoTitle: "Quick Answers for Photography Businesses",
    metaDescription:
      "Short, direct answers to the specific questions real estate photographers, drone pilots and videographers ask about booking, delivery, teams and payments.",
    intro:
      "Short answers to specific questions, such as scheduling shoots around drive time, delivering photos to agents fast, or running several photographers under one account. Each answer starts with the answer, then shows how to do it.",
    links: [
      { href: "/features", label: "Every ShootPortal feature" },
      { href: "/how-it-works", label: "How ShootPortal works" },
    ],
  },
] as const;

export type BlogCategorySlug = (typeof BLOG_CATEGORIES)[number]["slug"];

export type BlogAuthor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  credentials: readonly string[];
  /** Optional approved headshot under /public. Falls back to initials. */
  image?: string;
  url?: string;
};

/** Visual theme for the generated cover art. */
export type BlogCoverVariant =
  | "ranking"
  | "drone"
  | "swap"
  | "delivery"
  | "crm"
  | "portal"
  | "media"
  | "calendar"
  | "versus"
  | "layers"
  | "automation"
  | "bigfile"
  | "folders"
  | "invoice"
  | "timeline"
  | "review"
  | "pricetag"
  | "checklist"
  | "roadmap"
  | "funnel";

export type BlogCoverTint = "indigo" | "teal" | "amber" | "emerald" | "rose";

export type BlogCtaConfig = {
  /** Headline of the end-of-article CTA band. */
  title: string;
  body: string;
  /** Marketing route the secondary button points at. */
  secondaryHref?: "/how-it-works" | "/pricing" | "/#product-demo" | "/contact";
  secondaryLabel?: string;
};

/** Values resolved at request time so offers in copy never drift from billing. */
export type BlogRenderContext = {
  trialDays: number;
  /** e.g. "$29" — null when plans could not be loaded. */
  studioMonthly: string | null;
  studioAnnual: string | null;
};

export type BlogSection = {
  /** Anchor id; also used by the table of contents. */
  id: string;
  /** Rendered as the section's H2. */
  title: string;
  /** Short TOC label when the H2 is long. */
  tocLabel?: string;
  body: (ctx: BlogRenderContext) => ReactNode;
};

export type BlogFaq = { question: string; answer: ReactNode; answerText: string };

export type BlogArticle = {
  slug: string;
  /** H1 on the page. */
  title: string;
  /** <title> tag (site name appended by the layout template). */
  seoTitle: string;
  /** Meta + OG description. */
  description: string;
  /** One-paragraph card teaser for the index. */
  excerpt: string;
  category: BlogCategorySlug;
  authorId: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  /** ISO date; only set when the article is materially revised. */
  updatedAt?: string;
  /** Date competitor pricing/features were last checked, when relevant. */
  factsVerifiedAt?: string;
  primaryKeyword: string;
  secondaryKeywords: readonly string[];
  readingMinutes: number;
  cover: { variant: BlogCoverVariant; alt: string; label: string; tint?: BlogCoverTint };
  /** Shown on the index as the hero article. Only one article should set this. */
  featured?: boolean;
  /** Disclosure shown at the top of comparison articles. */
  disclosure?: boolean;
  /** Bulleted quick answer rendered near the top. */
  quickAnswer: { heading: string; points: readonly ReactNode[] };
  intro: (ctx: BlogRenderContext) => ReactNode;
  sections: readonly BlogSection[];
  faqs: readonly BlogFaq[];
  related: readonly string[];
  cta: BlogCtaConfig;
};
