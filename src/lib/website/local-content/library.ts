/**
 * Service Area copy library — written once by hand, stored in the codebase, used deterministically.
 * No runtime AI: pages are composed from these templates using facts the business already gave
 * ShootPortal (name, active services, the city it chose).
 *
 * RULES FOR EDITING (existing pages store the ids they were built with):
 *   - Never change the meaning of a published template, and never reuse an id. To improve a line,
 *     add a new template with a new id and remove the old one; pages that used it re-pick a
 *     compatible template the next time they're reset.
 *   - Every template must be true for every business its `when` allows. Never add claims about
 *     experience, years, licenses/certifications, turnaround times, guarantees, offices, local
 *     landmarks, neighborhoods, past projects or reviews. Those can only come from the business.
 *   - Placeholders: {business} {city} {st} {state} {cityState} {services} {servicesShort}
 *     {label} {labelAlt} {audience} {mediaNoun}. Unknown placeholders fail the page safely (see generate.ts).
 */
import type { Cap, Focus, ServiceProfile } from "@/lib/website/local-content/classify";
import type { GeoTrait } from "@/lib/website/local-content/geo";

/**
 * v1 (2026-12-01): first library.
 * v2 (2026-12-02): search-term headlines (h20+; h03–h08, h11, h12, h17 retired), one localized
 *   services heading instead of the city on every service name, verified local-context
 *   paragraphs (GEO_CONTEXT), nearby-work headings. Specialty headlines/titles/descriptions
 *   (commercial, construction, architectural, drone-only) now require that to be the business's
 *   primary focus, so a real-estate business with one commercial package doesn't lead with it.
 *   Pages keep any stored pick that is still compatible.
 */
export const CONTENT_TEMPLATE_VERSION = 2;

export type Template = {
  id: string;
  text: string;
  /** All of these capabilities must be offered. */
  all?: Cap[];
  /** At least one of these must be offered. */
  any?: Cap[];
  /** None of these may be offered (keeps a line from under-describing a bigger business). */
  none?: Cap[];
  focus?: Focus[];
  /** Extra condition on the profile. */
  test?: (p: ServiceProfile) => boolean;
  /** Mentions the portfolio — only used when the business has public portfolio work. */
  needsWork?: true;
  /** Verified place characteristic(s) the text relies on — at least one must be true for the city. */
  geo?: GeoTrait[];
};

export type BenefitTemplate = Template & { title: string };

const RE: Cap[] = ["rePhoto", "reVideo", "tour", "floorPlan"];
const DRONE: Cap[] = ["dronePhoto", "droneVideo"];
const VIDEO: Cap[] = ["reVideo", "droneVideo", "commercialVideo", "video"];
const PHOTO: Cap[] = ["rePhoto", "dronePhoto", "commercialPhoto", "architectural", "photo"];

// ---------------------------------------------------------------------------
// Page headline (H1) — 18 patterns
// ---------------------------------------------------------------------------

export const HEADLINES: Template[] = [
  // Lead with the terms people actually search for ("Real Estate & Drone Photography in Sarasota, FL").
  { id: "h01", text: "{label} in {city}, {st}" },
  { id: "h02", text: "Professional {label} in {city}, {st}" },
  { id: "h09", text: "Professional Aerial Photography in {city}, {st}", all: ["dronePhoto"], focus: ["aerial"] },
  { id: "h10", text: "Aerial Photography and Video Services in {city}, {st}", all: ["dronePhoto", "droneVideo"], none: ["rePhoto", "commercialPhoto", "architectural"] },
  { id: "h13", text: "Architectural and Interior Photography in {city}, {st}", all: ["architectural"], focus: ["architectural"] },
  { id: "h14", text: "Commercial Photography and Video in {city}, {st}", all: ["commercialPhoto", "commercialVideo"], focus: ["commercial"] },
  { id: "h15", text: "Construction Progress Photography in {city}, {st}", all: ["construction"], any: [...PHOTO], focus: ["construction"] },
  { id: "h16", text: "Virtual Tours and Real Estate Photography in {city}, {st}", all: ["tour", "rePhoto"] },
  { id: "h18", text: "Photography & Video Services in {city}, {st}", any: [...PHOTO], focus: ["general", "commercial"], test: (p) => p.hasPhoto && p.hasVideo },
  { id: "h20", text: "{label} Services in {city}, {st}", test: (p) => !/services$/i.test(p.label) },
  { id: "h21", text: "Real Estate Photography & Video in {city}, {st}", all: ["rePhoto", "reVideo"] },
  { id: "h22", text: "Drone Photography & Videography in {city}, {st}", all: ["dronePhoto", "droneVideo"], none: ["rePhoto", "commercialPhoto", "architectural"] },
  { id: "h23", text: "Aerial Photography Services in {city}, {st}", all: ["dronePhoto"], none: ["rePhoto", "commercialPhoto", "architectural"] },
  { id: "h24", text: "Professional Real Estate Photography in {city}, {st}", all: ["rePhoto"] },
  { id: "h25", text: "Real Estate Photography & Video in {city}, {st}", all: ["rePhoto"], any: ["reVideo", "droneVideo"], none: ["dronePhoto"] },
  { id: "h26", text: "Professional Photography & Video Services in {city}, {st}", focus: ["general"], test: (p) => p.hasPhoto && p.hasVideo },
  { id: "h27", text: "Professional Photography Services in {city}, {st}", focus: ["general"], test: (p) => p.hasPhoto && !p.hasVideo },
  { id: "h28", text: "Commercial Photography in {city}, {st}", all: ["commercialPhoto"], none: ["commercialVideo"], focus: ["commercial"] },
  { id: "h29", text: "Drone Photography in {city}, {st}", all: ["dronePhoto"], none: ["rePhoto", "droneVideo", "commercialPhoto", "architectural"] },
];

