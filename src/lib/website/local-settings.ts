/**
 * Business Website — FAQ and Service Areas settings (client-safe).
 *
 * Stored inside business_settings.settings.website (website.faq, website.serviceAreas), so they
 * follow the same editor → live preview → Save Website workflow as every other website setting,
 * live under the existing per-business row and its access rules, and need no migration.
 *
 * Service area city records stay compact: names, coordinates, the slug and the ids of the copy
 * templates chosen when the page was created. Generated copy itself is NOT stored — it is
 * re-composed from those ids (see local-content/generate.ts), so updating the template library
 * never rewrites existing pages and the stored JSON stays small even with hundreds of cities.
 * Anything the business types (headline, body, local details, SEO) is stored and always wins.
 */
import { sanitizePlainText } from "@/lib/landing-content";
import { isSafeBrandAssetUrl } from "@/lib/brand-color";
import { isUsStateAbbr, US_STATE_NAMES } from "@/lib/geo/us-states";

// ---------------------------------------------------------------------------
// Shared helpers (kept local so settings.ts can import this file without a cycle)
// ---------------------------------------------------------------------------

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ID_RE = /^[A-Za-z0-9_-]{4,48}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function multiline(raw: unknown, max: number): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

function isoOr(raw: unknown, fallback: string): string {
  if (typeof raw !== "string") return fallback;
  const t = Date.parse(raw);
  return Number.isFinite(t) ? new Date(t).toISOString() : fallback;
}

export function newLocalId(prefix: string): string {
  const rand = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Math.random().toString(36).slice(2, 14);
  return `${prefix}${rand}`;
}

export const LOCAL_LIMITS = {
  faqHeadline: 90,
  faqIntro: 400,
  faqQuestion: 200,
  faqAnswer: 2000,
  /** Safety ceiling for one page of questions, not a product limit anyone should reach. */
  faqItemsMax: 150,
  seoTitle: 70,
  seoDescription: 170,
  areasHeadline: 90,
  areasIntro: 500,
  cityHeadline: 110,
  cityBody: 3000,
  cityLocalInfo: 2400,
  cityHeroAlt: 160,
  cityServiceDescription: 600,
  /** Technical ceiling (stored JSON size) — far above any real service area list. */
  citiesMax: 1000,
  url: 500,
} as const;

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

/** `featured` = starred: shown on the homepage and service area pages (the FAQ page shows all). */
export type WebsiteFaqItem = { id: string; question: string; answer: string; featured: boolean };

export type WebsiteFaq = {
  enabled: boolean;
  /** Default questions were inserted once (first time the page was turned on). Never again. */
  initialized: boolean;
  /** Empty → "Frequently Asked Questions". */
  headline: string;
  /** Optional; empty means no introduction. */
  intro: string;
  items: WebsiteFaqItem[];
  showOnHome: boolean;
  showOnServiceAreas: boolean;
  seoTitle: string;
  seoDescription: string;
};

export const DEFAULT_FAQ_HEADLINE = "Frequently Asked Questions";
export const DEFAULT_FAQ_INTRO =
  "Have questions about working with us? Here are answers to some of the most common questions about our photography, video, and media services.";

export const DEFAULT_FAQ_ITEMS: Omit<WebsiteFaqItem, "id" | "featured">[] = [
  {
    question: "How do I book a photography or video shoot?",
    answer: "Simply submit a booking request through our website with your project details. We'll be in touch to discuss your needs, availability, and next steps.",
  },
  {
    question: "What types of projects do you work with?",
    answer:
      "We work with real estate professionals, property owners, and businesses to create professional visual content tailored to each project's needs. Explore our services to see how we can help with your next project.",
  },
  {
    question: "How will I receive my completed media?",
    answer: "Your completed media will be delivered through our online client portal, where you can easily access, download, and share your files.",
  },
];

export const DEFAULT_WEBSITE_FAQ: WebsiteFaq = {
  enabled: false,
  initialized: false,
  headline: "",
  intro: "",
  items: [],
  showOnHome: false,
  showOnServiceAreas: false,
  seoTitle: "",
  seoDescription: "",
};

/** First time the FAQ page is turned on: headline, intro and three starter questions (editable). */
export function initializeFaq(faq: WebsiteFaq): WebsiteFaq {
  if (faq.initialized) return { ...faq, enabled: true };
  return {
    ...faq,
    enabled: true,
    initialized: true,
    headline: faq.headline || DEFAULT_FAQ_HEADLINE,
    intro: faq.intro || DEFAULT_FAQ_INTRO,
    items: faq.items.length ? faq.items : DEFAULT_FAQ_ITEMS.map((d) => ({ id: newLocalId("q-"), ...d, featured: false })),
  };
}

