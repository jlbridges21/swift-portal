# Business Website — technical SEO, local enrichment & search discovery

Added 2026-12-02 on `feat/seo-improvements`. Builds on [SERVICE-AREAS-AND-FAQ.md](SERVICE-AREAS-AND-FAQ.md)
and [TENANT-DOMAINS.md](TENANT-DOMAINS.md). No runtime AI, no AI keys, no paid APIs, no customer setup.

## What already existed (kept)

| Area | Status before | Kept / changed |
| --- | --- | --- |
| Versioned copy library, service classifier, deterministic composer | Implemented | Extended (library v2) |
| Census places index, ZIP centroids, city search | Implemented | Reused; new facts file alongside |
| Server-rendered pages, FAQ answers in HTML, crawlable `<a href>` links | Implemented | Unchanged |
| Canonical host = connected Business Website domain, else portal address; `noindex` on other hosts | Implemented | Unchanged |
| www ↔ apex 308 redirect for website domains (Vercel), HTTPS (Vercel) | Implemented | Unchanged |
| Dynamic sitemap / robots per tenant host | Implemented, with gaps | Fixed (below) |
| JSON-LD: ProfessionalService, FAQPage, Service + BreadcrumbList on city pages, ItemList | Implemented | Extended |
| Portfolio privacy (Delivered + explicitly published + approved media, re-checked per request) | Implemented | Reused unchanged |
| Pages are `force-dynamic` and read live settings/portfolio per request | Implemented | Means portfolio changes appear on city pages with no website save and no cache to invalidate |
| "Local details" field on city pages | Partially (label/help) | Relabelled **Local Expertise** with guidance |

## Deficiencies found and fixed

- **robots.txt on tenant hosts without a live website served the platform rules** (`Allow: /`,
  `Sitemap: https://www.shootportal.app/sitemap.xml`). `robots.txt` bypasses the proxy, so the
  tenant check never fired. Now: tenant host without a live website → `Disallow: /`; duplicate host
  of a live website → crawlable (so its `noindex` + canonical can be seen) with no sitemap;
  canonical host → website rules + sitemap. Verified on production before the fix:
  `portal.swiftaerialmedia.com/robots.txt` returned the platform file.
- **Thin-content cap noindexed real city pages.** Template-only pages beyond 12 were `noindex` and
  out of the sitemap. Product decision: every enabled, published city page is indexable and in the
  sitemap. The editor shows non-blocking suggestions instead (`citySuggestions`).