// ---------------------------------------------------------------------------
// Hero supporting text (one or two sentences under the H1) — 14
// ---------------------------------------------------------------------------

export const HERO_TEXT: Template[] = [
  { id: "x01", text: "{business} provides {services} in {city}, {state}." },
  { id: "x02", text: "{services} for {audience} in {city}. Tell us about your project and we’ll take it from there.", test: (p) => p.services.length <= 45 },
  { id: "x03", text: "Planning a shoot in {city}? {business} offers {servicesShort} built around what your project needs." },
  { id: "x04", text: "Clear, polished imagery for listings in {city}, from first impression to closing.", all: ["rePhoto"] },
  { id: "x05", text: "Help your next {city} listing stand out with {servicesShort} from {business}.", any: ["rePhoto", "reVideo"] },
  { id: "x06", text: "A different vantage point for properties, land and projects in {city}, {state}.", all: ["dronePhoto"] },
  { id: "x07", text: "Aerial photos and video that show the full picture — the property, the setting and everything around it.", all: ["dronePhoto", "droneVideo"] },
  { id: "x08", text: "Thoughtfully composed photography of buildings and interiors in {city}, {state}.", all: ["architectural"], focus: ["architectural"] },
  { id: "x09", text: "Photography and video that help {city} businesses present themselves with confidence.", any: ["commercialPhoto", "commercialVideo"], focus: ["commercial", "general"] },
  { id: "x10", text: "Consistent visual records of your {city} project, from early site work to the finished build.", all: ["construction"], focus: ["construction"] },
  { id: "x11", text: "{business} works with {audience} throughout {city} and the surrounding area." },
  { id: "x12", text: "Photos, video and walkthroughs that let buyers explore {city} homes before they visit.", all: ["rePhoto", "tour"], any: ["reVideo", "droneVideo"] },
  { id: "x13", text: "Visual content for {city} properties, businesses and projects — planned with you and delivered online.", focus: ["general", "aerial"] },
  { id: "x14", text: "Professional {services} for clients in {city}, {st}.", test: (p) => p.services.length <= 60 },
];

// ---------------------------------------------------------------------------
// Introductory paragraphs — 32 (grouped by emphasis, filtered by capability)
// ---------------------------------------------------------------------------

