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
    "Between December 30 and the January 30 price change: every business that isn't paying (live trials, expired trials, canceled accounts), not comped, suspended or deleted. Current subscribers never enter: their price is already locked in.",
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
export type Stage = "trial" | "paying" | "at_risk" | "lost" | "partners";
export const STAGE_OF: Record<SequenceKey, Stage> = {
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
};
export const STAGE_LABELS: Record<Stage, string> = {
  trial: "Trial",
  paying: "Paying customer",
  at_risk: "At risk",
  lost: "Lost or expired",
  partners: "Partners",
};
