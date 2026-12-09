/**
 * FAQ + Service Areas — offline checks (no database, no network, no AI).
 * Run: npm run test:service-areas
 */
import assert from "node:assert/strict";
import { isValidZip, lookupZip, parsePlaceQuery, placeByGeoId, placesNear, searchPlaces } from "../src/lib/geo/us-places";
import { classifyServices, type ClassifiableService } from "../src/lib/website/local-content/classify";
import { deterministicCopy, renderTemplate, type ServiceAreaCopy } from "../src/lib/website/local-content/generate";
import { LIBRARY, BENEFITS, SUPPORT, CONTENT_TEMPLATE_VERSION } from "../src/lib/website/local-content/library";
import {
  initializeFaq,
  normalizeFaq,
  groupCitiesByState,
  normalizeServiceAreas,
  publishedFaqItems,
  uniqueAreaSlug,
  DEFAULT_WEBSITE_FAQ,
  type WebsiteServiceAreaCity,
} from "../src/lib/website/local-settings";
import { mergeWebsiteSettings } from "../src/lib/website/settings";
import { buildSiteView, type SitePortfolioProject } from "../src/lib/website/view";
import { buildServiceAreaPage, citySuggestions, serviceAreaIndexing } from "../src/lib/website/local-pages";
import { websitePagePath } from "../src/lib/host-resolution";
import { readFileSync, existsSync } from "node:fs";
import { borderTilesInFrame, bordersPath, boundsOfStates, countyLabels, countyTilesInFrame, coverage, frameFor, frameForBounds, landPath, project as projectPoint, scaleBar, statesInFrame, type BorderTile, type CountyTile, type StateShape } from "../src/lib/website/area-map";
import { STATE_BOUNDS } from "../src/lib/website/area-map-states";
import { roadBadges, roadPaths, roadTileUrls, type RoadTile } from "../src/lib/website/area-map";
import { INTERSTATE_TILES, ROAD_TILES, STATE_ROAD_TILES } from "../src/lib/website/area-map-roads";

let passed = 0;
function check(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
  } catch (e) {
    console.error(`✗ ${name}`);
    throw e;
  }
}

// ---------------------------------------------------------------------------
// Geography
// ---------------------------------------------------------------------------

check("ZIP lookup keeps leading zeros and rejects bad input", () => {
  assert.ok(lookupZip("02108"), "Boston ZCTA with a leading zero");
  assert.ok(lookupZip("00601"), "Puerto Rico ZCTA");
  assert.equal(lookupZip("2108"), null);
  assert.equal(lookupZip("abcde"), null);
  assert.equal(isValidZip("36542"), true);
  assert.equal(isValidZip("3654"), false);
  assert.equal(lookupZip("99999"), null, "not a ZCTA → caller may fall back to Google");
});

check("radius search: nearest first, within radius, crosses state lines", () => {
  const z = lookupZip("36542")!;
  const near = placesNear(z.lat, z.lng, 25).results;
  assert.ok(near.length > 5);
  assert.equal(near[0]!.name, "Gulf Shores");
  for (let i = 1; i < near.length; i++) assert.ok(near[i]!.distanceMi! >= near[i - 1]!.distanceMi!);
  assert.ok(near.every((r) => r.distanceMi! <= 25));
  const wide = placesNear(z.lat, z.lng, 100).results;
  const states = new Set(wide.map((r) => r.stateAbbr));
  assert.ok(states.has("AL") && states.has("FL") && states.has("MS"), `cross-state: ${[...states]}`);
});

check("direct city search + state parsing + duplicate names", () => {
  assert.deepEqual(parsePlaceQuery("Pensacola, FL"), { name: "pensacola", state: "FL" });
  assert.deepEqual(parsePlaceQuery("sioux falls south dakota"), { name: "sioux falls", state: "SD" });
  assert.equal(searchPlaces("Pensacola, FL")[0]!.slug, "pensacola-fl");
  const springfield = searchPlaces("springfield", 30);
  assert.ok(new Set(springfield.map((r) => r.stateAbbr)).size > 5, "same name in many states");
  const franklinCa = searchPlaces("Franklin, CA");
  assert.equal(franklinCa.length, 2);
  assert.ok(franklinCa.every((r) => r.qualifier), "same-name places in one state are qualified");
  assert.notEqual(franklinCa[0]!.slug, franklinCa[1]!.slug);
  assert.equal(searchPlaces("Saint Augustine, FL")[0]!.name, "St. Augustine");
  assert.equal(searchPlaces("Nashville, TN")[0]!.name, "Nashville");
});

