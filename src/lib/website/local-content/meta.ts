/**
 * Search title + meta description for Service Area city pages (client-safe, deterministic).
 *
 * The search title IS the page headline (H1) unless the business types its own title in Advanced
 * SEO. Google rewrites titles that disagree with the page's main heading, so keeping the two
 * identical is what makes the title Google shows predictable.
 *
 * The description is built from that same headline, so the words someone searched for appear in
 * the title, the H1 and the snippet:
 *   "{Business} provides {headline topic}, {other services} in {City}, {State}. {Call to action}"
 * Only services the business actually sells are listed (from the service classifier), the full
 * state name complements the abbreviation already in the title, and the result is sized for the
 * ~155-character snippet without cutting a word.
 */
import type { Cap, ServiceProfile } from "@/lib/website/local-content/classify";

/** "Title | Business" unless that makes the title unwieldy (very long names). */
export function withBusinessName(title: string, businessName: string, max = 82): string {
  const name = businessName.trim();
  const full = name && !title.toLowerCase().includes(name.toLowerCase()) ? `${title} | ${name}` : title;
  return full.length <= max ? full : title;
}

const META_MAX = 160;
const META_MIN = 120;
/** True for every ShootPortal business: media is delivered through the client portal. */
const FILLER = "Media delivered online, ready to download and share.";

/** A headline describes a service only if it names one (not just "listing" or "real estate"). */
const SERVICE_WORDS = /\b(photos?|photography|photographers?|video|videos|videography|videographers?|drone|drones|aerial|aerials|tours?|3d|matterport|media|film|filming|imagery|images|floor ?plans?|headshots?|twilight)\b/i;

