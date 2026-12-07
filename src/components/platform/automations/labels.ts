/**
 * Plain-language words for the automation canvas (triggers, conditions, goals, waits).
 * Pure data, no "use client": server pages and client components both call these.
 */
import type { ConditionKey, GoalKey, SequenceKey, TriggerKey, WaitForStep, WaitStep } from "@/lib/lifecycle/types";

export const TRIGGER_LABELS: Record<TriggerKey, string> = {
  trial_started: "A trial starts",
  trial_activated: "A trial delivers its first gallery (or reaches day 5)",
  trial_expired: "A trial ends without paying",
  dormant: "Expired 90+ days and still subscribed",
  became_paying: "First successful payment",
  paying_60_days: "Paying for 60 days",
  payment_failed: "A subscription payment fails",
  card_expiring: "The card on file expires within 30 days",
  subscription_canceled: "A subscription is canceled",
  low_usage: "Paying, no admin login for 21 days",
  partner_approved: "A partner is approved",
  access_ended: "Access ends (trial ended unpaid, subscription ended or unpaid)",
  price_lock_in_window: "Not paying, while the lock-in campaign runs",
  checkout_abandoned: "Started checkout (or chose Subscribe now) and didn't pay",
  annual_renewal_upcoming: "Annual plan renews within 35 days (year two on)",
  nps_low: "Answered the recommend question 0 to 8",
  referral_signed_up: "Their referral link brought in a new trial",
  referral_paid: "Their referral subscribed (free month earned)",
  paying_anniversary: "Each full year as a paying customer",
  partner_quarter: "Partners after 200 days, once a quarter",
  monthly_update: "The monthly update was written this month",
  business_signed_up: "A new account signs up (trial or pay now)",
};

export const CONDITION_LABELS: Record<ConditionKey, string> = {
  has_project: "Created a project?",
  has_branding: "Set up branding?",
  has_delivery: "Delivered a gallery?",
  has_booking_page: "Booking page live?",
  has_payments: "Payments connected?",
  website_edited: "Edited the website?",
  has_team: "Added a team member?",
  is_paying: "Paying now?",
  trial_extended: "Already extended the trial?",
  trial_reopened: "Already reopened the trial?",
  features_lt_3: "Using fewer than 3 features?",
  is_monthly: "On monthly billing?",
  is_annual: "On annual billing?",
  renews_within_30_days: "Renews within 30 days?",
  nps_promoter: "Scored 9 or 10?",
  nps_answered: "Answered the score question?",
  reason_price: "Left because of price?",
  reason_time: "Left because of time?",
  reason_feature: "Left over a missing feature?",
  reason_switch: "Switched to another tool?",
  reason_answered: "Told us why they left?",
  partner_has_clicks: "Partner link has clicks?",
  partner_has_trials: "Partner has referred trials?",
  payment_recovered: "Payment recovered?",
  data_purged: "Data deleted?",
  retention_exempt: "Exempt from deletion?",
  can_reopen: "Can still reopen the trial?",
  on_trial: "On a live trial?",
  nps_detractor: "Scored 0 to 6?",
};

export const GOAL_LABELS: Record<GoalKey, string> = {
  first_delivery: "First gallery delivered",
  paid: "Paid",
  reactivated: "Reactivated",
  payment_recovered: "Payment recovered",
  cancel_reverted: "Cancellation undone",
  features_3: "3+ features in use",
  partner_first_trial: "Partner's first referred trial",
};

const UNTIL: Record<"trial_end" | "period_end" | "renewal" | "card_expiry" | "deletion" | "price_change", string> = {
  trial_end: "trial ends",
  period_end: "the billing period ends",
  renewal: "renewal",
  card_expiry: "the card expires",
  deletion: "data deletion",
  price_change: "the price change",
};

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

/** "Wait 2 days", "Until 3 days before trial ends", "Until trial ends". */
export function waitLabel(step: WaitStep): string {
  const w = step.wait;
  if ("until" in w) {
    const target = UNTIL[w.until] ?? w.until;
    if (!w.offsetDays) return `Until ${target}`;
    const n = Math.abs(w.offsetDays);
    return `Until ${plural(n, "day")} ${w.offsetDays < 0 ? "before" : "after"} ${target}`;
  }
  const parts = [w.days ? plural(w.days, "day") : null, w.hours ? plural(w.hours, "hour") : null].filter(Boolean);
  return parts.length ? `Wait ${parts.join(" ")}` : "Continue right away";
}

/** "Wait for first gallery delivered, up to 9 days". */
export function waitForLabel(step: WaitForStep): string {
  return `Wait for ${(GOAL_LABELS[step.event] ?? step.event).toLowerCase()}, up to ${plural(step.timeout.days, "day")}`;
}

/* ---------------------------------------------------------------- enrollment rules in plain English */

