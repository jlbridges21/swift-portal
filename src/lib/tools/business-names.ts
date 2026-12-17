/**
 * Photography business name generator (/tools/photography-business-name-generator).
 * Deterministic: the same town, region, specialty, style and round always give the same list.
 * Curated generic words only (no brand names). Runs in the browser; no network.
 *
 * Name checks to link (checked December 16, 2026):
 * - USPTO Trademark Search: https://tmsearch.uspto.gov/
 * - USPTO "Why search for similar trademarks": the federal search doesn't cover state databases
 *   or unregistered use, so search those and the internet too.
 * - ICANN Lookup (RDAP registration data): https://lookup.icann.org/
 * - SBA "Choose your business name": entity name (state), trademark (federal), DBA, domain.
 */

export const USPTO_SEARCH = "https://tmsearch.uspto.gov/";
export const USPTO_WHY_SEARCH = "https://www.uspto.gov/trademarks/basics/why-search-similar-trademarks";
export const ICANN_LOOKUP = "https://lookup.icann.org/";
export const SBA_NAME_GUIDE = "https://www.sba.gov/business-guide/launch-your-business/choose-your-business-name";

export type Specialty = "real-estate" | "drone" | "video" | "all";
export type NameStyle = "classic" | "modern" | "local" | "premium";

export type NameGenState = {
  town: string;
  region: string;
  specialty: Specialty;
  style: NameStyle;
  /** Regenerate counter. */
  round: number;
  favorites: string[];
};

export const NAME_GEN_DEFAULTS: NameGenState = { town: "", region: "", specialty: "real-estate", style: "modern", round: 0, favorites: [] };

const MAX_FAVORITES = 50;