function escapeRx(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** "Real" → "real", "3D"/"HDR"/"FPV" unchanged, "Matterport" unchanged (brand). */
function lowerWord(w: string): string {
  if (/^matterport/i.test(w) || /^iguide/i.test(w) || /^zillow/i.test(w)) return w;
  return /^[A-Z][a-z'’-]*$/.test(w) ? w.toLowerCase() : w;
}

/**
 * The service phrase of a headline, without the place: "Professional Real Estate Photography in
 * Chandler, AZ" → "professional real estate photography". Null when the headline doesn't describe
 * a service ("Your Listing, Elevated") — the caller then uses the business's service label.
 */
export function headlineTopic(headline: string, place: { city: string; stateAbbr: string; stateName: string }): string | null {
  // "Drone Photography in Chandler, AZ | Fast Delivery" → try each part, first service phrase wins.
  for (const part of headline.replace(/\s+/g, " ").split(/\s[|–—:]\s|\s-\s/)) {
    const t = topicOf(part, place);
    if (t) return t;
  }
  return null;
}

function topicOf(text: string, place: { city: string; stateAbbr: string; stateName: string }): string | null {
  let t = ` ${text.trim()} `;
  const placeRx = [
    `${escapeRx(place.city)}\\s*,?\\s*(${escapeRx(place.stateAbbr)}|${escapeRx(place.stateName)})\\b`,
    `\\b${escapeRx(place.city)}(['’]s)?(?=\\s|,|$)`,
    `,\\s*(${escapeRx(place.stateAbbr)}|${escapeRx(place.stateName)})\\b`,
    `\\b${escapeRx(place.stateName)}\\b`,
  ];
  for (const rx of placeRx) t = t.replace(new RegExp(rx, "gi"), " ");
  t = t.replace(/\s+/g, " ").trim();
  // Connectors left dangling once the place is gone, and words that don't read as a service
  // inside "{Business} provides …" ("Best", "Your", "#1").
  for (let i = 0; i < 4; i++) {
    t = t
      .replace(/^(in|for|near|around|across|serving|throughout|and|&|,|-|the|your|our|best|top|top-rated|#1|premier|leading|award-winning)\s+/i, "")
      .replace(/\s+(in|for|near|around|across|serving|throughout|and|&|the|of|,|-)$/i, "")
      .replace(/[,:;.!?|–—-]+$/g, "")
      .trim();
  }
  if (t.length < 5 || t.length > 70 || !SERVICE_WORDS.test(t) || /,/.test(t)) return null;
  return t
    .split(" ")
    .map(lowerWord)
    .join(" ")
    .replace(/ & /g, " and ");
}

/** Short names for what else the business offers, in the order they're worth mentioning. */
const EXTRAS: { cap: Cap; text: string; covered: RegExp }[] = [
  { cap: "rePhoto", text: "real estate photography", covered: /(real estate|listing|property|home).*(photo|imag)|(photo|imag).*(real estate|listing|property|home)/ },
  { cap: "architectural", text: "architectural photography", covered: /architect/ },
  { cap: "commercialPhoto", text: "commercial photography", covered: /commercial.*photo|business.*photo/ },
  { cap: "dronePhoto", text: "drone photography", covered: /drone|aerial/ },
  { cap: "droneVideo", text: "drone video", covered: /(drone|aerial).*(video|film)|(video|film).*(drone|aerial)|videograph/ },
  { cap: "reVideo", text: "listing videos", covered: /video|film/ },
  { cap: "commercialVideo", text: "commercial video", covered: /video|film/ },
  { cap: "tour", text: "3D virtual tours", covered: /tour|3d|matterport/ },
  { cap: "floorPlan", text: "floor plans", covered: /floor ?plan/ },
  { cap: "twilight", text: "twilight photos", covered: /twilight|dusk/ },
  { cap: "construction", text: "construction progress photos", covered: /construction|progress/ },
  { cap: "land", text: "land and acreage photos", covered: /land|acre/ },
  { cap: "vacationRental", text: "vacation rental photos", covered: /vacation|rental|airbnb/ },
  { cap: "photo", text: "photography", covered: /photo/ },
  { cap: "video", text: "video", covered: /video|film/ },
];

function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  // "real estate and drone photography, plus drone video" — never "… and … and …".
  if (items.length === 2) return / and /.test(items[0]!) ? `${items[0]}, plus ${items[1]}` : `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function capitalize(s: string): string {
  return s.replace(/^./, (c) => c.toUpperCase());
}

export function cityMetaDescription(input: {
  headline: string;
  businessName: string;
  city: string;
  stateAbbr: string;
  stateName: string;
  profile: ServiceProfile;
  /** Published projects matched to this city. */
  localWork: number;
  hasPortfolio: boolean;
}): string {
  const { profile: p, city, stateName } = input;
  const place = { city, stateAbbr: input.stateAbbr, stateName };
  const topic = headlineTopic(input.headline, place) ?? p.label.split(" ").map(lowerWord).join(" ").replace(/ & /g, " and ");
  const t = topic.toLowerCase();
  // "Drone photography" after a headline that already says "drone photography" adds nothing; a
  // vaguer lead ("photography") never hides the specific services.
  const extras = EXTRAS.filter((e) => p.caps.has(e.cap) && !e.covered.test(t)).map((e) => e.text);
  const name = input.businessName.trim();
  const where = `${city}, ${stateName}`;

  const ctas = [
    input.localWork > 0 ? `See our recent ${city} projects and book your shoot online.` : null,
    input.hasPortfolio ? "View our portfolio and book your shoot online." : null,
    "Book your shoot online in minutes.",
    "Book your shoot online.",
  ].filter((x): x is string => Boolean(x));

  const lead = (list: string[]) => (name ? `${name} provides ${joinList(list)} in ${where}.` : `${capitalize(joinList(list))} in ${where}.`);

  // Most services that still leave room for the best call to action; fall back to fewer, then to
  // the shortest form (no business name) for very long names.
  for (let n = Math.min(extras.length, 3); n >= 0; n--) {
    const first = lead([topic, ...extras.slice(0, n)]);
    for (const cta of ctas) {
      let out = `${first} ${cta}`;
      if (out.length > META_MAX) continue;
      // Short pages (one service, short names) get one more true line instead of an empty snippet.
      if (out.length < META_MIN && `${out} ${FILLER}`.length <= META_MAX) out = `${out} ${FILLER}`;
      return out;
    }
  }
  const bare = `${capitalize(topic)} in ${where}. Book your shoot online.`;
  return bare.length <= META_MAX ? bare : `${capitalize(topic)} in ${where}.`;
}