export function normalizeFaq(raw: unknown): WebsiteFaq {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const items: WebsiteFaqItem[] = [];
  for (const row of Array.isArray(r.items) ? r.items : []) {
    const q = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
    const question = sanitizePlainText(q.question, LOCAL_LIMITS.faqQuestion);
    const answer = multiline(q.answer, LOCAL_LIMITS.faqAnswer);
    // Half-written rows are kept while editing (the public page skips them).
    if (!question && !answer && typeof q.id !== "string") continue;
    let id = typeof q.id === "string" && ID_RE.test(q.id) ? q.id : `q-${items.length}-${question.length}`;
    if (items.some((x) => x.id === id)) id = `${id}-${items.length}`;
    items.push({ id, question, answer, featured: q.featured === true });
    if (items.length >= LOCAL_LIMITS.faqItemsMax) break;
  }
  return {
    enabled: r.enabled === true,
    initialized: r.initialized === true || items.length > 0,
    headline: sanitizePlainText(r.headline, LOCAL_LIMITS.faqHeadline),
    intro: multiline(r.intro, LOCAL_LIMITS.faqIntro),
    items,
    showOnHome: r.showOnHome === true,
    showOnServiceAreas: r.showOnServiceAreas === true,
    seoTitle: sanitizePlainText(r.seoTitle, LOCAL_LIMITS.seoTitle),
    seoDescription: sanitizePlainText(r.seoDescription, LOCAL_LIMITS.seoDescription),
  };
}

/** Questions that are complete enough to publish. */
export function publishedFaqItems(faq: WebsiteFaq): WebsiteFaqItem[] {
  return faq.items.filter((i) => i.question.trim() && i.answer.trim());
}

/** Before anything is starred, the homepage and city pages fall back to the first few questions. */
export const FAQ_FEATURED_FALLBACK = 6;

/**
 * Questions for the homepage and service area pages: the starred ones, in FAQ order. If none are
 * starred (older sites, or the business never chose), the first six — the previous behaviour.
 */
export function featuredFaqItems<T extends { featured?: boolean }>(published: T[]): T[] {
  const starred = published.filter((i) => i.featured);
  return starred.length ? starred : published.slice(0, FAQ_FEATURED_FALLBACK);
}

// ---------------------------------------------------------------------------
// Service Areas
// ---------------------------------------------------------------------------

/** Media-library photo (same shape as the homepage hero pick). */
export type ServiceAreaMedia = { id: string; source: "upload" | "youtube"; youtubeId: string };

/**
 * City-specific service display. Prices are never changed per city: the booking and estimate
 * workflow uses the catalog price, so a city page may only hide a price, never show a different one.
 */
export type ServiceAreaServiceOverrides = {
  /** Service ids not shown on this city page. */
  hidden: string[];
  /** Service ids shown without a price on this page. */
  hidePrice: string[];
  /** id → description used on this page only. */
  descriptions: Record<string, string>;
};

export type ServiceAreaContentPicks = {
  /** Library version the picks came from. */
  v: number;
  /** Capability signature the picks were chosen for. */
  key: string;
  /** section → template id. */
  t: Record<string, string>;
};

export type WebsiteServiceAreaCity = {
  /** Census place GEOID, or "g-<placeId>" when the city came from the Google fallback. */
  geoId: string;
  source: "census" | "google";
  city: string;
  stateAbbr: string;
  stateName: string;
  /** Census internal point (null for Google-sourced cities — Google coordinates are not stored). */
  lat: number | null;
  lng: number | null;
  /** Stable once created: "/service-areas/{slug}". */
  slug: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
  content: ServiceAreaContentPicks | null;
  /** Business-written copy. Empty → generated default. */
  headline: string;
  body: string;
  /** Optional genuine local details (neighborhoods served, local experience…). Never generated. */
  localInfo: string;
  heroImageUrl: string;
  heroImageMedia: ServiceAreaMedia | null;
  heroAlt: string;
  services: ServiceAreaServiceOverrides | null;
  seoTitle: string;
  seoDescription: string;
};

