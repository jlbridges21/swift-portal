/**
 * Business Website SEO + search discovery — offline checks (no database writes, no network, no AI,
 * no live IndexNow submissions: fetch is mocked).
 * Run: npm run test:seo-discovery
 */
import assert from "node:assert/strict";
import { classifyServices, type ClassifiableService } from "../src/lib/website/local-content/classify";
import { deterministicCopy } from "../src/lib/website/local-content/generate";
import { placeTraits, type PlaceFacts } from "../src/lib/website/local-content/geo";
import { placeFacts } from "../src/lib/geo/place-facts";
import { searchPlaces } from "../src/lib/geo/us-places";
import { buildServiceAreaPage, cityPortfolio, matchPortfolioPlaces, CITY_PORTFOLIO_MAX, NEARBY_WORK_MILES } from "../src/lib/website/local-pages";
import type { WebsiteServiceAreaCity } from "../src/lib/website/local-settings";
import { mergeWebsiteSettings } from "../src/lib/website/settings";
import { buildSiteView, type SitePortfolioProject } from "../src/lib/website/view";
import { diffUrls, fingerprintOf, googleResubmitsDue, websitePages, type DiscoverySite } from "../src/lib/website/discovery/pages";
import { backoffMs, classifyIndexNowResponse, generateIndexNowKey, isIndexNowKey, isSubmittableHost, keyLocation, submitIndexNow, INDEXNOW_ENDPOINT } from "../src/lib/website/discovery/indexnow";
import { businessLd, projectLd, serviceAreaLd } from "../src/lib/website/structured-data";

let passed = 0;
async function check(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    passed += 1;
  } catch (e) {
    console.error(`✗ ${name}`);
    throw e;
  }
}

const ctx = (city: string, st: string, state: string, geoId: string, traits: PlaceFacts | null = null) => ({
  businessName: "Coastal Light Media",
  hasPortfolio: true,
  seed: "seo1",
  city,
  stateAbbr: st,
  stateName: state,
  geoId,
  traits: placeTraits(traits),
});

const geoOf = (q: string) => {
  const p = searchPlaces(q, 1)[0]!;
  return { place: p, facts: placeFacts(p.geoId) };
};

