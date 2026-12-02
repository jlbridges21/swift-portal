# Business Website — FAQ & Service Areas

Two optional Business Website features, both **off by default** for every business:

- **FAQ** — `/faq`, plus optional FAQ sections on the homepage and on service area pages.
- **Service Areas** — `/service-areas` (index) and one landing page per chosen city at
  `/service-areas/{city-st}` (e.g. `/service-areas/gulf-shores-al`).

No runtime AI, no AI keys, no new paid services. All page copy comes from a hand-written,
versioned template library in the codebase, composed deterministically.

## Where things live

| Piece | File(s) |
| --- | --- |
| Settings model + validation | `src/lib/website/local-settings.ts` (stored in `business_settings.settings.website.faq` / `.serviceAreas`) |
| Geography (server) | `src/lib/geo/us-places.ts`, `src/lib/geo/us-states.ts` |
| City search API (admin) | `src/app/api/admin/website/service-areas/search/route.ts` |
| Google fallback | `geocodeZipViaGoogle`, `suggestCitiesViaGoogle` in `src/lib/places.ts` |
| Copy library | `src/lib/website/local-content/library.ts` |
| Service classifier | `src/lib/website/local-content/classify.ts` |
| Deterministic composer | `src/lib/website/local-content/generate.ts` |
| City page model, indexing safeguard | `src/lib/website/local-pages.ts` |
| Public routes | `src/app/site/faq`, `src/app/site/service-areas`, `src/app/site/service-areas/[slug]` (tenant paths rewritten in `websitePagePath`) |
| Templates | classic (Modern/Luxury/Minimal): `src/components/website/site-local.tsx`, `site-faq-section.tsx`; Cinematic/Studio/Architectural: `themes/*-local.tsx` + FAQ sections in each theme file |
| Editor | `faq-panel.tsx`, `service-areas-panel.tsx`, `city-discovery-modal.tsx` in `src/components/admin/business-website/` |
| Structured data | `src/lib/website/structured-data.ts` |
| Tests | `npm run test:service-areas` (`scripts/verify-service-areas.ts`) |

### Why settings JSON, not a new table

Every Business Website setting (About, testimonials, portfolio entries, redirects) already lives
in the per-business settings row and follows the editor → live preview → **Save Website** flow.
FAQ and service areas do the same, so unsaved edits preview instantly, saving publishes them, and
no migration is needed. City records are compact (~300–500 bytes): generated copy is **not**
stored, only the ids of the templates chosen when the page was created. Validation
(`normalizeServiceAreas`) runs on every save: one page per place (GEOID), one place per slug,
sanitized text, safe image URLs, a technical ceiling of 1,000 cities.

## Geographic data

| Dataset | File | Source | License |
| --- | --- | --- | --- |
| ZIP centroids (existing, reused) | `data/us-zcta-centroids-2026.csv` | U.S. Census Bureau 2026 Gazetteer — ZCTAs | Public domain (U.S. Government work) |
| Places (raw) | `data/us-places-centroids-2026.txt` | U.S. Census Bureau 2026 National Places Gazetteer (`2026_Gaz_place_national`) — https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.html | Public domain |
| Places (normalized, read at runtime) | `data/geo/us-places-2026.tsv` | built by `scripts/geo/build-places-index.ts` | Public domain |
| Map outlines (static files) | `public/geo/states/{ST}.json`, `public/geo/borders/{x}_{y}.json` | U.S. Census Bureau 2024 Cartographic Boundary File, States 1:500,000 (`cb_2024_us_state_500k`), simplified with mapshaper by `scripts/geo/build-state-shapes.ts` | Public domain |
| Map roads (static files) | `public/geo/roads/`, `public/geo/roads-s/`, `public/geo/roads-i/` | U.S. Census Bureau TIGER/Line 2024 Primary and Secondary Roads (`tl_2024_{FIPS}_prisecroads`), interstates, U.S. and state highways only, simplified with mapshaper by `scripts/geo/build-road-tiles.ts` | Public domain |