- **City name appended to every service name** ("Listing Photos in Desoto Lakes"). Service names
  are now exactly as written; one localized heading ("Our Photography & Video Services in Desoto
  Lakes, FL").
- **Headlines that avoided search terms** ("Showcase Your Property…", "Real Estate Media Services
  in…", "{City} {Label}"). Retired; headlines now lead with service terms people search for.
- **Disabled pages redirected** (About/FAQ/Service Areas → `/`, disabled city → index) — search
  engines treat redirects of removed pages as soft 404s. They now return **404**; saved content is
  kept for re-enabling.
- **Portfolio project, services, about, contact pages had no structured data**; homepage lacked a
  `WebSite` entity, public prices and the (opt-in) address.
- **Empty Portfolio/Services pages were indexable**; now `noindex` while empty (still reachable).
- **Sitemap `lastmod`** only existed for cities/projects; now it is the last time each page's public
  content changed (from the discovery worker), never "now".

## Local content (library v2)

`src/lib/website/local-content/library.ts`, `CONTENT_TEMPLATE_VERSION = 2`. Stored picks on city
records stay valid unless their template was retired — then just that section re-picks. Manual
headlines/body/SEO always win.

**Verified local context** — `GEO_CONTEXT` (18 paragraphs). Each needs a place trait AND a matching
service capability. Traits (`src/lib/website/local-content/geo.ts`):

| Trait | Rule | Source |
| --- | --- | --- |
| coastal | internal point ≤ 3 mi from ocean/Gulf/Caribbean shoreline | TIGER/Line 2024 Coastline |
| lakeshore | ≤ 3 mi from Great Lakes shoreline | TIGER/Line 2024 Coastline |
| water | water ≥ 15 % of total area | 2026 Places Gazetteer (AWATER/ALAND) |
| multiUnit | ≥ 35 % of units in 5+ unit buildings, ≥ 300 units | ACS 2020–2024 B25024 |
| seasonal | ≥ 15 % of units vacant for seasonal/occasional use, ≥ 200 units | ACS 2020–2024 B25004 |
| rural | < 75 housing units / sq mi land, ≥ 100 units | ACS B25001 + Gazetteer ALAND |
| singleFamily | ≥ 75 % 1-unit detached, ≥ 300 units | ACS B25024 |

Statistical statements name "U.S. Census Bureau" in the sentence. No demographics, landmarks,
neighborhoods, prices or market claims. Places with no data (and Google-sourced cities) get no
paragraph. A business-written body replaces all generated copy, including this paragraph.

**Data file**: `data/geo/us-place-facts-2026.tsv` (~0.9 MB, 32,363 places; 6,101 within 25 mi of a
shoreline; 26,152 with housing data). Built by `scripts/geo/build-place-facts.ts` (instructions and
download URLs at the top). All sources are U.S. Government works (public domain). Loaded lazily
server-side into a Map (`src/lib/geo/place-facts.ts`); one shared copy, no per-tenant data, no DB
query, no external request. Limitations: one internal point per place (a long place can touch the
coast while its point is inland); ACS values are 5-year estimates with margins of error, so only
broad thresholds are used. **Refresh**: download newer files, rerun the script, update the file name
in `place-facts.ts` and `next.config.js` (`outputFileTracingIncludes`), run `npm run test:seo-discovery`.

## Automatic portfolio enrichment

- **Eligibility**: unchanged portfolio rules (Delivered status, explicitly published by the
  business, approved and still client-visible media, re-checked server-side per request). Nothing
  is ever published or made public automatically.
- **Matching** (`matchPortfolioPlaces`, no geocoding service): property city/state (or the
  address's city/state) normalized with `placeKey` must equal an **enabled** service-area city; if
  the property has stored coordinates (`properties.latitude/longitude`) the match must be within 25
  miles of the city's Census point (rejects bad data and same-name places). ZIP codes are not used.
  Unmatched projects carry no location at all; coordinates and addresses never leave the server.
  (As of 2026-12-02 no live property rows have coordinates, so city/state is what applies today.)
- **City page section** (`cityPortfolio`): verified local projects first (up to 6); with fewer than
  three, projects matched to the business's other enabled cities within 30 miles ("More work from
  the surrounding area", each card labeled with its own city); then general featured work. Max six
  cards; local work is never displaced. "View full portfolio" when more published work exists.
  Hidden when there is no public work.
- **Experience block**: with ≥ 2 local projects the heading becomes "Our Experience in {City}" with
  the counted public projects and media kinds present (photography / video / virtual tours). One
  project → "a completed project…" wording and no counter. Counts are public-portfolio counts only.
- **Project → city link**: a public project matched to an enabled city page shows "Explore our
  services in {City}, {ST}" (all six templates).
- **Updates**: pages read live data on every request (`force-dynamic`), so publishing, removing,
  re-describing or relocating a project — or a project leaving Delivered — is reflected
  immediately on both the old and new city pages, with no website save. No shared cache is involved.

## Search discovery (IndexNow)

Migration **v147** (`supabase/migration-v147-search-discovery.sql`, additive, RLS on, service role
only). Until it is applied, websites work as before and the editor says notifications aren't on yet.

- **Keys**: one random 32-hex key per hostname the platform serves for the website
  (`website_discovery_keys`), created on first submission. Served by the app at
  `https://{host}/{key}.txt` (`next.config.js` rewrite → `/api/public/website/indexnow/[key]`), only
  on the hostname it belongs to. Works for custom website domains, portal domains and
  `{slug}.shootportal.app` (each subdomain is its own host). No customer files, DNS or accounts.
- **Change detection**: `websitePages` (shared with the sitemap) fingerprints each page's
  meaningful public content (sha-256 of copy, services/prices, portfolio cards + media ids, FAQ,
  local expertise, place facts…). No request-time values.
- **Triggers**: `markWebsiteDiscoveryDirty` on Save Website / any settings save touching
  website, portfolio or business info (covers publish, pages on/off, city create/edit/disable,
  portfolio publish/remove/feature), service catalog create/edit/delete/reorder, and website/portal
  domain add/verify/remove. A daily re-sweep of each live site catches changes without a save
  (a project leaving Delivered, hidden media). The sweep only marks URLs whose fingerprint changed,
  that are new, or that disappeared (removals are submitted too; IndexNow allows it).
- **Worker**: `/api/cron/search-discovery` every 10 min (Vercel Cron, existing Pro plan; the
  project already runs per-minute crons). Per run: enroll ≤ 15 live websites (gradual
  initialization of existing sites), sweep ≤ 6 sites (dirty first, then > 24 h old), ≤ 20 IndexNow
  requests, ≤ 500 URLs each. Leases prevent overlapping runs from double-processing a site.
- **Responses**: 200/202 accepted (= received, not indexed); 429/5xx/network → exponential backoff
  15 min → 24 h, honoring Retry-After; 403/422 → configuration issue, retry ≥ 6 h, give up on the
  batch after 6 attempts; 400 → batch dropped. A host is only notified while it still resolves to
  this business; previews, `*.vercel.app`, localhost, `.test` and `staging.` hosts never are.
  Submission happens only when `VERCEL_ENV=production`; `INDEXNOW_DISABLED=1` stops it.
- **Retention**: log 60 days; removed-URL rows 30 days after their removal was submitted.
- **Participants** (indexnow.org/searchengines.json, 2026-12-02): Bing, Yandex, Seznam, Naver, Yep,
  Internet Archive, Amazonbot. **Google does not participate**; Google discovery relies on the
  sitemap, internal links and crawlable pages. Google's Indexing API and the retired sitemap ping are
  not used.
- **Editor**: Settings → Business Website → Advanced → *Search Engine Discovery* (collapsed): published,
  preferred address, sitemap link, notification status ("Ready for discovery", "Changes pending
  submission", "Discovery notification sent", "Temporarily delayed", "Configuration issue"). It never
  claims indexing, rankings or traffic.

Estimated load: one upsert per save; per cron run a handful of small queries plus ≤ 6 site sweeps
(each = the same reads as one public page view of that site's portfolio). Storage ≈ 150 bytes per
public URL. No new paid service, no customer fee.

## Crawlers

- One `User-agent: *` group: Googlebot, Bingbot, OAI-SearchBot and PerplexityBot are allowed on
  public pages and portfolio images (`/api/public/portfolio/`); app, API, auth, portal, payment and
  share paths stay disallowed. No crawler-specific groups were added, so the existing stance on
  AI-training crawlers is unchanged. No user-agent ever bypasses authentication.
- No user-agent logic exists in the proxy. Vercel project check (2026-12-02, read-only API): no
  custom firewall config, no attack-mode anomalies, no password/SSO protection on production.
  Simulated Googlebot / Bingbot / OAI-SearchBot / PerplexityBot requests to a live tenant host
  returned 200 for public pages and 307/404 for `/admin` and private APIs. Simulated user agents do
  not prove what Vercel's managed bot protection does for verified crawlers; the Vercel dashboard
  (Firewall → Bot Management) is where that would be confirmed if it's ever enabled.

## Structured data by page

| Page | Types |
| --- | --- |
| `/` | ProfessionalService (`@id …/#business`; address only if "Show address" is on; public "starting at" prices as `minPrice`; areaServed cities) + WebSite |
| `/services` | OfferCatalog + BreadcrumbList |
| `/portfolio` | BreadcrumbList |
| `/portfolio/{slug}` | CreativeWork (ImageObject cover, VideoObject for videos with posters, `locationCreated` City only when matched) + BreadcrumbList |
| `/about` | AboutPage + BreadcrumbList |
| `/contact` | ContactPage + BreadcrumbList |
| `/faq` | FAQPage (only place FAQ markup appears) + BreadcrumbList |
| `/service-areas` | ItemList + BreadcrumbList |
| `/service-areas/{slug}` | Service (provider → the one business `@id`, areaServed City with GeoCoordinates) + BreadcrumbList |

No ratings, reviews, per-city businesses or invented addresses. Search engines decide whether to
show rich results.

## Tests

- `npm run test:service-areas` — copy library (now with place traits) across 12 business profiles,
  capability accuracy, forbidden claims, sourced statistics, deterministic picks, page model.
- `npm run test:seo-discovery` — headlines and service headings, place facts and thresholds, local
  context, project matching (coordinates, same-name places, privacy), city portfolio tiers and
  counts, page inventory/fingerprints, URL diff idempotency, IndexNow protocol with mocked fetch,
  structured data.

## Limitations

- City boundaries aren't used (no polygon data shipped); matching is city/state with a coordinate
  sanity check. Unincorporated addresses that name a different city than the business's page won't
  match — by design, nothing is guessed.
- The portfolio "View full portfolio" link goes to the whole portfolio (no filtered view exists).
- The editor preview loads place facts for saved cities; a city just added in the editor shows its
  local-context paragraph after the facts request returns.
- Search engines independently decide crawling, indexing and ranking; nothing here guarantees them.
