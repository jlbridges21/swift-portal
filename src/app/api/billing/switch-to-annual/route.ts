import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { requireAdmin } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { getStripe, getStripeMode } from "@/lib/stripe";
import { loadBillingBusiness, syncFromStripeSubscription, type BillingBusinessRow } from "@/lib/stripe-billing";
import { findLiveBillingSubscription } from "@/lib/billing-subscriptions";
import { applyAnnualSwitch, buildAnnualSwitchQuote as buildQuote, ensureAnnualPrice, resolveAnnualTarget, type AnnualTarget } from "@/lib/annual-switch";
import { invalidateHostLookupCache } from "@/lib/host-resolution";
import { extractStripeErrorDetails, logStripeError } from "@/lib/stripe-errors";

export const runtime = "nodejs";

/**
 * Switch a current monthly subscriber to annual billing (Billing page panel, "Switch to annual"
 * emails). Nothing changes unless the signed-in owner confirms the exact amount.
 *
 * GET  → quote: annual price (grandfathered to their monthly price), credit for the unused part of
 *        this month, amount charged today, and the proration timestamp the quote was priced at.
 * POST → { confirm: true, expectedChargeCents, prorationDate } → switch and charge today.
 *
 * The same subscription is updated. `payment_behavior: error_if_incomplete` means a declined card
 * leaves it exactly as it was (still monthly, nothing charged). The proration timestamp is pinned
 * from the quote so the charge matches what the customer saw, and is part of the idempotency key.
 */

const QUOTE_MAX_AGE_SECONDS = 30 * 60;

async function loadMonthly(businessId: string): Promise<
  | { ok: true; business: BillingBusinessRow; subscription: Stripe.Subscription; target: AnnualTarget }
  | { ok: false; status: number; code: string; error: string }
> {
  const business = await loadBillingBusiness(businessId);
  if (!business) return { ok: false, status: 404, code: "not_found", error: "Business not found." };
  if (business.subscription_status === "comped") {
    return { ok: false, status: 409, code: "not_eligible", error: "Complimentary accounts don't have a plan to switch." };
  }
  const live = await findLiveBillingSubscription(business);
  if (!live) return { ok: false, status: 409, code: "not_eligible", error: "There's no active plan to switch." };
  // Fresh read immediately before any decision.
  const subscription = await getStripe().stripe.subscriptions.retrieve(live.id);
  if (subscription.status !== "active") {
    return {
      ok: false,
      status: 409,
      code: "not_eligible",
      error:
        subscription.status === "past_due" || subscription.status === "unpaid"
          ? "Please update your card in Manage billing before switching plans."
          : "Your plan can switch to annual once it's active.",
    };
  }
  if (subscription.cancel_at_period_end || subscription.cancel_at) {
    return {
      ok: false,
      status: 409,
      code: "not_eligible",
      error: "Your plan is set to cancel. Turn that off in Manage billing first.",
    };
  }
  if (subscription.items.data.length !== 1) {
    return { ok: false, status: 409, code: "not_eligible", error: "Contact support to switch this plan to annual." };
  }
  const interval = subscription.items.data[0]?.price?.recurring?.interval;
  if (interval === "year") return { ok: false, status: 409, code: "already_annual", error: "You're already on the annual plan." };
  const target = await resolveAnnualTarget(subscription);
  if (!target) return { ok: false, status: 409, code: "not_eligible", error: "Contact support to switch this plan to annual." };
  return { ok: true, business, subscription, target };
}

/** Which card Stripe will charge — part of the idempotency key so a new card means a new attempt. */
async function paymentMethodKeyFor(subscription: Stripe.Subscription): Promise<string> {
  const own = subscription.default_payment_method;
  if (own) return typeof own === "string" ? own : own.id;
  const customerId = typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id;
  try {
    const customer = await getStripe().stripe.customers.retrieve(customerId);
    if (!("deleted" in customer && customer.deleted)) {
      const pm = customer.invoice_settings?.default_payment_method;
      if (pm) return typeof pm === "string" ? pm : pm.id;
    }
  } catch {
    /* fall through */
  }
  return "nopm";
}

function authError(err: unknown) {
  const message = err instanceof Error ? err.message : "unknown";
  if (message === "Unauthorized" || message === "Forbidden") {
    return NextResponse.json({ error: message }, { status: message === "Unauthorized" ? 401 : 403 });
  }
  return null;
}

