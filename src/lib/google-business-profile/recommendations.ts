/**
 * Deterministic Google Business Profile suggestions from the business's real ShootPortal data:
 * service capabilities → suggested categories, a description (templates, no AI), and which
 * Service Areas to enter in Google (max 20). Pure (unit-tested in scripts/verify-google-seo.ts).
 *
 * Categories are SUGGESTIONS to confirm in Google's own picker: without restricted API access
 * there is no official, current category list to check against, and availability varies by country.
 */

export const GBP_DESCRIPTION_MAX = 750;
export const GBP_SERVICE_AREAS_MAX = 20;

export type Capability = "photo" | "drone" | "video" | "realestate" | "commercial" | "tours" | "wedding" | "portrait" | "events";

export type ServiceLike = { name: string; description?: string | null; includes?: string[] | null };

const CAPABILITY_PATTERNS: [Capability, RegExp][] = [
  ["drone", /\b(drone|aerial|uav|faa|part\s*107|sky)\b/i],
  ["video", /\b(video|videography|film|cinematic|reel|walkthrough video|youtube|b-?roll)\b/i],
  ["photo", /\b(photo|photos|photography|photographer|hdr|images?|stills|twilight)\b/i],
  ["realestate", /\b(real\s*estate|listing|listings|property|properties|realtor|home|homes|mls|airbnb|rental)\b/i],
  ["commercial", /\b(commercial|business|corporate|construction|industrial|brand|branding|product|marketing)\b/i],
  ["tours", /\b(matterport|3d tour|virtual tour|360|zillow 3d|floor ?plans?)\b/i],
  ["wedding", /\b(wedding|weddings|elopement|bridal)\b/i],
  ["portrait", /\b(headshot|headshots|portrait|portraits|family)\b/i],
  ["events", /\b(event|events|conference|party|parties)\b/i],
];

export function detectCapabilities(services: ServiceLike[], extraText = ""): Set<Capability> {
  const caps = new Set<Capability>();
  const texts = [...services.map((s) => [s.name, s.description ?? "", ...(s.includes ?? [])].join(" ")), extraText];
  for (const t of texts) for (const [cap, re] of CAPABILITY_PATTERNS) if (re.test(t)) caps.add(cap);
  // "Aerial video" etc. counts as both. A drone-only catalog stays drone-only.
  return caps;
}

export type CategorySuggestion = { name: string; why: string };

/**
 * Primary = the main offering; secondary = other genuine services (kept short — no stuffing).
 * Names are Google category names as commonly listed; the user confirms each in Google.
 */
export function suggestCategories(caps: Set<Capability>): { primary: CategorySuggestion | null; secondary: CategorySuggestion[] } {
  const photoish = caps.has("photo") || caps.has("realestate") || caps.has("tours");
  const out: CategorySuggestion[] = [];
  if (caps.has("drone") && !photoish && !caps.has("video")) {
    out.push({ name: "Aerial photographer", why: "Your services are drone / aerial work." });
  } else if (photoish) {
    out.push({ name: "Photographer", why: caps.has("realestate") ? "Most of your services are property and listing photography." : "Photography is your main service." });
  } else if (caps.has("video")) {
    out.push({ name: "Video production service", why: "Video is your main service." });
  } else if (caps.has("drone")) {
    out.push({ name: "Aerial photographer", why: "Your services are drone / aerial work." });
  }
  const add = (name: string, why: string) => {
    if (!out.some((c) => c.name === name)) out.push({ name, why });
  };
  if (caps.has("drone")) add("Aerial photographer", "You offer drone / aerial photography.");
  if (caps.has("video")) add("Video production service", "You offer video production.");
  if (caps.has("video") && !photoish) add("Videographer", "You film video for clients.");
  if (caps.has("commercial")) add("Commercial photographer", "You offer commercial / business photography.");
  if (caps.has("wedding")) add("Wedding photographer", "You list wedding services.");
  if (caps.has("portrait")) add("Portrait studio", "You list headshot or portrait sessions (only if you have a studio customers visit).");
  const [primary, ...secondary] = out;
  return { primary: primary ?? null, secondary: secondary.slice(0, 4) };
}

// ── Description ─────────────────────────────────────────────────────────────