export const INTROS: Template[] = [
  // Broad — any business
  { id: "i01", text: "{business} provides professional {services} in {city}, {state}. We work with {audience} to create visual content tailored to the needs of each project." },
  { id: "i02", text: "Looking for professional {services} in {city}? {business} offers visual media designed around your project, whether you’re preparing to market a property or showcase a business.", test: (p) => p.hasRealEstate || p.caps.has("commercialPhoto") || p.focus === "general" },
  { id: "i03", text: "From individual property listings to larger marketing projects, {business} helps clients in {city} create professional visual content. Explore our services and portfolio to see what we can create for your next project.", needsWork: true, test: (p) => p.hasRealEstate || p.focus === "general" },
  { id: "i04", text: "{business} serves clients in {city}, {state} with {services}. Every project starts with a conversation about what you need the finished media to do, so the shoot is planned around your goals rather than a one-size-fits-all checklist." },
  { id: "i05", text: "Good visuals do a lot of quiet work: they earn the click, hold attention and answer questions before anyone picks up the phone. {business} offers {services} in {city} for {audience} who want their work presented well." },
  { id: "i06", text: "If you have a project in {city}, {business} can help you plan and capture it. We offer {services}, and we’re happy to recommend the right combination for what you’re trying to achieve." },
  { id: "i07", text: "{business} brings {services} to {city}, {st}. Whether you need a single set of images or ongoing content, we keep the process simple: tell us what you need, we schedule the shoot, and your media is delivered online." },
  { id: "i08", text: "Clients in {city} turn to {business} for {servicesShort}. We focus on clean, accurate imagery that represents each subject honestly and works across websites, listings and social media." },
  // Real estate photography
  { id: "i09", text: "Great imagery helps properties make a strong first impression. At {business}, we provide {services} throughout {city}, helping clients present their properties with clarity and confidence.", any: ["rePhoto"] },
  { id: "i10", text: "Most buyers meet a home online first. {business} offers real estate photography in {city} that shows each space clearly — the light, the layout and the details that make a listing worth a closer look.", all: ["rePhoto"] },
  { id: "i11", text: "For real estate agents and homeowners in {city}, {business} provides listing photography designed to present each property accurately and attractively, with {services} available when a listing calls for more.", all: ["rePhoto"], test: (p) => p.caps.size >= 2 },
  { id: "i12", text: "{business} photographs homes, condos and properties throughout {city}, {state}. Our goal is simple: images that are bright, true to the space and ready to use across the MLS, your website and social media.", all: ["rePhoto"] },
  { id: "i13", text: "Selling a property in {city}? Strong listing media can help it stand out from the moment it goes live. {business} offers {services} to help agents and sellers market each home with confidence.", any: ["rePhoto", "reVideo"] },
  { id: "i14", text: "Every property has its own strengths — an open kitchen, a big backyard, a view worth stopping for. {business} provides {services} in {city} to bring those strengths forward for buyers browsing online.", any: ["rePhoto"] },
  // Real estate + video / tours
  { id: "i15", text: "Photos introduce a property; video and virtual tours help buyers understand how it all fits together. {business} offers {services} in {city} so each listing can be marketed the way it deserves.", all: ["rePhoto", "reVideo", "tour"] },
  { id: "i16", text: "{business} creates listing photography and video for properties in {city}, {state}. Combining still images with motion gives buyers a fuller sense of a home’s flow, light and setting before they schedule a showing.", all: ["rePhoto", "reVideo"] },
  { id: "i17", text: "Virtual tours let buyers walk through a {city} home on their own time. Alongside {servicesShort}, {business} offers interactive tours that make it easier for serious buyers to picture themselves in the space.", all: ["tour"], any: ["rePhoto"] },
  // Drone
  { id: "i18", text: "{business} offers {services} in {city}, {state}. Aerial imagery shows what ground-level photos can’t: the shape of a property, its surroundings and how it relates to everything nearby.", any: DRONE },
  { id: "i19", text: "Some stories are best told from above. {business} provides drone photography in {city} for {audience}, capturing properties, land and projects from angles that give viewers a clear sense of place.", all: ["dronePhoto"] },
  { id: "i20", text: "Aerial photography and video help people understand a location at a glance. {business} flies {city} projects for {audience}, producing media that’s useful for marketing, planning and documentation.", all: ["dronePhoto", "droneVideo"] },
  { id: "i21", text: "Whether you’re marketing a home, presenting a piece of land or showing a commercial site, {business} offers drone photography and video in {city} that puts the whole property in context.", all: ["dronePhoto", "droneVideo"] },
  { id: "i22", text: "{business} combines ground-level and aerial media for properties in {city}. Together, they show buyers both the details of the home and the bigger picture of the lot and its surroundings.", all: ["rePhoto", "dronePhoto"] },
  // Architectural / interior
  { id: "i23", text: "{business} provides architectural photography in {city}, {state} for architects, builders and designers who want their work documented with care — straight lines, balanced light and compositions that respect the design.", all: ["architectural"] },
  { id: "i24", text: "A finished space deserves images that reflect the thinking behind it. {business} photographs buildings and interiors in {city} with attention to proportion, materials and natural light.", all: ["architectural"] },
  // Commercial
  { id: "i25", text: "{business} works with businesses in {city} that need professional imagery for their websites, marketing and social channels. We offer {services}, planned around your brand and what you want people to see.", any: ["commercialPhoto", "commercialVideo"] },
  { id: "i26", text: "Your photos and videos are often the first impression of your business. {business} provides {services} in {city}, {state} to help you present your space, team and work professionally.", any: ["commercialPhoto", "commercialVideo"] },
  // Construction
  { id: "i27", text: "Construction moves fast, and good records matter. {business} provides construction progress documentation in {city}, capturing consistent views of your site so owners, lenders and project teams can see how work is advancing.", all: ["construction"] },
  { id: "i28", text: "{business} documents construction projects in {city}, {state} with {services}. Regular visual updates make it easier to share progress, keep stakeholders informed and build a lasting record of the work.", all: ["construction"] },
  // Land
  { id: "i29", text: "Land is hard to appreciate from the road. {business} provides {services} in {city} that help buyers understand acreage, boundaries, access and terrain before they ever walk the property.", all: ["land"], any: DRONE },
  // Vacation rentals
  { id: "i30", text: "Guests choose a stay by its photos. {business} offers vacation rental photography in {city}, helping hosts and property managers show each space clearly and make a strong first impression on booking sites.", all: ["vacationRental"] },
  // General media
  { id: "i31", text: "{business} offers {services} in {city}, {state}, creating imagery for {audience}. Each project is shaped around how and where the finished content will be used.", focus: ["general"] },
  { id: "i32", text: "From still photography to video, {business} helps clients in {city} capture the work, places and moments that matter to their business.", test: (p) => p.hasPhoto && p.hasVideo, focus: ["general", "commercial"] },
];

// ---------------------------------------------------------------------------
// Service-focused supporting paragraphs — 34, one capability each
// ---------------------------------------------------------------------------

export type SupportTemplate = Template & { cap: Cap };