export async function GET() {
  try {
    const profile = await requireAdmin({ adminOnly: true });
    const tenant = await getTenantContext();
    if (!tenant) return missingTenantResponse(profile.role);
    const loaded = await loadMonthly(tenant.businessId);
    if (!loaded.ok) return NextResponse.json({ error: loaded.error, code: loaded.code }, { status: loaded.status });
    const quote = await buildQuote(loaded.subscription, loaded.target, Math.floor(Date.now() / 1000));
    return NextResponse.json({ quote });
  } catch (err) {
    const auth = authError(err);
    if (auth) return auth;
    logStripeError("billing/switch-to-annual GET", err, {});
    return NextResponse.json({ error: "Could not load the annual price. Please try again." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const profile = await requireAdmin({ adminOnly: true });
    const tenant = await getTenantContext();
    if (!tenant) return missingTenantResponse(profile.role);
    // Only the business owner may authorize a charge — never support impersonation.
    if (tenant.impersonating) {
      return NextResponse.json({ error: "Only the account owner can authorize a payment.", code: "owner_only" }, { status: 403 });
    }

    const body = (await request.json().catch(() => ({}))) as {
      confirm?: unknown;
      expectedChargeCents?: unknown;
      prorationDate?: unknown;
    };
    if (body.confirm !== true) {
      return NextResponse.json({ error: "Please confirm the payment to continue.", code: "confirmation_required" }, { status: 400 });
    }
    const expected = typeof body.expectedChargeCents === "number" ? Math.round(body.expectedChargeCents) : null;
    const nowSec = Math.floor(Date.now() / 1000);
    const requestedDate = typeof body.prorationDate === "number" ? Math.floor(body.prorationDate) : null;
    // A stale quote (tab left open) gets re-priced at now instead of an old proration moment.
    const prorationDate =
      requestedDate && requestedDate <= nowSec + 60 && requestedDate >= nowSec - QUOTE_MAX_AGE_SECONDS ? requestedDate : nowSec;

    const loaded = await loadMonthly(tenant.businessId);
    if (!loaded.ok) return NextResponse.json({ error: loaded.error, code: loaded.code }, { status: loaded.status });
    const { business, subscription, target } = loaded;

    const quote = await buildQuote(subscription, target, prorationDate);
    if (expected == null || expected !== quote.chargeTodayCents) {
      return NextResponse.json(
        {
          error: "The amount due today has changed. Please review the updated price before confirming.",
          code: "amount_changed",
          quote,
        },
        { status: 409 }
      );
    }

    const { stripe } = getStripe();
    const item = subscription.items.data[0]!;
    let annualPriceId: string;
    try {
      annualPriceId = await ensureAnnualPrice(target);
    } catch (err) {
      logStripeError("billing/switch-to-annual price", err, { businessId: business.id });
      return NextResponse.json(
        { error: "We couldn't set up the annual plan just now. Nothing was charged. Please try again shortly.", code: "switch_failed" },
        { status: 503 }
      );
    }

    const paymentMethodKey = await paymentMethodKeyFor(subscription);
    let updated: Stripe.Subscription;
    try {
      updated = await applyAnnualSwitch(
        subscription,
        annualPriceId,
        prorationDate,
        `sp-annual-switch-${subscription.id}-${item.price.id}-${annualPriceId}-${prorationDate}-${paymentMethodKey}`
      );
    } catch (err) {
      const d = extractStripeErrorDetails(err);
      logStripeError("billing/switch-to-annual update", err, { businessId: business.id, mode: getStripeMode() });
      // A concurrent identical request (other tab) may have switched it already.
      try {
        const now = await stripe.subscriptions.retrieve(subscription.id);
        if (now.items.data[0]?.price?.recurring?.interval === "year") {
          await syncFromStripeSubscription(now, "switch_to_annual:concurrent");
          invalidateHostLookupCache();
          return NextResponse.json({ ok: true, chargedCents: quote.chargeTodayCents, renewsAt: quote.renewsAt });
        }
      } catch {
        /* report the original error */
      }
      const declined = d?.type === "StripeCardError" || d?.code === "card_declined" || (d?.statusCode ?? 0) === 402;
      return NextResponse.json(
        {
          error: declined
            ? "Your card was declined, so nothing was charged and you're still on monthly. Update your card in Manage billing and try again."
            : "We couldn't switch your plan. Nothing was charged and you're still on monthly. Please try again.",
          code: declined ? "payment_failed" : "switch_failed",
        },
        { status: declined ? 402 : 502 }
      );
    }

    await syncFromStripeSubscription(updated, "switch_to_annual");
    invalidateHostLookupCache();
    console.info("[billing] switched to annual", {
      businessId: business.id,
      subscriptionId: subscription.id,
      fromPrice: item.price.id,
      toPrice: annualPriceId,
      chargedCents: quote.chargeTodayCents,
    });

    return NextResponse.json({ ok: true, chargedCents: quote.chargeTodayCents, renewsAt: quote.renewsAt });
  } catch (err) {
    const auth = authError(err);
    if (auth) return auth;
    logStripeError("billing/switch-to-annual POST", err, {});
    return NextResponse.json({ error: "We couldn't switch your plan. Nothing was charged. Please try again." }, { status: 500 });
  }
}