function list(items: string[]): string {
  const xs = items.filter(Boolean);
  if (xs.length <= 1) return xs[0] ?? "";
  return `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}

function serviceNouns(caps: Set<Capability>): string[] {
  const n: string[] = [];
  if (caps.has("realestate") && (caps.has("photo") || !caps.has("drone"))) n.push("real estate photography");
  else if (caps.has("photo")) n.push(caps.has("commercial") ? "professional photography" : "photography");
  if (caps.has("drone")) n.push("drone photography");
  if (caps.has("video")) n.push(caps.has("realestate") ? "real estate video" : "video production");
  if (caps.has("tours")) n.push("3D virtual tours");
  if (caps.has("commercial") && !n.includes("professional photography")) n.push("commercial media");
  if (caps.has("wedding")) n.push("wedding photography");
  if (caps.has("portrait")) n.push("headshots and portraits");
  return n.slice(0, 5);
}

function audience(caps: Set<Capability>): string {
  if (caps.has("realestate") && caps.has("commercial")) return "real estate agents, property owners and businesses";
  if (caps.has("realestate")) return "real estate agents, brokers and property owners";
  if (caps.has("commercial")) return "businesses and brands";
  if (caps.has("wedding") || caps.has("portrait")) return "couples, families and professionals";
  return "clients";
}

function outcome(caps: Set<Capability>): string {
  const parts: string[] = [];
  if (caps.has("realestate")) parts.push("showcase properties");
  if (caps.has("commercial")) parts.push("market their business");
  if (!parts.length) parts.push("tell their story");
  const media: string[] = [];
  if (caps.has("photo") || caps.has("realestate")) media.push("high-quality photography");
  if (caps.has("drone")) media.push("aerial imagery");
  if (caps.has("video")) media.push("polished video");
  if (caps.has("tours")) media.push("immersive 3D tours");
  return `${list(parts)} with ${list(media.length ? media : ["professional media"])}`;
}

function areaPhrase(cities: { city: string; stateName?: string; stateAbbr: string }[], region: string): string {
  if (cities.length) {
    const names = cities.slice(0, 3).map((c) => c.city);
    const state = cities[0]!.stateName || cities[0]!.stateAbbr;
    return `throughout ${list(names)}${cities.length > 3 ? " and the surrounding" : " and nearby"} ${state} communities`;
  }
  return region ? `in ${region} and nearby communities` : "in our local area";
}

export type DescriptionInput = {
  businessName: string;
  caps: Set<Capability>;
  cities: { city: string; stateName?: string; stateAbbr: string }[];
  region: string;
  /** The business's own description / tagline (used only if short and link-free). */
  ownBlurb?: string;
};

/** Deterministic, factual description ≤ 750 chars: no links, offers, awards or invented claims. */
export function generateDescription(input: DescriptionInput): string {
  const name = input.businessName.trim() || "We";
  const nouns = serviceNouns(input.caps);
  const servicesText = nouns.length ? list(nouns) : "professional photography and media services";
  const p1 = `${name} provides ${servicesText} ${areaPhrase(input.cities, input.region)}.`;
  const p2 = `We help ${audience(input.caps)} ${outcome(input.caps)}.`;
  let blurb = (input.ownBlurb ?? "").replace(/\s+/g, " ").trim();
  if (/https?:|www\.|\.com\b|@|%\s*off|discount|coupon|#1|best\b|award/i.test(blurb) || blurb.length > 260 || blurb.length < 20) blurb = "";
  if (blurb && !/[.!?]$/.test(blurb)) blurb += ".";
  const p3 = "Contact us to request a quote or book a shoot.";
  const parts = [p1, p2, blurb, p3].filter(Boolean);
  let text = parts.join(" ");
  while (text.length > GBP_DESCRIPTION_MAX && parts.length > 2) {
    parts.splice(parts.length - 2, 1);
    text = parts.join(" ");
  }
  return text.length > GBP_DESCRIPTION_MAX ? `${text.slice(0, GBP_DESCRIPTION_MAX - 1).replace(/\s+\S*$/, "")}.` : text;
}

/** Problems Google's description guidelines would flag (shown as hints on edited text). */
export function descriptionWarnings(text: string): string[] {
  const w: string[] = [];
  if (text.length > GBP_DESCRIPTION_MAX) w.push(`Google allows up to ${GBP_DESCRIPTION_MAX} characters.`);
  if (/https?:\/\/|www\./i.test(text)) w.push("Google doesn’t allow links in the description.");
  if (/%\s*off|discount|coupon|sale\b|promo/i.test(text)) w.push("Leave out offers and promotions — Google doesn’t allow them here.");
  const words = text.toLowerCase().match(/[a-z]{4,}/g) ?? [];
  const counts = new Map<string, number>();
  for (const x of words) counts.set(x, (counts.get(x) ?? 0) + 1);
  if ([...counts.values()].some((n) => n >= 6)) w.push("Some words repeat a lot — keep it natural rather than keyword-heavy.");
  return w;
}

// ── Service areas ───────────────────────────────────────────────────────────

export type AreaCandidate = { slug: string; city: string; stateAbbr: string; stateName?: string; lat: number | null; lng: number | null; localProjects: number; createdAt: string };

function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const r = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(x));
}

/**
 * Up to 20 of the website's Service Areas for Google, best first: cities with public local
 * projects, then closest to the business's base (its address ZIP, else the middle of its areas),
 * then the order the business added them. Makes no claim about search demand.
 */
export function suggestGoogleAreas(cities: AreaCandidate[], base: { lat: number; lng: number } | null): { picked: AreaCandidate[]; overflow: number; basis: string } {
  const withCoords = cities.filter((c) => c.lat != null && c.lng != null);
  const center =
    base ??
    (withCoords.length
      ? { lat: withCoords.reduce((s, c) => s + c.lat!, 0) / withCoords.length, lng: withCoords.reduce((s, c) => s + c.lng!, 0) / withCoords.length }
      : null);
  const scored = cities.map((c) => ({ c, d: center && c.lat != null && c.lng != null ? km(center, { lat: c.lat, lng: c.lng }) : Number.POSITIVE_INFINITY }));
  scored.sort((a, b) => b.c.localProjects - a.c.localProjects || a.d - b.d || a.c.createdAt.localeCompare(b.c.createdAt) || a.c.slug.localeCompare(b.c.slug));
  const picked = scored.slice(0, GBP_SERVICE_AREAS_MAX).map((s) => s.c);
  return {
    picked,
    overflow: Math.max(0, cities.length - GBP_SERVICE_AREAS_MAX),
    basis: base ? "local projects, then distance from your business address" : center ? "local projects, then distance from the middle of your service areas" : "local projects, then the order you added them",
  };
}
