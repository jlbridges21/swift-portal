/**
 * Comeback offer, server side: eligibility from the DB (+ Stripe when authoritative) and the
 * Stripe coupon. Rules live in comeback-offer.ts.
 *
 * Fail-safe like the intro offer: anything we cannot read means NOT eligible (normal price).
 * Display (billing page) uses DB-only inputs; checkout re-checks against Stripe first.
 */

import type Stripe from "stripe";
import { getStripe, getStripeMode } from "@/lib/stripe";
import {
  customerIdForMode,
  isShootPortalBillingMetadata,
  LIVE_STRIPE_SUBSCRIPTION_STATUSES,
  type BillingBusinessRow,
} from "@/lib/stripe-billing";
import { ledgerPaidInvoiceCount, stripePaidInvoiceCount } from "@/lib/intro-offer-server";
import {
  COMEBACK_OFFER_META_KEY,
  COMEBACK_OFFER_VERSION,
  comebackOfferTerms,
  comebackOfferMetaValue,
  decideComebackOffer,
  type ComebackOfferDecision,
} from "@/lib/comeback-offer";
import { COMEBACK_FIRST_MONTH_CENTS } from "@/lib/pricing-schedule";

function warn(where: string, err: unknown) {
  console.warn(`[comeback-offer] ${where}`, err instanceof Error ? err.message : err);
}

/**
 * Comeback marker on any of the customer's ShootPortal subscriptions, plus whether one is live.
 * null = Stripe could not be read (treat as not eligible).
 */
async function stripeSubscriptionSignals(
  business: BillingBusinessRow
): Promise<{ redeemed: boolean; live: boolean } | null> {
  const customerId = customerIdForMode(business);
  if (!customerId) return { redeemed: false, live: false };
  try {
    const { stripe } = getStripe();
    const listed = await stripe.subscriptions.list({ customer: customerId, status: "all", limit: 100 });
    const ours = listed.data.filter(
      (s) => isShootPortalBillingMetadata(s.metadata) && (!s.metadata.business_id || s.metadata.business_id === business.id)
    );
    return {
      redeemed: ours.some((s) => Boolean(s.metadata?.[COMEBACK_OFFER_META_KEY])),
      live: ours.some((s) => LIVE_STRIPE_SUBSCRIPTION_STATUSES.has(s.status)),
    };
  } catch (err) {
    warn("stripe subscription lookup failed", err);
    return null;
  }
}

/**
 * Decide the comeback offer for a business.
 * - `authoritative`: count paid invoices and look for an earlier redemption on Stripe (checkout).
 *   Display callers leave it off (DB only); checkout re-checks and answers 409 when it changed.
 */
export async function loadComebackOfferDecision(
  business: BillingBusinessRow,
  options: { authoritative?: boolean } = {}
): Promise<ComebackOfferDecision> {
  const ledger = await ledgerPaidInvoiceCount(business.id);
  let paidInvoiceCount = ledger;
  let redeemed = false;
  let hasLiveSubscription = false;
  if (options.authoritative) {
    const [stripeCount, signals] = await Promise.all([stripePaidInvoiceCount(business), stripeSubscriptionSignals(business)]);
    if (signals == null) return { eligible: false, reason: "unknown_history" };
    redeemed = signals.redeemed;
    hasLiveSubscription = signals.live;
    paidInvoiceCount = ledger == null || stripeCount == null ? null : Math.max(ledger, stripeCount);
  }
  return decideComebackOffer({
    subscription_status: business.subscription_status,
    trial_ends_at: business.trial_ends_at,
    comped_until: business.comped_until,
    subscription_current_period_end: business.subscription_current_period_end,
    subscription_cancel_at_period_end: business.subscription_cancel_at_period_end,
    paidInvoiceCount,
    redeemed,
    hasLiveSubscription,
  });
}

/**
 * Stripe coupon for the comeback terms, created on first use (per Stripe mode). Returns null when
 * it can't be verified; callers must then NOT promise or apply the discount.
 */
export async function ensureComebackOfferCoupon(listMonthlyCents?: number | null): Promise<string | null> {
  // Sized to the Price actually charged, so the first month is $9 even if the catalog and the
  // schedule disagree for a moment around a price change.
  // Fallback when the charged Price couldn't be read: the schedule, with the date setting applied.
  const { loadPriceSchedule } = await import("@/lib/pricing-schedule-store");
  const scheduled = comebackOfferTerms(new Date(), await loadPriceSchedule().catch(() => undefined));
  const terms =
    typeof listMonthlyCents === "number" && listMonthlyCents > COMEBACK_FIRST_MONTH_CENTS
      ? { ...scheduled, amountOffCents: listMonthlyCents - COMEBACK_FIRST_MONTH_CENTS }
      : scheduled;
  const id = `sp_comeback_${terms.interval}_${terms.amountOffCents}_${terms.duration}_${COMEBACK_OFFER_VERSION}`;
  const { stripe } = getStripe();
  const matches = (c: Stripe.Coupon) =>
    c.valid &&
    c.amount_off === terms.amountOffCents &&
    (c.currency ?? "").toLowerCase() === "usd" &&
    c.duration === terms.duration;
  try {
    const existing = await stripe.coupons.retrieve(id);
    if (matches(existing)) return id;
    console.error("[comeback-offer] ALERT coupon exists but does not match terms — offer disabled", {
      id,
      mode: getStripeMode(),
    });
    return null;
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code !== "resource_missing") {
      warn("coupon retrieve failed", err);
      return null;
    }
  }
  try {
    const created = await stripe.coupons.create(
      {
        id,
        name: "Welcome back",
        amount_off: terms.amountOffCents,
        currency: "usd",
        duration: terms.duration,
        metadata: { shootportal_comeback_offer: comebackOfferMetaValue() },
      },
      { idempotencyKey: `sp-comeback-coupon-${id}` }
    );
    return matches(created) ? id : null;
  } catch (err) {
    try {
      const again = await stripe.coupons.retrieve(id);
      return matches(again) ? id : null;
    } catch {
      warn("coupon create failed", err);
      return null;
    }
  }
}