export const SUPPORT: SupportTemplate[] = [
  // Real estate photography
  { id: "s01", cap: "rePhoto", all: ["rePhoto"], text: "Our real estate photography is built for how listings are actually viewed: on phones, in search results and in quick side-by-side comparisons. Each image is composed to show the room clearly, with balanced exposure and true-to-life color." },
  { id: "s02", cap: "rePhoto", all: ["rePhoto"], text: "For listings in {city}, we photograph interiors and exteriors with an eye for flow, so buyers can follow the layout from room to room and get an honest sense of the space." },
  { id: "s03", cap: "rePhoto", all: ["rePhoto"], text: "Listing photography is often the first thing a buyer sees. We take the time to frame each space well and edit for clean, natural results, so your {city} listing looks its best from the very first click." },
  // Real estate video
  { id: "s04", cap: "reVideo", all: ["reVideo"], text: "Listing video gives buyers a feel for a home that still images can’t. A smooth walkthrough helps them understand the layout, the light and how the spaces connect." },
  { id: "s05", cap: "reVideo", all: ["reVideo"], text: "Video is easy to share on social media and listing sites, which makes it a useful addition when you want a {city} property to reach more people." },
  { id: "s06", cap: "reVideo", all: ["reVideo"], text: "Our property videos are planned to highlight the features buyers ask about most, presented at a pace that’s easy to watch on any device." },
  // Drone photography
  { id: "s07", cap: "dronePhoto", all: ["dronePhoto"], text: "Aerial photos show the size and shape of a property, its relationship to nearby streets, water or open space, and the character of the surrounding area." },
  { id: "s08", cap: "dronePhoto", all: ["dronePhoto"], text: "Drone photography is especially helpful for larger lots, properties with notable surroundings and listings where the setting is part of the appeal." },
  { id: "s09", cap: "dronePhoto", all: ["dronePhoto"], text: "From above, viewers can see what a property offers at a glance. Aerial images work well as a lead photo, alongside ground-level shots, or as part of a complete marketing package." },
  // Drone video
  { id: "s10", cap: "droneVideo", all: ["droneVideo"], text: "Aerial video adds movement and scale, making it a natural fit for property tours, promotional content and project overviews." },
  { id: "s11", cap: "droneVideo", all: ["droneVideo"], text: "Smooth drone footage can establish a location in a few seconds and pairs well with ground-level video for a more complete story." },
  // Virtual tours
  { id: "s12", cap: "tour", all: ["tour"], text: "Interactive virtual tours let buyers move through a home at their own pace, revisit rooms and share the tour with others who are part of the decision." },
  { id: "s13", cap: "tour", all: ["tour"], text: "A virtual tour can help serious buyers explore a property before scheduling a visit, which is especially useful for out-of-town and relocating buyers." },
  { id: "s14", cap: "tour", all: ["tour"], text: "Tours complement listing photography by showing how the spaces fit together, making it easier for viewers to picture the full layout." },
  // Floor plans
  { id: "s15", cap: "floorPlan", all: ["floorPlan"], text: "Floor plans give buyers a clear map of the home, helping them understand room sizes and layout alongside the photos." },
  { id: "s16", cap: "floorPlan", all: ["floorPlan"], text: "Adding a floor plan to a listing answers layout questions up front and makes the rest of the marketing easier to follow." },
  // Twilight
  { id: "s17", cap: "twilight", all: ["twilight"], text: "Twilight photography presents a property in warm evening light, often making for a memorable lead image." },
  { id: "s18", cap: "twilight", all: ["twilight"], text: "For homes with great lighting, outdoor living spaces or attractive exteriors, a twilight session can add a distinctive look to the listing." },
  // Architectural
  { id: "s19", cap: "architectural", all: ["architectural"], text: "Architectural photography calls for patience: careful vertical lines, deliberate composition and light that shows materials accurately. We approach every space with that care." },
  { id: "s20", cap: "architectural", all: ["architectural"], text: "We photograph exteriors and interiors to show how a design works as a whole, as well as the details that make it distinctive." },
  { id: "s21", cap: "architectural", all: ["architectural"], text: "Images of finished projects are useful for portfolios, award submissions, websites and marketing, and we plan each shoot with those uses in mind." },
  // Commercial photography / video
  { id: "s22", cap: "commercialPhoto", all: ["commercialPhoto"], text: "Commercial photography helps businesses present their spaces, products and people professionally. We plan each shoot around your brand and where the images will be used." },
  { id: "s23", cap: "commercialPhoto", all: ["commercialPhoto"], text: "Consistent, professional images make a website, menu, listing or social feed feel more trustworthy, and they’re reusable across your marketing for a long time." },
  { id: "s24", cap: "commercialVideo", all: ["commercialVideo"], text: "Short-form and promotional video gives your audience a clearer sense of what your business does and what it feels like to work with you." },
  { id: "s25", cap: "commercialVideo", all: ["commercialVideo"], text: "We produce business video with the finished format in mind, whether it’s headed for your website, social channels or a presentation." },
  // Construction
  { id: "s26", cap: "construction", all: ["construction"], text: "Progress documentation works best when it’s consistent. Capturing similar views at regular intervals makes changes easy to compare over the life of the project." },
  { id: "s27", cap: "construction", all: ["construction"], text: "Visual updates help owners, lenders and project teams stay informed without extra site visits, and they create a lasting record of how the project came together." },
  { id: "s28", cap: "construction", all: ["construction"], any: DRONE, text: "Aerial progress images show the whole site at once — layout, staging and completed work — in a way that’s hard to capture from the ground." },
  // Land
  { id: "s29", cap: "land", all: ["land"], text: "Land listings benefit from images that show acreage, tree lines, water features, road frontage and access points, giving buyers a better understanding of what the property offers." },
  { id: "s30", cap: "land", all: ["land"], any: DRONE, text: "From the air, the shape and features of a parcel are much easier to understand, which makes aerial imagery especially useful for land and acreage listings." },
  // Vacation rentals
  { id: "s31", cap: "vacationRental", all: ["vacationRental"], text: "For vacation rentals, we focus on the spaces and amenities guests care about most — bedrooms, living areas, outdoor spaces and the details that make a stay feel special." },
  { id: "s32", cap: "vacationRental", all: ["vacationRental"], text: "Bright, accurate photos help set the right expectations for guests and make a listing stand out on crowded booking sites." },
  // General photo / video
  { id: "s33", cap: "photo", all: ["photo"], text: "Our photography is planned around how you’ll use it, so you receive images that fit your website, marketing and social channels." },
  { id: "s34", cap: "video", all: ["video"], text: "Video helps people understand a place, product or story quickly. We plan each video around its purpose and where it will be shared." },
];

