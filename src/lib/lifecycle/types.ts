/**
 * Lifecycle email automation: the shared contract.
 *
 * Sequences are defined in code (src/lib/lifecycle/sequences/*.ts) as a small graph of steps,
 * like a GHL / Zapier workflow: a trigger, then emails, waits, if/else conditions and goals.
 * The database only holds what changes at runtime: each sequence's on/off status, copy edits,
 * enrollments (who is on which step) and the event log. See docs/email-automation/DESIGN.md.
 *
 * Every builder codes against this file. Change it only with the integrator.
 */

/** Who a sequence emails. */
export type LifecycleAudience = "business" | "partner";

/** The sequences, in lifecycle order. Letters match the plan doc. */
export type SequenceKey =
  | "trial_activation" // A
  | "trial_conversion" // B
  | "winback" // C
  | "nurture" // D
  | "customer_onboarding" // E
  | "customer_growth" // F
  | "dunning" // G1 to G5
  | "cancellation" // G6 to G9
  | "partners" // P1 to P9
  | "data_retention" // H1 to H7: 90-day deletion notices after access ends
  | "price_lock_in" // L1 to L5: "lock in $29" before the price change
  // Growth gaps (docs/email-automation/GROWTH-GAPS.md). All start paused.
  | "checkout_recovery" // K: started checkout or chose "subscribe now", never paid
  | "card_expiring" // X: the card on file expires before the next renewal
  | "annual_renewal" // J: annual renewal notices from year two on (F covers year one)
  | "at_risk" // S: a paying customer gone quiet for 21 days
  | "nps_followup" // N: a 0 to 8 NPS answer gets a personal follow-up
  | "referral_signup" // R: your referral link brought in a trial
  | "referral_reward" // V: your referral subscribed, you earned a free month
  | "customer_anniversary" // Y: every year as a customer, from year one on
  | "partner_quarterly" // Q: partners after the six monthly reports
  | "monthly_update" // U: the monthly product update, sent once Jackson writes it
  // Alerts to the founder (not to the subject). See src/lib/lifecycle/founder-alerts.ts.
  | "founder_new_signup" // O1: a new business signed up (trial or subscribe now)
  | "founder_new_customer"; // O2: a business made its first payment (monthly or annual, and how much)

/**
 * What puts a subject into a sequence. The engine checks triggers every run; a subject enters at
 * most once per (sequence, cycle). Only subjects whose trigger happened after the sequence was
 * switched on enter automatically; older ones are offered in the console as "Enroll existing".
 */
export type TriggerKey =
  | "trial_started" // business on a trial (signup_path trial or trial_ends_at set), not paying
  | "trial_activated" // trial business whose first delivery happened (or day 5 of trial)
  | "trial_expired" // trial ended without paying
  | "dormant" // expired 90+ days, still subscribed to news
  | "became_paying" // first successful payment (cycle = none)
  | "paying_60_days" // paying for 60+ days
  | "payment_failed" // subscription past_due (cycle = period end date)
  | "card_expiring" // default card expires within 30 days (cycle = exp YYYY-MM)
  | "subscription_canceled" // cancel requested or canceled (cycle = cancel date)
  | "low_usage" // paying, no admin login for 21 days (cycle = month)
  | "partner_approved" // partner approved (cycle = none)
  | "access_ended" // trial ended unpaid, subscription ended, or unpaid (cycle = access_ended_at date)
  | "price_lock_in_window" // not paying, not comped, while the lock-in campaign runs (pricing-schedule.ts); cycle = price change key
  | "checkout_abandoned" // a checkout started 2h to 14 days ago (or a "subscribe now" signup) and still not paying; cycle = checkout date
  | "annual_renewal_upcoming" // annual plan renews within 35 days, customer for 400+ days; cycle = renewal date
  | "nps_low" // answered the NPS question 0 to 8 in the last 14 days; cycle = answer date
  | "referral_signed_up" // a business signed up through this business's referral link; cycle = referred business id
  | "referral_paid" // that referred business subscribed (the referrer earned a free month); cycle = referred business id
  | "paying_anniversary" // each full year since the first payment, still paying; cycle = "year-N"
  | "partner_quarter" // partner approved 200+ days ago, once a quarter; cycle = "YYYY-Qn"
  | "monthly_update" // the U1 copy was saved this month in the console; cycle = "YYYY-MM"
  | "business_signed_up"; // a new business account was created (trial or "subscribe now"), not comped; at = created_at

