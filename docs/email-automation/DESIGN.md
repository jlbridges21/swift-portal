# Lifecycle email automation: build contract

The plan is the Claude Doc "ShootPortal Email Marketing Revamp" (sequences A to G, partners P1 to P9, design tokens, subject lines). This file is the build contract. Four builders work in parallel in the same checkout on separate files. Types are in `src/lib/lifecycle/types.ts` and the schema is in `supabase/migration-v150-email-automation.sql`. Change neither without the integrator.

## Ground rules for every builder

- **Never commit, push, switch branches or run `git add`.** The integrator stages and commits.
- **Never write to the live database.** `.env.local` points at production, and migration v150 is NOT applied. Code must degrade gracefully when the v150 tables are missing (Postgres `42P01` or PostgREST `PGRST205`): return empty results and send nothing.
  - Read-only queries for checking are fine.
  - No load tests: the production database is small and fragile.
- **Never send email.** The `RESEND_API_KEY` in `.env.local` is live. Only render HTML.
- **Never run the dev server.** The integrator verifies.
- When done, `npx tsc --noEmit -p .` and `npx eslint <your files>` must be clean.
- **Copy rules:**
  - No em dashes or en dashes anywhere in email copy.
  - No exclamation marks in subjects. No ALL CAPS.
  - At most one emoji, and only in celebration subjects (A5, F1).
  - Subjects 30 to 50 characters. Preheaders 40 to 90 characters, adding information rather than repeating the subject.
- **Founder voice:** Jackson, a real estate and drone photographer on the Gulf Coast. He built ShootPortal because a Google Drive link made his work look cheaper than it was, and clients complimented his delivery process more than his photos.
  - Never mention income or that he builds with AI.
  - Never date his early drone jobs.
- **Product facts:**
  - Plan "Studio", $29/mo, or annual at $24/mo ($288 a year).
  - 14-day trial.
  - Trial intro offer: $5 off for 3 months, so $24/mo for 3 months, then $29. Annual: $25 off the first year, so $263.
  - Comeback offer for expired trials or canceled accounts: $9 first month.
  - Price rises on 2027-01-30. From 2026-12-30, the pitch is "Lock in $29"; existing customers keep $29.
  - Referral: give $25, get a free month.
  - "Save up to $85" = annual plus the intro discount vs a year of monthly.
  - Features: client delivery galleries, branding, booking page with instant quotes, payments (pay to unlock downloads), website with town pages and a service-area map, property websites, team members and team pay, Academy videos.
  - There is no client import, no SMS and no "client viewed your gallery" alert. Don't promise them.
- **Footer mailing address:** read `process.env.PLATFORM_MAILING_ADDRESS`. Never hard-code it. If it's empty, omit the line.
- **Headshot:** `public/icons/headshot.png` in the main checkout is 1.8 MB. The integrator adds a 96 px copy at `public/email/jackson-96.jpg`. Reference that path through the site URL.

## Ownership

| Builder | Owns (creates or edits only these) |
| --- | --- |
| Engine | `src/lib/lifecycle/{registry,context,conditions,links,render,send,store,engine,triggers,preview}.ts`, `src/app/api/cron/lifecycle/route.ts`, the `vercel.json` cron entry, `src/lib/platform-email.ts` (new design for the existing platform emails), `src/lib/platform-lifecycle.ts` (skip legacy templates that an active sequence replaces), the Resend webhook handler if click and bounce events for platform mail need recording |
| Copy | `src/lib/lifecycle/sequences/*.ts` (one file per sequence plus `index.ts`) |
| Actions | `src/app/api/lifecycle/**` (one-click actions, click redirect, List-Unsubscribe-Post), `src/app/email-preferences/**`, the comeback offer at checkout, the customer referral program (codes, capture at signup, rewards, an in-app referral card), the "Delivered with ShootPortal" footer on client galleries and client emails with an on/off setting |
| Console UI | `src/app/platform/automations/**`, `src/app/platform/growth/**`, `src/app/api/platform/automations/**`, `src/components/platform/automations/**`, `src/components/platform/growth/**`, `src/lib/lifecycle/{console-data,metrics}.ts`, `src/lib/platform-console-nav.ts`, `src/components/platform/platform-console-shell.tsx` (icons), `src/lib/platform-email-log.ts`, `src/app/platform/emails/**`, `package.json` (adds `@xyflow/react` at an exact version) |