// ---------------------------------------------------------------------------
// Client benefits — 18 (title + sentence). Three appear on a page.
// ---------------------------------------------------------------------------

export const BENEFITS: BenefitTemplate[] = [
  { id: "b01", title: "Planned around your project", text: "Tell us what you need the finished media to do, and we’ll recommend the right services for it." },
  { id: "b02", title: "Simple online booking", text: "Request a shoot through our website with your project details, and we’ll follow up to confirm the plan." },
  { id: "b03", title: "Delivered online", text: "Your finished media is delivered through an online client portal where you can view, download and share your files." },
  { id: "b04", title: "Clear, accurate images", text: "We aim for natural, true-to-life results that represent each property or space honestly." },
  { id: "b05", title: "Ready to use everywhere", text: "Media prepared for the places you’ll use it — listings, websites, social media and presentations." },
  { id: "b06", title: "Listings that stand out", text: "Strong first images help a property get noticed in crowded search results.", any: ["rePhoto", "reVideo", "tour"] },
  { id: "b07", title: "Show the whole property", text: "Aerial views add context that ground-level photos can’t, from lot size to surroundings.", any: DRONE },
  { id: "b08", title: "Help buyers explore", text: "Virtual tours let buyers move through a layout at their own pace before they visit.", all: ["tour"] },
  { id: "b09", title: "One shoot, complete coverage", text: "Book several services together so everything you need is captured in one visit.", test: (p) => p.caps.size >= 2 },
  { id: "b10", title: "Respect for the design", text: "Careful composition and lighting that show architecture and interiors the way they were intended.", all: ["architectural"] },
  { id: "b11", title: "A consistent record", text: "Regular, comparable images make it easy to track and share construction progress.", all: ["construction"] },
  { id: "b12", title: "Built for your brand", text: "Imagery that reflects how your business wants to be seen and works across your marketing.", any: ["commercialPhoto", "commercialVideo"] },
  { id: "b13", title: "Motion that holds attention", text: "Video gives viewers a stronger sense of a place and keeps them engaged longer.", any: VIDEO },
  { id: "b14", title: "Easy to share", text: "Download your files or share a link with clients, colleagues and collaborators.", },
  { id: "b15", title: "Straightforward communication", text: "Clear details about what’s included before the shoot, so you know what to expect." },
  { id: "b16", title: "Understand the land", text: "Imagery that shows acreage, access and terrain helps buyers evaluate land with confidence.", all: ["land"] },
  { id: "b17", title: "Guest-ready photos", text: "Images that show the spaces and amenities guests care about when choosing a stay.", all: ["vacationRental"] },
  { id: "b18", title: "Layouts at a glance", text: "Floor plans answer layout questions before buyers ever step inside.", all: ["floorPlan"] },
  { id: "b19", title: "A feel for the space", text: "Walkthrough video helps buyers understand how a home flows before they schedule a showing.", all: ["reVideo"] },
];

// ---------------------------------------------------------------------------
// Services section heading + intro
// ---------------------------------------------------------------------------

export const SERVICES_HEADINGS: Template[] = [
  // One localized heading; the service names below stay exactly as the business wrote them.
  { id: "sh5", text: "Our {mediaNoun} Services in {cityState}" },
  { id: "sh6", text: "{mediaNoun} Services Available in {cityState}" },
  { id: "sh7", text: "Our Services in {cityState}" },
];

export const SERVICES_INTROS: Template[] = [
  { id: "si1", text: "Here’s what {business} offers for projects in {city}. Not sure what you need? Tell us about the project and we’ll recommend the right fit." },
  { id: "si2", text: "Choose the services that fit your project, or request a shoot and we’ll help you put together the right combination." },
  { id: "si3", text: "These services are available for clients in {city} and the surrounding area. Every booking starts with a quick request." },
  { id: "si4", text: "Pick a single service or combine several for complete coverage of your {city} project." },
  { id: "si5", text: "Every service listed here is available to book for projects in {city}." },
];

// ---------------------------------------------------------------------------
// Portfolio section
// ---------------------------------------------------------------------------

/** Used only when the business has published projects located in this city. */
export const PORTFOLIO_LOCAL_HEADINGS: Template[] = [
  { id: "pl1", text: "Recent projects in {city}" },
  { id: "pl2", text: "Our work in {city}" },
  { id: "pl3", text: "Projects in {city}, {st}" },
  { id: "pl4", text: "Recent work in {city}" },
  { id: "pl5", text: "From our {city} portfolio" },
];

export const PORTFOLIO_LOCAL_TEXT: Template[] = [
  { id: "plt1", text: "A selection of projects {business} has completed in {city}." },
  { id: "plt2", text: "See examples of our work for clients in {city}, {st}." },
  { id: "plt3", text: "Recent {city} projects from our portfolio." },
];

/** Never mentions the city — these projects may be anywhere. */
export const PORTFOLIO_GENERAL_HEADINGS: Template[] = [
  { id: "pg1", text: "Explore our work" },
  { id: "pg2", text: "Featured work" },
  { id: "pg3", text: "Selected projects" },
  { id: "pg4", text: "From our portfolio" },
  { id: "pg5", text: "A look at our work" },
  { id: "pg6", text: "Recent work" },
];