export function cleanPlace(s: unknown): string {
  if (typeof s !== "string") return "";
  return s
    .replace(/[^\p{L}\p{N} .'-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 32)
    .split(" ")
    .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export function sanitizeNameGen(s: NameGenState): NameGenState {
  const specialty: Specialty = s.specialty === "drone" || s.specialty === "video" || s.specialty === "all" ? s.specialty : "real-estate";
  const style: NameStyle = s.style === "classic" || s.style === "local" || s.style === "premium" ? s.style : "modern";
  const round = typeof s.round === "number" && Number.isFinite(s.round) ? Math.max(0, Math.min(9999, Math.floor(s.round))) : 0;
  const favorites = Array.isArray(s.favorites)
    ? Array.from(new Set(s.favorites.filter((f): f is string => typeof f === "string").map((f) => f.slice(0, 80).trim()).filter(Boolean))).slice(0, MAX_FAVORITES)
    : [];
  // Town and region keep what the visitor typed (trimmed on use) so typing a space isn't eaten.
  const keep = (v: unknown) => (typeof v === "string" ? v.slice(0, 32) : "");
  return { town: keep(s.town), region: keep(s.region), specialty, style, round, favorites };
}

/** What the business does: the second half of most names. */
const NOUNS: Record<Specialty, string[]> = {
  "real-estate": ["Real Estate Media", "Property Media", "Listing Media", "Home Media", "Property Photo", "Listing Photo", "Home Visuals", "Listing Visuals", "Property Imaging", "Realty Media", "Home Photo Co.", "Listing Studio"],
  drone: ["Aerials", "Aerial Media", "Aerial Imaging", "Drone Media", "Drone Works", "Sky Media", "Air Media", "Aerial Co.", "Drone Imaging", "Aerial Studio", "Skyline Media", "Overhead Media"],
  video: ["Films", "Film Co.", "Motion", "Video Co.", "Media House", "Video Works", "Motion Media", "Cinema", "Video Studio", "Film Studio", "Story Films", "Reel Co."],
  all: ["Media", "Media Co.", "Visuals", "Imaging", "Creative", "Studio", "Media House", "Photo + Film", "Photo & Aerial", "Media Group", "Visual Co.", "Creative Co."],
};

/** First halves, by style. Generic words; avoid well-known brand names. */
const WORDS: Record<NameStyle, string[]> = {
  classic: ["Cornerstone", "Front Porch", "Open House", "Main Street", "Brick & Beam", "Heritage", "Keystone", "Homestead", "Old Town", "Weathervane", "Mile Marker", "Lantern", "Porchlight", "Hearth", "Benchmark"],
  modern: ["North", "Frame", "Lumen", "Vista", "Clearview", "Bright", "Level", "Angle", "Grid", "True", "Daylight", "Parallax", "Prism", "Aperture", "Focal", "Horizon", "Field", "Square", "Lineup", "Wide"],
  local: ["Bay", "Coast", "Harbor", "Ridge", "Valley", "Lakes", "Pines", "River", "Prairie", "Creek", "Bluff", "Highlands", "Shoreline", "Oak", "Cedar", "Magnolia", "Desert", "Mesa", "Summit", "Hill Country"],
  premium: ["Atelier", "Estate", "Gallery", "Residence", "Collective", "Signature", "Prestige", "Sterling", "Ivory", "Onyx", "Ember", "Crest", "Avenue", "Monarch", "Elm & Stone", "Gilded"],
};

/** Templates per style. {T}=town, {R}=region, {W}=style word, {W2}=second word, {N}=noun. */
const TEMPLATES: Record<NameStyle, string[]> = {
  classic: ["{W} {N}", "{T} {N}", "{W} {N} of {T}", "{T} {W} {N}", "{R} {N}", "{W} {N} Co."],
  modern: ["{W} {N}", "{W} {N1}", "{W} & {W2}", "{W} {T}", "{T} {W} {N}", "{W} + {W2} {N}"],
  local: ["{T} {N}", "{R} {N}", "{W} {N}", "{T} {W} {N}", "{R} {W} {N}", "{T} Area {N}", "Greater {T} {N}"],
  premium: ["{W} {N}", "The {W} {N}", "{W} {T}", "{T} {W}", "{W} by the {R}", "{W} {N} {T}", "{T} {W} {N}"],
};

/** One-word versions of the nouns, for "{W}{N1}" ("Frameworks", "Lumenmedia" are avoided). */
const SHORT: Record<Specialty, string[]> = {
  "real-estate": ["Listings", "Homes", "Property", "Realty"],
  drone: ["Aerial", "Aerials", "Sky", "Drone"],
  video: ["Films", "Motion", "Reels", "Cinema"],
  all: ["Media", "Visuals", "Studio", "Creative"],
};

/** mulberry32: small, fast, deterministic. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const pick = <T,>(arr: readonly T[], r: () => number): T => arr[Math.floor(r() * arr.length)];

export const NAME_COUNT = 36;

/** 36 names (fewer only if the word lists run out, which they don't in practice). */
export function generateNames(input: Pick<NameGenState, "town" | "region" | "specialty" | "style" | "round">, count = NAME_COUNT): string[] {
  const town = cleanPlace(input.town);
  const region = cleanPlace(input.region);
  const r = rng(hash(`${town.toLowerCase()}|${region.toLowerCase()}|${input.specialty}|${input.style}|${input.round}`));
  const nouns = NOUNS[input.specialty];
  const shorts = SHORT[input.specialty];
  // Mostly the chosen style, with a few from the others so the list doesn't feel samey.
  const otherStyles = (Object.keys(WORDS) as NameStyle[]).filter((s) => s !== input.style);

  const out: string[] = [];
  const seen = new Set<string>();
  for (let tries = 0; out.length < count && tries < count * 60; tries++) {
    const style = r() < 0.8 ? input.style : pick(otherStyles, r);
    const templates = TEMPLATES[style].filter((t) => (town || !t.includes("{T}")) && (region || !t.includes("{R}")));
    if (!templates.length) continue;
    const tpl = pick(templates, r);
    const w = pick(WORDS[style], r);
    let w2 = pick(WORDS[style], r);
    if (w2 === w) w2 = pick(WORDS[style], r);
    if (w2 === w) continue;
    const name = tpl
      .replace("{T}", town)
      .replace("{R}", region)
      .replace("{W2}", w2)
      .replace("{W}", w)
      .replace("{N1}", pick(shorts, r))
      .replace("{N}", pick(nouns, r))
      .replace(/\s+/g, " ")
      .trim();
    // Skip repeated words ("Bay Bay Media") and very long names.
    const words = name.toLowerCase().split(/[\s&+]+/).filter(Boolean);
    if (new Set(words).size !== words.length || name.length > 40) continue;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(name);
  }
  return out;
}

/** "Front Porch Media Co." → "frontporchmedia". A preview of a domain or handle, not a check. */
export function handleFor(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, "and")
    .replace(/\+/g, "and")
    .replace(/\bco\.?$/g, "co")
    .replace(/[^a-z0-9]/g, "");
}

export type NameNote = { tone: "ok" | "warn"; text: string };

/** Quick, honest notes on how a name reads. Never says whether it's available. */
export function nameNotes(name: string, town: string): NameNote[] {
  const notes: NameNote[] = [];
  const h = handleFor(name);
  if (h.length > 20) notes.push({ tone: "warn", text: `Long as a web address (${h.length} letters)` });
  else notes.push({ tone: "ok", text: `${h.length} letters as a web address` });
  if (/[&+]/.test(name)) notes.push({ tone: "warn", text: "Say it aloud: “and” or “&” is easy to mistype" });
  const t = cleanPlace(town);
  if (t && name.toLowerCase().includes(t.toLowerCase())) notes.push({ tone: "warn", text: "Ties the name to one town" });
  return notes;
}