check("stable identifiers", () => {
  const g = placeByGeoId("0132272")!;
  assert.equal(g.name, "Gulf Shores");
  assert.equal(g.slug, "gulf-shores-al");
  assert.equal(g.stateName, "Alabama");
});

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------

check("FAQ: off by default, starters inserted once, never re-added", () => {
  const w = mergeWebsiteSettings(null);
  assert.equal(w.faq.enabled, false);
  assert.equal(w.serviceAreas.enabled, false);
  const first = initializeFaq(DEFAULT_WEBSITE_FAQ);
  assert.equal(first.items.length, 3);
  assert.equal(first.items[0]!.question, "How do I book a photography or video shoot?");
  const emptied = normalizeFaq({ ...first, items: [], enabled: false });
  assert.equal(emptied.initialized, true);
  const again = initializeFaq(emptied);
  assert.equal(again.items.length, 0, "deleted starters stay deleted");
  assert.equal(again.enabled, true);
  const partial = normalizeFaq({ enabled: true, initialized: true, items: [{ id: "q-aaaa", question: "Hi?", answer: "" }] });
  assert.equal(publishedFaqItems(partial).length, 0, "incomplete questions are not published");
  assert.equal(normalizeFaq({ items: [{ id: "q-aaaa", question: "<b>Q</b>", answer: "<script>x</script>A" }] }).items[0]!.question, "Q");
});

const baseCity = (over: Partial<WebsiteServiceAreaCity> = {}): WebsiteServiceAreaCity => ({
  geoId: "0132272",
  source: "census",
  city: "Gulf Shores",
  stateAbbr: "AL",
  stateName: "Alabama",
  lat: 30.27717,
  lng: -87.70235,
  slug: "gulf-shores-al",
  enabled: true,
  createdAt: "2026-12-01T00:00:00.000Z",
  updatedAt: "2026-12-01T00:00:00.000Z",
  content: null,
  headline: "",
  body: "",
  localInfo: "",
  heroImageUrl: "",
  heroImageMedia: null,
  heroAlt: "",
  services: null,
  seoTitle: "",
  seoDescription: "",
  ...over,
});

check("Service areas: duplicates dropped, Google coordinates never stored, bad rows rejected", () => {
  const sa = normalizeServiceAreas({
    enabled: true,
    cities: [
      baseCity(),
      baseCity({ slug: "gulf-shores-al-2" }), // same place
      baseCity({ geoId: "1255925", city: "Pensacola", stateAbbr: "FL", slug: "gulf-shores-al" }), // same slug
      baseCity({ geoId: "g-ChIJabcdefghijk", source: "google", city: "Somewhere", slug: "somewhere-al", lat: 1, lng: 2 }),
      { geoId: "nope", city: "X", stateAbbr: "AL", slug: "x-al" },
      baseCity({ geoId: "1255925", city: "Pensacola", stateAbbr: "ZZ", slug: "pensacola-zz" }),
    ],
  });
  assert.deepEqual(sa.cities.map((c) => c.slug), ["gulf-shores-al", "somewhere-al"]);
  assert.equal(sa.cities[1]!.lat, null);
  assert.equal(uniqueAreaSlug("gulf-shores-al", ["gulf-shores-al"]), "gulf-shores-al-2");
});

check("public URLs map onto the internal /site routes", () => {
  assert.equal(websitePagePath("/faq"), "/site/faq");
  assert.equal(websitePagePath("/service-areas"), "/site/service-areas");
  assert.equal(websitePagePath("/service-areas/gulf-shores-al"), "/site/service-areas/gulf-shores-al");
  assert.equal(websitePagePath("/service-areas/Bad_Slug"), null);
});

// ---------------------------------------------------------------------------
// Copy library
// ---------------------------------------------------------------------------

const PROFILES: Record<string, ClassifiableService[]> = {
  droneOnly: [{ name: "Drone Photos", description: "25 edited aerial photos" }],
  droneBoth: [{ name: "Aerial Photo Package" }, { name: "Drone Video", description: "60–90 second aerial video" }],
  reOnly: [{ name: "Real Estate Photography", description: "HDR interior and exterior photos" }],
  reVideo: [{ name: "Listing Photos" }, { name: "Walkthrough Video" }],
  reFull: [{ name: "Listing Photos" }, { name: "Walkthrough Video" }, { name: "Zillow 3D Tour" }, { name: "Floor Plan" }, { name: "Drone Photos" }, { name: "Twilight Photos" }],
  commercial: [{ name: "Commercial Photography", description: "Restaurant, retail and office photography" }, { name: "Brand Video" }],
  arch: [{ name: "Architectural Photography", description: "For architects and builders" }],
  construction: [{ name: "Construction Progress Flights", description: "Monthly aerial progress photos of your job site" }],
  land: [{ name: "Land & Acreage Drone Photos" }],
  vacation: [{ name: "Vacation Rental Photography", description: "Airbnb and VRBO listings" }],
  custom: [{ name: "Gold Package" }, { name: "Silver Package" }],
  none: [],
};