export const PORTFOLIO_GENERAL_TEXT: Template[] = [
  { id: "pgt1", text: "A selection of featured projects from {business}." },
  { id: "pgt2", text: "Browse featured projects to see the quality and style you can expect." },
  { id: "pgt3", text: "Examples of our {servicesShort} from across our portfolio." },
  { id: "pgt4", text: "A few favorite projects that show how we approach our work." },
];

/** Shown after local projects when general featured work fills the section. */
export const PORTFOLIO_MORE_HEADINGS: Template[] = [
  { id: "pm1", text: "More featured work" },
  { id: "pm2", text: "More from our portfolio" },
];

/** Work from other service-area cities close to this one (each card shows its real city). */
export const PORTFOLIO_NEARBY_HEADINGS: Template[] = [
  { id: "pn1", text: "More work from the surrounding area" },
  { id: "pn2", text: "Nearby projects" },
  { id: "pn3", text: "Recent work near {city}" },
];

// ---------------------------------------------------------------------------
// Booking CTA — 18 headings, 12 descriptions
// ---------------------------------------------------------------------------

export const CTA_HEADINGS: Template[] = [
  { id: "c01", text: "Have a project in {city}?" },
  { id: "c02", text: "Planning a shoot in {city}?" },
  { id: "c03", text: "Ready to book your {city} shoot?" },
  { id: "c04", text: "Let’s plan your {city} project" },
  { id: "c05", text: "Bring your {city} project to life" },
  { id: "c06", text: "Need media for a property in {city}?", test: (p) => p.hasRealEstate },
  { id: "c07", text: "Listing a home in {city}?", any: ["rePhoto", "reVideo"] },
  { id: "c08", text: "Ready to market your next {city} listing?", any: ["rePhoto", "reVideo", "tour"] },
  { id: "c09", text: "See your {city} property from above", any: DRONE, focus: ["aerial"] },
  { id: "c10", text: "Need aerial media in {city}?", any: DRONE },
  { id: "c11", text: "Let’s capture your {city} project", focus: ["architectural", "construction", "commercial", "general"] },
  { id: "c12", text: "Tell us about your {city} project" },
  { id: "c13", text: "Request a shoot in {city}" },
  { id: "c14", text: "Get started in {city}" },
  { id: "c15", text: "Working on a project in {city}, {st}?" },
  { id: "c16", text: "Show your {city} business at its best", any: ["commercialPhoto", "commercialVideo"] },
  { id: "c17", text: "Document your {city} build", all: ["construction"] },
  { id: "c18", text: "Photograph your {city} project", focus: ["architectural"] },
];

export const CTA_TEXTS: Template[] = [
  { id: "ct1", text: "Tell us about your project and discover how we can help bring it to life." },
  { id: "ct2", text: "Send us a few details about your project and we’ll follow up to plan the shoot." },
  { id: "ct3", text: "Request a shoot online. It only takes a minute, and we’ll be in touch about next steps." },
  { id: "ct4", text: "Share your project details and preferred timing, and we’ll take it from there." },
  { id: "ct5", text: "Tell us about the property and what you need, and we’ll recommend the right services.", test: (p) => p.hasRealEstate },
  { id: "ct6", text: "Let us know what you’re working on and we’ll help you choose the right coverage." },
  { id: "ct7", text: "Book a shoot or ask a question — we’re happy to help you plan." },
  { id: "ct8", text: "Start with a quick request and we’ll confirm the details with you." },
  { id: "ct9", text: "Tell us where and when, and we’ll handle the rest of the planning with you." },
  { id: "ct10", text: "Get your listing media scheduled with a quick online request.", any: ["rePhoto", "reVideo"] },
  { id: "ct11", text: "Describe your project and we’ll put together the right aerial coverage.", any: DRONE, focus: ["aerial"] },
  { id: "ct12", text: "Share your project goals and we’ll plan a shoot around them." },
];

// ---------------------------------------------------------------------------
// SEO titles (business name appended separately) — 16
// ---------------------------------------------------------------------------

export const SEO_TITLES: Template[] = [
  { id: "t01", text: "{label} in {city}, {st}" },
  { id: "t04", text: "Professional {label} in {city}, {st}" },
  { id: "t05", text: "Real Estate Photography in {city}, {st}", all: ["rePhoto"] },
  { id: "t06", text: "Drone Photography in {city}, {st}", all: ["dronePhoto"], focus: ["aerial"] },
  { id: "t07", text: "Real Estate & Drone Photography in {city}, {st}", all: ["rePhoto", "dronePhoto"] },
  { id: "t08", text: "Real Estate Photography & Video in {city}, {st}", all: ["rePhoto", "reVideo"] },
  { id: "t09", text: "Aerial Photography & Video in {city}, {st}", all: ["dronePhoto", "droneVideo"], focus: ["aerial"] },
  { id: "t10", text: "Architectural Photography in {city}, {st}", all: ["architectural"], focus: ["architectural"] },
  { id: "t11", text: "Commercial Photography in {city}, {st}", all: ["commercialPhoto"], focus: ["commercial"] },
  { id: "t12", text: "Construction Progress Photography in {city}, {st}", all: ["construction"], focus: ["construction"] },
  { id: "t13", text: "Photography & Video Services in {city}, {st}", focus: ["general", "commercial"], test: (p) => p.hasPhoto && p.hasVideo },
  { id: "t14", text: "Virtual Tours & Real Estate Photography in {city}, {st}", all: ["tour", "rePhoto"] },
  { id: "t15", text: "Vacation Rental Photography in {city}, {st}", all: ["vacationRental"] },
  { id: "t16", text: "Drone Videography in {city}, {st}", all: ["droneVideo"], none: ["dronePhoto"], focus: ["aerial"] },
];

