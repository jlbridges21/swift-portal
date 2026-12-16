/**
 * Media for the Solutions landing pages: real ShootPortal captures (the current app, filled
 * with a demo business's sample clients and fictional addresses) composed into device mockups, motion
 * graphics, and demo videos. Files live in public/solutions/<folder>/. Demo data comes from
 * scripts/marketing-demo/ (Coastal Light Media); compositions live in the ShootPortal Video
 * Remotion project (src/landing/v3map.ts maps every screen to its capture).
 *
 * Videos have no audio track, so loops autoplay muted. Every video has a poster.
 */

export type SolutionImageAsset = { src: string; width: number; height: number; alt: string };
export type SolutionVideoAsset = {
  mp4: string;
  webm?: string;
  poster: string;
  /** Accessible description of what the video shows. */
  label: string;
  /** Demo videos: visible title and length. */
  title?: string;
  duration?: string;
  /** Interactive tour: chapter start times in seconds. */
  chapters?: { t: number; label: string }[];
  /** Has a narration track (player offers sound). */
  hasAudio?: boolean;
  /** The audio is background music, not narration (changes the note under the player). */
  music?: boolean;
  /** VideoObject uploadDate (YYYY-MM-DD); defaults to DEMO_VIDEO_UPLOAD_DATE. */
  uploadDate?: string;
};

const W = { width: 2400, height: 1350 };
const APP = { width: 2400, height: 1500 };
const PHONE = { width: 780, height: 1688 };
const SMALL = { width: 1536, height: 960 };
const PROP_SMALL = { width: 2160, height: 1350 };
const img = (folder: string, file: string, alt: string, size: { width: number; height: number } = W): SolutionImageAsset => ({
  src: `/solutions/${folder}/${file}.webp`,
  ...size,
  alt,
});
const vid = (folder: string, file: string, label: string, opts: { webm?: boolean; title?: string; duration?: string; chapters?: { t: number; label: string }[]; hasAudio?: boolean; music?: boolean; uploadDate?: string } = {}): SolutionVideoAsset => ({
  mp4: `/solutions/${folder}/${file}.mp4`,
  webm: opts.webm ? `/solutions/${folder}/${file}.webm` : undefined,
  poster: `/solutions/${folder}/${file}-poster.webp`,
  label,
  title: opts.title,
  duration: opts.duration,
  chapters: opts.chapters,
  hasAudio: opts.hasAudio,
  music: opts.music,
  uploadDate: opts.uploadDate,
});