const CITIES = [
  { city: "Gulf Shores", st: "AL", state: "Alabama", g: "0132272" },
  { city: "Pensacola", st: "FL", state: "Florida", g: "1255925" },
  { city: "Orange Beach", st: "AL", state: "Alabama", g: "0157144" },
  { city: "St. Augustine", st: "FL", state: "Florida", g: "1262500" },
  { city: "Coeur d'Alene", st: "ID", state: "Idaho", g: "1616750" },
  { city: "Winston-Salem", st: "NC", state: "North Carolina", g: "3775000" },
];

const ALL_TRAITS = ["coastal", "lakeshore", "water", "multiUnit", "seasonal", "rural", "singleFamily"] as const;

const FORBIDDEN = /\b(years? of experience|licensed|certified|faa|part 107|guarantee[sd]?|same[- ]day|24[- ]hours?|48[- ]hours?|next[- ]day|award[- ]winning|#1|top[- ]rated|best in|local experts?|our office|offices in|headquartered|reviews?|rated)\b/i;

function allText(c: ServiceAreaCopy) {
  return [c.headline, c.heroText, c.intro, c.localContext ?? "", ...c.support, ...c.benefits.flatMap((b) => [b.title, b.text]), c.servicesHeading, c.servicesIntro, c.portfolioHeading, c.portfolioText, c.ctaHeading, c.ctaText, c.seoTitle, c.metaDescription].join(" \n ");
}

check("generated copy: placeholders resolve, only offered services, no unsupported claims", () => {
  for (const [name, services] of Object.entries(PROFILES)) {
    const p = classifyServices(services);
    for (const hasPortfolio of [true, false]) {
      for (const c of CITIES) {
        for (const [seed, traits] of [["s1", []], ["s2", ALL_TRAITS], ["abcdef", ["rural", "singleFamily"]], ["zz", ["multiUnit", "seasonal", "water"]]] as const) {
          const copy = deterministicCopy.compose({ businessName: "Coastal Light Media", hasPortfolio, seed, city: c.city, stateAbbr: c.st, stateName: c.state, geoId: c.g, traits }, services, null);
          const text = allText(copy);
          const where = `${name}/${c.city}/${seed}/${hasPortfolio}`;
          if (!traits.length) assert.equal(copy.localContext, null, `no place data → no local-context paragraph: ${where}`);
          if (!p.caps.has("vacationRental")) assert.ok(!/vacation rental/i.test(copy.localContext ?? ""), `vacation rentals mentioned: ${where}`);
          if (copy.localContext && /(share|most|many) of (homes|.*housing)|homes in .* are/i.test(copy.localContext)) assert.match(copy.localContext, /U\.S\. Census Bureau/, `statistic without its source: ${where}`);
          assert.ok(!/[{}]/.test(text), `unresolved placeholder in ${where}`);
          assert.ok(!FORBIDDEN.test(text), `unsupported claim in ${where}: ${text.match(FORBIDDEN)?.[0]}`);
          if (!p.hasDrone) assert.ok(!/\b(drone|aerial|from above)\b/i.test(text), `drone mentioned without drone service: ${where}`);
          if (!p.caps.has("tour")) assert.ok(!/virtual tour|3d tour/i.test(text), `tours mentioned without tour service: ${where}`);
          if (!p.caps.has("floorPlan")) assert.ok(!/floor plan/i.test(text), `floor plans mentioned: ${where}`);
          if (!p.hasVideo) assert.ok(!/\bvideo/i.test(text), `video mentioned without video service: ${where}`);
          if (!p.caps.has("construction")) assert.ok(!/construction/i.test(text), `construction mentioned: ${where}`);
          if (!hasPortfolio) assert.ok(!/portfolio|our work|recent work|aerial work/i.test(copy.metaDescription + copy.intro), `portfolio mentioned without one: ${where}`);
          assert.ok(copy.headline.includes(c.city), `headline names the city: ${where}`);
          assert.ok(copy.metaDescription.length <= 165, `meta length ${copy.metaDescription.length}: ${where}`);
          assert.equal(new Set(copy.benefits.map((b) => b.title)).size, copy.benefits.length, "benefits never repeat");
          assert.notEqual(copy.heroText.split(" ").slice(0, 3).join(" "), copy.intro.split(" ").slice(0, 3).join(" "), `hero and intro open alike: ${where}`);
        }
      }
    }
  }
});

check("deterministic: same inputs → same page; stored picks are honored; incompatible picks re-chosen", () => {
  const ctx = { businessName: "Skyline", hasPortfolio: true, seed: "abc", city: "Pensacola", stateAbbr: "FL", stateName: "Florida", geoId: "1255925" };
  const a = deterministicCopy.compose(ctx, PROFILES.reFull!, null);
  const b = deterministicCopy.compose(ctx, PROFILES.reFull!, null);
  assert.deepEqual(a, b);
  assert.equal(a.picks.v, CONTENT_TEMPLATE_VERSION);
  // Different cities of one business vary.
  const headlines = new Set(CITIES.map((c) => deterministicCopy.compose({ ...ctx, city: c.city, stateAbbr: c.st, stateName: c.state, geoId: c.g }, PROFILES.reFull!, null).intro));
  assert.ok(headlines.size >= 4, `intros vary across cities (${headlines.size})`);
  // Stored picks win while still true.
  const pinned = deterministicCopy.compose(ctx, PROFILES.reFull!, { v: 1, key: "x", t: { headline: "h24" } });
  assert.equal(pinned.headline, "Professional Real Estate Photography in Pensacola, FL");
  // Retired v1 headline ids (e.g. "Showcase Your Property…", "Real Estate Media…") re-pick a current one.
  const retired = deterministicCopy.compose(ctx, PROFILES.reFull!, { v: 1, key: "x", t: { headline: "h06" } });
  assert.ok(!/Showcase Your Property|Real Estate Media/.test(retired.headline), retired.headline);
  // …and are replaced when the business stops offering what they mention.
  const dronePinned = deterministicCopy.compose(ctx, PROFILES.reOnly!, { v: 1, key: "x", t: { headline: "h10" } });
  assert.ok(!/aerial|drone/i.test(dronePinned.headline));
});

check("template library size and integrity", () => {
  const ids = new Set<string>();
  const all = [...Object.values(LIBRARY).flat(), ...BENEFITS, ...SUPPORT];
  for (const t of all) {
    assert.ok(!ids.has(t.id), `duplicate id ${t.id}`);
    ids.add(t.id);
    assert.ok(renderTemplate(t.text, { business: "B", city: "C", st: "ST", state: "S", cityState: "C, ST", services: "x", servicesShort: "y", label: "L", labelAlt: "LA", audience: "a", mediaNoun: "Photography" }), `bad placeholder in ${t.id}`);
  }
  const counts = Object.fromEntries(Object.entries(LIBRARY).map(([k, v]) => [k, v.length]));
  console.log("  library:", JSON.stringify({ ...counts, support: SUPPORT.length, benefits: BENEFITS.length, total: all.length }));
});

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

const business = { name: "Coastal Light Media", tagline: "", logoUrl: "", primaryColor: "#111", accentColor: "#C8A15A", email: "", phone: "", websiteUrl: "", addressLine1: "", addressLine2: "", city: "", state: "", postalCode: "", legalName: "", termsUrl: "", privacyUrl: "" };
const project = (slug: string, place: { city: string; stateAbbr: string } | null): SitePortfolioProject => ({
  projectId: "00000000-0000-4000-8000-000000000001",
  slug,
  title: slug,
  category: "",
  description: "",
  featured: true,
  publishedAt: "2026-11-01T00:00:00.000Z",
  place,
  cover: null,
  photos: [],
  videos: [],
  tours: [],
});

check("city page: local work first, labeled honestly, nearby areas, FAQ placement, disabled pages excluded", () => {
  const cities = [
    baseCity(),
    baseCity({ geoId: "0157144", city: "Orange Beach", slug: "orange-beach-al", lat: 30.287, lng: -87.573 }),
    baseCity({ geoId: "1255925", city: "Pensacola", stateAbbr: "FL", stateName: "Florida", slug: "pensacola-fl", lat: 30.44, lng: -87.19 }),
    baseCity({ geoId: "0127616", city: "Foley", slug: "foley-al", enabled: false }),
  ];
  const website = mergeWebsiteSettings({
    serviceAreas: { enabled: true, seed: "abcd", cities },
    faq: { enabled: true, initialized: true, showOnServiceAreas: true, items: [{ id: "q-aaaa", question: "Q?", answer: "A." }] },
  } as never);
  const view = buildSiteView({
    website,
    business,
    services: [{ id: "11111111-1111-4111-8111-111111111111", name: "Real Estate Photography", description: "", startingLabel: null, priceCents: 20000, hidePricing: false, includes: [] }],
    portfolio: [project("beach-house", { city: "Gulf Shores", stateAbbr: "AL" }), project("other-1", null), project("other-2", { city: "Mobile", stateAbbr: "AL" })],
    links: { clientLogin: "/login", request: "/request" },
  });
  assert.deepEqual(view.nav.map((n) => n.key), ["home", "portfolio", "services", "faq", "service-areas", "contact"]);
  assert.equal(view.serviceAreas!.areas.length, 3, "disabled city not listed");
  const page = buildServiceAreaPage({ view, website, city: cities[0]!, services: [] });
  assert.deepEqual(page.portfolio!.local.map((p) => p.slug), ["beach-house"]);
  assert.deepEqual(page.portfolio!.other.map((p) => p.slug), ["other-1", "other-2"]);
  assert.match(page.portfolio!.heading, /Gulf Shores/);
  assert.equal(page.nearby[0]!.slug, "orange-beach-al", "nearest other city first");
  assert.ok(!page.nearby.some((a) => a.slug === "foley-al"));
  assert.equal(page.faq.length, 1);
  assert.equal(page.services[0]!.priceLabel, "Starting at $200");
  assert.equal(page.services[0]!.name, "Real Estate Photography", "service names stay as the business wrote them");
  assert.match(page.servicesHeading, /Gulf Shores, AL$/, "one localized section heading instead");
  const pensacola = buildServiceAreaPage({ view, website, city: cities[2]!, services: [] });
  assert.doesNotMatch(pensacola.portfolio!.heading, /Pensacola/, "no 'projects in Pensacola' without local work");
  // City overrides never change a price, only hide it.
  const hidden = buildServiceAreaPage({ view, website, city: { ...cities[0]!, services: { hidden: [], hidePrice: ["11111111-1111-4111-8111-111111111111"], descriptions: {} } }, services: [] });
  assert.equal(hidden.services[0]!.priceLabel, null);

  // Search title = the H1 (+ business name); description is built from that headline.
  const svc = [{ id: "11111111-1111-4111-8111-111111111111", name: "Real Estate Photography", description: "HDR listing photos", includes: ["Drone photos", "Matterport 3D tour"] }];
  const auto = buildServiceAreaPage({ view, website, city: cities[0]!, services: svc as never });
  assert.equal(auto.seo.title, `${auto.headline} | ${view.business.name}`, "title follows the generated headline");
  assert.ok(auto.seo.description.length <= 160 && auto.seo.description.length >= 100, `description length ${auto.seo.description.length}`);
  assert.match(auto.seo.description, /Gulf Shores, Alabama/);
  assert.ok(auto.seo.description.includes(view.business.name));
  const custom = buildServiceAreaPage({ view, website, city: { ...cities[0]!, headline: "Luxury Home Photography in Gulf Shores" }, services: svc as never });
  assert.equal(custom.seo.title, `Luxury Home Photography in Gulf Shores | ${view.business.name}`, "title follows a custom headline");
  assert.match(custom.seo.description, /provides luxury home photography/, "description leads with the custom headline's service");
  const vague = buildServiceAreaPage({ view, website, city: { ...cities[0]!, headline: "Your Listing, Elevated" }, services: svc as never });
  assert.match(vague.seo.description, /real estate/i, "non-service headline falls back to the business's services");
  const override = buildServiceAreaPage({ view, website, city: { ...cities[0]!, headline: "Anything", seoTitle: "My Title", seoDescription: "My description." }, services: svc as never });
  assert.equal(override.seo.title, `My Title | ${view.business.name}`, "Advanced SEO title wins");
  assert.equal(override.seo.description, "My description.");
});

check("city order: A→Z by default, the business's own order once they reorder", () => {
  const az = (geoId: string, city: string) => baseCity({ geoId, city, stateAbbr: "AZ", stateName: "Arizona", slug: `${city.toLowerCase().replace(/ /g, "-")}-az`, lat: null, lng: null });
  const nv = baseCity({ geoId: "3240000", city: "Henderson", stateAbbr: "NV", stateName: "Nevada", slug: "henderson-nv", lat: null, lng: null });
  const chandler = az("0412000", "Chandler");
  const fountain = az("0425300", "Fountain Hills");
  const gilbert = az("0427400", "Gilbert");
  const mesa = az("0446000", "Mesa");
  const scottsdale = az("0465000", "Scottsdale");
  // Saved in the order added; Henderson, NV first so state groups show first-appearance order.
  const stored = [nv, scottsdale, mesa, chandler, gilbert, fountain];
  const viewFor = (serviceAreas: Record<string, unknown>) =>
    buildSiteView({ website: mergeWebsiteSettings({ serviceAreas: { enabled: true, seed: "abcd", ...serviceAreas } } as never), business, services: [], portfolio: [], links: { clientLogin: "/login", request: "/request" } });

  // Missing, unknown and invalid values all read as alphabetical, so existing sites don't change.
  assert.equal(mergeWebsiteSettings(null).serviceAreas.order, "alphabetical");
  assert.equal(normalizeServiceAreas({ cities: stored }).order, "alphabetical");
  assert.equal(normalizeServiceAreas({ cities: stored, order: "random" }).order, "alphabetical");
  const alpha = viewFor({ cities: stored }).serviceAreas!;
  assert.equal(alpha.order, "alphabetical");
  assert.deepEqual(alpha.areas.map((a) => a.city), ["Chandler", "Fountain Hills", "Gilbert", "Mesa", "Scottsdale", "Henderson"]);
  assert.deepEqual(groupCitiesByState(alpha.areas, alpha.order).map((g) => g.abbr), ["AZ", "NV"]);

  // Custom: array order is kept through normalization and the public view (Gilbert, Mesa dragged above Fountain Hills).
  const mine = [chandler, gilbert, mesa, fountain, scottsdale, nv];
  const saved = normalizeServiceAreas({ cities: mine, order: "custom" });
  assert.equal(saved.order, "custom");
  assert.deepEqual(saved.cities.map((c) => c.city), ["Chandler", "Gilbert", "Mesa", "Fountain Hills", "Scottsdale", "Henderson"]);
  const custom = viewFor({ cities: mine, order: "custom" }).serviceAreas!;
  assert.equal(custom.order, "custom");
  assert.deepEqual(custom.areas.map((a) => a.city), ["Chandler", "Gilbert", "Mesa", "Fountain Hills", "Scottsdale", "Henderson"]);

  // Grouped layouts: states by their first city, the business's order inside each state.
  const grouped = groupCitiesByState(viewFor({ cities: stored, order: "custom" }).serviceAreas!.areas, "custom");
  assert.deepEqual(grouped.map((g) => g.abbr), ["NV", "AZ"]);
  assert.deepEqual(grouped[1]!.areas.map((a) => a.city), ["Scottsdale", "Mesa", "Chandler", "Gilbert", "Fountain Hills"]);
  const mixed = groupCitiesByState([chandler, nv, gilbert], "custom");
  assert.deepEqual(mixed.map((g) => [g.abbr, g.areas.map((a) => a.city)]), [["AZ", ["Chandler", "Gilbert"]], ["NV", ["Henderson"]]]);
});

check("FAQ: starred questions go to the homepage and city pages; none starred → first six", () => {
  const items = Array.from({ length: 20 }, (_, i) => ({ id: `q-${String(i).padStart(4, "0")}`, question: `Q${i}?`, answer: `A${i}.`, featured: i === 3 || i === 11 || i === 17 }));
  items.push({ id: "q-half", question: "Unanswered?", answer: "", featured: true });
  const build = (rows: typeof items) => {
    const website = mergeWebsiteSettings({ faq: { enabled: true, initialized: true, showOnHome: true, showOnServiceAreas: true, items: rows } } as never);
    return { website, view: buildSiteView({ website, business, services: [], portfolio: [], links: { clientLogin: "/login", request: "/request" } }) };
  };
  const { website, view } = build(items);
  assert.equal(website.faq.items.length, 21, "all saved, including the half-written one");
  assert.equal(view.faq!.items.length, 20, "FAQ page shows every complete question");
  assert.deepEqual(view.faq!.featured.map((q) => q.question), ["Q3?", "Q11?", "Q17?"], "starred, in FAQ order; incomplete never shown");
  const none = build(items.map((q) => ({ ...q, featured: false }))).view;
  assert.deepEqual(none.faq!.featured.map((q) => q.question), ["Q0?", "Q1?", "Q2?", "Q3?", "Q4?", "Q5?"]);
  const legacy = mergeWebsiteSettings({ faq: { enabled: true, items: [{ id: "q-old1", question: "Q?", answer: "A." }] } } as never);
  assert.equal(legacy.faq.items[0]!.featured, false, "older saved questions read as not starred");
});

check("indexing: every enabled city page is indexable; suggestions are based on what's missing", () => {
  const cities = Array.from({ length: 20 }, (_, i) =>
    baseCity({ geoId: String(1000000 + i), slug: `c${i}-al`, city: `C${i}`, createdAt: `2026-12-01T00:00:${String(i).padStart(2, "0")}.000Z` })
  );
  cities[19] = { ...cities[19]!, localInfo: "We photograph waterfront homes along the bay and condos near the beach road every week." };
  const idx = serviceAreaIndexing({ enabled: true, headline: "", intro: "", showMap: true, showOnHome: false, seoTitle: "", seoDescription: "", seed: "x", cities }, []);
  assert.equal([...idx.values()].filter((v) => v.indexable).length, 20, "no template-only cap");
  assert.ok(idx.get("c19-al")!.reasons.includes("local-info"));
  const sugg = citySuggestions(cities[0]!, 0, true).map((s) => s.id);
  assert.deepEqual(sugg, ["local", "photo", "work", "intro", "services"]);
  assert.ok(!citySuggestions(cities[19]!, 2, true).some((s) => s.id === "local" || s.id === "work"));
});

check("service areas map: framing, projection, outline files, settings default", () => {
  const gulf = ["Gulf Shores, AL", "Orange Beach, AL", "Foley, AL", "Pensacola, FL"].map((q) => searchPlaces(q, 1)[0]!);
  for (const [minAspect, maxAspect] of [[1.8, 2.4], [1.05, 1.5]] as const) {
    const f = frameFor(gulf, { minAspect, maxAspect })!;
    const aspect = f.w / f.h;
    assert.ok(aspect >= minAspect - 0.01 && aspect <= maxAspect + 0.01, `aspect ${aspect}`);
    for (const p of gulf) {
      const [x, y] = projectPoint(f, p.lng, p.lat);
      // Every pin inside the frame with room for its label.
      assert.ok(x > f.w * 0.1 && x < f.w * 0.9 && y > f.h * 0.1 && y < f.h * 0.9, `${p.name} framed (${x}, ${y})`);
    }
    // East/west and north/south ordering preserved.
    const [px] = projectPoint(f, gulf[3]!.lng, gulf[3]!.lat);
    const [gx] = projectPoint(f, gulf[0]!.lng, gulf[0]!.lat);
    assert.ok(px > gx, "Pensacola east of Gulf Shores");
    const states = statesInFrame(f);
    assert.ok(states.includes("AL") && states.includes("FL"), states.join(","));
    assert.ok(!states.includes("CA"));
    const shapes = states.map((a) => JSON.parse(readFileSync(`public/geo/states/${a}.json`, "utf8")) as StateShape);
    assert.ok(landPath(f, shapes).length > 1000, "land drawn");
    const tiles = borderTilesInFrame(f).map((k) => JSON.parse(readFileSync(`public/geo/borders/${k}.json`, "utf8")) as BorderTile);
    assert.ok(bordersPath(f, tiles).length > 50, "AL/FL border drawn");
    const bar = scaleBar(f);
    assert.ok(bar.miles >= 1 && bar.pct > 5 && bar.pct < 40, JSON.stringify(bar));
  }
  // A single city still gets a sensible (~30+ mile) frame.
  const one = frameFor([gulf[0]!])!;
  assert.ok(one.bounds[2] - one.bounds[0] > 0.4);
  assert.equal(frameFor([]), null);
  // Every state in the index has its outline file.
  for (const abbr of Object.keys(STATE_BOUNDS)) assert.ok(existsSync(`public/geo/states/${abbr}.json`), abbr);
  assert.equal(mergeWebsiteSettings({} as never).serviceAreas.showMap, true, "map on by default");
  assert.equal(mergeWebsiteSettings({ serviceAreas: { showMap: false } } as never).serviceAreas.showMap, false);
  // Inland, regional map (no coast or state line in view): counties, coverage and locator still give it context.
  const inland = ["Tupelo, MS", "Pontotoc, MS", "Blue Springs, MS", "Sherman, MS"].map((q) => searchPlaces(q, 1)[0]!);
  const fi = frameFor(inland, { minAspect: 1.8, maxAspect: 2.4 })!;
  const ctiles = countyTilesInFrame(fi).map((k) => JSON.parse(readFileSync(`public/geo/counties/${k}.json`, "utf8")) as CountyTile);
  assert.ok(ctiles.length > 0 && bordersPath(fi, ctiles).length > 200, "county lines drawn");
  const pinsI = inland.map((p) => projectPoint(fi, p.lng, p.lat));
  const names = countyLabels(fi, ctiles, pinsI).map((c) => c.name);
  assert.ok(names.includes("Union County"), names.join(","));
  const cov = coverage(fi, pinsI)!;
  assert.ok(cov.d.endsWith("Z") && cov.r >= 22, "coverage hull");
  assert.ok(coverage(fi, [pinsI[0]!])!.d.includes("L"), "single pin still draws a round area");
  const loc = frameForBounds(boundsOfStates(["MS"])!);
  const [lx, ly] = projectPoint(loc, inland[0]!.lng, inland[0]!.lat);
  assert.ok(lx > loc.w * 0.6 && ly < loc.h * 0.3, "Tupelo sits in the north-east of the Mississippi locator");
  const wideF = frameFor(["Atlanta, GA", "Nashville, TN", "Birmingham, AL"].map((q) => searchPlaces(q, 1)[0]!))!;
  assert.equal(countyTilesInFrame(wideF).length, 0, "no county lines on multi-state maps");
  assert.equal(mergeWebsiteSettings({} as never).serviceAreas.showOnHome, false, "homepage section off by default");
  assert.equal(mergeWebsiteSettings({ serviceAreas: { showOnHome: true } } as never).serviceAreas.showOnHome, true);
});

check("service areas map: major roads by distance, numbered badges clear of the cities", () => {
  const loadRoads = (f: ReturnType<typeof frameFor> & object) =>
    roadTileUrls(f).map((u) => JSON.parse(readFileSync(`public${u.split("?")[0]}`, "utf8")) as RoadTile);
  // Regional, close in (Baldwin County, AL): interstates, U.S. and state highways.
  const coast = ["Foley, AL", "Gulf Shores, AL", "Daphne, AL", "Orange Beach, AL"].map((q) => searchPlaces(q, 1)[0]!);
  const fc = frameFor(coast, { minAspect: 1.8, maxAspect: 2.4 })!;
  const urls = roadTileUrls(fc);
  assert.ok(urls.some((u) => u.includes("/geo/roads/")) && urls.some((u) => u.includes("/geo/roads-s/")), urls.join(","));
  const tiles = loadRoads(fc);
  const paths = roadPaths(fc, tiles);
  assert.ok(paths[1].length > 200 && paths[2].length > 200 && paths[3].length > 200, "all three road classes drawn");
  const refs = new Set(tiles.flatMap((t) => t.r));
  for (const r of ["I-10", "US 98", "AL 59"]) assert.ok(refs.has(r), `${r} in the Baldwin County tiles`);
  assert.ok(![...refs].some((r) => /Bus|Alt|Byp|Old/.test(r)), "business/alternate routes carry no badge");
  const pins = coast.map((p) => projectPoint(fc, p.lng, p.lat));
  const badges = roadBadges(fc, tiles, pins);
  assert.ok(badges.length >= 3 && badges.length <= 7, String(badges.length));
  assert.equal(new Set(badges.map((b) => b.ref)).size, badges.length, "one badge per road");
  assert.equal(badges[0]!.cls, 1, "interstates are numbered first");
  for (const b of badges) {
    assert.ok(b.x > 0 && b.x < fc.w && b.y > 0 && b.y < fc.h, `${b.ref} inside the map`);
    for (const [px, py] of pins) assert.ok(!(Math.abs(px - b.x) < fc.w * 0.105 && Math.abs(py - b.y) < fc.w * 0.0294), `${b.ref} clear of the pins`);
  }
  // Wider regional map: no state highways.
  const region = frameFor(["Mobile, AL", "Montgomery, AL", "Pensacola, FL"].map((q) => searchPlaces(q, 1)[0]!))!;
  assert.ok(!roadTileUrls(region).some((u) => u.includes("roads-s")), "state highways only close in");
  // Multi-state: coarse interstates only.
  const wide = frameFor(["Atlanta, GA", "Nashville, TN", "Birmingham, AL"].map((q) => searchPlaces(q, 1)[0]!))!;
  const wideUrls = roadTileUrls(wide);
  assert.ok(wideUrls.length > 0 && wideUrls.every((u) => u.includes("/geo/roads-i/")), wideUrls.join(","));
  const wp = roadPaths(wide, loadRoads(wide));
  assert.ok(wp[1].length > 200 && !wp[2] && !wp[3], "interstates only");
  // Every listed tile exists.
  for (const k of ROAD_TILES) assert.ok(existsSync(`public/geo/roads/${k}.json`), k);
  for (const k of STATE_ROAD_TILES) assert.ok(existsSync(`public/geo/roads-s/${k}.json`), k);
  for (const k of INTERSTATE_TILES) assert.ok(existsSync(`public/geo/roads-i/${k}.json`), k);
});

console.log(`✓ service areas + FAQ: ${passed} checks passed`);
