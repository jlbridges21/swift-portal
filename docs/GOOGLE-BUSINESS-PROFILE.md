# Google Business Profile — connected management

Sites → SEO & Visibility → **Business Profile**. Business owners connect the Google account that manages their Business Profile, pick **one** profile, and then manage it from ShootPortal. They can compare and sync business info, reply to reviews, publish portfolio photos and posts, and see Search and Maps performance. Every change to Google needs a specific approval from the owner.

Until Google approves ShootPortal's API access and the feature flag is on, customers see the existing manual experience: the guided setup wizard, the owner-ticked checklist and the review link + QR tools. The Connect button does not appear.

Branch `feat/google-business-profile` · migration **v148** · tests `npm run test:google-business-profile`.

---

## 0. Order of operations (read first)

| # | Step | Who | Blocks |
|---|---|---|---|
| 1 | Apply migration v148 in Supabase (§G1) | Founder | Nothing visible to customers |
| 2 | Merge + deploy (feature stays hidden) | Founder / Claude | — |
| 3 | Apply for Business Profile API access with the **existing** Google Cloud project's number (§B) | Founder | Steps 5–9 |
| 4 | Enable the six APIs (§C). Create the new OAuth client and add the scope (§D, §E) | Founder | — |
| 5 | Wait for approval. Confirm the quota shows 300 QPM, not 0 (§B5) | Google | Real data |
| 6 | Set env vars, with your own business id in `GOOGLE_BUSINESS_PROFILE_BETA_BUSINESS_IDS` (§F). Redeploy from latest `main` | Founder | — |
| 7 | Live test with your own verified profile (§G4) | Founder | — |
| 8 | If Google asks for verification of `business.manage`, record the demo video (§31) and submit | Founder | Public launch |
| 9 | Set `GOOGLE_BUSINESS_PROFILE_ENABLED=1` → redeploy latest `main` | Founder | — |

A functional demo video can't be recorded before step 5, because unapproved projects get 0 quota and every call fails. Don't record mocked data.

---

## A. Google Cloud project

- **Use the existing project** that already holds the Google Calendar and Search Console OAuth clients, so there is one consent screen, one brand and one verification record. Don't create a new project.
- **Create a new OAuth client** for Business Profile, `ShootPortal Business Profile`, in that same project. Google revokes access per client, so a separate client means "Disconnect Business Profile" can't break Calendar or Search Console. The code deliberately has no fallback to another integration's client.
- **Finding the project number:** in https://console.cloud.google.com/ use the project picker to select the project, then open **Dashboard** (or ☰ → Cloud overview). The **Project info** card shows the *Project number* (digits only). That number, not the project ID, goes on the API access form.
- **Finding the right existing client:** Google Auth Platform → **Clients**. The Calendar client's ID equals Vercel's `GOOGLE_CALENDAR_CLIENT_ID`, and the Search Console client's ID equals `GOOGLE_SEARCH_CONSOLE_CLIENT_ID`. Leave both unchanged.

## B. Apply for Business Profile API access

Source: https://developers.google.com/my-business/content/prereqs (checked 2026-12-03).

1. **Eligibility:**
   - You must be an owner or manager of a Business Profile that has been **verified and active for 60+ days**.
   - That profile must list a **website that represents the business**.
   - Use your own media business's profile. A client's profile is allowed but not recommended.
2. Make sure the Google account you'll use is an owner or manager on that profile at https://business.google.com/.
3. Open the form at **https://support.google.com/business/contact/api_default** and choose **"Application for Basic API Access"**.
4. Fill in:
   - The **Google Cloud project number** (§A).
   - The email of the profile owner or manager.
   - The use-case text below.
5. **Checking whether you're approved:**
   - Go to APIs & Services → **Enabled APIs & services** → *My Business Business Information API* → **Quotas & system limits**.
   - **0** requests per minute means not approved yet.
   - **300** requests per minute means approved.
   - Approval usually comes by email.
6. **Before approval**, every call fails with a quota error. ShootPortal labels this "Google hasn't approved ShootPortal's Business Profile access yet" and changes nothing.

### Copy-paste: use-case description for the access request