export const MEDIA = {
  realEstate: {
    heroDashboard: img("real-estate-software", "real-estate-hero-dashboard-transparent", "ShootPortal Command Center on a laptop and phone, showing new requests, quotes, upcoming shoots, editing, review, and awaiting payment", { width: 1887, height: 1156 }),
    beforeAfter: img("real-estate-software", "real-estate-before-after", "Before: email threads, spreadsheets, file links, and invoices scattered across tools. With ShootPortal: one connected workflow with a client progress tracker"),
    mediaDelivery: img("real-estate-software", "real-estate-media-delivery", "ShootPortal media library on laptop and phone with aerial listing photos organized by project"),
    twoSided: img("real-estate-software", "real-estate-two-sided-experience", "Photographer view of an estimate with line items next to the agent's view of the official proposal with Approve and Request changes"),
    workflowLoop: vid("real-estate-software", "real-estate-workflow-animation", "Animation of the ShootPortal workflow: request, estimate, schedule, shoot, review, pay, deliver, with real screens at each step", { webm: true }),
    demo: vid("real-estate-software", "real-estate-product-video", "Narrated real estate walkthrough: an agent requests a listing package and gets an instant estimate, you send the proposal and the agent approves it, you schedule the shoot, edit the listing photos in ShootPortal, the agent pays by card, and downloads unlock in full size or MLS sizes", {
      title: "A listing from request to MLS download", duration: "0:57", hasAudio: true,
      chapters: [
        { t: 0, label: "Overview" }, { t: 9.4, label: "Request" }, { t: 16.13, label: "Proposal" }, { t: 21.4, label: "Schedule" },
        { t: 27.43, label: "Edit" }, { t: 34.17, label: "Pay" }, { t: 43.17, label: "Deliver" },
      ],
    }),
  },
  drone: {
    dashboard: img("drone-software", "drone-dashboard-laptop", "ShootPortal Command Center on a laptop with time-stamped video comments on a phone"),
    film: vid("drone-software", "drone-business-hero", "Aerial footage of a boat at sunset with ShootPortal's Command Center, request form, pipeline, video review, and delivery screens", { webm: true }),
    workflowLoop: vid("drone-software", "drone-business-workflow-animation", "Animation of a drone job moving from client to project, estimate, schedule, deliverables, and payment", { webm: true }),
    lifecycle: vid("drone-software", "drone-project-lifecycle", "One commercial drone job, 312 Bayfront Parkway: the request and services, a $650 proposal approved online, the shoot on the calendar, drone photos and a share link that expires, the client paying the $455 balance, and the $195 deposit already paid", { title: "One drone job, from inquiry to paid", duration: "0:45", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
    review: vid("video-review", "video-timestamp-comments-demo", "Video review: the client pauses the film and leaves a note pinned to 0:21, you reply and resolve it, upload V2 on the same deliverable, and the client reviews on a phone", { title: "Feedback on the exact second", duration: "0:30", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
  },
  portal: {
    desktop: img("client-portal", "client-portal-desktop", "A client's portal for 27 Harbor Light Lane: the delivered gallery with Download All, the paid balance, project status at step 8 of 8 and project details", APP),
    phone: img("client-portal", "client-portal-phone", "The same client portal on a phone: the listing, Download All for 10 files, and the photo gallery", PHONE),
    film: vid("client-portal", "client-portal-hero", "Walkthrough of a branded client portal: projects, progress, proposals, payments, and media", { webm: true }),
    journeyLoop: vid("client-portal", "client-journey-animation", "Animation of the client journey: project access, communication, invoice, and media review and delivery", { webm: true }),
    demo: vid("client-portal", "client-portal-delivery-demo", "Demo of what a client sees: branded portal, their projects, progress, media, and downloads", { title: "What your client sees", duration: "0:22" }),
  },
  crm: {
    dashboard: img("crm", "crm-dashboard-hero", "ShootPortal client list on a laptop: ten agents with their brokerage, portal status, last activity and number of projects"),
    pipeline: img("crm", "crm-multiple-projects", "ShootPortal project pipeline with every active project, from new request to delivered"),
    agentLoop: vid("crm", "crm-client-project-animation", "Animation: one real estate agent connected to several property shoots, each with its estimate, messages, and deliverables", { webm: true }),
    clientLoop: vid("crm", "crm-organized-workflow", "Animation: a client record connected to projects, scheduling, estimates, communication, and delivery", { webm: true }),
    demo: vid("crm", "crm-client-management-demo", "Demo of client management: pipeline, estimates and proposals, deposits and payments, mark as paid, activity timeline, and moving projects between stages", { title: "Every client, connected to their projects", duration: "0:35" }),
  },
  delivery: {
    gallery: img("media-delivery", "media-gallery-laptop", "ShootPortal media library on a laptop and phone: listing photos and aerials with their address, size and date"),
    comparison: img("media-delivery", "media-delivery-comparison", "A link to a shared folder compared with ShootPortal delivery: branding, organized by project, time-stamped review, download all, optional unlock after payment"),
    film: vid("media-delivery", "media-delivery-hero", "Drone footage with ShootPortal's media library, time-stamped feedback, and branded delivery screens", { webm: true }),
    workflowLoop: vid("media-delivery", "media-delivery-workflow", "Animation: upload, organize, client review, and final delivery, with optional unlock after payment", { webm: true }),
    demo: vid("media-delivery", "media-delivery-demo", "Demo: media library, filters by client and service, organized projects, unlock after payment setting, share links, and client downloads", { title: "Organize, share, and deliver", duration: "0:30" }),
    reviewDemo: vid("video-review", "video-timestamp-comments-demo", "Video review: the client pauses the film and leaves a note pinned to 0:21, you reply and resolve it, upload V2 on the same deliverable, and the client reviews on a phone", { title: "Feedback on the exact second", duration: "0:30", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
  },
  booking: {
    hero: img("booking", "booking-calendar-week", "The shoot calendar for Nov 15 to 21: shoots for Alex Morgan in blue and Maya Reyes in green, with the drive from home and between shoots shown on each day", APP),
    calendar: img("booking", "booking-calendar-month", "The shoot calendar for November 2026 in month view: each shoot with the client, time and drive time, colored by photographer, with month, week, day and agenda views", APP),
    twoViews: img("growth", "booking-times", "Instant Booking: the client picks an open time after requesting a shoot, with the instant estimate shown above the calendar", APP),
    settings: img("booking", "booking-instant-settings", "Instant Booking settings: booking mode (off, optional or required), calendars that block availability, business working hours, booking rules, buffer time and maximum shoots per day", APP),
    workflowLoop: vid("booking", "booking-to-delivery-animation", "Animation: booking leads to project, shoot, payment, and delivery", { webm: true }),
  },
  invoicing: {
    hero: img("invoicing", "invoicing-hero-laptop", "ShootPortal project payments with a deposit and a balance, mark as paid, and Stripe payment links"),
    dashboard: img("invoicing", "invoicing-dashboard-showcase", "Project payments screen: create a payment, open or copy the Stripe link, mark as paid, payment status, deposits with the full project total"),
    clientView: img("invoicing", "invoicing-client-payment-experience", "Photographer's payments screen next to the client's outstanding payments in their portal"),
    demo: vid("invoicing", "estimate-to-payment-demo", "Estimate to payment on one job, 312 Bayfront Parkway: the $650 proposal, the client's approval with a 30% deposit, the payment link sent on approval, the $195 deposit paid with a receipt, and the client paying the $455 balance", { title: "From estimate to paid, on one job", duration: "0:36", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
  },
  videoReview: {
    hero: img("video-review", "video-review-hero-laptop", "ShootPortal video review on a laptop and phone with time-stamped comments beside the video"),
    features: img("video-review", "video-review-feature-showcase", "Video review screen: upload a new version, filter unresolved and resolved, timestamps on every comment, reply and resolve, comment markers on the timeline"),
    twoSided: img("video-review", "video-review-two-sided-experience", "The client's project page in their portal next to the photographer's video review screen on a laptop and phone, with version 2 and a time-stamped comment"),
    workflowLoop: vid("video-review", "video-review-workflow-animation", "Animation: upload, share, comment, revise with a new version, deliver", { webm: true }),
    demo: vid("video-review", "video-timestamp-comments-demo", "Video review: the client pauses the film and leaves a note pinned to 0:21, you reply and resolve it, upload V2 on the same deliverable, and the client reviews on a phone", { title: "Feedback on the exact second", duration: "0:30", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
  },
  workflow: {
    hero: img("workflow", "automation-hero-dashboard", "Automatic client emails, optional payment automations, and project update emails around the ShootPortal Command Center"),
    stages: img("workflow", "automation-project-stages", "ShootPortal project pipeline and the client's progress tracker"),
  },
  shared: {
    desktopMobile: img("shared", "shootportal-desktop-mobile-transparent", "ShootPortal on a laptop and phone", { width: 1909, height: 1146 }),
    cycleLoop: vid("shared", "shootportal-full-workflow", "Animation of ShootPortal's connected workflow cycle: request, estimate, schedule, shoot, review, pay, deliver", { webm: true }),
    tour: vid("shared", "shootportal-product-video", "Narrated product video: a client books on the branded portal, the request lands in the Command Center, you send a proposal and the client approves it, you drag the shoot onto the calendar and move the job through the pipeline, you edit a photo in the built-in editor, the client leaves time-stamped video feedback, pays in one tap, downloads unlock, and everything carries your brand", {
      title: "See how ShootPortal works", duration: "1:36", hasAudio: true,
      chapters: [
        { t: 0, label: "Overview" }, { t: 10.57, label: "Request" }, { t: 23.87, label: "Proposal" }, { t: 36.2, label: "Schedule" }, { t: 42.77, label: "Pipeline" },
        { t: 48.77, label: "Edit" }, { t: 58.6, label: "Review" }, { t: 66.1, label: "Pay" }, { t: 77.6, label: "Deliver" }, { t: 83.1, label: "Brand" },
      ],
    }),
    editing: vid("shared", "photo-editing-loop", "Silent loop: a listing photo is opened from the project, edited in the built-in photo editor with one-click Auto and light adjustments, and compared before and after", { webm: true }),
    checkout: vid("shared", "checkout-motion", "Animation: the client taps Pay Now, pays by card in the in-app checkout, sees Payment successful with a receipt, and their downloads unlock while you get notified", { webm: true }),
  },
  /**
   * Website, local SEO, Instant Booking and Marketing Kit captures (December 2026): plain app and
   * page screenshots from the Coastal Light Media demo, shown inside <AppWindow> / <PhoneFrame>.
   * Owner screens are 2400x1500; public pages 2400x1500; phones 780x1688.
   */
  growth: {
    websiteEditor: img("growth", "website-editor", "ShootPortal's Business Website editor: six templates on the left, a live preview of the published website on the right", APP),
    siteHome: img("growth", "site-home", "A ShootPortal business website homepage: \"Gulf Coast real estate, aerial and brand media\" over a full-width photo, with Book a Shoot and The Portfolio buttons", APP),
    siteHomePhone: img("growth", "site-home-phone", "The same business website on a phone", PHONE),
    sitePortfolio: img("growth", "site-portfolio", "The website's portfolio: delivered projects such as Pelican Point Waterfront Estate, Coral Reef Boat Club and Bayou Vista Aerials, each with its category", APP),
    siteServices: img("growth", "site-services", "The website's services page, built from the same catalog that prices estimates", APP),
    siteFaq: img("growth", "site-faq", "The website's FAQ page", APP),
    siteCity: img("growth", "site-city", "A service area page for Orange Beach, Alabama, with its own headline, breadcrumbs, and Book a Shoot button", APP),
    siteCityPhone: img("growth", "site-city-phone", "The Orange Beach service area page on a phone", PHONE),
    siteMap: img("growth", "site-map", "Service area map drawn from Census data: 41 cities around Pensacola and the Alabama coast, with I-10, US 98, US 29 and other highways labeled", { width: 2400, height: 1234 }),
    areasSearch: img("growth", "service-areas-search", "Add service areas: 37 nearby cities found within 25 miles of ZIP 32502, all selected, ready to create a page for each", SMALL),
    portfolioSuggested: img("growth", "portfolio-suggested", "Portfolio settings with 7 projects on the website and 15 delivered projects suggested, each with an Add to Portfolio button", APP),
    portfolioAdd: img("growth", "portfolio-add", "Add to Portfolio: a public title, category, short description, and the photos to show, with the address and client kept private", APP),
    seoOverview: img("growth", "seo-overview", "SEO & Visibility overview: website live, a setup checklist, recommended actions, and website health", APP),
    seoPages: img("growth", "seo-pages", "SEO & Visibility pages list: 56 published pages, including the homepage, portfolio, services, FAQ, and every city page", APP),
    seoGoogleBusiness: img("growth", "seo-google-business", "Google Business tab: open your Business Profile, a step-by-step setup guide, and a review link for collecting reviews", APP),
    propertyEditor: img("growth", "property-editor", "The Marketing Kit editor (property website and Social Media Kit) for 27 Harbor Light Lane: six designs, property details, and a live preview of the published property website", APP),
    socialKit: img("growth", "social-kit", "Social Media Kit for a listing: Just Listed post with the price and property facts, plus Stories, a carousel, and a print flyer", APP),
    kitPricing: img("growth", "kit-pricing", "Marketing Kit settings (property website and Social Media Kit): offer it to clients, the property website as a $49 paid add-on, Social Media Kit at $29, an optional $78 bundle price, and what clients can do", APP),
    clientOffer: img("growth", "client-marketing-offer", "The agent's Marketing Kit tab (property website and Social Media Kit) on a delivered listing: the property website already unlocked by the photographer, and the Social Media Kit with its post previews for $29 with Preview & Unlock", APP),
    messages: img("shared", "messages-thread", "The Messages page: one conversation with Sarah Mitchell, each message tagged to a project, alongside her projects' events (proposal sent and approved, payment received, shoot confirmed)", APP),
    bookingTimes: img("growth", "booking-times", "Instant Booking: the client picks an open time after requesting a shoot, with the instant estimate shown above the calendar", APP),
    bookingTimesPhone: img("growth", "booking-times-phone", "Instant Booking on a phone: available times for the chosen day", PHONE),
    bookingEstimatePhone: img("growth", "booking-estimate-phone", "Right after requesting: the instant estimate, then Book a time now or Request without scheduling", PHONE),
    property: {
      modern: img("growth", "property-modern", "Property website, Modern design: 418 Harbor Light Lane in large white type over a full-width photo of the home, with the $1,295,000 price, a For Sale badge, section links and fact cards for beds, baths, square feet, lot and year built", PROP_SMALL),
      luxury: img("growth", "property-luxury", "Property website, Luxury design: 85 Dune Crest Way with price and address over a full-width aerial photo", APP),
      coastal: img("growth", "property-coastal", "Property website, Coastal design: a warm cream page with a rounded photo of 418 Harbor Light Lane and a card below it with the serif address, the $1,295,000 price, beds, baths and square feet", PROP_SMALL),
      architectural: img("growth", "property-architectural", "Property website, Architectural design: a split layout with 418 Harbor Light Lane in bold type, price and property type on the left, a tall photo of the home on the right, and numbered section links with an Enquire button", PROP_SMALL),
      showcase: img("growth", "property-showcase", "Property website, Showcase design: 27 Harbor Light Lane with price, Contact Agent, and a photo slideshow", APP),
      editorial: img("growth", "property-editorial", "Property website, Editorial design: 6 Seagrove Walk with a large serif headline and an asymmetric photo layout", APP),
    },
    propertyPhone: {
      modern: img("growth", "property-modern-phone", "Property website, Modern design, on a phone", PHONE),
      luxury: img("growth", "property-luxury-phone", "Property website, Luxury design, on a phone", PHONE),
      showcase: img("growth", "property-showcase-phone", "Property website, Showcase design, on a phone", PHONE),
      editorial: img("growth", "property-editorial-phone", "Property website, Editorial design, on a phone", PHONE),
    },
    propertyScroll: vid("growth", "property-website-scroll", "Scrolling through a published property website: hero with price, photo slideshow, key facts, features, and agent contact", { webm: true }),
    /** Product videos with music (Remotion, real captures). Click or scroll to play; sound on request. */
    overview: vid("growth", "shootportal-overview", "ShootPortal in 90 seconds: the website editor and six designs, adding service area pages and the map, a client requesting a shoot with an instant estimate and booking an open time, the booking on the calendar and pipeline, the branded client portal, property website designs and the agent's offer, a published property website, and adding delivered work to the portfolio", {
      title: "ShootPortal in 90 seconds", duration: "1:29", hasAudio: true, music: true, uploadDate: "2026-12-03",
      chapters: [
        { t: 0, label: "Overview" }, { t: 3.6, label: "Website" }, { t: 18.8, label: "Service areas" }, { t: 34, label: "Booking" },
        { t: 46.6, label: "Calendar" }, { t: 55.6, label: "Deliver" }, { t: 60.8, label: "Property sites" }, { t: 77.8, label: "Portfolio" },
      ],
    }),
    websiteVideo: vid("growth", "website-and-local-seo", "Website and local SEO: switching between six website designs, the live website on desktop and phone, adding a delivered project to the portfolio, creating service area pages from a ZIP code, a city page, and the SEO & Visibility dashboard", { title: "Your website and local SEO", duration: "0:57", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
    propertyVideo: vid("growth", "property-websites-video", "Property websites: six designs from the same listing photos, a published property website on desktop and phone, two more live designs, the agent's offer to unlock it, the Social Media Kit, and the add-on math", { title: "Property websites in 50 seconds", duration: "0:49", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
    bookingVideo: vid("growth", "instant-booking-video", "Instant Booking: a client requests a shoot, sees an instant estimate, picks an open time and confirms it, then the booking appears on the photographer's calendar and project pipeline", { title: "Instant Booking from the client's side", duration: "0:33", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
    cityScroll: vid("growth", "city-page-scroll", "Scrolling through a service area page for Orange Beach: headline, local content, services, featured work, reviews, and FAQ", { webm: true }),
    siteScroll: vid("growth", "business-website-scroll", "Scrolling through a ShootPortal business website: hero, recent work, services, testimonials, and booking", { webm: true }),
  },
  team: {
    video: vid("team", "team-and-pay-video", "Team and pay: a photographer's profile with the services she can be booked for, the team calendar with a color per photographer and drive times, a pay plan by the hour with driving and mileage, and a pay period ready to approve with pay stub and export", { title: "Team scheduling and pay in 37 seconds", duration: "0:37", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
    period: img("team", "team-pay-period", "Team pay for Nov 16 to 30: Maya Reyes's two shoots with time on site, drive time and miles, $134.62 ready to approve, and a pay stub button", APP),
    plans: img("team", "team-pay-plans", "Team pay settings: a Photographer pay plan at $35 an hour on site, $20 an hour driving and $0.70 a mile, who is on which plan, and twice-a-month pay periods", APP),
    availability: img("team", "team-availability", "Team & Availability: Maya Reyes's profile with her title, phone, the services she can be booked for, and working hours", APP),
  },
  howItWorks: {
    stages: [
      vid("how-it-works", "stage-1-request", "The request form on a business website, filled in with an address, services and a preferred date"),
      vid("how-it-works", "stage-2-estimate", "The Estimates & Proposals tab of a project, with an official $895 proposal"),
      vid("how-it-works", "stage-3-approval", "The client's proposal in their portal, with the line items and an Approve button"),
      vid("how-it-works", "stage-4-schedule", "Instant Booking: the client picks an open day and time"),
      vid("how-it-works", "stage-5-shoot", "A commercial drone project with its shoot scheduled for Saturday, November 21"),
      vid("how-it-works", "stage-6-review", "The client's Review Deliverables list, approving each photo"),
      vid("how-it-works", "stage-7-pay", "The client's portal asking for the $225 payment, with a Pay Now button"),
      vid("how-it-works", "stage-8-deliver", "A delivered listing in the client's portal, with Download All for 10 files and the photo gallery"),
    ],
  },
  analytics: {
    video: vid("analytics", "analytics-video", "Business analytics on sample data: revenue against the prior 90 days, the pipeline from new requests to awaiting payment, and projects by service", { title: "Business analytics in 24 seconds", duration: "0:24", hasAudio: true, music: true, uploadDate: "2026-12-03" }),
    revenueChart: img("analytics", "revenue-chart", "Revenue card: $8,118.50 in payments received over 90 days, up 359% on the prior 90 days, with a daily chart of revenue and new projects", { width: 831, height: 770 }),
    byService: img("analytics", "projects-by-service", "Projects by service: 32 projects split across listing photography, aerial photography, aerial videography, commercial drone and luxury listing packages", { width: 736, height: 480 }),
    pipeline: img("analytics", "pipeline", "Summary and pipeline cards: revenue, projects, clients and storage, then new requests, quotes, upcoming shoots, editing, in review and awaiting payment", { width: 2255, height: 490 }),
    commandCenter: img("analytics", "command-center", "The Command Center for the last 90 days: revenue up 359% on the prior period, projects, clients and storage, pipeline counts, a daily revenue chart, projects by service and recent activity", APP),
  },
  editor: {
    screen: img("shared", "photo-editor-screen", "The ShootPortal photo editor on a great-room photo: the Light panel with exposure, contrast, highlights and shadows, Auto, B&W and HDR buttons, and Save to Project", { width: 1920, height: 1200 }),
  },
} as const;

/** Public URLs of the live demo pages the marketing site links to as examples. */
export const DEMO_LINKS = {
  website: "https://coastallight.shootportal.app",
  serviceAreas: "https://coastallight.shootportal.app/service-areas",
  cityPage: "https://coastallight.shootportal.app/service-areas/orange-beach-al",
  propertyWebsite: "https://coastallight.shootportal.app/l/27-harbor-light-lane",
} as const;
