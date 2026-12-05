# Blog accuracy and SEO rewrite (2026-12-05)

I reread and rewrote all 28 articles in `src/content/blog/` against the fact sheet (`src/lib/product-facts.ts`) and the competitor file (`src/lib/compare/competitors.ts`, checked 2026-12-03). Slugs and publish dates are unchanged, so indexed URLs keep working. Every article now has `updatedAt: 2026-12-05`.

## What was wrong across the blog

Most articles were written before the Business Website, service area (town) pages, SEO & Visibility, Instant Booking and drive-time scheduling existed, or before their latest versions.

- **Getting found was missing.** Few posts mentioned town pages, the area map, the SEO dashboard or Search Console. The ShootPortal story started at the request form, not at Google.
- **Booking was described as propose-and-counter only.** Instant Booking (off, optional or required, built from hours, service lengths, buffers, existing shoots, Google/Outlook busy times and real drive time) was absent or thin.
- **Stale product claims**, for example:
  - Property websites "in Modern, Luxury or Coastal". There are now six designs.
  - The status ran "For Sale to Sold". It now runs Coming Soon to Sold.
  - The photo editor was "JPEG only, up to 200 photos". It now opens about 40 RAW formats (by editing the embedded full-size image) and merges HDR.
  - "Print" downloads. These are now full-size, MLS-size (2048px) and ZIP.
  - "About 25 permissions". There are more than two dozen (31).
  - "Unlimited staff". The correct wording is "not limited".
  - A request "creates the client's portal account". Clients never need an account.
  - Assignment "is manual". Best-fit assignment by drive, workload and services also exists.
- **Travel-fee "optional cap".** In the code the maximum is always set, and a trip over it gets no automatic fee: you quote it by hand. Every post and the fact sheet now say that.
- **Competitor claims not backed by `competitors.ts`** were corrected or marked "Not stated":
  - Tonomo was listed as having no property websites.
  - Aryeo was described as "Zillow-owned" and "only Showcase platform".
  - HDPhotoHub "credits".
  - Spiro billing integrations.
  - Aryeo travel-fee modes and territories.
- **Readers were still sent to competitors** in a few places, for example "Showit, Squarespace or Wix may fit better" and a Filestage/Ziflow pick. Those lines are removed.
- **Unverifiable FAA numbers** (fees, renewal periods, the accident-report threshold) are replaced with links to the FAA and eCFR.

## What changed in every article
- **New sections, where relevant:** getting found (website, town pages, technical SEO, the dashboard), booking with drive time (always framed as optional), and travel fees by driving distance with worked examples.
- **Delivery posts** now show delivered work feeding the portfolio and town pages in one click, and listings becoming property websites and Social Media Kits.
- **SEO basics:**
  - seoTitle is 60 characters or fewer, with the keyword up front.
  - The description is 120 to 160 characters.
  - The keyword appears in the H1 and the first 100 words.
  - H2s are written as the questions people search.
  - Each post has 7 or 8 FAQs with schema text.
  - Each post has 4 to 12 internal blog links plus feature-page links.
- **Distinct intents** for overlapping posts. For example, the four delivery posts are now a listing-delivery listicle, an all-media listicle, a how-to guide, and a "leave Drive/Dropbox" guide.
- **Conversion pieces:** real screens (including the new city page, area map, SEO dashboard and Instant Booking captures), an InlineCta, ProductCallouts, a TrialCard and an objection-handling section. Prices come only from the live plan.
- **Style:** no em dashes or arrows, no ranking promises ("nobody can guarantee a ranking" is stated plainly), and no invented stats or testimonials.

## Shared components
- `AllInOnePlatform` panel:
  - New tiles for "City pages & local SEO" and "Instant Booking".
  - The website tile mentions six designs, and property websites now show six designs.
  - Social Media Kit naming is fixed.
- `BookingFlowDiagram` has a new optional "Books an open time" step.
- `WorkflowCoverageMap` lists city pages under Request.
- `TrialPlan` has a new "Get found locally" step.
- `AppScreen`/`PhoneScreen` accept an image `src`. Ten new screens reuse the captures in `public/solutions/growth/`.
- The blog index description and band copy now mention local SEO and town pages.

## Scores (conversion and SEO potential, 1 to 10; writers' self-assessment, spot-checked)

| Article | Before | After |
|---|---|---|
| local-seo-for-real-estate-photographers | 6 | 9 |
| best-website-builder-for-real-estate-photographers | 5 | 9 |
| how-to-get-real-estate-photography-clients | 6 | 9 |
| how-to-sell-property-websites-to-agents | 7 | 9 |
| how-to-start-real-estate-photography-business | 6.5 | 9 |
| how-to-start-drone-photography-business | 7 | 9 |
| real-estate-photography-pricing-guide | 7 | 9 |
| drone-photography-pricing-guide | 7 | 9 |
| best-real-estate-photography-software | 6.5 | 9 |
| best-aryeo-alternatives | 6 | 9 |
| best-hdphotohub-alternatives | 6 | 8.5 |
| shootportal-vs-aryeo-vs-hdphotohub | 6.5 | 9 |
| best-real-estate-photography-booking-software | 7 | 9 |
| real-estate-photography-automation | 7 | 9 |
| photography-workflow-automation | 6.5 | 8.5 |
| best-drone-business-management-software | 6.5 | 9 |
| best-photography-crm-software | 6 | 8.5 |
| real-estate-photography-client-management | 6.5 | 8.5 |
| best-photography-client-portals | 6.5 | 8.5 |
| how-to-create-photography-client-portal | 6.5 | 8.5 |
| best-real-estate-photography-delivery-software | 6 | 9 |
| best-photo-video-delivery-platforms | 6 | 8.5 |
| how-to-deliver-real-estate-photos | 7 | 9 |
| google-drive-vs-dropbox-photo-delivery | 6 | 8.5 |
| get-paid-before-delivering-real-estate-photos | 6 | 9 |
| best-photography-invoicing-software | 7 | 9 |
| best-video-review-approval-software | 7 | 8.5 |
| how-to-send-large-video-files-to-clients | 7.5 | 9 |

## Not verified
- **Vendors outside `competitors.ts`** still carry their October 15, 2026 facts. Posts that use them say so and keep `factsVerifiedAt: 2026-10-15`. These include Rela, Fotello, Tourbuzz, RTV, PhotoFounder, Pixieset, Studio Ninja, Frame.io, Vimeo, Dropbox, WeTransfer, MASV, QuickBooks, FreshBooks and Square invoices.
- **Booking competitors** were rechecked on their official pages on 2026-12-05: Acuity, Calendly, Square Appointments, Setmore, Jobber, Housecall Pro, Dronedesk, AirData, DroneDeploy and Pix4D.
- **faa.gov blocked automated fetches**, so the FAA facts are links rather than numbers.
- **The booking post's worked example** uses code defaults that aren't on the fact sheet: a 30-minute fallback drive for addresses that can't be routed, and a safety margin.
- **Page dates script:** `scripts/update-page-dates.mjs` fails when the repo path has a space (it doesn't decode `URL.pathname`). Blog sitemap dates come from `updatedAt`, so they don't need the script.