// ---------------------------------------------------------------------------
// Meta descriptions — 24 (long variants mention the business; short ones are the fallback)
// ---------------------------------------------------------------------------

export const META_DESCRIPTIONS: Template[] = [
  { id: "m01", text: "Explore professional {services} in {cityState}, with {business}. View our work and request your next shoot.", needsWork: true },
  { id: "m02", text: "{business} offers {services} in {city}, {state}. See our portfolio and book a shoot online.", needsWork: true },
  { id: "m03", text: "Looking for {servicesShort} in {cityState}? Explore services from {business} and request a shoot online." },
  { id: "m04", text: "Professional {servicesShort} for {audience} in {cityState}. View services and request a shoot with {business}." },
  { id: "m05", text: "{label} in {cityState} from {business}. Explore our services, see recent work and request a shoot online.", needsWork: true },
  { id: "m06", text: "Book {servicesShort} in {cityState}. {business} delivers your finished media online, ready to download and share." },
  { id: "m07", text: "Real estate photography for {city} listings from {business}. Clear, accurate images that help properties stand out online.", all: ["rePhoto"] },
  { id: "m08", text: "Help your {city} listing stand out with {services} from {business}. View our work and book online.", any: ["rePhoto", "reVideo"], needsWork: true },
  { id: "m09", text: "Drone photography in {cityState} for properties, land and projects. See our aerial work and request a shoot with {business}.", all: ["dronePhoto"], needsWork: true, focus: ["aerial"] },
  { id: "m10", text: "Aerial photos and video in {cityState} from {business}. Show the full property and its setting. Request a shoot today.", all: ["dronePhoto", "droneVideo"], focus: ["aerial"] },
  { id: "m11", text: "Architectural and interior photography in {cityState}. {business} photographs buildings and spaces with care. Request a shoot online.", all: ["architectural"], focus: ["architectural"] },
  { id: "m12", text: "Commercial photography and video for {city} businesses. See what {business} can create for your brand and request a shoot.", any: ["commercialPhoto", "commercialVideo"], focus: ["commercial", "general"] },
  { id: "m13", text: "Construction progress photography in {cityState}. Consistent visual updates from {business} for owners and project teams.", all: ["construction"], focus: ["construction"] },
  { id: "m14", text: "Virtual tours, photography and more for {city} properties. Help buyers explore listings online with {business}.", all: ["tour"], any: ["rePhoto"] },
  { id: "m15", text: "Vacation rental photography in {cityState}. Show guests every space clearly with {business}. Request a shoot online.", all: ["vacationRental"] },
  { id: "m16", text: "Land and acreage photography in {cityState} from {business}. Help buyers understand the property before they visit.", all: ["land"] },
  { id: "m17", text: "{business} provides {services} for clients in {city}, {st}. Explore our services and request a shoot online." },
  { id: "m18", text: "Need {servicesShort} in {city}? {business} plans each shoot around your project. Request yours online." },
  // Short fallbacks (no business name) for very long names.
  { id: "m19", text: "Professional {services} in {cityState}. View our work, explore services and request a shoot online.", needsWork: true },
  { id: "m20", text: "Explore {servicesShort} in {cityState}. See recent work and book your next shoot online.", needsWork: true },
  { id: "m21", text: "{label} in {cityState}. Browse services, then request a shoot in minutes." },
  { id: "m22", text: "Request {servicesShort} in {cityState}. Media delivered online, ready to download and share." },
  { id: "m23", text: "Professional {servicesShort} in {cityState}. Explore services and request your shoot online." },
  { id: "m24", text: "Photography and video for properties and businesses in {cityState}. Request a shoot online.", test: (p) => p.hasPhoto && p.hasVideo },
];

// ---------------------------------------------------------------------------
// Verified local context — 18. Each paragraph relies on a place characteristic derived from U.S.
// Census Bureau data (see src/lib/website/local-content/geo.ts for the thresholds) AND on a service
// the business offers. Statements of fact name their source; nothing here describes landmarks,
// neighborhoods, residents, prices or the housing market.
// ---------------------------------------------------------------------------