/**
 * Yes/no questions a condition step can ask about a subject. Evaluated against LifecycleContext.
 */
export type ConditionKey =
  | "has_project"
  | "has_branding"
  | "has_delivery"
  | "has_booking_page"
  | "has_payments"
  | "website_edited"
  | "has_team"
  | "is_paying"
  | "trial_extended"
  | "trial_reopened"
  | "features_lt_3"
  | "is_monthly"
  | "is_annual"
  | "renews_within_30_days"
  | "nps_promoter" // answered 9 or 10
  | "nps_answered"
  | "reason_price"
  | "reason_time"
  | "reason_feature"
  | "reason_switch"
  | "reason_answered"
  | "partner_has_clicks"
  | "partner_has_trials"
  | "payment_recovered"
  | "data_purged" // the 90-day purge has run
  | "retention_exempt" // a super admin exempted this business from deletion
  | "can_reopen" // an expired, never-paid trial that hasn't used its one free 7-day reopen
  | "on_trial" // a live (not yet ended) trial, not paying
  | "nps_detractor"; // answered 0 to 6

/** Outcomes that end a sequence early (counted as "goal reached"). */
export type GoalKey =
  | "first_delivery"
  | "paid"
  | "reactivated" // expired trial reopened or paid
  | "payment_recovered"
  | "cancel_reverted"
  | "features_3" // 3+ features in use
  | "partner_first_trial";

/** Placeholders an email may use. All are strings; empty when unknown. */
export type LifecycleVariable =
  | "firstName"
  | "businessName"
  | "planName"
  | "price" // "$29"
  | "projectCount"
  | "deliveryCount"
  | "clientCount"
  | "bookingRequestCount"
  | "photoCount"
  | "paymentsCollected" // "$1,240"
  | "featureCount"
  | "setupDone" // "4"
  | "trialEndDate" // "December 18"
  | "trialEndDay" // "Friday"
  | "daysLeft"
  | "pauseDate"
  | "endDate"
  | "renewalDate"
  | "renewalAmount"
  | "amount" // failed / due amount
  | "cardLast4"
  | "cardExpiry" // "03/27"
  | "milestone" // "50"
  | "month" // "December"
  | "partnerName"
  | "commissionRatePct"
  | "payoutAmount"
  | "payableAmount"
  | "periodLabel"
  | "clicks"
  | "trials"
  | "earned"
  | "deletionDate" // "March 4, 2027": when client data, projects and media will be deleted
  | "daysUntilDeletion" // "30"
  | "accessEndedDate" // "December 4, 2026"
  | "storageSize" // "4.2 GB" of media stored
  // Prices (src/lib/pricing-schedule.ts). A paying subject sees the prices they subscribed under;
  // everyone else sees what a new subscriber pays today. Never type a price into copy: use these.
  | "priceAnnual" // "$288" a year
  | "priceAnnualMonthly" // "$24" a month, billed yearly
  | "priceYearOfMonthly" // "$348": 12 months of monthly
  | "annualSavings" // "$60" a year on annual vs monthly
  | "introPrice" // "$24": Subscribe & Save monthly price for the first 3 months
  | "introAnnualPrice" // "$263": Subscribe & Save first year on annual
  | "introAnnualSavings" // "$85": first annual year vs a year of monthly
  | "comebackPrice" // "$9": the comeback first month
  | "lockInPrice" // "$29": the price that can be locked in before the change
  | "newPrice" // "$39": the price for new subscribers after the change
  | "newPriceAnnual" // "$390"
  | "priceChangeDate" // "January 30"
  | "lockInLastDay" // "January 29"
  | "lockInYearlySavings" // "$120": (new - locked-in monthly price) x 12
  | "customerYears" // "2": full years since the first payment
  // Founder alerts only (filled by attachFounderAlertVars, empty elsewhere).
  | "accountName" // "Maya Torres": the owner's full name, else their email
  | "accountEmail" // "maya@coastallightmedia.com"
  | "signupDate" // "December 6, 2026 at 2:14 PM CT"
  | "signupPath" // "Started the 14-day free trial" / "Chose to pay now and skip the trial"
  | "referredBy" // "A partner referral" / "A customer referral" / "Direct signup"
  | "billingInterval" // "Monthly" / "Annual"
  | "recurringPrice" // "$29 a month" / "$288 a year ($24 a month)"
  | "firstCharge" // "$24 on December 6, 2026 (intro discount applied)"
  | "conversionPath"; // "Converted from the free trial on day 9" / "Paid right away, no trial"