export type WebsiteServiceAreas = {
  enabled: boolean;
  /** Empty → "Areas We Serve". */
  headline: string;
  /** Empty → automatic introduction adapted to the business's services. */
  intro: string;
  /** Map of the cities on the Service Areas page (drawn automatically). On unless turned off. */
  showMap: boolean;
  /** Service Areas section on the homepage (map + cities). Off unless turned on. */
  showOnHome: boolean;
  seoTitle: string;
  seoDescription: string;
  /** Per-business salt for template variety (set the first time cities are added). */
  seed: string;
  /**
   * How cities are listed on the site and in the editor. "alphabetical" (default) sorts by state
   * then city; "custom" keeps the array order (the business dragged cities into place).
   */
  order: ServiceAreaOrder;
  cities: WebsiteServiceAreaCity[];
};

export type ServiceAreaOrder = "alphabetical" | "custom";

export const DEFAULT_WEBSITE_SERVICE_AREAS: WebsiteServiceAreas = {
  enabled: false,
  headline: "",
  intro: "",
  showMap: true,
  showOnHome: false,
  seoTitle: "",
  seoDescription: "",
  seed: "",
  order: "alphabetical",
  cities: [],
};

const GEO_ID_RE = /^(\d{7}|g-[A-Za-z0-9_-]{10,300})$/;

function cleanIdList(raw: unknown, max = 200): string[] {
  return Array.isArray(raw) ? Array.from(new Set(raw.filter((v): v is string => typeof v === "string" && UUID_RE.test(v)))).slice(0, max) : [];
}

function normalizeOverrides(raw: unknown): ServiceAreaServiceOverrides | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const descriptions: Record<string, string> = {};
  if (r.descriptions && typeof r.descriptions === "object") {
    for (const [k, v] of Object.entries(r.descriptions as Record<string, unknown>).slice(0, 200)) {
      const text = multiline(v, LOCAL_LIMITS.cityServiceDescription);
      if (UUID_RE.test(k) && text) descriptions[k] = text;
    }
  }
  const out = { hidden: cleanIdList(r.hidden), hidePrice: cleanIdList(r.hidePrice), descriptions };
  return out.hidden.length || out.hidePrice.length || Object.keys(descriptions).length ? out : null;
}

function normalizePicks(raw: unknown): ServiceAreaContentPicks | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const v = typeof r.v === "number" && Number.isInteger(r.v) && r.v > 0 ? r.v : null;
  if (!v) return null;
  const t: Record<string, string> = {};
  if (r.t && typeof r.t === "object") {
    for (const [k, id] of Object.entries(r.t as Record<string, unknown>).slice(0, 40)) {
      if (/^[A-Za-z0-9]{1,32}$/.test(k) && typeof id === "string" && /^[a-z0-9.]{1,16}$/.test(id)) t[k] = id;
    }
  }
  return { v, key: typeof r.key === "string" ? r.key.slice(0, 300) : "", t };
}

function normalizeMedia(raw: unknown): ServiceAreaMedia | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || !UUID_RE.test(r.id)) return null;
  return { id: r.id, source: "upload", youtubeId: "" };
}

function coord(raw: unknown, min: number, max: number): number | null {
  const n = typeof raw === "number" ? raw : NaN;
  return Number.isFinite(n) && n >= min && n <= max ? Math.round(n * 1e5) / 1e5 : null;
}

export function normalizeServiceAreaCity(raw: unknown, now = new Date(0).toISOString()): WebsiteServiceAreaCity | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const geoId = typeof r.geoId === "string" && GEO_ID_RE.test(r.geoId) ? r.geoId : null;
  const stateAbbr = typeof r.stateAbbr === "string" && isUsStateAbbr(r.stateAbbr) ? r.stateAbbr : null;
  const city = sanitizePlainText(r.city, 80);
  const slug = typeof r.slug === "string" && SLUG_RE.test(r.slug) && r.slug.length <= 90 ? r.slug : null;
  if (!geoId || !stateAbbr || !city || !slug) return null;
  const imageUrl = typeof r.heroImageUrl === "string" ? r.heroImageUrl.trim().slice(0, LOCAL_LIMITS.url) : "";
  const source = geoId.startsWith("g-") ? "google" : "census";
  const createdAt = isoOr(r.createdAt, now);
  return {
    geoId,
    source,
    city,
    stateAbbr,
    stateName: US_STATE_NAMES[stateAbbr] ?? stateAbbr,
    // Google-sourced coordinates are never stored (Maps Platform terms).
    lat: source === "census" ? coord(r.lat, -90, 90) : null,
    lng: source === "census" ? coord(r.lng, -180, 180) : null,
    slug,
    enabled: r.enabled !== false,
    createdAt,
    updatedAt: isoOr(r.updatedAt, createdAt),
    content: normalizePicks(r.content),
    headline: sanitizePlainText(r.headline, LOCAL_LIMITS.cityHeadline),
    body: multiline(r.body, LOCAL_LIMITS.cityBody),
    localInfo: multiline(r.localInfo, LOCAL_LIMITS.cityLocalInfo),
    heroImageUrl: imageUrl && isSafeBrandAssetUrl(imageUrl) ? imageUrl : "",
    heroImageMedia: normalizeMedia(r.heroImageMedia),
    heroAlt: sanitizePlainText(r.heroAlt, LOCAL_LIMITS.cityHeroAlt),
    services: normalizeOverrides(r.services),
    seoTitle: sanitizePlainText(r.seoTitle, LOCAL_LIMITS.seoTitle),
    seoDescription: sanitizePlainText(r.seoDescription, LOCAL_LIMITS.seoDescription),
  };
}