The ZCTA file is still used by `scripts/seed-zip-centroids.ts` (the `zip_codes` table) exactly as
before; Service Areas reads the same CSV file directly. No supplemental ZIP-to-city dataset was
added: ZCTA centroids + Census Places already cover ZIP lookup, radius discovery and city search,
and the Google fallback covers the gaps. If one is wanted later, GeoNames' postal code file is
freely usable under CC BY 4.0 (attribution required) and would need a provenance/accuracy review
before adoption.

Normalization: Census suffixes (`city`, `town`, `village`, `borough`, `CDP`, `municipality`,
consolidated-government "balance" names…) are removed, a few legal names become their common
names (`Nashville-Davidson` → Nashville, `Urban Honolulu` → Honolulu, `San Buenaventura (Ventura)`
→ Ventura), alternate names are kept as search aliases, and every place gets a unique slug.
Same-name places in one state keep separate GEOIDs and slugs and are shown with a qualifier
("community near Merced").

Search: both files load lazily into memory on the server (a few ms, ~3 MB of text) and stay
there. Radius search uses a latitude-sorted index (binary search to the band, longitude box,
then haversine). Typical queries take 1–5 ms; no database query and no external request.

Limitations shown to the business in the UI:
- Distances are approximate straight-line miles from the ZIP centroid to each place's Census
  internal point — not driving distance.
- Results are "nearby cities and communities"; a place in the radius isn't necessarily inside
  the ZIP code.
- ZCTAs approximate ZIP codes; PO-box-only and some new ZIPs aren't included. For those, the
  search asks Google once (below), or the business can search the city by name.

**Updating:** download the new Gazetteer place file, save it as
`data/us-places-centroids-YYYY.txt`, update `SOURCE`/`OUT` in
`scripts/geo/build-places-index.ts`, run `npx tsx scripts/geo/build-places-index.ts`, point
`us-places.ts` and the `outputFileTracingIncludes` entry in `next.config.js` at the new file, and
run `npm run test:service-areas`. Existing city pages are unaffected — each stores its own name,
slug and coordinates.

## Service Areas map

The `/service-areas` page shows a map of the business's cities, drawn automatically and styled
per template (`src/components/website/service-area-map.tsx`, geometry in
`src/lib/website/area-map.ts`). On by default; **Show a map of your service areas** in the editor
turns it off.

- **No map service.** Pins come from each city's stored Census coordinates; land, coastline,
  bays and lakes come from the Census cartographic boundary file (clipped to the shoreline), and
  state lines from its shared borders. Files are static (`public/geo`, ~1.2 MB total, ~5–50 KB
  per state, 5° border tiles), fetched only for the states in view and cached for a year
  (`?v=` version in the URL). No tiles, API keys or per-view cost.
- **Framing.** A local equirectangular projection (longitude × cos(mid-latitude)) around the
  cities, at least ~30 miles across, padded for labels. Two framings — landscape for wide
  layouts, taller for phones — switch by container query, so server and browser render
  identically. Pins render on the server; the land fades in when its outlines load.
- **Major roads.** Interstates on every map; U.S. highways (and other freeways) on maps up to
  ~320 miles across; state highways only up to ~150 miles, where they're what people navigate
  by. Local and county roads are never drawn. Wider maps load a coarse interstates-only layer
  (5° tiles) and draw it finer. Each road gets at most one number badge ("I-10", "US 98",
  "AL 59"): interstates first, then the longest roads in view, each placed on the road where it's
  farthest from the pins and other badges, up to ~7 per map; business/alternate routes and
  unsigned state numbers (1000+) get no badge. Road and badge styles are per template.
  Files: ~16 MB in the repo, 2° tiles of ~10–150 KB (a typical regional map loads 2–6), cached
  for a year with `ROAD_VERSION` in the URL. Update with the commands at the top of
  `scripts/geo/build-road-tiles.ts`.
- **Interaction.** Pins link to the city pages; hovering a pin (or a city in the directory) lifts
  it and shows a card. Labels are placed right or left of their pin and hidden where they would
  collide. Directory search dims non-matching pins. The pins are mouse/touch shortcuts
  (`tabIndex -1`); keyboard and screen-reader users get the same links in the directory, and the
  figure has a text summary.