/**
 * Links an email can point at. The engine turns each into a tracked, signed URL with UTM tags.
 * "extend", "reopen", "reason:*" and "nps:*" are one-click actions (src/app/api/lifecycle/...).
 */
export type LifecycleLinkKey =
  | "dashboard"
  | "newProject"
  | "branding"
  | "bookingPage"
  | "payments"
  | "website"
  | "seoVisibility" // Sites → SEO & Visibility
  | "calendar" // Shoot Calendar
  | "media" // Media library
  | "propertyWebsites" // Sites → Property websites
  | "photoEditor"
  | "team"
  | "billing"
  | "checkoutIntro" // subscribe with the trial intro offer applied
  | "checkoutAnnual"
  | "checkoutComeback" // $9 first month for expired/canceled
  | "checkoutBest" // the best way in for this subject: intro offer on a live trial, else the comeback offer
  | "switchAnnual"
  | "updateCard" // Stripe customer portal, payment method page
  | "keepAccount" // undo a pending cancellation
  | "extend" // +7 days, once per trial
  | "reopen" // reopen an expired trial for 7 days, once
  | "reason:price"
  | "reason:time"
  | "reason:feature"
  | "reason:switch"
  | "nps:0" | "nps:1" | "nps:2" | "nps:3" | "nps:4" | "nps:5" | "nps:6" | "nps:7" | "nps:8" | "nps:9" | "nps:10"
  | "keepPosted" // stay on monthly news
  | "stopEmails" // unsubscribe from marketing
  | "academy"
  | "walkthroughVideo"
  | "setupCall"
  | "featureRequest"
  | "compare"
  | "referral" // the business's referral page / link
  | "review" // Google Business Profile review link
  | "partnerDashboard"
  | "partnerKit"
  | "partnerPayouts"
  | "partnerPayoutSetup"
  | "platformBusiness"; // the business in the super admin console (/platform/businesses/<id>)

/** Ready-made content blocks the designed template can render from LifecycleContext. */
export type EmailBlock =
  | "stats" // projects, deliveries, clients, booking requests
  | "setup" // the 5-step setup bar
  | "offerIntro" // trial intro offer card ($24/mo x3 or $263 first year)
  | "offerComeback" // $9 first month card
  | "offerAnnual" // $288/yr vs $348 card
  | "reasons" // four one-click reason buttons (C2)
  | "nps" // 0 to 10 one-click score row
  | "milestone" // big milestone number badge
  | "report" // monthly usage report table
  | "yearReview" // renewal: the year in numbers
  | "featureCards" // E3: tools used / not used
  | "partnerStats" // P5: clicks, trials, paying, earned
  | "offerBest" // offerIntro on a live trial, else offerComeback
  | "priceLockIn" // two-column card: lock in the current price before the change vs the new price after
  | "deletionNotice"; // red-bordered card: deletion date, days left, what gets deleted (projects, photos, clients, storage size), how to keep it

export type EmailTemplateKind = "designed" | "letter";

/** billing = account mail, always sent; marketing = respects preferences, caps and quiet hours. */
export type EmailStream = "billing" | "marketing";

/** Which preference group an email belongs to (marketing stream only). */
export type EmailCategory = "tips" | "offers" | "account";

export type EmailContent = {
  subject: string;
  preheader: string;
  /** Small indigo label above the headline (designed only), e.g. "Day 3 of your trial". */
  eyebrow?: string;
  /** Designed only. Letters have no headline. */
  headline?: string;
  /**
   * Body in a tiny markdown: paragraphs split by a blank line, **bold**, [text](link:key) or
   * [text](https://...), "- " bullets. {{variable}} placeholders allowed anywhere.
   */
  body: string;
  /** Designed: rendered as a button. Letters: rendered as an inline link paragraph. */
  cta?: { label: string; link: LifecycleLinkKey };
  /** A plain link under the button. */
  secondary?: { label: string; link: LifecycleLinkKey };
  /** Blocks rendered after the body, before the CTA, in order. */
  blocks?: EmailBlock[];
  /** P.S. line under the signature. */
  ps?: string;
};

