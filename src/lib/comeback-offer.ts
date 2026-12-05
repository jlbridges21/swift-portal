/**
 * Comeback offer: the first monthly invoice is $9 ($20 off at $29, $30 off at $39) for businesses whose trial expired
 * without paying, or who canceled. Lifecycle emails (sequence C, G cancellation) link to
 * /billing?offer=comeback; checkout applies it only when the business still qualifies and falls
 * back to normal pricing otherwise. Pure and client-safe (no DB, no Stripe). Server side:
 * comeback-offer-server.ts. Parallel to the Subscribe & Save intro offer (intro-offer.ts).
 *
 * Rules:
 * - Monthly only, first invoice only ("once" coupon). Annual checkout is sold at its normal price.
 * - Eligible: the access is over (expired trial or canceled plan), never comped, not past_due,
 *   no live subscription, and never redeemed before (subscription metadata marker).
 * - "Expired trial" means the business had a trial (trial_ends_at set) and never paid. A Subscribe
 *   Now account that simply hasn't finished checkout is not an expired trial.
 * - Offers never stack: a partner referral or customer referral discount wins.
 */

import { COMEBACK_FIRST_MONTH_CENTS, listPricesAt, type PriceSchedule } from "@/lib/pricing-schedule";

/** Bump when terms change so coupons / markers don't collide with old ones. */
export const COMEBACK_OFFER_VERSION = "v1";

/** Subscription / Checkout Session metadata key marking the comeback offer as redeemed. */
export const COMEBACK_OFFER_META_KEY = "sp_comeback_offer";

/** Query flag on /billing and the checkout body field that requests the offer. */
export const COMEBACK_OFFER_FLAG = "comeback";

export type ComebackOfferTerms = { interval: "monthly"; amountOffCents: number; duration: "once" };

/**
 * The first month back is always $9 (COMEBACK_FIRST_MONTH_CENTS): $20 off at $29, $30 off once the
 * scheduled price change (pricing-schedule.ts) moves new subscribers to $39.
 */
export function comebackOfferTerms(at: Date = new Date(), schedule?: PriceSchedule): ComebackOfferTerms {
  return {
    interval: "monthly",
    amountOffCents: Math.max(0, listPricesAt(at, schedule).monthlyCents - COMEBACK_FIRST_MONTH_CENTS),
    duration: "once",
  };
}

/** Today's terms. Prefer comebackOfferTerms() in long-lived code so a server crossing the change date stays right. */
export const COMEBACK_OFFER_TERMS = {
  get interval() {
    return comebackOfferTerms().interval;
  },
  get amountOffCents() {
    return comebackOfferTerms().amountOffCents;
  },
  get duration() {
    return comebackOfferTerms().duration;
  },
};

/** Stable, mode-agnostic Stripe coupon id (test and live each hold their own copy). The amount is in the id, so $20 and $30 coupons never collide. */
export function comebackOfferCouponId(at: Date = new Date()): string {
  const t = comebackOfferTerms(at);
  return `sp_comeback_${t.interval}_${t.amountOffCents}_${t.duration}_${COMEBACK_OFFER_VERSION}`;
}

export function comebackOfferMetaValue(): string {
  return `${COMEBACK_OFFER_TERMS.interval}_${COMEBACK_OFFER_VERSION}`;
}

export function comebackAppliesToInterval(interval: string | null | undefined): boolean {
  return interval === COMEBACK_OFFER_TERMS.interval;
}

export type ComebackOfferInput = {
  subscription_status: string | null | undefined;
  trial_ends_at: string | null | undefined;
  comped_until?: string | null;
  subscription_current_period_end?: string | null;
  subscription_cancel_at_period_end?: boolean | null;
  /** Paid ShootPortal invoices on record. null / negative = unknown ⇒ not eligible as an expired trial. */
  paidInvoiceCount: number | null;
  /** The comeback marker is already on one of the customer's subscriptions. */
  redeemed: boolean;
  /** A live Stripe subscription exists (they already pay). */
  hasLiveSubscription: boolean;
};

export type ComebackIneligibleReason =
  | "comped"
  | "redeemed"
  | "already_subscribed"
  | "past_due"
  | "still_active"
  | "never_trialed"
  | "paid_before"
  | "unknown_history";

export type ComebackOfferDecision =
  | { eligible: true; kind: "expired_trial" | "canceled" }
  | { eligible: false; reason: ComebackIneligibleReason };

function inPast(iso: string | null | undefined, nowMs: number): boolean {
  if (!iso) return false;
  const t = new Date(iso).getTime();
  return Number.isFinite(t) && t <= nowMs;
}

export function decideComebackOffer(input: ComebackOfferInput, now: Date = new Date()): ComebackOfferDecision {
  const no = (reason: ComebackIneligibleReason): ComebackOfferDecision => ({ eligible: false, reason });
  const status = input.subscription_status ?? "";
  const nowMs = now.getTime();

  if (status === "comped") return no("comped");
  if (input.redeemed) return no("redeemed");
  if (input.hasLiveSubscription) return no("already_subscribed");
  if (status === "past_due") return no("past_due");
  if (status === "active") return no("still_active");

  if (status === "canceled") {
    // Canceled with access still running until period end: nothing to come back to yet.
    if (input.subscription_cancel_at_period_end && input.subscription_current_period_end && !inPast(input.subscription_current_period_end, nowMs)) {
      return no("still_active");
    }
    return { eligible: true, kind: "canceled" };
  }

  if (status === "trialing" || status === "trial_expired") {
    if (!input.trial_ends_at) return no("never_trialed");
    if (!inPast(input.trial_ends_at, nowMs)) return no("still_active");
    if (input.paidInvoiceCount == null || input.paidInvoiceCount < 0) return no("unknown_history");
    if (input.paidInvoiceCount > 0) return no("paid_before");
    return { eligible: true, kind: "expired_trial" };
  }

  return no("still_active");
}