export const GEO_CONTEXT: Template[] = [
  // Near the ocean / Gulf shoreline
  { id: "g01", geo: ["coastal"], all: ["dronePhoto"], text: "{city} sits close to the coast, and for many properties here the setting is part of the appeal. Aerial photography shows how a home or property relates to the water and the area around it in a way ground-level images can’t." },
  { id: "g02", geo: ["coastal"], all: ["dronePhoto", "droneVideo"], text: "With the coast so close to {city}, aerial photos and video are a natural way to show a property in context — the lot, the neighborhood and the distance to the water, all in a few frames." },
  { id: "g03", geo: ["coastal"], all: ["rePhoto"], none: ["dronePhoto"], text: "Near the coast, outdoor living areas, natural light and a property’s surroundings are often a big part of what buyers want to see. Our listing photography gives those spaces the same attention as the rooms inside." },
  { id: "g04", geo: ["coastal"], all: ["reVideo"], text: "For homes near the coast in and around {city}, video is an easy way to show how the indoor and outdoor spaces connect, and what it’s like to step outside." },
  // Significant water within the place boundary (lakes, rivers, bays)
  { id: "g05", geo: ["water"], all: ["dronePhoto"], text: "Water makes up a meaningful share of {city}’s total area, according to U.S. Census Bureau data. For waterfront and water-view properties, an aerial perspective shows exactly how a property is positioned relative to the water." },
  { id: "g06", geo: ["water"], all: ["rePhoto"], none: ["dronePhoto"], text: "Water makes up a meaningful share of {city}’s total area, according to U.S. Census Bureau data. For waterfront and water-view homes, we give the view and outdoor spaces as much attention as the interior." },
  // Great Lakes shoreline
  { id: "g07", geo: ["lakeshore"], any: DRONE, text: "{city} is close to the Great Lakes shoreline. For properties near the lake, aerial imagery can show the relationship between a home, the shoreline and the surrounding neighborhood." },
  // Many homes in buildings with 5+ units
  { id: "g08", geo: ["multiUnit"], all: ["rePhoto"], text: "According to U.S. Census Bureau estimates, a large share of homes in {city} are in buildings with five or more units. For condos and other homes in multi-unit buildings, interior photography carries much of the story — the layout, the light and the finishes that set one unit apart from the next." },
  { id: "g09", geo: ["multiUnit"], all: ["rePhoto", "dronePhoto"], text: "Many homes in {city} are in multi-unit buildings, according to U.S. Census Bureau estimates. For condominium listings, pairing interior photos with exterior and aerial views of the building and its surroundings gives buyers context the interior alone can’t." },
  { id: "g10", geo: ["multiUnit"], all: ["tour"], text: "Many homes in {city} are in multi-unit buildings, according to U.S. Census Bureau estimates. For condos and apartments, a virtual tour helps buyers and renters understand a unit’s layout before they visit." },
  // Seasonal / second homes
  { id: "g11", geo: ["seasonal"], all: ["vacationRental"], text: "U.S. Census Bureau estimates show that a notable share of homes in {city} are held for seasonal, recreational or occasional use. For vacation rentals and second homes, the listing photos often do the selling before a guest or buyer ever arrives." },
  { id: "g12", geo: ["seasonal"], all: ["rePhoto"], none: ["vacationRental"], text: "A notable share of homes in {city} are seasonal or occasional-use homes, according to U.S. Census Bureau estimates. Buyers for these properties often shop from out of town, so clear, complete listing media matters even more." },
  { id: "g13", geo: ["seasonal"], all: ["tour"], text: "A notable share of homes in {city} are seasonal or occasional-use homes, according to U.S. Census Bureau estimates. Virtual tours let out-of-town buyers walk through a property on their own schedule, wherever they are." },
  // Lower-density areas
  { id: "g14", geo: ["rural"], all: ["dronePhoto"], text: "{city} is a lower-density area, with relatively few homes per square mile according to U.S. Census Bureau data. For acreage, farmland and larger lots, aerial photography shows boundaries, access and terrain that are hard to capture from the ground." },
  { id: "g15", geo: ["rural"], all: ["rePhoto"], none: ["dronePhoto"], text: "In a lower-density area like {city}, properties often come with more land around them. Exterior photography that shows the lot and its surroundings, not just the house, gives buyers a fuller picture." },
  { id: "g16", geo: ["rural"], all: ["land"], text: "With relatively few homes per square mile, according to U.S. Census Bureau data, land is a big part of many listings in and around {city}. Imagery that shows the parcel itself helps buyers understand what they’re looking at." },
  // Mostly single-family homes
  { id: "g17", geo: ["singleFamily"], all: ["rePhoto"], none: ["dronePhoto"], text: "Most homes in {city} are single-family houses, according to U.S. Census Bureau estimates. Exteriors, outdoor spaces and the flow of the main living areas are what our listing photography is planned around." },
  { id: "g18", geo: ["singleFamily"], all: ["rePhoto", "dronePhoto"], text: "Most homes in {city} are single-family houses, according to U.S. Census Bureau estimates. Aerial photos are a simple way to show lot size, outdoor space and how a home sits on its street." },
];

// ---------------------------------------------------------------------------
// Service Areas index page + nearby section
// ---------------------------------------------------------------------------

export const DEFAULT_AREAS_HEADLINE = "Areas We Serve";

export const NEARBY_HEADINGS: Template[] = [
  { id: "n1", text: "Other areas we serve" },
  { id: "n2", text: "Also serving nearby" },
  { id: "n3", text: "More service areas" },
];

/** Every library keyed by page section — the generator and the verify script read this. */
export const LIBRARY = {
  headline: HEADLINES,
  heroText: HERO_TEXT,
  intro: INTROS,
  servicesHeading: SERVICES_HEADINGS,
  servicesIntro: SERVICES_INTROS,
  portfolioLocalHeading: PORTFOLIO_LOCAL_HEADINGS,
  portfolioLocalText: PORTFOLIO_LOCAL_TEXT,
  portfolioHeading: PORTFOLIO_GENERAL_HEADINGS,
  portfolioText: PORTFOLIO_GENERAL_TEXT,
  portfolioMoreHeading: PORTFOLIO_MORE_HEADINGS,
  portfolioNearbyHeading: PORTFOLIO_NEARBY_HEADINGS,
  geoContext: GEO_CONTEXT,
  ctaHeading: CTA_HEADINGS,
  ctaText: CTA_TEXTS,
  seoTitle: SEO_TITLES,
  metaDescription: META_DESCRIPTIONS,
  nearbyHeading: NEARBY_HEADINGS,
} as const;

export type LibrarySection = keyof typeof LIBRARY;