- **Accuracy limits.** Outlines are simplified to ~120 m (Alaska ~600 m); Census places are
  shown at their internal point; Google-sourced cities (no coordinates) are listed but not
  pinned. A scale bar shows straight-line miles.
- **Updating outlines:** run the mapshaper commands at the top of
  `scripts/geo/build-state-shapes.ts`, then the script. Change `STATE_SHAPE_VERSION` in that
  script whenever the data changes, so browsers and the CDN fetch the new files.

## Google Maps usage

Only when the local files have no answer, from the admin city search:
- ZIP not in the ZCTA file → one Places Text Search (`postal_code`) for its center, cached in
  memory for a day, used only to run the local radius search; Google coordinates are never stored.
- City name with no Census match → Places Autocomplete (`locality` types). Such cities are saved
  with Google's place id and the name/state only (no coordinates).

Uses the existing server-side `GOOGLE_MAPS_API_KEY`; requests are debounced in the modal, cached,
and rate limited per business (30/min Google, 240/min local). Normal searches make no Google
request at all.

## Copy generation (no AI)

1. `classifyServices` reads each active service (name, description, "includes") for known terms
   and returns the capabilities the business actually sells (real estate photo/video, drone
   photo/video, tours, floor plans, architectural, commercial, construction, land, vacation
   rentals…). Templates declare which capabilities they need, so copy never mentions a service the
   business doesn't offer — per city, after any services hidden for that city.
2. `deterministicCopy.compose` picks one compatible template per section using an FNV-1a hash of
   (business seed, city GEOID, section, library version). Same inputs → same page on every visit
   and deploy; neighboring cities and different businesses read differently.
3. The ids picked at creation are saved on the city. Later renders keep a saved id while it still
   exists and is still true for the current services; otherwise just that section re-picks.
4. Rendered text is checked for unresolved placeholders; a failing template is skipped.
5. Anything the business types (headline, body, local details, SEO fields) always wins.
   "Reset to default content" clears their copy.

Library rules are at the top of `library.ts`: never edit a published template's meaning or reuse
an id; never add claims about experience, licenses/FAA, turnaround, guarantees, offices, local
landmarks, past projects or reviews. `npm run test:service-areas` enforces placeholders,
capability accuracy and a forbidden-claims list across 12 business profiles × 6 cities × 3 seeds.

`CopyProvider` in `generate.ts` is the seam for a different provider later; nothing else would
need to change.

## SEO and indexing safeguards

- Server-rendered pages; FAQ answers are in the HTML even when collapsed.
- Unique titles/descriptions (manual overrides win), self-referencing canonical on the canonical
  host (Business Website domain when connected), `noindex` on every other host (existing rule).
- Open Graph/Twitter via the existing `siteMetadata`.
- JSON-LD: `FAQPage` on `/faq` only (marked up once); `Service` + `BreadcrumbList` on city pages
  with the business referenced by `@id`; the homepage `ProfessionalService` lists enabled cities
  in `areaServed`. No addresses, hours, ratings or per-city businesses are invented.
- Sitemap: `/faq` and `/service-areas` when on; city pages only when enabled **and** indexable.
- Disabled FAQ / Service Areas pages redirect like a disabled About page; a disabled city
  redirects to the index; unknown cities 404.
- Thin-content safeguard (`serviceAreaIndexing`): a city page with something genuinely local
  (the business's own description, ≥80 characters of local details, a city photo, or published
  portfolio work at a property in that city) is always indexable. Template-only pages are
  indexable for the first 12 (by creation date); beyond that they stay on the site for visitors
  but are `noindex` and out of the sitemap until the business adds local content. The editor
  explains this per city.

## Privacy

Project locations never reach the public site except as "this project is in {City}" for projects
whose property city matches one of the business's **enabled** service areas
(`publicPortfolioPlaces`). Street addresses are never used. City photos picked from the media
library are served only while that city page is enabled.

## Known limitations

- The project request form has no separate city field, so city pages link to the standard form
  without pre-filling the location.
- Prices can't differ per city (they would disagree with booking/estimates); a city page can only
  hide a price. Change prices in Services.
- Google-sourced cities (rare) have no coordinates, so they're ordered by state/name in "nearby".
