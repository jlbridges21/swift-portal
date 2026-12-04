/**
 * The one-click lifecycle email actions behind GET /api/lifecycle/a?t=<token>.
 *
 * The signed token (src/lib/lifecycle/tokens.ts) says who the link is for (s = business id,
 * e = recipient) and what it does (a, v). Every action is idempotent, checks eligibility against
 * the live business row, and ends on a confirmation message key (src/app/email-preferences/done).
 *
 * Accepted token shapes: { a: "reason", v: "price" } or { a: "reason:price" }, and "stop" or
 * "stopEmails" for the unsubscribe action.
 */
import { invalidateHostLookupCache } from "@/lib/host-resolution";
import type { LifecycleTokenPayload } from "@/lib/lifecycle/tokens";
import {
  claimMilestoneOnce,
  isUuid,
  recordClickedEvent,
  releaseMilestoneClaim,
  saveEmailPreferences,
} from "@/lib/lifecycle/actions-db";
import { getSubscriptionState } from "@/lib/subscription";
import { createServiceClient } from "@/lib/supabase/server";
import type { DoneMessageKey } from "@/app/email-preferences/done/messages";

const DAY_MS = 24 * 60 * 60 * 1000;
export const TRIAL_EXTENSION_DAYS = 7;
export const TRIAL_REOPEN_DAYS = 7;

const REASONS = new Set(["price", "time", "feature", "switch"]);

export type ActionOutcome = {
  message: DoneMessageKey;
  /** ISO date shown in the sentence (new trial end). */
  date?: string | null;
};

export type ParsedAction = { action: string; value: string | null };

export function parseAction(payload: Pick<LifecycleTokenPayload, "a" | "v">): ParsedAction {
  const raw = String(payload.a ?? "").trim();
  const [head, ...rest] = raw.split(":");
  const inline = rest.join(":").trim();
  const action = head === "stopEmails" ? "stop" : head;
  const value = (inline || (typeof payload.v === "string" ? payload.v.trim() : "")) || null;
  return { action, value };
}

async function loadBusiness(businessId: string) {
  if (!isUuid(businessId)) return null;
  const { loadBillingBusiness } = await import("@/lib/stripe-billing");
  try {
    return await loadBillingBusiness(businessId);
  } catch {
    return null;
  }
}

/** Paid ShootPortal invoices in the platform ledger; null = unknown. */
async function paidInvoiceCount(businessId: string): Promise<number | null> {
  const { ledgerPaidInvoiceCount } = await import("@/lib/intro-offer-server");
  return ledgerPaidInvoiceCount(businessId);
}

/** +7 days on a live, unpaid trial. Once per business (milestone trial_extended). */
async function extendTrial(businessId: string): Promise<ActionOutcome> {
  const biz = await loadBusiness(businessId);
  if (!biz) return { message: "invalid" };
  const state = getSubscriptionState(biz);
  if (biz.subscription_status !== "trialing" || state.isExpired || !biz.trial_ends_at) {
    return { message: "extend_ineligible" };
  }
  const paid = await paidInvoiceCount(businessId);
  if (paid == null) return { message: "unavailable" };
  if (paid > 0) return { message: "extend_ineligible" };

  const oldEnd = biz.trial_ends_at;
  const claim = await claimMilestoneOnce(businessId, "trial_extended", { previous_trial_ends_at: oldEnd, days: TRIAL_EXTENSION_DAYS });
  if (claim === "already") return { message: "extend_used", date: oldEnd };
  if (claim === "unavailable") return { message: "unavailable" };

  const newEnd = new Date(new Date(oldEnd).getTime() + TRIAL_EXTENSION_DAYS * DAY_MS).toISOString();
  const db = await createServiceClient();
  const { data, error } = await db
    .from("businesses")
    .update({ trial_ends_at: newEnd })
    .eq("id", businessId)
    .eq("subscription_status", "trialing")
    .eq("trial_ends_at", oldEnd)
    .select("id");
  if (error || !data?.length) {
    // The business changed under us (paid, or another edit): undo the claim so it isn't burned.
    await releaseMilestoneClaim(businessId, "trial_extended");
    return { message: error ? "unavailable" : "extend_ineligible" };
  }
  invalidateHostLookupCache();
  console.info("[lifecycle-actions] trial extended", { businessId, from: oldEnd, to: newEnd });
  return { message: "extended", date: newEnd };
}