async function main() {
  // -------------------------------------------------------------------------
  // Headlines + service headings
  // -------------------------------------------------------------------------
  await check("headlines lead with real search terms for each business type", () => {
    const cases: [ClassifiableService[], RegExp][] = [
      [[{ name: "Drone Photos", description: "25 edited aerial photos" }], /(Drone|Aerial) Photography/],
      [[{ name: "Real Estate Photography", description: "HDR interior and exterior photos" }], /Real Estate Photography/],
      [[{ name: "Listing Photos" }, { name: "Drone Photos" }], /Real Estate|Drone|Aerial/],
      [[{ name: "Brand Video" }, { name: "Commercial Photography" }], /Commercial|Photography & Video/],
      [[{ name: "Gold Package" }], /Photography|Media|Video/],
    ];
    for (const [services, rx] of cases) {
      for (const [city, st, state, g] of [["Sarasota", "FL", "Florida", "1264175"], ["Osprey", "FL", "Florida", "1253425"], ["Lakewood Ranch", "FL", "Florida", "1239067"], ["Bradenton", "FL", "Florida", "1207950"]] as const) {
        const copy = deterministicCopy.compose(ctx(city, st, state, g), services, null);
        assert.match(copy.headline, rx, `${services.map((s) => s.name).join("+")} → ${copy.headline}`);
        assert.ok(copy.headline.endsWith(`${city}, ${st}`), copy.headline);
        assert.ok(!/Real Estate Media|Showcase Your Property/.test(copy.headline), copy.headline);
      }
    }
    // A real-estate business with one commercial and one construction package never leads with them.
    const mixed: ClassifiableService[] = [{ name: "Listing Photography" }, { name: "Listing Video" }, { name: "Aerial Photography" }, { name: "Commercial Drone Package", description: "Business and construction progress aerials" }];
    assert.equal(classifyServices(mixed).focus, "realestate");
    for (const seed of ["a", "b", "c", "d", "e", "f", "g", "h"]) {
      for (const [city, st, state, g] of [["Sarasota", "FL", "Florida", "1264175"], ["Desoto Lakes", "FL", "Florida", "1217300"], ["Osprey", "FL", "Florida", "1253425"]] as const) {
        const c = deterministicCopy.compose({ ...ctx(city, st, state, g), seed }, mixed, null);
        for (const t of [c.headline, c.seoTitle, c.heroText, c.metaDescription]) assert.ok(!/^(Commercial|Construction|Drone Photography in|Aerial Photography &)/.test(t), `off-focus lead: ${t}`);
      }
    }
    const combo = deterministicCopy.compose(ctx("Sarasota", "FL", "Florida", "1264175"), [{ name: "Listing Photos" }, { name: "Drone Photos" }], { v: 2, key: "", t: { headline: "h01" } });
    assert.equal(combo.headline, "Real Estate & Drone Photography in Sarasota, FL");
  });

  await check("services heading: one localized heading, never the city on every service", () => {
    const copy = deterministicCopy.compose(ctx("Desoto Lakes", "FL", "Florida", "1217300"), [{ name: "Listing Photos" }, { name: "Listing Video" }], { v: 2, key: "", t: { servicesHeading: "sh5" } });
    assert.equal(copy.servicesHeading, "Our Photography & Video Services in Desoto Lakes, FL");
    const photoOnly = deterministicCopy.compose(ctx("Desoto Lakes", "FL", "Florida", "1217300"), [{ name: "Listing Photos" }], { v: 2, key: "", t: { servicesHeading: "sh5" } });
    assert.equal(photoOnly.servicesHeading, "Our Photography Services in Desoto Lakes, FL");
  });

  // -------------------------------------------------------------------------
  // Verified geographic context
  // -------------------------------------------------------------------------
  await check("place facts: shared Census file loads and traits use conservative thresholds", () => {
    const lbk = geoOf("Longboat Key, FL");
    assert.ok(lbk.facts, "Longboat Key has facts");
    const t = placeTraits(lbk.facts);
    assert.ok(t.includes("coastal") && t.includes("multiUnit") && t.includes("seasonal"), t.join(","));
    const lwr = placeTraits(geoOf("Lakewood Ranch, FL").facts);
    assert.ok(!lwr.includes("coastal"), "inland community is not coastal");
    const chicago = placeTraits(geoOf("Chicago, IL").facts);
    assert.ok(!chicago.includes("coastal") && chicago.includes("multiUnit"), chicago.join(","));
    const evanston = placeTraits(geoOf("Evanston, IL").facts);
    assert.ok(evanston.includes("lakeshore") && !evanston.includes("coastal"), "Great Lakes shoreline is not called coastal: " + evanston.join(","));
    assert.deepEqual(placeTraits(null), []);
    assert.equal(placeFacts("g-ChIJabcdefghij"), null, "Google-sourced cities have no facts");
    // Small places: housing traits need enough units to be meaningful.
    assert.deepEqual(placeTraits({ waterPct: 0, coastMi: null, coastKind: null, housingUnits: 40, singleFamilyPct: 100, multiUnitPct: 0, mobileHomePct: 0, seasonalPct: 90, unitsPerSqMi: 10 }), []);
  });

  await check("local context: only with matching services, sourced, never for unrelated businesses", () => {
    const lbk = geoOf("Longboat Key, FL");
    const drone = deterministicCopy.compose(ctx("Longboat Key", "FL", "Florida", lbk.place.geoId, lbk.facts), [{ name: "Drone Photos" }], null);
    assert.ok(drone.localContext && /coast/i.test(drone.localContext), String(drone.localContext));
    const re = deterministicCopy.compose(ctx("Longboat Key", "FL", "Florida", lbk.place.geoId, lbk.facts), [{ name: "Real Estate Photography" }], null);
    assert.ok(re.localContext && !/aerial|drone/i.test(re.localContext), String(re.localContext));
    const commercial = deterministicCopy.compose(ctx("Longboat Key", "FL", "Florida", lbk.place.geoId, lbk.facts), [{ name: "Commercial Photography", description: "Restaurant photography" }], null);
    assert.equal(commercial.localContext, null, "no place paragraph that doesn't fit the services");
    // Stable across renders.
    assert.equal(deterministicCopy.compose(ctx("Longboat Key", "FL", "Florida", lbk.place.geoId, lbk.facts), [{ name: "Drone Photos" }], null).localContext, drone.localContext);
  });

  // -------------------------------------------------------------------------
  // Portfolio matching + city portfolio
  // -------------------------------------------------------------------------
  const city = (over: Partial<WebsiteServiceAreaCity>): WebsiteServiceAreaCity => ({
    geoId: "1264175", source: "census", city: "Sarasota", stateAbbr: "FL", stateName: "Florida", lat: 27.3364, lng: -82.5307, slug: "sarasota-fl",
    enabled: true, createdAt: "2026-12-01T00:00:00.000Z", updatedAt: "2026-12-01T00:00:00.000Z", content: null, headline: "", body: "", localInfo: "",
    heroImageUrl: "", heroImageMedia: null, heroAlt: "", services: null, seoTitle: "", seoDescription: "", ...over,
  });
  const cities = [
    city({}),
    city({ geoId: "1207950", city: "Bradenton", slug: "bradenton-fl", lat: 27.4901, lng: -82.5747 }),
    city({ geoId: "1253425", city: "Osprey", slug: "osprey-fl", lat: 27.1951, lng: -82.4895 }),
    city({ geoId: "1271000", city: "Tampa", slug: "tampa-fl", lat: 27.9701, lng: -82.4797 }),
    city({ geoId: "1312345", city: "Sarasota", stateAbbr: "GA", stateName: "Georgia", slug: "sarasota-ga", lat: 33.1, lng: -84.1 }),
  ];
  const proj = (slug: string, place: (SitePortfolioProject["place"] & { lat?: number; lng?: number }) | null, extra: Partial<SitePortfolioProject> = {}): SitePortfolioProject => ({
    projectId: `p-${slug}`, slug, title: slug, category: "", description: "", featured: false, publishedAt: `2026-11-${String(10 + slug.length).padStart(2, "0")}T00:00:00.000Z`,
    place, cover: null, photos: [{ id: `ph-${slug}`, url: "/x", mediumUrl: "/x", thumbUrl: "/x", width: 1, height: 1, alt: slug }], videos: [], tours: [], ...extra,
  });
  const website = mergeWebsiteSettings({ serviceAreas: { enabled: true, seed: "abcd", cities } } as never);
  const business = { name: "Coastal Light Media", tagline: "", logoUrl: "", primaryColor: "#111", accentColor: "#C8A15A", email: "", phone: "", websiteUrl: "", addressLine1: "1 Main St", addressLine2: "", city: "Sarasota", state: "FL", postalCode: "34236", legalName: "", termsUrl: "", privacyUrl: "" };

  await check("matching: city/state + coordinates sanity, same-name places, no coordinates leak", () => {
    const raw = [
      proj("downtown", { city: "sarasota", stateAbbr: "FL", lat: 27.34, lng: -82.53 }),
      proj("bad-coords", { city: "Sarasota", stateAbbr: "FL", lat: 40.7, lng: -74 }),
      proj("georgia", { city: "Sarasota", stateAbbr: "GA" }),
      proj("unserved", { city: "Venice", stateAbbr: "FL" }),
      proj("no-place", null),
    ];
    const out = matchPortfolioPlaces(raw, website.serviceAreas);
    const by = Object.fromEntries(out.map((p) => [p.slug, p.place]));
    assert.deepEqual(by.downtown, { city: "Sarasota", stateAbbr: "FL", areaSlug: "sarasota-fl" });
    assert.equal(by["bad-coords"], null, "coordinates 1,000 miles away reject the name match");
    assert.equal(by.georgia?.areaSlug, "sarasota-ga", "same name in another state matches its own page");
    assert.equal(by.unserved, null, "cities the business doesn't serve stay private");
    assert.ok(!JSON.stringify(out).includes("27.34"), "coordinates never leave matching");
  });

  await check("city portfolio: local first, nearby with real city labels, featured fill, max six, honest counts", () => {
    const local = Array.from({ length: 8 }, (_, i) => proj(`local-${i}`, { city: "Sarasota", stateAbbr: "FL" }));
    const view8 = buildSiteView({ website, business, services: [], portfolio: matchPortfolioPlaces(local, website.serviceAreas), links: { clientLogin: "/login", request: "/request" } });
    const copy = deterministicCopy.compose(ctx("Sarasota", "FL", "Florida", "1264175"), [], null);
    const p8 = cityPortfolio(view8, cities[0]!, copy)!;
    assert.equal(p8.local.length, CITY_PORTFOLIO_MAX);
    assert.equal(p8.nearby.length + p8.other.length, 0, "local work is never displaced");
    assert.equal(p8.heading, "Our Experience in Sarasota");
    assert.match(p8.text, /includes 8 completed projects in Sarasota/);
    assert.equal(p8.facts[0]!.value, "8");
    assert.ok(p8.viewMore, "more work exists → View full portfolio");
    assert.ok(p8.local[0]!.category.startsWith("Sarasota, FL"), "card shows the real city");

    const mixed = matchPortfolioPlaces(
      [proj("one-local", { city: "Sarasota", stateAbbr: "FL" }), proj("brad", { city: "Bradenton", stateAbbr: "FL" }), proj("osprey", { city: "Osprey", stateAbbr: "FL" }), proj("tampa", { city: "Tampa", stateAbbr: "FL" }), proj("feat", null, { featured: true })],
      website.serviceAreas
    );
    const viewM = buildSiteView({ website, business, services: [], portfolio: mixed, links: { clientLogin: "/login", request: "/request" } });
    const pm = cityPortfolio(viewM, cities[0]!, copy)!;
    assert.deepEqual(pm.local.map((p) => p.slug), ["one-local"]);
    assert.deepEqual(pm.nearby.map((p) => p.slug).sort(), ["brad", "osprey"], `nearby within ${NEARBY_WORK_MILES} mi only (Tampa is farther)`);
    assert.ok(pm.nearby.every((p) => /^(Bradenton|Osprey), FL/.test(p.category)), "nearby cards carry their own city");
    assert.equal(pm.other.length, 0, "already three cards");
    assert.equal(pm.facts.length, 0, "no experience counter for a single project");
    assert.match(pm.text, /a completed project from our portfolio in Sarasota/);

    const none = buildSiteView({ website, business, services: [], portfolio: [], links: { clientLogin: "/login", request: "/request" } });
    assert.equal(cityPortfolio(none, cities[0]!, copy), null, "no public projects → section hidden");
  });

  // -------------------------------------------------------------------------
  // Fingerprints + URL diff
  // -------------------------------------------------------------------------
  const siteFor = (portfolio: SitePortfolioProject[], over: Partial<typeof website> = {}): DiscoverySite => {
    const w = { ...website, ...over, launched: true };
    const matched = matchPortfolioPlaces(portfolio, w.serviceAreas);
    return {
      businessId: "b1",
      settings: { website: w, business: { tagline: "", logoUrl: "", city: "Sarasota", state: "FL", addressLine1: "1 Main St", addressLine2: "", postalCode: "34236" }, portfolio: { entries: [], dismissedProjectIds: [] } } as never,
      view: buildSiteView({ website: w, business, services: [{ id: "11111111-1111-4111-8111-111111111111", name: "Listing Photos", description: "", startingLabel: null, priceCents: 19900, hidePricing: false, includes: [] }], portfolio: matched, links: { clientLogin: "/login", request: "/request" } }),
      serviceInputs: [{ id: "11111111-1111-4111-8111-111111111111", name: "Listing Photos", description: "", startingLabel: null, priceCents: 19900, hidePricing: false, includes: [] }],
      canonicalOrigin: "https://www.example-studio.com",
    };
  };

  await check("page inventory: all enabled cities listed; fingerprints stable and change only with content", () => {
    const base = siteFor([proj("downtown", { city: "Sarasota", stateAbbr: "FL" })]);
    const pages = websitePages(base, placeFacts);
    const paths = pages.map((p) => p.path);
    for (const c of cities) assert.ok(paths.includes(`/service-areas/${c.slug}`), c.slug);
    assert.ok(paths.includes("/portfolio/downtown") && paths.includes("/services") && !paths.includes("/about"));
    assert.equal(new Set(paths).size, paths.length, "no duplicates");
    const again = websitePages(siteFor([proj("downtown", { city: "Sarasota", stateAbbr: "FL" })]), placeFacts);
    assert.deepEqual(again.map((p) => p.fingerprint), pages.map((p) => p.fingerprint), "deterministic");
    // A new local project changes Sarasota + portfolio pages (Tampa shows it too, as featured work).
    const more = websitePages(siteFor([proj("downtown", { city: "Sarasota", stateAbbr: "FL" }), proj("bayfront", { city: "Sarasota", stateAbbr: "FL" })]), placeFacts);
    const fp = (list: typeof pages, path: string) => list.find((p) => p.path === path)!.fingerprint;
    assert.notEqual(fp(more, "/service-areas/sarasota-fl"), fp(pages, "/service-areas/sarasota-fl"));
    assert.notEqual(fp(more, "/portfolio"), fp(pages, "/portfolio"));
    // Local expertise is a material change for that one city.
    const withExpertise = siteFor([proj("downtown", { city: "Sarasota", stateAbbr: "FL" })], {
      serviceAreas: { ...website.serviceAreas, cities: cities.map((c) => (c.slug === "osprey-fl" ? { ...c, localInfo: "We photograph many waterfront homes along Little Sarasota Bay." } : c)) },
    });
    const pe = websitePages(withExpertise, placeFacts);
    assert.notEqual(fp(pe, "/service-areas/osprey-fl"), fp(pages, "/service-areas/osprey-fl"));
    assert.equal(fp(pe, "/service-areas/bradenton-fl"), fp(pages, "/service-areas/bradenton-fl"));
    // Disabling a city removes its URL.
    const off = websitePages(siteFor([], { serviceAreas: { ...website.serviceAreas, cities: cities.map((c) => (c.slug === "tampa-fl" ? { ...c, enabled: false } : c)) } }), placeFacts);
    assert.ok(!off.some((p) => p.path === "/service-areas/tampa-fl"));
  });

  await check("URL diff: only new, changed and removed URLs; idempotent", () => {
    const now = "2026-12-02T00:00:00.000Z";
    const o = "https://www.example-studio.com";
    const existing = [
      { url: `${o}/`, fingerprint: "a", removed: false, pending: false },
      { url: `${o}/faq`, fingerprint: "b", removed: false, pending: false },
      { url: `${o}/gone`, fingerprint: "c", removed: false, pending: false },
      { url: `${o}/back`, fingerprint: null, removed: true, pending: false },
    ];
    const current = new Map([[`${o}/`, "a"], [`${o}/faq`, "b2"], [`${o}/new`, "n"], [`${o}/back`, "z"]]);
    const d = diffUrls(existing, current, now);
    assert.deepEqual(d.map((x) => [x.url.slice(o.length), x.removed]).sort(), [["/back", false], ["/faq", false], ["/gone", true], ["/new", false]]);
    assert.ok(d.every((x) => x.pending && x.hostname === "www.example-studio.com" && x.content_changed_at === now));
    const applied = existing
      .filter((r) => !d.some((x) => x.url === r.url))
      .concat(d.map((x) => ({ url: x.url, fingerprint: x.fingerprint, removed: x.removed, pending: false })));
    assert.deepEqual(diffUrls(applied, current, now), [], "second run with unchanged content changes nothing");
    assert.equal(fingerprintOf({ a: 1 }), fingerprintOf({ a: 1 }));
  });

  await check("Google: sitemap resubmitted only after a change, at most hourly, never skipping a change", () => {
    const now = new Date("2026-12-06T12:00:00.000Z");
    const latest = new Map([
      ["changed-long-ago-sent", "2026-12-06T11:30:00.000Z"],
      ["changed-recently-sent", "2026-12-06T11:55:00.000Z"],
      ["unchanged", "2026-12-05T00:00:00.000Z"],
      ["never-sent", "2026-12-06T08:00:00.000Z"],
    ]);
    const due = googleResubmitsDue(
      [
        { businessId: "changed-long-ago-sent", submittedAt: "2026-12-06T09:00:00.000Z" },
        { businessId: "changed-recently-sent", submittedAt: "2026-12-06T11:40:00.000Z" },
        { businessId: "unchanged", submittedAt: "2026-12-06T09:00:00.000Z" },
        { businessId: "never-sent", submittedAt: null },
        { businessId: "no-pages", submittedAt: null },
      ],
      latest,
      now
    );
    assert.deepEqual(due, ["changed-long-ago-sent", "never-sent"]);
    // The throttled one is due once the hour has passed.
    assert.ok(googleResubmitsDue([{ businessId: "changed-recently-sent", submittedAt: "2026-12-06T11:40:00.000Z" }], latest, new Date("2026-12-06T12:41:00.000Z")).length === 1);
  });

  await check("city page fingerprint changes when its headline (and so its search title/description) changes", () => {
    const s = siteFor([]);
    const before = websitePages(s, placeFacts).find((p) => p.path.startsWith("/service-areas/") && p.path !== "/service-areas")!;
    const slug = before.path.split("/").pop();
    const edited = siteFor([], { serviceAreas: { ...website.serviceAreas, cities: cities.map((c) => (c.slug === slug ? { ...c, headline: "Luxury Home Photography" } : c)) } });
    const after = websitePages(edited, placeFacts).find((p) => p.path === before.path)!;
    assert.notEqual(after.fingerprint, before.fingerprint);
  });

  // -------------------------------------------------------------------------
  // IndexNow protocol
  // -------------------------------------------------------------------------
  await check("IndexNow: keys, hosts, response classification, backoff", () => {
    const k = generateIndexNowKey();
    assert.ok(isIndexNowKey(k) && k !== generateIndexNowKey());
    assert.equal(keyLocation("www.example-studio.com", k), `https://www.example-studio.com/${k}.txt`);
    for (const h of ["localhost", "app.localhost", "x.test", "swift-portal-abc.vercel.app", "staging.example.com", "192.168.1.1"]) assert.equal(isSubmittableHost(h), false, h);
    for (const h of ["www.example-studio.com", "studio.shootportal.app", "dev-studio.com"]) assert.equal(isSubmittableHost(h), true, h);
    assert.equal(classifyIndexNowResponse(200, null).kind, "accepted");
    assert.equal(classifyIndexNowResponse(202, null).kind, "accepted");
    assert.equal(classifyIndexNowResponse(400, null).kind, "rejected");
    assert.equal(classifyIndexNowResponse(403, null).kind, "config");
    assert.equal(classifyIndexNowResponse(422, null).kind, "config");
    const rl = classifyIndexNowResponse(429, "120");
    assert.ok(rl.kind === "transient" && rl.retryAfterSec === 120);
    assert.equal(classifyIndexNowResponse(503, null).kind, "transient");
    assert.equal(classifyIndexNowResponse(null, null).kind, "transient");
    assert.equal(backoffMs(1), 15 * 60_000);
    assert.equal(backoffMs(3), 60 * 60_000);
    assert.equal(backoffMs(30), 24 * 3600_000, "capped at a day");
    assert.equal(backoffMs(1, 7200), 7200_000, "Retry-After wins when longer");
  });

  await check("IndexNow: request body follows the protocol; other hosts' URLs are never sent (mock fetch)", async () => {
    const calls: { url: string; body: Record<string, unknown> }[] = [];
    const fake = (async (url: string, init: RequestInit) => {
      calls.push({ url, body: JSON.parse(String(init.body)) });
      return new Response("", { status: 202 });
    }) as unknown as typeof fetch;
    const key = generateIndexNowKey();
    const out = await submitIndexNow({ hostname: "www.example-studio.com", key, urls: ["https://www.example-studio.com/", "https://other-tenant.com/x", "https://www.example-studio.com/service-areas/sarasota-fl"] }, fake);
    assert.equal(out.kind, "accepted");
    assert.equal(calls[0]!.url, INDEXNOW_ENDPOINT);
    assert.deepEqual(calls[0]!.body, { host: "www.example-studio.com", key, keyLocation: `https://www.example-studio.com/${key}.txt`, urlList: ["https://www.example-studio.com/", "https://www.example-studio.com/service-areas/sarasota-fl"] });
    const failing = (async () => new Response("slow down", { status: 429, headers: { "Retry-After": "60" } })) as unknown as typeof fetch;
    const r = await submitIndexNow({ hostname: "www.example-studio.com", key, urls: ["https://www.example-studio.com/"] }, failing);
    assert.ok(r.kind === "transient" && r.retryAfterSec === 60);
    const thrown = (async () => {
      throw new Error("ECONNRESET");
    }) as unknown as typeof fetch;
    assert.equal((await submitIndexNow({ hostname: "www.example-studio.com", key, urls: ["https://www.example-studio.com/"] }, thrown)).kind, "transient");
  });

  // -------------------------------------------------------------------------
  // Structured data
  // -------------------------------------------------------------------------
  await check("structured data: one business entity, address only when shown, no ratings, honest prices", () => {
    const s = siteFor([proj("downtown", { city: "Sarasota", stateAbbr: "FL" }, { description: "Bayfront home" })]);
    const site = { ...s, settings: { ...s.settings, website: { ...s.settings.website, showAddress: false } } } as never;
    const ld = businessLd(site) as Record<string, unknown>;
    assert.equal(ld["@id"], "https://www.example-studio.com/#business");
    assert.equal(ld.address, undefined, "address hidden on the website → not in markup");
    const shown = businessLd({ ...s, settings: { ...s.settings, website: { ...s.settings.website, showAddress: true } } } as never) as { address?: { addressLocality: string } };
    assert.equal(shown.address?.addressLocality, "Sarasota");
    const json = JSON.stringify(ld);
    assert.ok(!/aggregateRating|"review"/.test(json), "no rating/review markup");
    assert.match(json, /"minPrice":199/);
    const page = buildServiceAreaPage({ view: s.view, website: s.settings.website, city: cities[0]!, services: s.serviceInputs, facts: placeFacts("1264175") });
    const area = serviceAreaLd(site, page) as { provider: { "@id": string }; areaServed: { "@type": string } };
    assert.equal(area.provider["@id"], "https://www.example-studio.com/#business", "city pages reference the one business");
    assert.equal(area.areaServed["@type"], "City");
    const work = projectLd(site, s.view.portfolio[0]!) as { locationCreated?: { name: string } };
    assert.equal(work.locationCreated?.name, "Sarasota");
  });

  console.log(`✓ SEO + search discovery: ${passed} checks passed`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