> ShootPortal (https://www.shootportal.app) is a multi-tenant business management and website platform for photographers, drone pilots, videographers and real estate media professionals. Each business uses ShootPortal to run bookings, projects, client delivery, invoicing and its business website.
>
> We are requesting Basic API access so that business owners can manage **their own** Google Business Profile from inside ShootPortal through an interactive interface. Each owner signs in with their own Google account through OAuth (scope `https://www.googleapis.com/auth/business.manage`) and explicitly chooses the single profile they manage. ShootPortal never selects a profile automatically, never creates locations and never provides API access to anyone else.
>
> Implemented features:
> 1. **Profile information**: read the selected location's name, description, categories, phone, website, hours, service areas, services and verification status. Compare them with the business's ShootPortal settings and flag differences.
> 2. **Owner-approved edits**: the owner reviews the exact before and after values and confirms before anything is sent. Only the approved fields are sent, using an updateMask. Approvals are logged. Stale approvals are rejected if Google's value changed. Google's own changes are never reverted and nothing is written automatically.
> 3. **Reviews**: list the location's reviews and let the owner write, edit or remove a reply, with explicit confirmation each time. There are no automated replies, no review gating and no incentives.
> 4. **Photos**: upload photos the owner selects from their own public portfolio, after confirmation. Customer photos are shown read-only with attribution.
> 5. **Posts**: create or delete standard posts the owner writes and approves. There is no scheduled or automatic posting.
> 6. **Booking link**: add or remove an Appointment place-action link to the business's own booking page, after confirmation.
> 7. **Performance**: show Business Profile Performance API metrics (Search/Maps impressions, website clicks, call clicks, direction requests, bookings, monthly search keywords) to the owner only.
>
> Data handling: tokens are encrypted at rest. Google content is cached for display for at most 30 days and deleted on disconnect. It is not shared with other businesses, not sold, not used for advertising and not used to train AI. Reviews are not republished on websites. Usage stays well within quotas: requests are budgeted per business and platform-wide, and writes are limited to 6 per minute per location. Privacy policy: https://www.shootportal.app/privacy

## C. APIs to enable

All of these are in the same project, under APIs & Services → Library. Search for each one → **Enable**. To confirm, open APIs & Services → **Enabled APIs & services**; each one should be listed. All are free within their quotas.

| API (console name) | Service | Link | Why | Needs approval for quota | Required |
|---|---|---|---|---|---|
| My Business Account Management API | `mybusinessaccountmanagement.googleapis.com` | https://console.cloud.google.com/apis/library/mybusinessaccountmanagement.googleapis.com | List the accounts the owner can access (profile picker) | Yes | Yes |
| My Business Business Information API | `mybusinessbusinessinformation.googleapis.com` | https://console.cloud.google.com/apis/library/mybusinessbusinessinformation.googleapis.com | Locations, profile read/edit, categories | Yes | Yes |
| Google My Business API (v4) | `mybusiness.googleapis.com` | https://console.cloud.google.com/apis/library/mybusiness.googleapis.com | Reviews + replies, photos, posts | Yes | Yes |
| Business Profile Performance API | `businessprofileperformance.googleapis.com` | https://console.cloud.google.com/apis/library/businessprofileperformance.googleapis.com | Performance + search keywords | Yes | Yes |
| My Business Verifications API | `mybusinessverifications.googleapis.com` | https://console.cloud.google.com/apis/library/mybusinessverifications.googleapis.com | Read verification state (read-only) | Yes | Yes |
| My Business Place Actions API | `mybusinessplaceactions.googleapis.com` | https://console.cloud.google.com/apis/library/mybusinessplaceactions.googleapis.com | Booking ("Book") link | Yes | Optional. Without it only the booking-link card fails |
| Places API (New) | `places.googleapis.com` | https://console.cloud.google.com/apis/library/places-backend.googleapis.com | Look up the Place ID of a **new** service-area city (Google requires one) | No | **Optional.** See the cost note |

**Not used, so don't enable them:** My Business Notifications (it needs a Pub/Sub topic), Lodging, and Q&A (discontinued 2025-11-03).

**Places API cost note:**
- ShootPortal calls only *Text Search Essentials (IDs Only)*. Google lists that SKU as unlimited at no charge, but **any** Places API use requires a billing account on the project.
- If you don't want a billing account, skip it. Owners can still keep or remove their Google service areas, and they add new cities on Google directly.
- If you enable it, create an **API key** under APIs & Services → Credentials, and set **API restrictions** to *Places API (New)* only.

## D. OAuth consent screen (Google Auth Platform)

Reuse the existing consent screen. Nothing new is needed except the scope.

1. **Branding:** keep the current values.
   - App name `ShootPortal`, support email, logo.
   - Home page `https://www.shootportal.app`.
   - Privacy policy `https://www.shootportal.app/privacy`.
   - Terms of service `https://www.shootportal.app/terms`.
   - Authorized domain `shootportal.app`.
   - Developer contact email.
2. **Audience:** External / In production (as for Calendar). While testing you can add your own Google account under **Test users**.
3. **Data Access** → *Add or remove scopes* → filter for `business.manage` → tick **`https://www.googleapis.com/auth/business.manage`** → Update → **Save**.
   - `openid` and `.../auth/userinfo.email` are already present from Search Console.
   - **No other scope is needed.** The legacy `plus.business.manage` is deprecated, so don't add it.
4. **Classification:**
   - Google's public scope list does **not** mark `business.manage` as sensitive. After you save, the Data Access page shows which table it landed in.
   - **If it's listed as non-sensitive**, no new verification is required.
   - **If the console asks for verification**, go to **Verification Center** → *Prepare for verification* → paste the justification from §30 and the demo video link from §31.
   - Developers have reported (Jul–Oct 2026, unresolved by Google) that `business.manage` shows as non-sensitive yet external, non-test users get `403 access_denied`. After step 7, test with a second Google account that is **not** a test user. If it's blocked, contact Google through the Verification Center / support form before enabling for customers.
5. **Calendar and Search Console scopes are unaffected.**
   - `calendar.events` stays verified. Adding a non-sensitive scope doesn't re-open that review.
   - If Google does ask for a full re-review, it covers **all** sensitive scopes, so add the optional Calendar scenes in §31.

## E. OAuth client + redirect URIs

Google Auth Platform → **Clients** → **Create client** → type *Web application*, name **`ShootPortal Business Profile`**.

**Authorized redirect URIs** (copy them exactly):
- `https://shootportal.app/api/integrations/google-business-profile/callback`
- Local, optional: `http://localhost:3000/api/integrations/google-business-profile/callback`

**Authorized JavaScript origins:** none needed, because the flow is server-side.

There's one central callback for every tenant. Customer custom domains are never registered. After Google returns, ShootPortal sends the browser back only to that business's own portal origin. This is the same pattern as Search Console, which is live.

Copy the **Client ID** and **Client secret**.

## F. Environment variables (all server-only — never `NEXT_PUBLIC_`)

| Name | Purpose | Value / where from | Environments |
|---|---|---|---|
| `GOOGLE_BUSINESS_PROFILE_CLIENT_ID` | OAuth client | §E | Production, Preview, `.env.local` |
| `GOOGLE_BUSINESS_PROFILE_CLIENT_SECRET` | OAuth client secret | §E | Production, Preview, `.env.local` |
| `GOOGLE_BUSINESS_PROFILE_BETA_BUSINESS_IDS` | Turn the feature on in production for specific businesses only (testing + demo video). Comma-separated `businesses.id` UUIDs | Supabase → Table editor → `businesses` → your row's `id` | Production |
| `GOOGLE_BUSINESS_PROFILE_ENABLED` | Global switch: `1` = every owner sees Connect | Set after §0 step 8 | Production |
| `GOOGLE_BUSINESS_PROFILE_REDIRECT_URI` | Local dev override | `http://localhost:3000/api/integrations/google-business-profile/callback` | `.env.local` only |
| `GOOGLE_PLACES_API_KEY` | Optional new-service-area lookup (§C) | API key restricted to Places API (New) | Production (optional) |
| `GBP_*` | Optional budget overrides (`GBP_READS_PER_BUSINESS_PER_DAY`, `GBP_WRITES_PER_LOCATION_PER_MINUTE`, …) | Defaults in `src/lib/google-business-profile/config.ts` | Optional |

**Reused, already set: keep them unchanged.**
- `PLATFORM_SESSION_SECRET` derives the token-encryption and OAuth-state keys. Changing it makes every stored Google token unreadable, and owners would have to reconnect.
- `CRON_SECRET` and `PLATFORM_ROOT_DOMAIN` stay as they are.
- Don't touch the Calendar or Search Console client variables.

**How to set them:** Vercel → Project → Settings → Environment Variables → Add, then redeploy the **latest `main`**.

## G. Database, scheduling, deployment, testing

1. **Migration:** Supabase → SQL Editor → paste `supabase/migration-v148-google-business-profile-api.sql` → Run.
   - It's additive, re-runnable and requires v146.
   - It creates `gbp_connections`, `gbp_cache` (a CHECK caps rows at 30 days), `gbp_change_log` and `gbp_media_publications`.
   - Row-level security is on with no policies, so the tables are service-role only.
2. **Scheduling:** `vercel.json` adds `/api/cron/google-business-profile` daily at 13:50 UTC.
   - It's authorized with `CRON_SECRET` and uses no paid scheduler.
   - Each run deletes expired Google content and does a bounded, read-only profile refresh (≤40 businesses, ≤4 reads each).
   - After merging, check `vercel crons ls` points at the newest deployment (see the back-to-back-merge note in project memory).
3. **Feature flags:**
   - In production nothing appears until the `CLIENT_ID`/`SECRET` **and** (`BETA_BUSINESS_IDS` contains the business **or** `ENABLED=1`).
   - Development shows Connect whenever the client vars exist.
4. **Live test** (your own business id in `BETA_BUSINESS_IDS`):
   1. Open your portal → Sites → SEO & Visibility → Business Profile → **Connect Google Business Profile**.
   2. Choose your Google account and allow.
   3. Pick your profile → **Connect profile**.
   4. Check that Overview loads real data and the checklist shows "from Google".
   5. In Business info, change something harmless, such as adding hours for one day, then approve. The change should show "Google reviewing" or "Published".
   6. Reply to a genuine review only if you meant to reply anyway.
   7. Photos: publish one portfolio photo.
   8. Performance: check that numbers load. New profiles may show zeros.
   9. Disconnect, and confirm Calendar and Search Console still work.
5. **Enable for customers:** set `GOOGLE_BUSINESS_PROFILE_ENABLED=1` and redeploy the latest `main`.

---

## 30. OAuth scope justification (copy-ready)

**Scope:** `https://www.googleapis.com/auth/business.manage`
**Classification:** Google's scope list doesn't mark it sensitive. Confirm on Data Access (§D4). This text works either way.

> **Why ShootPortal needs this scope.** ShootPortal lets a business owner manage their own Google Business Profile inside ShootPortal, the platform they already use for bookings, projects and their website. The Business Profile APIs accept only `business.manage`. There is no narrower read-only scope, and the features below need both reading and owner-approved writing.
>
> **Features that use it:**
> 1. Connect an existing listing: list the accounts and locations the user manages so they can choose one.
> 2. Read business information (name, description, categories, phone, website, hours, service areas, services, verification status). This lets ShootPortal check setup completeness and compare it with the business's ShootPortal details.
> 3. Publish profile changes that the owner specifically approves.
> 4. Read reviews and publish, edit or delete replies the owner writes and approves.
> 5. Upload photos the owner selects from their own public portfolio.
> 6. Create or delete posts the owner writes and approves.
> 7. Add or remove a booking link the owner approves.
> 8. Read Business Profile Performance metrics and search keywords.
>
> **Data read:** account and location identifiers and names; the selected location's profile fields; reviews (reviewer display name and photo as Google provides them, rating, text, dates, reply); business and customer photos (shown read-only); posts; performance metrics.
> **Data modified (only after explicit approval):** the profile fields the owner chooses; review replies; business photos; posts; place-action booking links. Nothing is modified automatically or in the background.
>
> **How the user authorizes:** only the business owner can start the connection. It uses Google's standard consent screen (authorization code + PKCE, separate OAuth client, offline access), after which the owner picks one profile.
> **How writes are approved:** every write shows the exact values and the target profile. The owner ticks "I approve ShootPortal sending these changes to my Google Business Profile ‘<name>’" and clicks Publish. Each approval is single-use and logged, and it is rejected if Google's data changed since review.
> **Revocation:** Disconnect in ShootPortal revokes the token with Google and deletes cached Google data. Users can also revoke at myaccount.google.com/permissions.
> **Protection and retention:** tokens are AES-256-GCM encrypted at rest and never sent to the browser. Google content is cached only for display, for at most 30 days (enforced in the database), and deleted on disconnect. Access is limited to that business's owner. Data isn't shared, sold, used for ads or used to train AI. Use complies with the Google API Services User Data Policy, including Limited Use.

Existing scopes: `calendar.events` was already approved, and Search Console's `webmasters`, `siteverification.verify_only`, `openid` and `email` are non-sensitive. They need new justifications only if Google re-opens a full review.

## 31. OAuth verification demo video

Google's requirements (https://support.google.com/cloud/answer/13464321):
- Show the full OAuth flow.
- Use the same app name and branding.
- Show the full consent screen, **in English**, with the exact scopes requested.
- Show how each scope is used in the app.

**Record only after API approval**, using **real** data from your own verified profile.

**Setup:**
- **Tool:** macOS screen recording (⌘⇧5 → Record Selected Portion) or QuickTime. Use 1920×1080 if possible, with the browser at 100% zoom.
- **Narration:** recommended. A short voice-over or on-screen captions both work.
- **Length:** about 3–6 minutes. Google sets no hard limit; keep it focused.
- **Editing:** trimming dead time is fine. Don't cut out the consent screen or splice steps together.
- **Browser:** Chrome, signed out of other Google accounts. Language set to English (Settings → Languages) or add `&hl=en`.
- **Revoke first:** at https://myaccount.google.com/permissions remove "ShootPortal" so the full consent screen appears.
- **Hide:** client names, emails, phone numbers and addresses in other tabs; the Vercel/Supabase dashboards; `.env` files; the Client secret. Use only the Business Profile area and your own business.
- **Account:** your own ShootPortal business (the one in `BETA_BUSINESS_IDS`) and the Google account that manages your verified profile.

**Scenes** (✱ = required by Google, ○ = recommended):

1. ○ **Intro.** Open `https://www.shootportal.app`.
   > "This is ShootPortal, a business management and website platform for photographers, drone pilots, videographers and real estate media businesses. Business owners sign in to their own workspace."
2. ✱ **Navigate.** Sign in to your portal → **Sites** → **SEO & Visibility** → **Business Profile**. Show the disconnected card.
   > "Here a business owner can connect their existing Google Business Profile to manage it from ShootPortal."
3. ✱ **OAuth.** Click **Connect Google Business Profile** → choose the account → show the **whole consent screen**: app name ShootPortal, the Business Profile permission, and email. Click **Allow**. Pause on the URL bar so `client_id` and the scope are visible.
   > "ShootPortal requests only the Google Business Profile management permission, plus the account email."
4. ✱ **Select profile.** Back in ShootPortal the profiles list appears. Click your profile → the confirm dialog → **Connect profile**.
   > "The owner chooses exactly one profile. ShootPortal never picks one automatically and works only with the selected profile."
5. ✱ **Read info.** Show the **Overview** checklist with "from Google" labels, then **Business info** with ShootPortal and Google values side by side.
   > "ShootPortal reads the profile's information to show what's already set up and where it differs from the business's ShootPortal details."
6. ✱ **Approved edit.** In Business info, pick a genuine improvement, for example **Business hours → Edit**, or the website if it's out of date. Click **Review changes**, show the approval box, tick the approval, click **Publish to Google** and show the result ("Published" or "Google reviewing"). Optionally open the profile on Google to show it.
   > "Nothing is changed silently. The owner sees exactly what will change and on which profile, and must approve it."
7. ✱ **Reviews.** Open **Reviews** and show the real reviews. Click **Reply** on a genuine review you want to answer, edit the text, Continue, tick the approval, and Publish. If you'd rather not post, stop at the approval box and Cancel.
   > "ShootPortal reads reviews and publishes only replies the owner writes and approves. Nothing is automatic."
8. ✱ **Photos.** Open **Photos & Posts** → **Add Photos From Portfolio** → select one photo from a published project → **Review** → tick → **Publish 1 to Google** → show the progress.
   > "Only photos the business already published in its public portfolio can be selected. Private client media is never offered."
9. ✱ **Posts.** Click **Create post** → Recent project → show the preview → Continue → show the approval. Publish only if it's a genuine, relevant update.
10. ✱ **Performance.** Open **Performance** and show the metric cards, the chart and the keywords.
    > "These are Business Profile Performance API metrics for the listing. They are separate from Search Console's website data."
11. ✱ **Disconnect + privacy.** **Manage → Disconnect** → show the dialog (Cancel is fine), then open `https://www.shootportal.app/privacy#google`.
    > "Owners can disconnect at any time, which revokes access and deletes cached Google data within ShootPortal. Our privacy policy describes this."
12. ○ **Calendar** (only if Google re-reviews all scopes). Settings → Calendar → connect Google Calendar → consent (`calendar.events`) → show a shoot syncing to the calendar.

**Upload and submit:**
- Upload to YouTube as **Unlisted**, not Private, so reviewers can open it without an invitation.
- Test the link in a signed-out window.
- Paste it in Verification Center → *Demo video* together with the §30 text.

## 32. Privacy policy

- `/privacy` §3 now covers the optional **Search Console** and **Business Profile** connections: what's read, what changes only on approval, 30-day retention, disconnect, no public review republication, and Limited Use.
- §9 lists the retention periods. "Last updated" was changed to December 3, 2026.
- **URL for Google Cloud Console:** `https://www.shootportal.app/privacy`.

---

## Policy decisions

- **Google reviews on customer websites — not republished.**
  - Google's Business Profile API policies allow caching API content for display "for no more than 30 calendar days" and say it can't be manipulated or aggregated.
  - Nothing in the policies or terms grants rights to republish reviews on third-party websites.
  - Instead, Client Testimonials can show an attributed **"Read our reviews on Google"** link. It's styled for all six themes and never copies review text.
  - Manual testimonials are unchanged.
  - No self-serving AggregateRating markup was added.
- **Notifications API — not used.** It needs a Cloud Pub/Sub topic and push endpoint. Pub/Sub requires billing, and Google's free tier for it wasn't verified. ShootPortal uses on-open refresh plus a daily read-only refresh instead.
- **Verification — read-only.** ShootPortal shows Google's verification state and links to Google. It doesn't start verification. Policy requires verification to be owner-initiated, and methods such as video happen on Google.
- **Location creation — not built.** ShootPortal never creates locations; the manual guided setup remains.
- **Attributes, special hours, prices and logo/cover editing beyond upload — not built.** Special hours are preserved; prices aren't sent. These can be added later.

## Infrastructure + cost

- **New dependencies:** none.
- **Runtime AI:** none. Templates are deterministic.
- **Google APIs:** $0. The Business Profile APIs are free within quota.
- **Places API:** optional. Its IDs-only SKU is no-charge but requires a billing account.
- **Supabase:**
  - 4 small tables.
  - The cache is capped at 30 days and pruned daily.
  - About one row per business per cached section.
  - The change log grows only with owner approvals.
- **Vercel:**
  - 1 daily cron (≤4 Google reads per connected business).
  - On-demand API routes.
  - Photo uploads proxy up to 10 optimized ~1600 px images per batch through a function. Each image is ≤5 MB and runs as a short function invocation.
- **No new paid services.** No mandatory external cost was introduced.

## Testing status

- `npm run test:google-business-profile`: 33 offline checks covering OAuth/state/PKCE, the feature gate, id manipulation, updateMask, upload flow, error states, retries, sync and stale-digest logic, the checklist, recommendations, templates, performance math, the reviews link and the cross-site guard. **Google responses are mocked.**
- These existing suites still pass: `test:google-seo` (40), `test:seo-discovery` (11), and `scripts/verify-business-website.ts` (16).
- `tsc`, `eslint --max-warnings 0` and `next build` all pass.
- Visual QA used a temporary dev-only harness with mock data, now deleted. It covered connected (desktop and mobile), the picker, disconnected, approval, categories, reviews and the reply editor, photo picker with partial failure and retry, post composer, performance, and all six testimonial themes.
- **Not verified:**
  - Any live Google call.
  - Live OAuth.
  - Database behavior with v148 applied.
  - Tenant isolation is enforced by the existing `createTenantServiceClient` (business_id filter), but it was not exercised against a live database here.
