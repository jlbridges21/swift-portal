# shootportal.app marketing site audit and hand-off brief

**Date:** 3 December 2026
**Audited version:** branch `feat/marketing-revamp`, [PR #73](https://github.com/jlbridges21/swift-portal/pull/73), not merged yet. Production still serves `main`, which lacks everything PR #73 adds (3 new pages, Win/Run/Earn homepage, 4 music videos, copy fixes). Build on the PR branch.
**Scope:** every marketing page (27 routes), every headline and section, every image (164), every video (36), 25 blog posts, 7 resources, 3 free tools, technical SEO, AI-assistant discoverability, and conversion.
**Audience:** a Claude Code session that will make the changes. Section 0 gives the working rules, sections 1–2 the strategy and the facts, sections 3–11 the detailed findings with exact fixes, and section 12 a phased plan with acceptance criteria.

---

## 0. Rules for whoever implements this

1. **Accuracy beats persuasion.** Every product claim must match the code on `origin/main`. Section 2 is the verified fact sheet. If something isn't in section 2, check the code before writing it. Never promise Google rankings. Never invent testimonials, customer counts, ratings or results.
2. **Things that are now false, and must not appear anywhere:**
   - booking is only "you propose a time, the client accepts or counters" (Instant Booking exists)
   - travel fees by ZIP-to-ZIP distance (they use real driving distance)
   - property websites come in 3 designs (there are 6)
   - Google Calendar only (Outlook is supported too)
   - the photo editor only does "HDR looks" (it edits RAW files and merges HDR brackets)
   - ShootPortal manages your Google Business Profile (it gives a setup guide and a review link with QR code; in-app management is beta-gated)
3. **Demo data:** all captures come from the **Coastal Light Media** demo business (slug `coastallight`, coastallight.shootportal.app). Never capture or touch another business. Owner screens need the user to sign in themselves in a headed Chrome. Capture at 2x through CDP `Page.captureScreenshot` after `Emulation.setDeviceMetricsOverride`; Playwright's own screenshot ignores the device scale factor in that setup.
4. **Video source:** Remotion project `~/Desktop/ShootPortal Video/remotion`.
   - Growth videos: `src/growth/` (`kit.tsx`, `videos.tsx`), entry `src/growth-index.ts`.
   - Older landing videos: `src/landing/`.
   - Music: `swift portal v2/Landing Page Assets/music/track*.mp3`.
5. **Media registry:** `src/lib/solution-media.ts` (`MEDIA`, `DEMO_LINKS`); files live in `public/solutions/<folder>/`. Keep alt text truthful to what the image actually shows.
6. **Work in a worktree branch**, stage only the paths you change, and open a PR. Don't merge or deploy without the user.

---

## 1. Executive summary

ShootPortal does far more than its marketing communicates. PR #73 fixed the biggest gap by adding website, local SEO, Instant Booking and property-website messaging, three new pages and four new videos. The remaining problems fall into six groups.

1. **Nobody can see the whole product in one place.** There is no `/features` page. The nav's "Product" item jumps to a homepage video. Business analytics, team pay, the photo editor (RAW/HDR), messages, the Academy, the phone app, W-9 and past-payment import get one passing mention each, or none.
2. **A lot of the media shows the old product.** 3 videos need replacing and 21 need improving out of 31 in use. About 35 of 164 images need recapturing or redesigning. Most of the outdated ones show the old propose-a-time booking flow, empty or "not connected" setup states, or the 3-design property website.
3. **Search engines and AI assistants get mixed signals.**
   - No `llms.txt`.
   - The site-wide description and SoftwareApplication schema still describe the old product.
   - FAQs (40+ across the site) have no FAQPage markup, except on the 3 free tools.
   - 5 titles are over 60 characters and 8 descriptions over 160.
   - About 12 blog posts contain stale claims.
   - No blog post links to the 3 new growth pages.
4. **There is no proof.** No customer testimonials, reviews, logos, case studies or numbers anywhere. The founder story is the only trust signal.
5. **The homepage is long and repetitive.** It runs about 2,200 words over 15,000px, with four overlapping "what it does" sections (Win/Run/Earn, Explore the product, the 12-card feature grid, Built for your kind of work). A visitor has to scroll a lot to get a simple answer.
6. **The visual language is inconsistent.** Three systems are mixed: dark Remotion device mockups whose app text renders at about 5px, flat AppWindow captures, and blog screenshots. Demo data drifts too: two "Harbor Light Lane" listings, Siesta Key FL next to Alabama, and a mansion photo labelled Gulf Shores.

### Top 15 priorities (do these first)

| # | Change | Why | Effort |
|---|---|---|---|
| 1 | Build **/features**: every feature in plain words, grouped Win / Run / Earn / Team & business, each with a screenshot and a link to its deep page | Clarity, AI discoverability, internal linking hub | M |
| 2 | Nav: replace "Product" with a **Features** mega menu (same 4 groups); move "Partners" to the footer; add "About" | People can find features | S |
| 3 | Rewrite `SITE.title`, `SITE.description` and the `softwareNode` description (`src/lib/site-metadata.ts`, `src/lib/marketing-jsonld.ts`) as one 2-sentence definition; use it in llms.txt and on /features | These still describe the old product | S |
| 4 | Ship **`/llms.txt`** (and `/llms-full.txt`), generated from `SOLUTION_PAGES`, the feature list, pricing and the "not included" list | AI assistants | S |
| 5 | Add **FAQPage JSON-LD** to the homepage, /pricing, all 13 solution pages and all 25 blog posts (`src/lib/blog/structured-data.ts`, `solutionJsonLd`) | Rich-result parsing and AI answers | S |
| 6 | Fix the **stale claims** in about 12 blog posts and in `docs/SEO-KEYWORD-MAP.md` (section 7.1), and set real `updatedAt` dates | Accuracy, freshness | M |
| 7 | Replace the **how-it-works hero video** (`realEstate.demo`, old booking flow) and fix its JSON-LD (says 37s; the video is 57s) | Most-viewed explainer is outdated | M |
| 8 | Recapture the **outdated booking images**: `booking-hero`, `booking-calendar-showcase`, `booking-client-photographer-view`, `booking-tools-comparison`, and blog `portal-shoot-time` | They show the old flow | M |
| 9 | Seed **Search Console data** on the demo (or capture a consented real account) and recapture `seo-overview`, `seo-pages` and the SEO scene of `website-and-local-seo`; replace `seo-google-business` | Current shots show "Not connected" | M |
| 10 | Add **missing feature pages and sections**: Team & Team Pay, Business Analytics, Photo Editor (RAW/HDR), each with real visuals | Requested features are barely mentioned | L |
| 11 | Collect and show **real social proof** (3–6 testimonials with name, business and city; a founder video; a "used by X businesses" count only if true) | Conversion | M (needs the user) |
| 12 | Shorten the **homepage**: merge "What ShootPortal actually does" into the Win/Run/Earn block; cut "Built for your kind of work" to a 6-link strip; move the pain section below the video | Scannability | M |
| 13 | Trim the **5 long titles and 8 long descriptions**; add an absolute-title option in `solutionMetadata` | SERP display | S |
| 14 | Link to the **3 growth pages** from 7+ blog posts, and back again | Internal linking | S |
| 15 | Delete **orphan media** (about 27 MB of videos; posters, including one showing a real client's domain) and the 11 empty `public/solutions/* 2` folders | Hygiene, privacy | S |

---

## 2. Product fact sheet (the source of truth for all copy)

**One-line definition (use it everywhere):**

> ShootPortal is all-in-one business software for real estate photographers, drone pilots and videographers. It builds your website and local SEO pages, lets clients book and pay online, and runs every job from request to delivery, plus property websites you can sell to agents, for $29 a month.

**Price:**
- $29/month, or $24/month billed annually (save $60/year).
- 14-day free trial, no credit card.
- One plan with every feature: unlimited projects and clients, 500 GB storage, 0% of client payments, no per-project fees.
- Intro "Subscribe & Save" offer on the plan card only.

### Win the job
- **Business website:**
  - 6 templates: Modern, Luxury, Cinematic, Studio, Architectural, Minimal.
  - Generated during setup from the business's services and branding, and live right away at `{slug}.shootportal.app`.
  - Own domain; up to 30 redirects from an old site.
  - Pages: Home, Portfolio, Services, About, FAQ, Service Areas, Contact, Book a Shoot.
  - Up to 24 testimonials; social links; optional "Powered by ShootPortal" credit.
- **Service area pages:**
  - Pick towns by ZIP code plus radius (10–100 mi) or by name, from U.S. Census data. Up to 1,000 cities.
  - Each page has copy from a template library (no AI) that mentions only services the business sells, local portfolio work, reviews, FAQ and Book a Shoot.
  - A server-drawn map with interstates and highway numbers; no map fees.
- **Technical SEO:**
  - sitemap and robots per site, canonical URLs
  - structured data: ProfessionalService, Service, FAQPage, BreadcrumbList
  - Open Graph cards
  - IndexNow notifications on change (Bing and others; Google reads the sitemap)
- **SEO & Visibility dashboard:**
  - Overview checklist and recommendations, website health, every published page.
  - Connect Google Search Console to see clicks, impressions, average position, top queries and index status per page; resubmit the sitemap.
  - Google Business Profile **setup guide and review link with QR code**. In-app profile management is not generally available.
- **Portfolio:** delivered projects appear under "Suggested"; **one click** publishes chosen photos to the portfolio and the matching city page. Addresses and clients are never shown.
- **Instant Booking:**
  - Off, optional or required.
  - The client picks an open time computed from working hours, service durations, buffers, daily limits, existing shoots, Google and Outlook busy times, and real drive time between shoots.
  - 10-minute holds; double-booking is impossible.
  - Owners can override conflicts, with a logged reason.
- **Offered times:** up to 3 engine-checked times for the client to pick from; a personal booking link per client.
- **Request form and instant estimate:** address autocomplete, service catalog, preliminary estimate from your prices, travel fees by **driving distance** (per-mile with free miles, or tiers; optional cap; "outside area requires a quote").

### Run the job
- **Estimates and proposals:** versions, expiry, PDF, line-item and whole-estimate discounts; the client approves or requests changes online.
- **Calendar:**
  - month, week, day and agenda views
  - drive-time strips between shoots
  - a color per photographer
  - Google Calendar: shoots are written to the calendar you choose, busy times block booking, and your Google events show on the ShootPortal calendar (editing in Google doesn't move a shoot); personal Google calendars per team member
  - Outlook/Microsoft 365 (owner): writes events and blocks busy times
  - shoot reminders 2, 12, 24 or 48 hours before
- **Projects pipeline:** 8 stages from New Request to Delivered; client-facing stage labels.
- **Client CRM:** every agent, their projects, balances and activity.
- **Messages:** client ↔ business threads on the project; email notifications.
- **Automations:**
  - automatic client emails, with an optional "hold for review"
  - instant preliminary estimate
  - payment link on approval
  - deposits (percent or amount)
  - move to Delivered when paid
  - receipts
  - reminders after 24 hours, 3 days or 7 days
- **Photo editor:** in the browser; RAW files (about 40 formats, including CR2/CR3, NEF, ARW, DNG including DJI and ProRAW, RAF); HDR merge of brackets; batch copy and paste of adjustments; before/after; save back to the project; keeps the original plus the 5 most recent edits.
- **Video review:** time-stamped comments pinned to the frame, replies, resolve, numbered versions, approval per deliverable.
- **Media library and delivery:**
  - branded client portal
  - full-size, MLS (2048px) and ZIP downloads
  - optional unlock-after-payment
  - share links for a photo or folder, with expiry
  - public video pages and an embeddable player
  - Matterport, Kuula and CloudPano tours, and 3D model embeds

### Earn more
- **Payments:**
  - Stripe Connect, paid to the business's own account
  - card and wallets; ACH optional
  - card fee pass-through optional, max 3%
  - deposits and balances, payment links (no login), PDF receipts
  - daily reconciliation
  - ShootPortal takes 0%
- **Property websites (Marketing Kit):**
  - 6 designs: Modern, Luxury, Coastal, Architectural, Showcase, Editorial.
  - Built automatically from the delivered project.
  - 9 reorderable sections; status labels from Coming Soon to Sold; view counts.
  - Agent brand profile saved per realtor; unbranded MLS-safe version.
  - Lives at `listings.yourdomain.com/{slug}` or `{portal}/l/{slug}`.
- **Social Media Kit:** 5 posts, 3 Stories, a carousel of up to 10 slides, and a letter-size print flyer with a QR code; ZIP download.
- **Selling add-ons:**
  - each product can be Included, Paid or Off, with defaults of $49 and $29 and an optional bundle price
  - overrides per project
  - the client sees an offer card on delivery and pays by card or adds it to the invoice
  - a refund takes the site offline
  - the offer is off until the business turns it on

### Team and business
- **Staff accounts:** about 25 granular permissions, presets, assignment per project.
- **Team scheduling:** a profile per photographer, availability, ranked and merged times.
- **Team pay:** pay plans (hourly, per shoot, per service, percent, driving time and mileage), pay periods, statements, pay stub PDFs, CSV export for QuickBooks and Gusto; staff see their own pay.
- **Business analytics (Command Center):**
  - revenue (payments received or invoices issued) with change against the prior period
  - projects, clients, media storage
  - pipeline counts: new requests, quotes, upcoming shoots, editing, in review, awaiting payment
  - daily, weekly and monthly revenue and new-projects charts
  - projects by service
  - activity feed, upcoming shoots, recent messages
- **Past payment import:** a Stripe or spreadsheet CSV (Square, PayPal, QuickBooks) into revenue history.
- **Branding:** logo and colors on the portal, website, property sites, invoices and emails; own domains for website, portal and listings; send email from your own domain.
- **Installable app (PWA):** the portal installs to a phone's Home Screen under the business's own name and icon, with push notifications.
- **Academy:** 22 video lessons in 8 modules, with a certificate.
- **W-9:** generate one and send it to clients through an encrypted link.
- **Partner program:** 30% recurring commission for referrers. This is for affiliates, not customers.

### Not included (state these plainly; it builds trust and AI accuracy)
- contracts and e-signatures
- client questionnaires
- print sales and online stores
- Zillow Showcase delivery
- syndication to the MLS or Zillow
- full accounting (keep QuickBooks or Xero)
- in-app Google Business Profile management (beta)
- lead-capture forms on property websites (contact is by phone and email links)
- HEIC photos in the editor

---

## 3. Positioning, messaging and information architecture

### 3.1 Message hierarchy (every page should follow it)
1. **What it is:** the one-line definition (section 2), in plain words, in the first screen.
2. **Who it's for:** real estate photographers, drone pilots, real estate videographers, solo or with a team.
3. **What you get, in three outcomes:**
   - **Get found and booked:** website, city pages, SEO, Instant Booking.
   - **Run every job in one place:** estimates, calendar, team, editing, review, delivery.
   - **Get paid and earn more:** payments, property websites, social kits.
4. **Proof:** real screens, live demo links, founder story, and once collected, testimonials.
5. **Price and risk reversal:** $29 one plan, 14 days free, no card, cancel anytime, 0% of payments.
6. **Answers:** an FAQ that covers objections (section 10.4).

### 3.2 Navigation (`src/components/marketing/marketing-chrome.tsx`, `NAV` and the menus)

| Current | Change to |
|---|---|
| Product → `/#product-demo` | **Features** mega menu with 4 columns: Win the job (Website, Service areas & SEO, Instant Booking, Portfolio), Run the job (Estimates, Calendar, Projects & CRM, Photo editor, Video review, Delivery), Earn more (Payments, Property websites, Social kit), Team & business (Team & pay, Analytics, Branding & app). Footer link "See all features" → `/features` |
| Solutions (4 groups by business, growth, operations, experience) | Keep it, renamed **"Who it's for"**, showing only the audience pages: Real estate photographers, Drone pilots, Photography businesses, plus "Compare" (vs Aryeo, HDPhotoHub, HoneyBook and so on) |
| How it works | Keep |
| Pricing | Keep |
| Partners (affiliate program) | **Move to the footer.** It takes prime space for a non-customer audience |
| Resources | Keep: Blog, Free tools, Templates, Academy (public lesson list), and a new Help/FAQ hub |
| Contact | Keep (footer plus mobile menu); optionally replace it in the top bar with "See a live example" |
| — | Add **About** (founder, story, contact) in the footer, plus a Person schema |

Mobile menu: same structure as an accordion. The trial button must always be visible (sticky bottom bar on mobile is recommended).

### 3.3 New pages to add

| Route | Purpose | Primary keyword (check against the keyword map) |
|---|---|---|
| `/features` | Hub: every feature, one line, visual, link. Anchor IDs per feature (`#instant-booking`, `#team-pay`…) | "real estate photography software features" / brand |
| `/team-scheduling-and-pay` | Staff, permissions, team availability, team pay plans, statements, exports | "photography team management software", "pay photographers per shoot" |
| `/photography-business-analytics` (or a section on /features plus business management) | Command Center: revenue, pipeline, by service, trends | "photography business analytics" |
| `/real-estate-photo-editor` | Browser editor: RAW, HDR merge, batch, save to project | "real estate photo editing software", "HDR merge online" |
| `/compare/aryeo`, `/compare/hdphotohub`, `/compare/honeybook`, `/compare/dubsado`, `/compare/tonomo`, `/compare/spiro` | Bottom-of-funnel comparisons: fair tables, dated prices, "where they win" | "ShootPortal vs X", "X alternative" |
| `/about` | Founder (within the story-bank limits in memory), mission, contact, Person schema | brand / E-E-A-T |
| `/llms.txt`, `/llms-full.txt` | Machine-readable summary | — |

Decide whether `/get-started` (140 words, no schema) and `/strategic-partners` (202 words) stay indexable. Recommendation: noindex /get-started (it duplicates the pricing card) and expand /strategic-partners to 400+ words or noindex it.

---

## 4. Feature coverage matrix (branch state)

How many marketing pages mention each feature, and where to add it. Counts come from a grep over page sources.

| Feature | Pages now | Gap | Add to |
|---|---|---|---|
| Business website | 9 | OK | /features; real-estate software page hero list |
| Service area pages | 6 | OK | Drone page (drone pilots serve regions too) |
| SEO & Visibility / Search Console | 5 | Visuals show the empty state | Recapture with data (§9) |
| Google Business Profile | 2 | OK, but wording must stay "setup guide and review QR" | — |
| Instant Booking | 8 | Drive-time and busy-time *visuals* missing | Booking video scene; /features |
| Offered times | 4 | OK | — |
| Calendar (Google + Outlook) | 5 | No Outlook visual anywhere | Calendar capture with both connected |
| Team scheduling | 9 (mostly the word "staff") | No dedicated explanation | New /team-scheduling-and-pay |
| **Team pay** | **2** (homepage card, pricing list) | **Major gap** | New page; homepage "Team & business" band; pricing |
| Estimates and proposals | 14 | OK | — |
| Payments (Stripe) | 16 | OK; ACH and fee pass-through rarely mentioned | Invoicing page bullets |
| Client portal | 14 | Phone portal visual is outdated | Recapture (§9) |
| Video review | 11 | Four near-duplicate demos | Consolidate (§8) |
| **Photo editor (RAW/HDR)** | 6 mentions, but the visual shows only Auto and sliders | Visual contradicts the claim | New editor loop + page |
| Delivery (MLS/print/ZIP) | 11 | Download-size menu never shown | Delivery demo scene |
| Property websites | 8 | Demo listing photos look wrong for the Gulf Coast | Re-seed one canonical listing |
| Social Media Kit | 5 | Print flyer never shown on marketing pages | Add the flyer image |
| Portfolio from delivered work | 7 | OK | — |
| **Business analytics** | **2** (incidental) | **Major gap** | Homepage band; /features; business-management page; new page |
| CRM | 7 | crm-dashboard alt is wrong | Fix alt / recapture |
| Messages | 15 (as a word) | No messages visual with real threads | Recapture messages |
| Automations and reminders | many | OK | — |
| Past payment import | pricing only | Switching story | Pricing FAQ "Switching from another tool?" + /features |
| Academy | 3 | Training/onboarding objection | /features "Learning & support"; FAQ |
| Installable phone app | 2 | Mobile objection ("is there an app?") | FAQ + /features with a phone visual |
| Custom domains, email sender | 9 / 5 | OK | — |
| Travel fees by driving distance | 10 | OK after PR #73 | — |
| W-9 | 1 | Minor | /features |
| Media library, share links, embeds, 3D tours | 2 / 11 | Media library barely mentioned | /features |
| Partner program | 3 | OK (footer) | — |

---

## 5. Page-by-page audit

Each entry lists the current state, what works, and the exact changes. Word counts and metadata were measured on the branch.

### 5.1 Homepage `/` (2,193 words; title 71 characters; description 205 characters)
- **Works:**
  - Hero headline "Get booked, run the shoot, get paid. All in one place."
  - The hero visual (website editor plus phone booking)
  - The new 90-second chaptered overview video
  - The Earn-more section with the add-on calculator
  - The honest "sample data" captions
  - The founder section
- **Problems:**
  - Title over 60 characters and description over 160.
  - Four overlapping "what it does" sections.
  - No proof section.
  - "Built for your kind of work" (6 large cards) sits mid-page and pushes pricing down.
  - The FAQ (16 `details`) has no FAQPage schema.
  - Only 12 internal links for the main hub.
  - Team & business features (analytics, team pay, app, Academy) are absent apart from one card.
- **Change:**
  1. Title: "ShootPortal: Software for Real Estate & Drone Photographers" (≤60). Description (≤155): "Website, local SEO, online booking, client portal, delivery and payments in one $29/month plan. Sell property websites to agents. Free 14-day trial."
  2. Order: Hero → logos/proof strip (once real) → 90-second overview → Win/Run/Earn (expanded with "Team & business" as a 4th column, or a band below) → Win the job tabs → Earn more → Run the job tabs → first 10 minutes → founder → pricing → FAQ → CTA.
  3. Delete the "What ShootPortal actually does for your business" 12-card grid. Its content moves to /features and the Win/Run/Earn cards, with each card linking to its deep page.
  4. Replace "Built for your kind of work" with a compact 6-link strip ("For real estate photographers →" and so on).
  5. Move the "duct tape" pain section up, right after the hero, as a short 3-line contrast, or drop it; it repeats the consolidation pills.
  6. Add FAQPage schema. Add FAQ items: "Is there a mobile app?", "Can my team use it, and can I pay them?", "Can I see my revenue and numbers?", "Can I switch from Aryeo/HoneyBook/Pixieset?" (import past payments, own domain, redirects).
  7. Add a "See a live example" row (website, city page, property website) near the hero, as secondary links.

### 5.2 Pricing `/pricing` (1,158 words)
- **Works:**
  - H1 "One plan. Every feature. $29 a month."
  - The grouped everything-included list
  - The savings calculator, the add-on math and the six-design switcher
  - The trial steps
- **Problems:**
  - Only 3 internal links.
  - The FAQ has no schema.
  - JSON-LD has only the monthly Offer.
  - The `kit-pricing` image has a "Settings saved" toast over it.
  - No proof.
  - The intro "Subscribe & Save $15" sits on the card with no explanation nearby.
- **Change:**
  - Add the annual Offer to JSON-LD.
  - Link each item in the included list to its feature anchor on /features.
  - Add the FAQPage schema.
  - Recapture `kit-pricing` without the toast.
  - Add a small "How we compare" table: ShootPortal vs a typical tool stack, categories only, no competitor prices.
  - Add a "Switching?" row (import payments, keep your domain, redirects).

### 5.3 How it works `/how-it-works` (912 words)
- **Works:** H1 "From the first Google search to paid and delivered."; the Before the request and After delivery sections (PR #73).
- **Problems:**
  - The hero video `realEstate.demo` shows the old propose-a-time flow.
  - JSON-LD says `PT37S` and mentions "time-stamped video feedback"; the video is 57 seconds, narrated, with no review scene.
  - The ctaHint says "no sound" on a narrated video.
  - The description is outdated ("estimate, schedule, shoot…").
  - No FAQ.
- **Change:**
  - Replace the hero with the **overview** or the new real-estate narrated cut (§8).
  - Fix `videoNode` duration and description and the ctaHint.
  - New description: "How ShootPortal works: clients find your website and city pages, book an open time, approve the estimate and pay, and the delivered job feeds your portfolio and a property website."
  - Add 5 FAQs on process questions.

### 5.4 Audience pages
**Real estate photographers** `/real-estate-photography-software` (2,435 words). Strong, honest, long.
- Description lacks website, Instant Booking and property websites. New: "Real estate photography software: your website and city pages, Instant Booking, estimates, editing, delivery and payments, plus property websites to sell. Free trial."
- Fix the `real-estate-before-after` image (Google only) and `real-estate-media-delivery` (empty folder state).
- Replace `realEstate.demo` (§8).
- Move the "property websites, social posts and flyers" sentence out of the limits box and into a full section with the design switcher.

**Drone pilots** `/drone-business-management-software` (3,015 words, the longest).
- Fix: the lifecycle video mixes two jobs; the review video is dark; the delivery scene in the hero film shows a house listing.
- Add a short service-areas section (drone pilots cover regions).
- Trim about 20%. Several sections repeat the review and delivery story.

**Photography businesses** `/photography-business-management-software` (1,634 words).
- Make this the "whole business" page: add **Team & pay** and **Analytics** sections with new captures.
- Replace `business-management-ecosystem` and `business-management-tools-comparison` (both leave out the growth features).

### 5.5 Growth pages (new in PR #73)
**Website builder** `/real-estate-photography-website`:
- Description is 182 characters. Trim to: "A website for your photography business in minutes: six designs, portfolio, city pages and a Book a Shoot button that starts the job. Included."
- Recapture `site-portfolio` (mostly black) and `site-home` (busy hero).
- Add a 3×2 grid of all 6 templates (missing visual).

**Local SEO** `/local-seo-for-photographers`:
- Title is 61 characters ("Local SEO for Photographers | ShootPortal"); description is 194 characters, so trim it.
- **Replace the three SEO dashboard images and the video's SEO scene with data-bearing captures.** They currently show "Not connected" and "Google numbers appear after connecting", which undersells the feature.
- The city-page poster is black, so fix it.
- Remove "photographer google business profile" from the secondary keywords (the page says it doesn't manage GBP).

**Property websites** `/property-websites`:
- Title is 68 characters. Use "Property Websites for Real Estate Photographers | ShootPortal" or the absolute "Single Property Websites for Photographers".
- Re-seed one canonical listing with believable Gulf Coast photos, and use it for all 6 designs and every capture. Today there are 2 addresses, 2 states and a European-looking mansion.
- Add the print flyer image.
- The `client-marketing-offer` capture has empty grey social previews, so recapture it after the kit generates.
- Note in the FAQ that there is no lead form (it's already in the scope card).

### 5.6 Operations and experience pages
- **CRM** `/real-estate-photography-crm`: fix the `crm-dashboard-hero` alt (says revenue and outstanding columns, which aren't visible); seed portal-active clients.
- **Booking** `/photography-booking-software`:
  - Title "…for Client Requests" and the description ("proposed shoot times") are outdated. New title: "Photography Booking Software with Instant Booking | ShootPortal" (trim to fit). New description: "Clients pick a real open time, checked against your hours, drive time and Google or Outlook calendar, with an instant estimate. Free trial."
  - Replace 4 booking images (§9).
  - Update `docs/SEO-KEYWORD-MAP.md` (it says "not self-scheduling").
- **Invoicing** `/photography-invoicing-software`:
  - `estimate-to-payment-demo` mixes three jobs and its amounts don't add up, so recapture it.
  - The invoicing-dashboard leader lines cross the UI.
  - Mention ACH, card fee pass-through and past-payment import.
- **Workflow** `/real-estate-photography-workflow-software`: still uses the old narrated tour (`shared.tour`, outdated booking chapter). Swap it for the overview or update the tour.
- **Client portal** `/photography-client-portal`: `client-portal-iphone-transparent` shows the website and request form, not the portal; `client-portal-responsive` shows the old landing page. Recapture both. Add the property-website offer beat.
- **Delivery** `/photo-video-delivery-software`: replace `media-video-review-demo` (a duplicate review demo whose caption sits over photos) with a download-size and unlock demo. Fix the gallery alt ("319 assets" → 85).
- **Video review** `/video-review-approval-software`: make `video-timestamp-comments-demo` the single canonical review demo (bright clip, versions V1→V2). `video-review-two-sided-experience` shows photos on the client side, so recapture it.

### 5.7 Other pages
- **Partners** `/partners`: fine for affiliates; move it out of the primary nav. 0 internal links in the main content, so link to the product overview.
- **Strategic partners:** 202 words; expand or noindex.
- **Tools** (3 calculators, plus hub): good, and they have FAQPage. Add cross-links to /pricing and the matching product page in the results area. The travel-fee calculator is listed as a gap and worth building.
- **Resources:** 7 preview images have **no alt text**, so add descriptive alt. Convert the PNG previews to webp (130–223 KB → about 50 KB).
- **Blog index:** no thumbnails on cards. Add the per-article OG image as the card image. 34 links: good.
- **Contact:** the audit crawl hit a stale render, so re-check its metadata manually.
- **Get started:** 140 words, no schema, thin. Noindex it, or make it a plan-picker that adds 3 lines on what happens next.

---

## 6. Technical SEO and AI discoverability

| Item | Status | Fix (file) |
|---|---|---|
| `llms.txt` | 404 on live | Add `src/app/llms.txt/route.ts` and `llms-full.txt` (definition, pricing, features by group, not-included, links to every solution/feature/tool/article) |
| Site description / SoftwareApplication | Outdated (`SITE.title` "Client & Project Management for Media Professionals") | Rewrite with the §2 definition (`src/lib/site-metadata.ts:74–76`, `src/lib/marketing-jsonld.ts:59–60`) |
| SoftwareApplication offers | Monthly only | Add the annual Offer; `applicationCategory: BusinessApplication`; `operatingSystem: Web, iOS, Android (PWA)` |
| Organization | name, url, logo only | Add `description`, `founder` (Person, url → /about), `sameAs` (YouTube, social) |
| aggregateRating | None (correct) | Only from real, displayed reviews |
| FAQPage | Tools only | Homepage, pricing, 13 solution pages, 25 blog posts (`structured-data.ts` `articleJsonLd`, `solutions-seo.ts`) |
| BlogPosting image | Generic `ogBrand` | Per-article `/blog/{slug}/opengraph-image` |
| VideoObject | Homepage and how-it-works only; how-it-works metadata is wrong | Add VideoObject on every page with a demo video; correct duration and description; add a `transcript` for narrated videos |
| Titles > 60 | property-websites 68, booking 62, video-review 62, local-seo 61, crm 61, homepage 71; 6 resource titles 65–70 | Add an absolute-title option in `solutionMetadata`, then rewrite |
| Descriptions > 160 | homepage 205, local-seo 194, website 182, property 179, plus 6 more at 161–163 | Trim to ≤155 |
| `og-brand.png` | 1.44 MB, a fake dashboard (May 2024) | Rebuild at 1200×630 from real captures, < 300 KB |
| Cannibalization | Solution pages vs "best …" posts share primary keywords; the client-management post title | Set blog primary keywords to "best …"; retitle the post "How to Manage Real Estate Photography Clients" |
| Keyword map | `docs/SEO-KEYWORD-MAP.md` is stale (booking intent) and lacks the growth cluster | Update |
| Freshness | Every post has `updatedAt` 2026-11-16 | Set real dates per revision; re-verify competitor prices (checked 2026-10-15) before changing titles to 2027 in January |
| Internal linking | No post links to the 3 growth pages; solution → blog is one-way | Add links (§7.3); `relatedArticles` for the growth pages |
| Images | All solution images have alt text; resources previews don't | Fix |
| Sitemap / robots | Fine; the growth pages enter the sitemap on merge | — |

**What AI assistants need (ChatGPT, Perplexity, Google AI Overviews):**
- a quotable definition near the top of the homepage and /features
- plain-text pricing
- a full feature list with one sentence each
- a "not included" list
- comparison tables with "last verified" dates
- FAQ markup
- an About page with a named founder
- llms.txt

Write sentences that can stand alone, e.g. "ShootPortal costs $29 per month, or $24 per month billed annually, with a 14-day free trial and no credit card." Avoid hiding facts in images.

---

## 7. Blog, resources and tools

### 7.1 Stale claims to fix (file:line on the branch)
- **Three templates → six designs:**
  - `best-real-estate-photography-software.tsx` :336, :753, :1019, :1022
  - `best-aryeo-alternatives.tsx` :551; :775 also contradicts the schema text at :772
  - `best-real-estate-photography-delivery-software.tsx` :630
  - `best-drone-business-management-software.tsx` :888, :891
  - `how-to-create-photography-client-portal.tsx` :398, :726, :729
  - `how-to-get-real-estate-photography-clients.tsx` :177
  - `how-to-start-drone-photography-business.tsx` :450
  - `how-to-start-real-estate-photography-business.tsx` :281
- **Propose/counter only and Google Calendar only → Instant Booking plus offered times, Google and Outlook:**
  - `best-real-estate-photography-software.tsx` :360–363
  - `shootportal-vs-aryeo-vs-hdphotohub.tsx` :223, :294–295, :678–682
  - `best-aryeo-alternatives.tsx` :356
  - `best-drone-business-management-software.tsx` :416, :437
  - `best-photography-client-portals.tsx` :397, :412
  - `drone-photography-pricing-guide.tsx` :668
  - `how-to-create-photography-client-portal.tsx` :497
  - `how-to-start-drone-photography-business.tsx` :601, :621
  - `how-to-start-real-estate-photography-business.tsx` :526–527
  - `photography-workflow-automation.tsx` :252, :493
  - `real-estate-photography-automation.tsx` :413, :438, :480, :746–751
  - `real-estate-photography-client-management.tsx` :289
- **Editor "HDR looks" → RAW plus HDR merge:** `best-real-estate-photography-software.tsx` :337; `shootportal-vs-aryeo-vs-hdphotohub.tsx` :231.
- **ZIP-code distance → driving distance:** `real-estate-photography-pricing-guide.tsx` :436, :705, :709.
- **Blog screenshots showing the old UI** (`public/blog/screens`; §9.3):
  - `portal-shoot-time`
  - `website-editor`
  - `business-website`
  - `property-website-editor` (has a "Failed to fetch" toast)
  - `property-website`
  - `marketing-kit-tab` (another account, "Free Access")
  - `payment-settings` ("Stripe not connected")
  - `branding`
  - `phone-client-video-review`

### 7.2 Fairness and freshness
- In ShootPortal's own roundups, add at least one real limitation per post (no e-sign, no print sales, no Zillow Showcase).
- Caption every comparison table with "Prices checked {date}".
- 17 titles contain "2026". Re-verify before changing them to 2027.

### 7.3 Internal links to add
Link `/real-estate-photography-website`, `/local-seo-for-photographers` and `/property-websites` from:
- how-to-get-real-estate-photography-clients (its GBP and service-area section)
- how-to-start-real-estate-photography-business
- how-to-start-drone-photography-business
- how-to-deliver-real-estate-photos
- best-aryeo-alternatives
- best-real-estate-photography-delivery-software
- real-estate-photography-pricing-guide

Add those posts to the growth pages' `relatedArticles`.

### 7.4 New content (priority order)

| P | Slug / topic | Links to |
|---|---|---|
| P0 | how-to-sell-property-websites-to-agents | /property-websites |
| P0 | local-seo-for-real-estate-photographers (service area pages, GBP, reviews) | /local-seo-for-photographers |
| P0 | best-website-builder-for-real-estate-photographers (Squarespace, Wix, Showit, ShootPortal) | /real-estate-photography-website |
| P1 | how-to-pay-photographers-on-your-team (per-shoot pay, statements, 1099, Gusto/QuickBooks) | new team page |
| P1 | instant-booking-for-photographers (self-scheduling with drive time vs offered times) | booking |
| P1 | ShootPortal vs HoneyBook / Dubsado / Tonomo / Spiro; Pixieset and Studio Ninja alternatives | compare pages |
| P1 | Travel fee calculator (tool) and MLS photo size requirements | booking, delivery |
| P2 | Editing RAW real estate photos in the browser; HDR merge without Lightroom | editor page |
| P2 | Photography business KPIs and analytics | analytics page |
| P2 | Founder field notes / case study | /about |

---

## 8. Video audit (36 files: 31 used, 5 orphans)

**Verdict:** 7 KEEP, 21 IMPROVE, 3 REPLACE.

**Rules for every re-render:**
- At a ~900px display width, the main UI text must be at least 11px: the screen card fills at least 55% of the frame, zoomed 1.3–1.5×.
- Dissolves no longer than 0.5 seconds.
- Use a product frame as the poster.
- Normalize audio to −1.5 dBTP.
- Add WebVTT captions and an on-page transcript for narrated videos.
- Add WebM and 720p sources for mobile.

| Video (`public/solutions/…`) | Used on | Length / audio | Rating | Fix |
|---|---|---|---|---|
| growth/shootportal-overview | home, pricing, business | 1:29, music | IMPROVE (light) | Cut the 0.7s empty frame at ~70s; zoom the editor and city checklist; recapture the calendar with 4–5 shoots (now "0 shoots"); product-frame poster; add WebM |
| growth/website-and-local-seo | website, local SEO | 0:57, music | IMPROVE | SEO scene shows "Not connected": seed Search Console data and show Website Performance plus Pages. Add-to-portfolio shows "1 of 1 photo": use a project with 6–8. Fix the URL bar on the admin modal; cut 10s that repeat the overview |
| growth/property-websites-video | property, home | 0:49, music | KEEP | Optional: show one design full-width instead of the two-up; trim the final fade |
| growth/instant-booking-video | booking | 0:33, music | IMPROVE | Show drive time and Google/Outlook busy blocks on screen (now only a caption); recapture the calendar uncropped with other shoots; fix the pipeline URL bar (`/admin/calendar` on the projects shot); check which column an instantly booked job lands in |
| shared/shootportal-product-video (narrated tour) | workflow page | 1:36, narration | IMPROVE | Re-record the Request/Proposal/Schedule chapters around Instant Booking; new narration line covering hours, drive time and Google/Outlook; add a property-website chapter; explain the $474 vs $455 amounts |
| real-estate-software/real-estate-product-video | RE page, **how-it-works hero** | 0:57, narration | **REPLACE** | New 60s narrated cut: request → instant estimate → client books → RAW/HDR edit → deposit → MLS/print/ZIP → agent unlocks the property website and social kit. Fix the how-it-works metadata |
| 6 timeline loops: real-estate-workflow-animation, booking-to-delivery-animation, drone-business-workflow-animation, video-review-workflow-animation, media-delivery-workflow, client-journey-animation | their pages | ~0:12, none | IMPROVE | Screen card about 220px wide, so unreadable, and 35% of the canvas is empty. Re-render with the card at 55–60% width, a 16:8 crop and ≥1.5s per step. Booking loop: use the Instant Booking capture. Client journey: real message thread |
| shared/shootportal-full-workflow | workflow | 0:14 | KEEP | — |
| crm/crm-client-project-animation, crm/crm-organized-workflow, crm/crm-client-management-demo | CRM | 0:11–0:35 | KEEP | Optional 1.4× zoom on the client list |
| drone-software/drone-business-hero | drone, home | 0:21 | IMPROVE | Lighten the overlay on the form; make the delivery scene an aerial-only project, not a house |
| drone-software/drone-project-lifecycle | drone | 0:35 | IMPROVE | One commercial drone job end to end; driving-distance travel line; shorter dissolves |
| drone-software/drone-video-review | drone | 0:20 | IMPROVE | Bright daytime clip; ≤1.5× zoom (now blurry and dark) |
| video-review/video-timestamp-comments-demo | video review | 0:24 | IMPROVE | Make this the canonical review demo: bright clip, plus a 4s "new version V2" ending |
| media-delivery/media-video-review-demo | delivery | 0:23 | **REPLACE** | Duplicate review demo whose caption sits over photos. Replace with a download-size (Full/MLS/Print/ZIP) and unlock-after-payment demo |
| media-delivery/media-delivery-hero | delivery | 0:18 | KEEP | — |
| media-delivery/media-delivery-demo | delivery | 0:30 | IMPROVE | Add 5s of the download-size menu and the "payment received → Download All" moment |
| client-portal/client-portal-hero | portal, how-it-works | 0:20 | IMPROVE | Shorter crossfades; add the property-website offer beat |
| client-portal/client-portal-delivery-demo | portal | 0:22 | IMPROVE | Show the client's project list; add video review and the property-website unlock |
| invoicing/estimate-to-payment-demo | invoicing | 0:37 | IMPROVE | One job with one consistent amount chain (estimate → deposit → balance); card checkout instead of the repeated automation screen; payment-link scene |
| shared/photo-editing-loop | RE, business, home | 0:15 | IMPROVE | Shows only Auto and sliders while the copy claims RAW and HDR. Recapture: open a .CR3/.DNG, merge 3 brackets, Auto, before/after |
| shared/checkout-motion | invoicing, home | 0:16 | KEEP | — |
| growth/property-website-scroll | property | 0:15 (720p) | KEEP | Poster from 1s in (currently dark) |
| growth/city-page-scroll | local SEO | 0:17 (720p) | IMPROVE | Black poster; dark template; the loop jumps. Re-record one smooth scroll at 1080p on a template with a hero photo |
| growth/business-website-scroll | website | 0:15 (720p) | IMPROVE | Starts mid-page, mostly black. Start on the hero at 1080p |

**Orphans to delete:**
- `booking/booking-workflow-demo.mp4` (old flow)
- `invoicing/invoicing-payment-workflow.{mp4,webm}`
- `real-estate-software/real-estate-workflow-demo.mp4`
- `shared/shootportal-complete-workflow.mp4`
- `shared/shootportal-interactive-tour.mp4`

Together these are about 27 MB. Also retire the `booking.demo` and `invoicing.workflowLoop` keys.

**New videos to make:**
1. **Team, calendar & pay** (30–40s): assign a photographer, team availability, Google and Outlook busy blocks, offered times, a team pay statement. Place it on business management, the new team page and how-it-works.
2. **Business analytics** (20s): Command Center revenue trend, pipeline counts, projects by service. Place it on business management and /features.
3. **Photo editor RAW + HDR** (20s loop), replacing `photo-editing-loop`.
4. **Real-estate narrated cut** (60s), replacing `realEstate.demo` (see the table).
5. *(Optional)* A **founder video** (45–60s, on camera within the content boundaries): why it was built, a real job. This is the strongest trust asset available without testimonials.

---

## 9. Image audit (164 files)

Every solution and blog webp is under 400 KB. About 35 need work. Fix the visual system first:
- Use flat 2x captures in `AppWindow`/`PhoneFrame` everywhere (the growth set's style).
- Keep device mockups only for one hero per page; the laptop mockups shrink app text to about 5px.
- Replace leader-line callouts that cross the UI with numbered badges.
- Consolidate the 8 near-identical "scattered chips → screenshot" comparison cards into 2–3.

### 9.1 REPLACE
| Image | Used on | Problem | Replace with |
|---|---|---|---|
| booking/booking-hero-laptop-transparent | booking | Old request form; calendar has only "Connect Google" | Calendar with Google + Outlook busy blocks; phone `growth/booking-times-phone` |
| booking/booking-calendar-showcase | booking, business, home, resources | Leader lines cross the UI; the alt claims Google calendars that aren't shown | Recapture with both calendars on; numbered badges |
| booking/booking-client-photographer-view | booking, business, home, tools, resources | Old request flow | Open-times phone plus booked calendar |
| booking/booking-tools-comparison | booking | Shows propose/counter buttons | Instant Booking time picker; "Instant Booking" chip |
| booking/booking-workflow-demo-poster (and its video) | booking | Old flow; label covers text | From instant-booking-video; update the label in `solution-media.ts` |
| drone-software/drone-video-review-poster | drone | 70% black | Daylight frame with a comment |
| invoicing/estimate-to-payment-demo-poster | invoicing | Mid-transition frame | Frame after the title |
| business-management/business-management-ecosystem | business | 8 nodes; leaves out the growth features | Two rings: Run the job / Grow the business, 10–12 nodes |
| business-management/business-management-tools-comparison | business | "Five apps" leaves out website, SEO, property sites | "7 tools vs ShootPortal $29" |
| shared/shootportal-all-in-one | workflow | Same leave-outs | Same rebuild |
| growth/seo-overview, growth/seo-pages | local SEO, home | Empty "not connected" state | Data-bearing captures (seeded or consented real account) |
| growth/seo-google-business | local SEO | Says "not available yet" | Setup guide steps plus the review-link QR |
| growth/city-page-scroll-poster, growth/property-website-scroll-poster | local SEO, property | Black/dark frames | Frame about 1.5s in |
| `public/icons/og-brand.png` | default OG | Fake 2024 dashboard, 1.44 MB | Real composite, 1200×630, < 300 KB |
| Blog: portal-shoot-time, website-editor, business-website, property-website-editor, marketing-kit-tab, payment-settings | 1–5 posts each | Old UI, other account, error toast, "not connected" | Recapture on Coastal Light; reuse the growth captures where they fit |

### 9.2 IMPROVE
| Image | Problem | Fix |
|---|---|---|
| real-estate/real-estate-before-after | "Google Calendar" only; cropped card | Say Google & Outlook; add Website and Instant Booking chips |
| real-estate/real-estate-media-delivery | Empty folder state | Media tab of a full project |
| drone-software/drone-less-admin-more-flying | 1600×900; can't be read | Re-render at 2400×1350 |
| drone-software/drone-project-lifecycle-poster | Opens on step 05 | Step 01 frame |
| client-portal/client-portal-iphone-transparent | Shows the website and request form, not the portal | Phone portal: progress, Pay Now, gallery |
| client-portal/client-portal-responsive-transparent | Old landing page | Current site and portal |
| crm/crm-dashboard-hero | Alt claims columns that aren't visible; 8/10 "Not Invited"; small laptop | Recapture or fix the alt |
| crm/crm-multiple-projects, crm/crm-comparison, invoicing/invoicing-hero-laptop | Small device, empty space | Crop to about 75% device width |
| delivery/media-gallery-laptop | Alt says 319 assets, shows 85; empty folders | Fix the alt or recapture |
| invoicing/invoicing-dashboard-showcase | Leader lines cross the UI | Badges |
| video-review/video-review-two-sided-experience | Client panel shows photos | Client video review capture |
| workflow/automation-project-stages | Overlay cut off; empty third | Re-render |
| growth/site-home | Hero paragraph can't be read | Darker overlay or a headline crop |
| growth/site-portfolio | 70% black | 3×2 grid visible |
| growth/site-city, growth/site-city-phone | Text-only black hero | Template with a hero photo, or include featured work |
| growth/portfolio-add | "1 of 1" photo, generic title | Project with 8+ photos |
| growth property set (property-editor, showcase/editorial/luxury, phones) | Mansion photo "Gulf Shores"; 9 vs 8 photo counts | One canonical Gulf Coast listing |
| growth/property-modern, growth/property-coastal, growth/property-architectural | Different listing, address and state (rendered from a local harness) | Recapture all 6 from the canonical listing at 2400×1500 |
| growth/client-marketing-offer | Empty grey social previews | Recapture after the kit generates |
| growth/kit-pricing | Toast over the header | Recapture |
| growth/website-editor | Raw logo URL in an input | Collapse the logo row |
| solutions/screens/calendar, projects, messages | Cropped; Google only; 2 threads | Recapture |
| Blog: property-website, branding, phone-client-video-review | Old design / duplicated header / other account | Recapture |
| Resources previews (7 PNG) | No alt text; PNG weight | Alt text; convert to webp |

### 9.3 KEEP (no action)
- real-estate-hero-dashboard, real-estate-two-sided-experience
- drone-dashboard-laptop
- client-portal-two-sided and the portal posters
- crm posters
- media-delivery-comparison and the delivery posters
- booking-to-delivery-animation-poster
- invoicing-client-payment-experience, invoicing-tools-comparison
- video-review-hero-laptop, feature-showcase, comparison
- automation-hero-dashboard, automation-before-after
- business-management-hero, product-showcase
- shootportal-desktop-mobile, free-trial-cta, and the checkout/editing posters
- growth: booking-times (+ phone), booking-estimate-phone, site-home-phone, site-faq, site-services, site-map, service-areas-search, portfolio-suggested, social-kit
- the 15 route OG cards
- the other current blog screens (automated-emails, automation, payments, proposals, services, photo-editor, portal-*, project-*, request-form, listing-flyer, social-kit, video-review, phone-portal-*)

### 9.4 Delete
- `shared/shootportal-complete-workflow-poster` (**its URL bar shows a real client domain**)
- `shared/shootportal-interactive-tour-poster`
- `real-estate-software/real-estate-workflow-demo-poster`
- `blog/screens/portal-videos`
- the unused `MEDIA.growth.siteCityContent` and `propertyLibrary` entries
- the 11 empty `public/solutions/* 2` folders in the main checkout
- the untracked `brand-assets/* 2.png` duplicates

### 9.5 Missing visuals to create
1. Instant Booking settings: hours, buffers, drive time, Google + Outlook connected, with a "why this time is open" callout.
2. Search Console data: clicks/impressions chart, top queries, indexed pages.
3. Team scheduling and team pay: assignment on the calendar plus a pay statement.
4. Analytics: Command Center revenue trend and projects by service.
5. Photo editor RAW/HDR: before/after split of a 3-bracket merge with a "CR3" badge.
6. Messages: a phone plus desktop thread on a project.
7. Client portal on a phone: progress, Pay Now, downloads.
8. Outlook connected in Integrations.
9. Social kit print flyer on /property-websites.
10. All 6 website templates in a 3×2 grid on the website builder page.
11. "$29 replaces 7 tools" graphic for pricing.
12. Blog card thumbnails.

---

## 10. Conversion audit

### 10.1 Proof (the biggest missing piece)
- Ask the user for **real** testimonials: photographers using ShootPortal (with their permission). The founder's own business can be mentioned only within the founder story limits: no income figures. Show them with name, business, city and photo. Never fabricate.
- Use honest proxies: the founder's credentials (FAA Part 107, owner of a working media business), "Real screens, sample data", live demo links, "0% of your payments", "cancel anytime".
- Add a founder video (§8) and an /about page.
- Once real data exists, show product proof numbers such as "X shoots booked through ShootPortal".

### 10.2 Calls to action
- The primary CTA "Start your 14-day free trial" is consistent. Keep it.
- Add a secondary "See a live example" (website, property site) alongside the trial button in heroes. It lowers the commitment and shows the output.
- Mobile: a sticky bottom trial bar.
- The pricing card has two buttons (trial / Subscribe & Save). Keep the trial primary; explain the intro offer in one line under it.

### 10.3 Scannability and design
- Each section should have a 6–10 word headline that states an outcome, a one-sentence explanation and one visual. Many current sections have 2–3 paragraphs.
- Use one illustration system (§9): flat captures in light frames. Use dark sections sparingly (hero video, Earn more, final CTA).
- Remove duplicated sections (§5.1). Target length: homepage ≤ 1,500 words; audience pages ≤ 2,000 words.
- Respect `prefers-reduced-motion` (already done in the players). Add captions to narrated videos.

### 10.4 Objections the FAQ must answer (site-wide)
- Is there a mobile app?
- Can my team use it, and can I pay them?
- Can I see revenue and business numbers?
- How do I switch from Aryeo/HoneyBook/Pixieset/Squarespace? (domain, redirects, past payments)
- Do clients need accounts?
- Do you take a cut?
- Will I rank on Google? (honest answer)
- What's not included?
- Is my data mine? (export)
- What happens after the trial?
- Is there training? (Academy)
- Does it work for drone and commercial work, not just real estate?

---

## 11. Copy library (ready-to-use wording)

- **Definition:** see §2.
- **Hero options:**
  - "Get booked, run the shoot, get paid. All in one place." (current; keep)
  - "The business software real estate photographers actually need."
  - "Your website, bookings, delivery and payments for $29 a month."
- **Win / Run / Earn / Team** card lines:
  - **Win:** "A website and a page for every town you serve. Clients book a real open time."
  - **Run:** "Estimates, calendar, editing, video review and delivery, on one project."
  - **Earn:** "Get paid to your Stripe. Sell a property website on every listing."
  - **Team & business:** "Give each photographer their own schedule and pay, and see your revenue at a glance."
- **Feature one-liners** for /features: take them from §2. Keep each to ≤ 20 words, start with a verb, and state one concrete detail.
- **Banned phrases:** "rank on Google in minutes", "automatic portfolio", "manage your Google Business Profile", "unlimited everything", "AI-powered" (nothing in the product is AI-generated), "#1".

---

## 12. Implementation plan

**Phase 1: accuracy and SEO foundations (1–2 days)**
- **Metadata and schema:**
  - §6 fixes: SITE/schema definitions, llms.txt, FAQPage everywhere, annual Offer, Organization `founder`/`sameAs`
  - titles and descriptions
  - the absolute-title option
  - BlogPosting image
  - how-it-works VideoObject
- **Blog:** §7.1 stale claims; §7.3 internal links; keyword map update.
- **Hygiene:** §9.4 deletes; alt-text fixes (crm, gallery, booking calendar, video-review two-sided, resources).
- **Done when:**
  - `npm run lint` and typecheck are clean
  - the sitemap lists every page
  - the Rich Results test shows FAQPage, BreadcrumbList and SoftwareApplication on the homepage, pricing and one solution page
  - `curl /llms.txt` returns 200
  - grep finds no "three designs", "Modern, Luxury, or Coastal", "ZIP-to-ZIP", "propose a time… only" or "Google Calendar" without Outlook

**Phase 2: structure (2–3 days)**
- Nav mega menu; /features; /about.
- Homepage restructure (§5.1); pricing changes (§5.2).
- Noindex decisions for /get-started and /strategic-partners.
- **Done when:**
  - every feature in §2 appears on /features with an anchor and a visual
  - the homepage is ≤ 1,500 words
  - Lighthouse SEO is 100 and accessibility ≥ 95 on the homepage, pricing and /features

**Phase 3: visuals (3–5 days; needs the user to sign in to the demo for owner screens)**
- Re-seed one canonical Gulf Coast listing; seed Search Console demo data (or get consent for a real account).
- Recapture every image in §9.1 and §9.2; create the §9.5 visuals.
- Re-render the 6 timeline loops and fix the 4 growth videos.
- Make the new videos in §8: team & pay, analytics, editor, real-estate narrated cut.
- **Done when:**
  - no marketing image shows an empty or "not connected" state
  - UI text is ≥ 11px at the displayed size
  - every video passes the frame-by-frame review (one contact sheet per second; no empty, black or mid-dissolve frames; cursor on target)

**Phase 4: new pages and content (ongoing)**
- Team & pay, analytics and photo-editor pages.
- Comparison pages.
- P0/P1 blog posts (§7.4).
- Testimonials once collected.

**Measure:**
- trial starts per visitor, per page
- clicks on the Features menu and /features
- video play rate and completion
- add-on calculator use
- organic impressions and clicks per page (Search Console on shootportal.app)
- AI referrals (chat.openai.com, perplexity.ai in analytics referrers)