Already written by the integrator (import, don't rewrite): `types.ts`, `tokens.ts` (`signLifecycleToken`, `verifyLifecycleToken`), `milestones.ts` (`recordMilestone`, `hasMilestone`), `sequences/index.ts` (stub `SEQUENCES`).

## Interfaces between builders (exact exports)

### Engine exports

```ts
// registry.ts
export function getSequences(): SequenceDefinition[];            // SEQUENCES from ./sequences
export function getSequence(key: string): SequenceDefinition | undefined;
export function getStep(seq: SequenceDefinition, stepKey: string): SequenceStep | undefined;

// store.ts  (all tolerate missing v150 tables)
export async function getSequenceStates(): Promise<Record<string, { status: SequenceStatus; activatedAt: string | null; updatedAt: string | null; updatedBy: string | null }>>;
export async function setSequenceStatus(key: SequenceKey, status: SequenceStatus, actor: string): Promise<void>;
export async function getStepOverrides(): Promise<Record<string, { subject?: string | null; preheader?: string | null; body?: string | null; updatedAt: string }>>; // key `${seq}:${step}`
export async function saveStepOverride(input: { sequenceKey: string; stepKey: string; subject?: string | null; preheader?: string | null; body?: string | null; actor: string }): Promise<void>;
export async function recordStepEvent(input: { enrollmentId?: string | null; sequenceKey: string; stepKey: string; subjectId: string; kind: StepEventKind; detail?: Record<string, unknown>; resendEmailId?: string | null; recipient?: string | null; subjectLine?: string | null }): Promise<void>;
export function applyOverride(content: EmailContent, o?: { subject?: string | null; preheader?: string | null; body?: string | null }): EmailContent;

// context.ts
export type LifecycleContext = {
  audience: LifecycleAudience;
  subjectId: string;
  recipients: string[];            // lowercase, deduped; first is primary
  timeZone: string;                // IANA, default "America/Chicago"
  vars: Record<LifecycleVariable, string>;
  flags: Partial<Record<ConditionKey, boolean>>;
  setup: { branding: boolean; project: boolean; delivery: boolean; booking: boolean; payments: boolean };
  stats: { projects: number; deliveries: number; clients: number; bookingRequests: number; photos: number; paymentsCollectedCents: number };
  dates: { trialEndsAt: string | null; periodEnd: string | null; cardExpiry: string | null; firstDeliveryAt: string | null; firstPaidAt: string | null };
  referralUrl: string | null;
};
export async function buildBusinessContext(businessId: string, now?: Date): Promise<LifecycleContext | null>;
export async function buildPartnerContext(partnerId: string, now?: Date): Promise<LifecycleContext | null>;
export function sampleBusinessContext(): LifecycleContext;     // Coastal Light Media demo values, for previews

// render.ts
export function renderLifecycleEmail(input: {
  step: EmailStep; content: EmailContent; ctx: LifecycleContext;
  link: (key: LifecycleLinkKey) => string;
}): { subject: string; preheader: string; html: string; text: string };

// links.ts
export function buildLinkResolver(input: { ctx: LifecycleContext; sequenceKey: string; stepKey: string; enrollmentId?: string | null; preview?: boolean }): (key: LifecycleLinkKey) => string;
//  - action links (extend, reopen, reason:*, nps:*, keepPosted, stopEmails, keepAccount) → `${site}/api/lifecycle/a?t=<token>` (token.a = action, token.v = value)
//  - every other link → `${site}/api/lifecycle/c?t=<token>` where token.a = "click", token.v = destination path or URL with UTM tags
//    (utm_source=lifecycle, utm_medium=email, utm_campaign=<sequence>, utm_content=<step>)
//  - preview: true → plain destination URLs, no tokens
export function destinationFor(key: LifecycleLinkKey, ctx: LifecycleContext): string; // absolute URL

// preview.ts
export async function renderStepPreview(input: { sequenceKey: string; stepKey: string; businessId?: string | null }): Promise<{ subject: string; preheader: string; html: string; text: string; usedSample: boolean } | null>;

// engine.ts
export async function runLifecycleEngine(opts?: { now?: Date; dryRun?: boolean; onlySequence?: SequenceKey; limit?: number }): Promise<{ enrolled: number; advanced: number; sent: number; skipped: number; errors: string[]; dryRun: boolean }>;
export async function countEligibleExisting(key: SequenceKey): Promise<number>;           // subjects matching the trigger now, not enrolled
export async function enrollExisting(key: SequenceKey, actor: string): Promise<number>;    // enrolls them (manual)
export async function enrollSubject(input: { sequenceKey: SequenceKey; subjectType: LifecycleAudience; subjectId: string; cycleKey?: string; manual?: boolean }): Promise<string | null>; // enrollment id
export async function evaluateCondition(test: ConditionKey, ctx: LifecycleContext): boolean;  // re-exported from conditions.ts
```

### Engine behavior

- **Cron:** `/api/cron/lifecycle` every 10 minutes (`*/10 * * * *`), protected by `CRON_SECRET` the same way the existing crons are.
- **Each run:**
  1. Record milestones from source data.
  2. Enroll new subjects for **active** sequences, only those whose trigger time is at or after `activated_at`.
  3. Advance due enrollments (`next_run_at <= now`, at most 200 a run), following steps until a wait. Sequence goals are checked first; if reached, the enrollment status becomes `goal`.
- **Milestones from source data:**
  - `first_delivery`: the earliest `email_events` row with `event_type = 'sent'` and `email_type IN ('deliverables_uploaded', 'project_delivery')` for the business. Fallback: the earliest `projects.delivery_date` with status `delivered`.
  - `first_paid`: the earliest `billing_conversion_events` row of type `subscription_payment_succeeded`, `trial_converted_to_paid` or `immediate_subscription_activated`.
  - `trial_expired`: `trial_ends_at` + 3 days passed without paying.
  - `won_back`: `first_paid` more than 3 days after `trial_ends_at`.
  - `switched_to_annual`: `business_billing_journey.subscription_interval` changes from monthly to annual, with `lifecycle_subject_state` holding the last seen value.
  - `canceled`: the business is canceled.
- **Email steps:**
  - Marketing-stream emails skip (`skipped` event) when the address is unsubscribed or that category is off, or when the cap would be broken: at most 1 marketing email per subject per 20 hours and 4 per 7 days. Capped emails retry in 20 hours; they aren't dropped.
  - Billing-stream emails always send.
  - **From:**
    - marketing: `Jackson at ShootPortal <jackson@shootportal.app>`;
    - billing: `ShootPortal Billing <billing@shootportal.app>`;
    - partner emails: `Jackson at ShootPortal`.
  - **Reply-To:** `PLATFORM_REPLY_TO`.
  - **Headers:** marketing sends `List-Unsubscribe: <https://www.shootportal.app/api/lifecycle/unsubscribe?t=…>, <mailto:jackson@shootportal.app?subject=unsubscribe>` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`.
  - **Body:** always include a plain-text part. Tags: `email_identity=platform`, `email_type=lifecycle`, `sequence=<key>`, `step=<key>`.
  - **Record keeping:** save the exact HTML with `savePlatformEmailSnapshot`. Record a `sent` event with `resend_email_id`, `recipient` and `subject_line`.
- **Wait steps:**
  - Day waits land at 9:30 AM local time in the subject's time zone (business settings time zone, else America/Chicago).
  - `until` waits compute from `ctx.dates` and skip straight on if the moment has passed.
- **Legacy emails:** while a sequence is active, the old daily job skips every template in its `replacesLegacy`.
- **Dry run:** `runLifecycleEngine({ dryRun: true })` must be pure reads. It returns what it would do and writes nothing.

### Copy exports

`src/lib/lifecycle/sequences/index.ts` exports `SEQUENCES: SequenceDefinition[]` in lifecycle order:
- A `trial_activation`;
- B `trial_conversion`;
- C `winback` (including the C2 reason branches as condition steps);
- D `nurture` (welcome-back plus seasonal pushes; the monthly newsletter is a manual broadcast, out of scope);
- E `customer_onboarding`;
- F `customer_growth`;
- G `dunning`;
- G `cancellation`;
- P `partners`.

Every step graph must be valid: each `next`, `yes`, `no`, `onEvent` and `onTimeout` points at a step key in the same sequence or is omitted (end). Each sequence lists the legacy keys it replaces:
- B: `trial_ending_7d`, `trial_ending_3d`, `trial_ending_1d`, `trial_ended`.
- G dunning: `payment_failed`, `payment_failed_followup`.
- G cancellation: `subscription_canceled`.

### Actions behavior

- **`GET /api/lifecycle/a?t=`:** verifies the token and does the action. Every action lands on a small branded confirmation page with one next-step button (`src/app/email-preferences/done`-style page or query params on the preferences page).
  - `extend`: +7 days on `trial_ends_at`, once per business (milestone `trial_extended`).
  - `reopen`: an expired trial becomes trialing for 7 days, once (milestone `trial_reopened`).
  - `reason:*`: sets `email_preferences.leave_reason` and records a `clicked` event.
  - `nps:*`: sets `nps_score` and `nps_at`.
  - `keepPosted`: sets tips on and offers on, and clears the unsubscribe.
  - `stopEmails`: unsubscribes from marketing.
  - `keepAccount`: Stripe `cancel_at_period_end = false` through the existing billing helpers.
- **`GET /api/lifecycle/c?t=`:** records a `clicked` event (best-effort) and redirects 302 to `token.v`, but only to our own site. Never an open redirect.
- **`POST /api/lifecycle/unsubscribe?t=`** (RFC 8058) unsubscribes. **GET** shows the preferences page.
- **`/email-preferences?t=`:** checkboxes for Tips and product news, Offers, and Unsubscribe from all marketing, with a note that billing and account emails always send.
- **Comeback offer:**
  - Expired or canceled businesses can check out with $20 off the first month (so $9), through a checkout flag (`?offer=comeback`) next to the existing intro offer and Stripe coupon code.
  - Ineligible businesses fall back to normal pricing.
- **Referral program:**
  - Every business gets a `referral_code` (lazily, the first time it is needed).
  - A public link `/r/<code>` sets a referral cookie like the partner cookie, then lands on `/signup`.
  - Signup records `referred_by_business_id` and a `referral_rewards` row (source `link` or `gallery`) plus milestone `referred_signup`, and gives the new business $25 off its first payment.
  - When the referred business first pays, the reward becomes `paid`, and the referrer gets one month of credit (Stripe customer balance credit equal to their monthly price), then `applied`.
  - Partner referrals win when both cookies exist.
  - An in-app card on the billing page shows the link, the counts and the rewards.
- **"Delivered with ShootPortal":** a small footer link on client gallery and delivery pages and in client emails. It points to `/r/<code>?src=gallery`. It's on by default, with a toggle in the business's settings (stored in existing settings JSON; no migration).

### Console UI behavior

- **Nav, Growth group:**
  - Analytics;
  - **Lifecycle metrics** (`/platform/growth`);
  - **Automations** (`/platform/automations`);
  - Sent emails;
  - Lifecycle emails (rename the label to "Legacy email templates").
- **`/platform/automations`:**
  - An overview canvas of the whole lifecycle, with each sequence as a node showing enrolled now, sent in the last 30 days, goal rate and an on/off status pill, linked by the stage transitions.
  - Below it, a list with an Active/Paused toggle (ConfirmAction showing what will happen) and "Enroll existing (N eligible)".
- **`/platform/automations/[key]`:** a GHL-style canvas built on `@xyflow/react`, laid out top-down. It has zoom, pan, a minimap, fit-view and a Draft/Active toggle in the top bar.
  - **Node types:**
    - Trigger: entered all-time.
    - Email: code, label, subject; sent, clicked % and "N here" if waiting before send.
    - Wait: "Wait 2 days" or "Until 3 days before trial ends"; how many are waiting now.
    - Condition: if/else, with Yes/No edge labels and counts each way.
    - Wait-for: event or timeout.
    - Exit/goal: counts.
  - **Clicking a node** opens a side panel:
    - details;
    - an exact email preview (iframe of `renderStepPreview`, with a business picker defaulting to sample data);
    - copy editing of subject, preheader and body (saved as an override);
    - who is on this step now (links to businesses);
    - recent sends with the exact sent-email preview modal.
- **`/platform/growth`:** the five plan metrics, each a tile with value, target, previous-period change and a drill-down list of businesses (DrillSheet). There is a PeriodPicker, a weekly trend chart, and definitions in a ⋯ menu.
  - **Trial to paid:** trials whose trial ended in the period, paid within trial end + 3 days. Target 55 to 60%.
  - **First gallery within 7 days:** trials started in the period that delivered within 7 days of signup. Target 70%.
  - **Expired trials won back:** expired trials that paid in the period. Target 10 to 15% of expired in the last 90 days.
  - **Monthly to annual:** switches in the period, over monthly payers. Target 20 to 30%.
  - **New trials from customer referrals:** referred trials over all trials in the period. Target 15 to 20%.
  - These compute from source tables (as in the engine milestone definitions), so they work for history before v150 exists, falling back gracefully.
- **Sent emails page:** include automation sends from `lifecycle_step_events` (kind `sent`) as a third source, "Automation", with the sequence and step code, previewable through `platform_email_snapshots` by `resend_email_id`.