export function normalizeServiceAreas(raw: unknown): WebsiteServiceAreas {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const cities: WebsiteServiceAreaCity[] = [];
  const geo = new Set<string>();
  const slugs = new Set<string>();
  for (const row of Array.isArray(r.cities) ? r.cities : []) {
    const c = normalizeServiceAreaCity(row);
    // One page per place and per URL — duplicates are dropped, never merged.
    if (!c || geo.has(c.geoId) || slugs.has(c.slug)) continue;
    geo.add(c.geoId);
    slugs.add(c.slug);
    cities.push(c);
    if (cities.length >= LOCAL_LIMITS.citiesMax) break;
  }
  return {
    enabled: r.enabled === true,
    headline: sanitizePlainText(r.headline, LOCAL_LIMITS.areasHeadline),
    intro: multiline(r.intro, LOCAL_LIMITS.areasIntro),
    showMap: r.showMap !== false,
    showOnHome: r.showOnHome === true,
    seoTitle: sanitizePlainText(r.seoTitle, LOCAL_LIMITS.seoTitle),
    seoDescription: sanitizePlainText(r.seoDescription, LOCAL_LIMITS.seoDescription),
    seed: typeof r.seed === "string" && /^[A-Za-z0-9_-]{4,32}$/.test(r.seed) ? r.seed : "",
    order: r.order === "custom" ? "custom" : "alphabetical",
    cities,
  };
}

/** Alphabetical display order: state, then city (the default list order). */
export function compareAreasAlphabetically(
  a: Pick<WebsiteServiceAreaCity, "city" | "stateName">,
  b: Pick<WebsiteServiceAreaCity, "city" | "stateName">,
): number {
  return a.stateName.localeCompare(b.stateName) || a.city.localeCompare(b.city);
}

/** Cities in display order: the business's own order in custom mode, otherwise A→Z by state then city. */
export function orderServiceAreaCities<T extends Pick<WebsiteServiceAreaCity, "city" | "stateName">>(cities: T[], order: ServiceAreaOrder): T[] {
  return order === "custom" ? cities.slice() : cities.slice().sort(compareAreasAlphabetically);
}

/**
 * Cities grouped by state for "by state" layouts. Alphabetical: states A→Z. Custom: states in the
 * order their first city appears, cities inside each state kept in the business's order.
 */
export function groupCitiesByState<T extends { stateAbbr: string; stateName: string }>(
  cities: T[],
  order: ServiceAreaOrder,
): { state: string; abbr: string; areas: T[] }[] {
  const map = new Map<string, { state: string; abbr: string; areas: T[] }>();
  for (const c of cities) {
    const g = map.get(c.stateAbbr) ?? { state: c.stateName, abbr: c.stateAbbr, areas: [] };
    g.areas.push(c);
    map.set(c.stateAbbr, g);
  }
  const groups = [...map.values()];
  return order === "custom" ? groups : groups.sort((x, y) => x.state.localeCompare(y.state));
}

/** A URL slug not used by another city page of this business ("gulf-shores-al", then "-2"…). */
export function uniqueAreaSlug(base: string, taken: Iterable<string>): string {
  const used = new Set(taken);
  const clean = base.replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || "area";
  if (!used.has(clean)) return clean;
  for (let i = 2; i < 1000; i++) if (!used.has(`${clean}-${i}`)) return `${clean}-${i}`;
  return `${clean}-${Date.now().toString(36)}`;
}

export function slugifyPlace(city: string, stateAbbr: string): string {
  const s = city
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${s || "area"}-${stateAbbr.toLowerCase()}`;
}

export function cityLabel(c: Pick<WebsiteServiceAreaCity, "city" | "stateAbbr">): string {
  return `${c.city}, ${c.stateAbbr}`;
}