/** An expired, never-paid trial becomes trialing for 7 days. Once per business (trial_reopened). */
async function reopenTrial(businessId: string): Promise<ActionOutcome> {
  const biz = await loadBusiness(businessId);
  if (!biz) return { message: "invalid" };
  const status = biz.subscription_status;
  const state = getSubscriptionState(biz);
  // Only an expired trial: had a trial (trial_ends_at), it ended, never paid. Not comped, canceled,
  // past_due, active, or a Subscribe Now account that never started a trial.
  if ((status !== "trial_expired" && status !== "trialing") || !biz.trial_ends_at || !state.isExpired) {
    return { message: status === "trialing" && !state.isExpired ? "reopen_not_needed" : "reopen_ineligible" };
  }
  const paid = await paidInvoiceCount(businessId);
  if (paid == null) return { message: "unavailable" };
  if (paid > 0) return { message: "reopen_ineligible" };

  const claim = await claimMilestoneOnce(businessId, "trial_reopened", { previous_trial_ends_at: biz.trial_ends_at, days: TRIAL_REOPEN_DAYS });
  if (claim === "already") return { message: "reopen_used" };
  if (claim === "unavailable") return { message: "unavailable" };

  const newEnd = new Date(Date.now() + TRIAL_REOPEN_DAYS * DAY_MS).toISOString();
  const db = await createServiceClient();
  const { data, error } = await db
    .from("businesses")
    .update({ subscription_status: "trialing", trial_ends_at: newEnd })
    .eq("id", businessId)
    .eq("subscription_status", status)
    .select("id");
  if (error || !data?.length) {
    await releaseMilestoneClaim(businessId, "trial_reopened");
    return { message: error ? "unavailable" : "reopen_ineligible" };
  }
  // Access is computed live from subscription_status + trial_ends_at (getSubscriptionState); the
  // host lookup cache holds the old status, so drop it.
  invalidateHostLookupCache();
  console.info("[lifecycle-actions] trial reopened", { businessId, until: newEnd });
  return { message: "reopened", date: newEnd };
}

/** Undo a pending cancellation: Stripe cancel_at_period_end = false, then sync the business. */
async function keepAccount(businessId: string): Promise<ActionOutcome> {
  const biz = await loadBusiness(businessId);
  if (!biz) return { message: "invalid" };
  if (biz.subscription_status === "comped") return { message: "keep_not_needed" };
  const { subscriptionIdForMode, syncFromStripeSubscription, LIVE_STRIPE_SUBSCRIPTION_STATUSES } = await import(
    "@/lib/stripe-billing"
  );
  const { findLiveBillingSubscription } = await import("@/lib/billing-subscriptions");
  const { getStripe } = await import("@/lib/stripe");
  const { stripe } = getStripe();

  let sub = null as Awaited<ReturnType<typeof findLiveBillingSubscription>>;
  try {
    sub = await findLiveBillingSubscription(biz);
  } catch {
    sub = null;
  }
  if (!sub) {
    // No live subscription: either it already ended, or the tracked one can't be read.
    const tracked = subscriptionIdForMode(biz);
    if (tracked) {
      try {
        const s = await stripe.subscriptions.retrieve(tracked);
        if (!LIVE_STRIPE_SUBSCRIPTION_STATUSES.has(s.status)) return { message: "keep_ended" };
      } catch {
        return { message: "unavailable" };
      }
    }
    return { message: getSubscriptionState(biz).isExpired ? "keep_ended" : "keep_not_needed" };
  }
  if (!sub.cancel_at_period_end && !sub.cancel_at) return { message: "keep_not_needed" };

  try {
    const updated = await stripe.subscriptions.update(
      sub.id,
      sub.cancel_at_period_end ? { cancel_at_period_end: false } : { cancel_at: "" },
      { idempotencyKey: `sp-keep-account-${sub.id}-${sub.cancel_at ?? "period-end"}` }
    );
    await syncFromStripeSubscription(updated, "lifecycle_keep_account");
    invalidateHostLookupCache();
    console.info("[lifecycle-actions] cancellation undone", { businessId, subscriptionId: sub.id });
    return { message: "kept_account" };
  } catch (err) {
    console.error("[lifecycle-actions] keep account failed", {
      businessId,
      detail: err instanceof Error ? err.message : String(err),
    });
    return { message: "unavailable" };
  }
}

/** Runs the action in a verified token. */
export async function runLifecycleAction(payload: LifecycleTokenPayload): Promise<ActionOutcome> {
  const { action, value } = parseAction(payload);
  const click = (detail: Record<string, unknown>) =>
    recordClickedEvent({
      enrollmentId: payload.n,
      stepKey: payload.k,
      subjectId: payload.s,
      recipient: payload.e,
      detail: { action, ...detail },
    });

  switch (action) {
    case "extend": {
      const out = await extendTrial(payload.s);
      await click({ result: out.message });
      return out;
    }
    case "reopen": {
      const out = await reopenTrial(payload.s);
      await click({ result: out.message });
      return out;
    }
    case "reason": {
      if (!value || !REASONS.has(value)) return { message: "invalid" };
      const saved = await saveEmailPreferences(payload.e, { leaveReason: value as "price" | "time" | "feature" | "switch" });
      await click({ value });
      return { message: saved.ok ? "reason_saved" : "unavailable" };
    }
    case "nps": {
      const score = value != null && /^\d{1,2}$/.test(value) ? Number(value) : NaN;
      if (!Number.isInteger(score) || score < 0 || score > 10) return { message: "invalid" };
      const saved = await saveEmailPreferences(payload.e, { npsScore: score });
      await click({ value: score });
      return { message: saved.ok ? (score >= 9 ? "nps_promoter" : "nps_saved") : "unavailable" };
    }
    case "keepPosted": {
      const saved = await saveEmailPreferences(payload.e, { tips: true, offers: true, unsubscribed: false });
      await click({});
      return { message: saved.ok ? "kept_posted" : "unavailable" };
    }
    case "stop": {
      const saved = await saveEmailPreferences(payload.e, { unsubscribed: true });
      await click({});
      return { message: saved.ok ? "unsubscribed" : "unavailable" };
    }
    case "keepAccount": {
      const out = await keepAccount(payload.s);
      await click({ result: out.message });
      return out;
    }
    default:
      return { message: "invalid" };
  }
}