export type EmailStep = {
  kind: "email";
  key: string;
  /** Plan-doc code shown on the canvas, e.g. "A1". */
  code: string;
  label: string;
  template: EmailTemplateKind;
  stream: EmailStream;
  category: EmailCategory;
  content: EmailContent;
  next?: string;
};

export type WaitStep = {
  kind: "wait";
  key: string;
  label: string;
  /** Wait a fixed time, or until a moment relative to the subject's dates. */
  wait:
    | { days?: number; hours?: number }
    | { until: "trial_end" | "period_end" | "renewal" | "card_expiry" | "deletion" | "price_change"; offsetDays: number };
  /** Send at 9 to 10 AM in the subject's time zone after the wait (default true for days). */
  alignToMorning?: boolean;
  next?: string;
};

export type ConditionStep = {
  kind: "condition";
  key: string;
  label: string;
  test: ConditionKey;
  yes: string;
  no: string;
};

/** Waits until an event happens or a timeout passes, whichever first (e.g. "first delivery or day 9"). */
export type WaitForStep = {
  kind: "waitFor";
  key: string;
  label: string;
  event: GoalKey;
  timeout: { days: number };
  onEvent: string;
  onTimeout: string;
};

export type ExitStep = { kind: "exit"; key: string; label: string; moveTo?: SequenceKey };

export type SequenceStep = EmailStep | WaitStep | ConditionStep | WaitForStep | ExitStep;

export type SequenceDefinition = {
  key: SequenceKey;
  /** Plan-doc letter: "A", "B", ... "P". */
  letter: string;
  name: string;
  description: string;
  audience: LifecycleAudience;
  trigger: TriggerKey;
  /** Reaching this goal at any point ends the enrollment as "goal reached". */
  goal?: GoalKey;
  /** Human sentence for the goal, shown on the canvas. */
  goalLabel?: string;
  /** First step key after the trigger. */
  entry: string;
  steps: SequenceStep[];
  /** Legacy platform_email_templates keys this sequence replaces. While the sequence is active, the old daily job skips them. */
  replacesLegacy?: string[];
  /**
   * A dated campaign. It switches itself on at `startsAt` (unless a super admin paused it in the
   * console) and sends nothing from `endsAt`: emails still due then are skipped, so a "last day"
   * email can never arrive late.
   */
  schedule?: { startsAt: ScheduleEdge; endsAt: ScheduleEdge };
  /**
   * A broadcast sent by hand (/platform/updates): its enrollments are sent even while the sequence
   * is paused. Being switched on still controls automatic enrollment by its trigger.
   */
  manualSend?: boolean;
  /**
   * An internal alert to the founder: every email goes to LIFECYCLE_OWNER_ALERT_EMAIL (default
   * jackson@shootportal.app), never to the subject, and skips preferences, caps and suppression.
   */
  founderAlert?: boolean;
};

/** A campaign window edge: a fixed ISO instant, or a point of the price schedule (moves with the setting). */
export type ScheduleEdge = "price_campaign_start" | "price_change" | (string & {});

/** Runtime status of a sequence (lifecycle_sequences.status). New sequences start paused. */
export type SequenceStatus = "paused" | "active";

export type EnrollmentStatus = "active" | "goal" | "completed" | "exited";

/** Event kinds in lifecycle_step_events. */
export type StepEventKind =
  | "entered"
  | "sent"
  | "skipped" // email not sent (unsubscribed, capped, no recipient, paused)
  | "waiting"
  | "branched" // condition evaluated; detail.result = yes/no
  | "clicked"
  | "goal"
  | "completed"
  | "exited"
  | "failed";

/** Milestones recorded per business for metrics (lifecycle_milestones.kind). */
export type MilestoneKind =
  | "trial_started"
  | "first_delivery"
  | "first_paid"
  | "trial_expired"
  | "won_back" // paid after the trial expired (3+ days after trial end)
  | "switched_to_annual"
  | "canceled"
  | "trial_extended"
  | "trial_reopened"
  | "referred_signup" // signed up through a customer referral
  | "access_ended" // trial ended unpaid, subscription ended, or unpaid: the 90-day clock starts
  | "data_purged"; // client data, projects and media deleted after 90 days
