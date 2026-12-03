# SEO & Visibility (Sites → SEO & Visibility)

Google Business Profile guided setup, review-link tools, and an optional Google Search Console
integration for each business's ShootPortal website. Branch `feat/google`, migration **v146**.

## What exists after this change

| Area | Where |
|---|---|
| Tab | `/admin/sites/seo` (owner admins only) — `src/app/admin/sites/seo/page.tsx` |
| UI | `src/components/admin/sites/seo/*` |
| Search Console backend | `src/lib/google-seo/*` |
| Business Profile logic | `src/lib/google-business-profile/*` |
| APIs | `/api/integrations/google-search-console/{start,callback}`, `/api/seo/{search-console,reports,export,inspect,business-profile}` |
| Worker | `/api/cron/search-console` (Vercel Cron `40 */6 * * *`) |
| Homepage verification tag | `src/app/page.tsx` → `Metadata.verification.google` (only this business's validated tokens, only on its canonical host) |
| Tests | `npm run test:google-seo` (offline; Google responses are mocked) |

### Audit of what already existed

| Requirement | Status before | What this branch did |
|---|---|---|
| Google OAuth / credential encryption | Implemented (Calendar: signed state, AES-GCM `purpose-cipher`, token refresh) | Reused `purpose-cipher` + patterns; **separate** grant, table and OAuth client so Calendar is never affected |
| Search Console | Partial — platform-only service-account client for shootportal.app marketing analytics (`src/lib/analytics/search-console.ts`) | Left untouched; added per-tenant OAuth integration |
| Website sitemap / robots / canonical / noindex rules | Implemented (`src/lib/website/metadata-routes.ts`, `siteMetadata`) | Reused as the page inventory and canonical-origin rule |
| Service Area pages + local portfolio enrichment | Implemented (`local-pages.ts`, `serviceAreaIndexing`) | Reused for city reports and local recommendations |
| Custom domains | Implemented (`website_domain`, portal `custom_domain`) | Reused; domain changes pause data and ask for review |
| Background jobs | Vercel Cron routes with `CRON_SECRET` | Added one centralized, bounded worker |
| IndexNow | Added by #64 (`src/lib/website/discovery/*`, migration v147, `/api/cron/search-discovery`) | The Discovery section shows its live status; "Request indexing for all pages" re-queues every page for it |
| Google Business Profile | Missing | Guided wizard, checklist, links, review QR |
| Reviews / testimonials | Website testimonials exist (owner-pasted) | Untouched |

## Security model

- Business id always comes from the server tenant context; every row access uses `createTenantServiceClient` (stamps/filters `business_id`). All new tables: RLS on, no policies, service role only.
- OAuth: authorization code + **PKCE (S256)**; `state` is AES-GCM **sealed** (holds the verifier), expires in 10 minutes and is **single use** (nonce stored in `search_console_connections.pending_oauth_nonce`, cleared on callback). Callback accepted only on the platform host.
- Scopes: `webmasters`, `siteverification.verify_only`, `openid`, `email`. No Calendar/Drive/Gmail/Business Profile scopes. `include_granted_scopes=false`.
- Tokens are encrypted (purpose `sp-gsc-token`), never sent to the browser, redacted from logs/errors. A refresh response without a refresh token keeps the stored one. Refresh is serialized with a 30-second DB lease. `invalid_grant` → "Reconnect required", no retries.
- Property scoping: only properties that cover the business's exact canonical origin are listed. URL-prefix must equal `https://host/`. Domain properties are filtered with `page includingRegex ^https://host(/|$)`. Any Domain property covering the ShootPortal platform domain is refused.
- Automatic verification only for the business's own custom domain or its own `{slug}.shootportal.app` host (a URL-prefix property for that exact host covers only that business). Never the apex/www, another slug, nested subdomains or `/b/{slug}` paths. Tokens are validated to `[A-Za-z0-9_-]{10,128}` and rendered by Next's metadata API (no raw HTML).
- URL inspection only accepts current public pages from the inventory on the connected origin. Sitemap / homepage pre-flight fetches: https only, no IPs/internal names, DNS checked for private ranges, no redirects, timeouts, size caps.
- CSV: every cell quoted, formula-leading characters neutralized.

## Requesting indexing

- **Per page** (Indexing tab → Request indexing): a dialog opens the page's URL Inspection in Search Console (copies the address), the owner clicks Request indexing there, then confirms in ShootPortal. Stored in `google_business_profiles.dashboard_prefs.indexingRequests` (URL → date, pruned to current pages); the page's next inspection moves to ~3 days out.
- **All pages** (`POST /api/seo/indexing-request {action:"all"}`, once per 24 h): resubmits the sitemap to Search Console (forced) and marks every tracked URL pending for IndexNow (next 10-minute worker run). Recorded as `dashboard_prefs.allRequestedAt`. Neither forces indexing; the UI says so.

## Data, caching, quotas, retention

- `search_console_reports`: cached Search Analytics responses per (property, report, range). Google computes each range's aggregates (exact CTR/position). Daily sync warms the 28-day reports (~9 requests/business/day); other ranges fetch on first view, deduplicated in-process + in DB, cached until the next day (older ranges 7 days). Pruned after **35 days**.
- `search_console_inspections`: one row per current public page; doubles as the queue (`next_due_at`, `priority`). New pages first (home 100, cities 90), sitemap `lastModified` changes re-queue (≥3-day cooldown); afterwards indexed 21 days, issues 7, not-yet-indexed 5, errors back off.
- `google_api_quota_usage` + `google_api_quota_take()` atomic daily budgets (Pacific day). Defaults (env-overridable): 300 inspections/property/day (50 reserved for manual checks), 20,000 inspections/day platform, 25 per business per run, 400 per run; 300 analytics requests/property/day, 200,000/day platform. Google's documented limits are 2,000 inspections/site/day and 1,200 analytics QPM/site.
- Manual "Refresh data": once per 15 minutes. "Check index status": reuses a result younger than 60 minutes.
- Disconnect deletes cached reports + inspections and tokens, revokes the grant (dedicated client only), keeps Business Profile info, website settings and the published verification tag (the business keeps its Google ownership). Search Console properties are never deleted.

## Founder setup — step by step

### 1. Apply the database migration
Supabase → SQL Editor → paste `supabase/migration-v146-google-seo-visibility.sql` → Run. (Re-runnable. Until then the tab shows a "needs a database update" notice and nothing else is affected.)

### 2. Google Cloud project
Use the **same Google Cloud project as Google Calendar** (one consent screen, one verification), but create a **new OAuth client** for Search Console. Reusing the Calendar client would let "Disconnect Search Console" revoke Calendar too, because Google revokes grants per client.

1. Open https://console.cloud.google.com/ and select the project used for `GOOGLE_CALENDAR_CLIENT_ID`.
2. Enable APIs (APIs & Services → Library):
   - Google Search Console API — https://console.cloud.google.com/apis/library/searchconsole.googleapis.com
   - Site Verification API — https://console.cloud.google.com/apis/library/siteverification.googleapis.com
   (Business Profile APIs are **not** needed.)
3. Google Auth Platform → **Branding**: app name `ShootPortal`, support email, logo, home page `https://www.shootportal.app`, privacy policy `https://www.shootportal.app/privacy`, terms `https://www.shootportal.app/terms`, authorized domain `shootportal.app`, developer contact email.
4. Google Auth Platform → **Audience**: External. While testing, add your own Google account(s) as **Test users** (max 100).
5. Google Auth Platform → **Data access** → Add scopes:
   - `https://www.googleapis.com/auth/webmasters`
   - `https://www.googleapis.com/auth/siteverification.verify_only`
   - `openid`, `.../auth/userinfo.email`
6. Google Auth Platform → **Clients** → Create client → *Web application*, name `ShootPortal Search Console`.
   - Authorized redirect URIs (exact):
     - `https://shootportal.app/api/integrations/google-search-console/callback`
     - (local testing, optional) `http://localhost:3000/api/integrations/google-search-console/callback`
   - Copy the Client ID and Client secret.

### 3. Environment variables (server-only — never `NEXT_PUBLIC_`)

| Name | Value | Where |
|---|---|---|
| `GOOGLE_SEARCH_CONSOLE_CLIENT_ID` | from step 2.6 | Vercel Production + Preview, `.env.local` |
| `GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET` | from step 2.6 | Vercel Production + Preview, `.env.local` |
| `GOOGLE_SEARCH_CONSOLE_ENABLED` | `1` — once the live test with your own business works | Vercel Production |
| `GOOGLE_SEARCH_CONSOLE_REDIRECT_URI` | local only: `http://localhost:3000/api/integrations/google-search-console/callback` | `.env.local` only |
| `GSC_*` budgets | optional overrides (see `src/lib/google-seo/config.ts`) | Vercel |

Reused, already set: `PLATFORM_SESSION_SECRET` (encryption + state), `CRON_SECRET` (cron), `PLATFORM_ROOT_DOMAIN`. Vercel: Project → Settings → Environment Variables → Add → redeploy.
Without the client vars the Connect button is hidden ("not available yet"); in production it also stays hidden until `GOOGLE_SEARCH_CONSOLE_ENABLED=1`.

### 4. Google app verification
Confirmed in the console (2026-12-03): `webmasters`, `siteverification.verify_only`, `openid` and `userinfo.email` are all listed as **non-sensitive** scopes. Search Console therefore adds no sensitive-scope review, demo-video or security-assessment requirement on top of what the project already has for Calendar (`calendar.events` is the project's only sensitive scope). Keep the Branding page (privacy policy, terms, authorized domain) accurate, since Google can still re-check brand details after scope changes. If the app is ever in **Testing** mode, refresh tokens expire after 7 days and only listed test users can connect.

### 5. Privacy policy (draft — review before publishing)
Add a subsection to section 3 of `/privacy`:
> **Optional Google Search Console connection.** A Tenant owner may connect a Google account to Search Console from Sites → SEO & Visibility. With the owner's permission, ShootPortal reads Search Console performance reports and URL Inspection results for that Tenant's own website, adds the website as a Search Console property, submits its sitemap, and verifies ownership of that website using Google's Site Verification service. This data is shown only to that Tenant, is not shared with other Tenants or third parties, is not used for advertising, and is not used to train AI models. Access tokens are stored encrypted; cached reports are kept for up to 35 days. Disconnecting deletes the cached data and ShootPortal's access; owners can also revoke access in their Google Account. ShootPortal's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.
Update the "Last updated" date and `LEGAL_LAST_UPDATED` in `src/app/sitemap.ts`.

### 6. Scheduling
`vercel.json` adds `/api/cron/search-console` every 6 hours (`40 */6 * * *`), authorized by `CRON_SECRET`. Each run is bounded (≤60 businesses, ≤400 inspections, ~4 minutes). No paid scheduler.

### 7. Rollout checklist
- [x] Development implementation (this branch)
- [x] Offline tests, typecheck, lint, production build
- [ ] Migration v146 applied
- [ ] APIs enabled, OAuth client created, env vars set (Preview first)
- [ ] Live test with your own business as a test user: connect → automatic verification → sitemap → first data (allow 2–3 days for data)
- [ ] Scope changes saved on Data Access (no new review needed: all Search Console scopes are non-sensitive)
- [ ] `GOOGLE_SEARCH_CONSOLE_ENABLED=1` in Production → redeploy from latest `main`

## Costs
No runtime AI, paid SEO/keyword APIs, paid QR services (open-source `qrcode`, already a dependency), or new subscriptions. Google Search Console + Site Verification APIs are free within quotas. Incremental Supabase: a few small tables (cached reports pruned at 35 days). Incremental Vercel: one cron every 6 hours plus on-demand API calls.

## Limitations
- Live Google behavior is **unverified** until credentials exist: everything Google-facing was tested with mocked responses only.
- Google has no API for per-page indexing requests on regular pages (its Indexing API is limited to job-posting and livestream pages), so per-page requests happen in Search Console; ShootPortal records the owner's confirmation ("Requested {date}") and re-checks the page with Google ~3 days later. The mark clears once Google reports the page indexed, or after 60 days.
- ShootPortal can't read the live Business Profile (no Business Profile API) — those checklist items are owner-confirmed.
- Suggested Google categories can't be checked against an official list; the UI says to confirm them in Google's picker.
- Search Console data lags 2–3 days, history is ~16 months, rare queries are hidden, query lists are capped at Google's top 1,000.
- Domain-property reports are page-filtered (Google aggregates by page), so totals can differ slightly from Search Console's property view.
- Custom-domain switch: data from the old property is paused (not mixed); the owner re-runs setup for the new address.

## Layout (redesign, Dec 2026)
Four tabs plus a settings gear. Old `?tab=` links still resolve: `profile` → Google Business, `indexing` → Pages, `setup` → Overview with Visibility settings open.

| Tab | What it holds |
|---|---|
| **Overview** | Dismissible "Get your business discovered" guide (`dismissed["onboarding:v1"]`), headline numbers (impressions, clicks, Google Business interactions when connected, pages confirmed indexed / checked), visibility chart or an honest empty state, top 3 recommendations (all grouped in a drawer: Needs attention / Recommended / Growth), compact Website health |
| **Website Performance** | Search Console report (renamed sections: "What customers are searching for", "How customers search"); CSV exports kept |
| **Google Business** | Connect-first experience; manual guide, checklist and wizard behind "Manual setup guide"; connected sections Overview · Profile (incl. checklist) · Reviews (incl. Collect more reviews) · Photos & Posts · Performance |
| **Pages** | Unified inventory (published pages are the source of truth, merged with Google's page report; old addresses optional). Plain statuses: Indexed on Google / Awaiting Google / Not checked yet / Needs attention / Status unavailable (`simpleGoogleStatus`). Row → details drawer with performance, local content, page suggestions and Technical details (exact Google status, crawl dates, canonicals, Check index status, Open in Search Console, Request indexing guidance) |
| **⚙ Visibility settings** | Connected accounts, Website health checks, Advanced (canonical, sitemap, robots, resubmit sitemap + IndexNow), Setup guide, Privacy & Google data |

The Google-facing business name comes from `customerBusinessName()`: tenant settings first, then `businesses.name`, never the platform brand.