/** "Who enters", one or two sentences per trigger (mirrors src/lib/lifecycle/triggers.ts). */
export const TRIGGER_DETAILS: Record<TriggerKey, string> = {
  trial_started: "Every business that is on a free trial right now: trial end date set, not paying yet, not comped.",
  trial_activated: "A trial business enters on its first client delivery, or on day 5 of its trial if it hasn't delivered yet, whichever comes first.",
  trial_expired: "A business whose trial end date has passed and that has never paid.",
  dormant: "An expired trial that ended 90 or more days ago, never paid, and still gets tips (not unsubscribed).",
  became_paying: "A business on its first successful subscription payment that is still active or past due.",
  paying_60_days: "A paying business 60 days after its first successful payment.",
  payment_failed: "A subscription that goes past due after a failed payment. Each new failure starts a new cycle.",
  card_expiring: "The card on file expires within 30 days. Card expiry isn't read from Stripe yet, so this never fires.",
  subscription_canceled: "A business that asks to cancel (cancel at period end) or whose subscription is canceled. One cycle per billing period.",
  low_usage: "A paying business whose admins haven't signed in or done anything for 21 days. At most once a month.",
  partner_approved: "A partner as soon as they are approved.",
  access_ended: "A business that lost access (trial ended unpaid, subscription ended, or unpaid) and is counting down to the 90-day data deletion.",
  price_lock_in_window:
    "From the campaign start until the price change date set in Plans: every business that isn't paying (live trials, expired trials, canceled accounts), not comped, suspended or deleted. Current subscribers never enter: their price is already locked in.",
  checkout_abandoned:
    "A business that never paid and started Stripe checkout (or signed up on the Subscribe now path without a trial) between 2 hours and 14 days ago. Enters 2 hours after the checkout started; paying ends it.",
  annual_renewal_upcoming:
    "An annual customer whose plan renews in the next 35 days, not set to cancel, and a customer for 400+ days (the year-one renewal is in Customer growth). One cycle per renewal date.",
  nps_low: "A business whose owner clicked 0 to 8 on the recommend question in the last 14 days. One cycle per answer.",
  referral_signed_up: "A business whose referral link brought in a new signup in the last 30 days. One cycle per referred business.",
  referral_paid: "A business whose referral subscribed in the last 30 days, which earns them a free month. One cycle per referred business.",
  paying_anniversary: "A paying business on each anniversary of its first payment (within 30 days of it). One cycle per year.",
  partner_quarter: "An active partner approved 200+ days ago (after the six monthly reports), a week into each quarter.",
  monthly_update:
    "Customers, live trials and accounts that ended in the last year, once the U1 email has been edited this month. Write it in the step's Edit copy; it goes out at the next run. Marketing preferences apply.",
  business_signed_up:
    "Every new business account the moment it is created, whether it started the free trial or chose to pay now. Comped accounts are left out.",
};

/** Short "who it's for" line for the sequence list. */
export const AUDIENCE_LINE: Record<TriggerKey, string> = {
  trial_started: "New trials",
  trial_activated: "Trials that delivered (or day 5)",
  trial_expired: "Expired trials",
  dormant: "Trials expired 90+ days",
  became_paying: "New customers",
  paying_60_days: "Customers after 60 days",
  payment_failed: "Customers with a failed payment",
  card_expiring: "Customers with an expiring card",
  subscription_canceled: "Customers who canceled",
  low_usage: "Quiet customers",
  partner_approved: "Approved partners",
  access_ended: "Accounts without access",
  price_lock_in_window: "Trials and past accounts, before the price change",
  checkout_abandoned: "Unfinished checkouts",
  annual_renewal_upcoming: "Annual renewals, year two on",
  nps_low: "Low and middling NPS answers",
  referral_signed_up: "Customers whose referral signed up",
  referral_paid: "Customers who earned a referral month",
  paying_anniversary: "Customer anniversaries",
  partner_quarter: "Long-term partners",
  monthly_update: "Everyone opted in, monthly",
  business_signed_up: "New signups",
};

/** Why an email was skipped or failed, or why someone left. */
export const REASON_LABELS: Record<string, string> = {
  unsubscribed: "Unsubscribed",
  tips_off: "Tips turned off",
  offers_off: "Offers turned off",
  capped: "Send cap (retries in 20 hours)",
  missing_variable: "Missing personal detail",
  past_due_notice: "Too late to send (date passed)",
  superseded: "Replaced by a later email",
  retention_exempt: "Exempt from deletion",
  no_recipient: "No email address",
  suppressed: "Lifecycle emails turned off",
  subject_missing: "Account deleted",
  unknown_step: "Step removed from the sequence",
  removed_by_admin: "Removed by a super admin",
  end_of_sequence: "Reached the end",
  bounced: "Bounced",
  complained: "Marked as spam",
  sending_disabled_outside_production: "Sending off outside production",
  schedule_ended: "Campaign ended",
  missing_api_key: "Email provider not configured",
  send_failed: "Email provider error",
  unknown: "Unknown",
};

export function reasonLabel(reason: string | null | undefined): string {
  if (!reason) return "Unknown";
  return REASON_LABELS[reason] ?? (GOAL_LABELS as Record<string, string>)[reason] ?? reason.replace(/_/g, " ");
}

/** Lifecycle stage of each sequence, for grouping and the story map. */
export type Stage = "alerts" | "trial" | "paying" | "at_risk" | "lost" | "partners";
export const STAGE_OF: Record<SequenceKey, Stage> = {
  founder_new_signup: "alerts",
  founder_new_customer: "alerts",
  trial_activation: "trial",
  trial_conversion: "trial",
  customer_onboarding: "paying",
  customer_growth: "paying",
  dunning: "at_risk",
  cancellation: "at_risk",
  winback: "lost",
  nurture: "lost",
  data_retention: "lost",
  partners: "partners",
  price_lock_in: "trial",
  checkout_recovery: "trial",
  card_expiring: "at_risk",
  annual_renewal: "paying",
  at_risk: "at_risk",
  nps_followup: "paying",
  referral_signup: "paying",
  referral_reward: "paying",
  customer_anniversary: "paying",
  partner_quarterly: "partners",
  monthly_update: "paying",
};
export const STAGE_LABELS: Record<Stage, string> = {
  alerts: "Alerts to you",
  trial: "Trial",
  paying: "Paying customer",
  at_risk: "At risk",
  lost: "Lost or expired",
  partners: "Partners",
};
