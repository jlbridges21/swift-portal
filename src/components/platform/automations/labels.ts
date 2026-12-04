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

const UNTIL: Record<"trial_end" | "period_end" | "renewal" | "card_expiry" | "deletion", string> = {
  trial_end: "trial ends",
  period_end: "the billing period ends",
  renewal: "renewal",
  card_expiry: "the card expires",
  deletion: "data deletion",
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

/** Overview canvas: stage positions (column, row) and the transitions between sequences. */
export const STAGE_POSITIONS: Partial<Record<SequenceKey, { col: number; row: number }>> = {
  trial_activation: { col: 1, row: 0 },
  trial_conversion: { col: 1, row: 1 },
  customer_onboarding: { col: 0, row: 2 },
  customer_growth: { col: 0, row: 3 },
  dunning: { col: -0.5, row: 4 },
  cancellation: { col: 0.5, row: 4 },
  winback: { col: 2, row: 2 },
  nurture: { col: 2, row: 3 },
  partners: { col: 3.4, row: 0 },
  data_retention: { col: 1.5, row: 5 },
};

export const STAGE_TRANSITIONS: { from: SequenceKey; to: SequenceKey; label: string; dashed?: boolean }[] = [
  { from: "trial_activation", to: "trial_conversion", label: "Trial continues" },
  { from: "trial_conversion", to: "customer_onboarding", label: "Pays" },
  { from: "trial_conversion", to: "winback", label: "Trial expires" },
  { from: "winback", to: "nurture", label: "No reply" },
  { from: "winback", to: "customer_onboarding", label: "Comes back", dashed: true },
  { from: "customer_onboarding", to: "customer_growth", label: "60 days paying" },
  { from: "customer_growth", to: "dunning", label: "Payment fails", dashed: true },
  { from: "customer_growth", to: "cancellation", label: "Cancels", dashed: true },
  { from: "winback", to: "data_retention", label: "90-day deletion clock", dashed: true },
  { from: "cancellation", to: "data_retention", label: "Access ends", dashed: true },
];
