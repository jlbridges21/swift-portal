/**
 * Monthly → annual switch for current subscribers (Billing → "Switch to annual").
 *
 * Grandfathering: the annual price follows the customer's CURRENT monthly price, never the catalog.
 * A $29/mo subscriber gets the $288/yr Price, a $39/mo subscriber gets $390/yr (pricing-schedule.ts).
 * A monthly price outside the schedule falls back to the plan's catalog annual price.
 *
 * The SAME subscription is updated (item price swapped), so the billing cycle restarts today and
 * Stripe credits the unused part of the current month against the first annual charge.
 */

import type Stripe from "stripe";
import { getStripe, getStripeMode } from "@/lib/stripe";
import { findPlanKeyByStripePriceId, loadPlanPriceForMode } from "@/lib/stripe-billing";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";
import { DEFAULT_PRICE_SCHEDULE, type PriceSchedule } from "@/lib/pricing-schedule";

export type AnnualTarget = {
  /** Price per year, in cents. */
  annualCents: number;
  currency: string;
  productId: string;
  planKey: string | null;
  /** Existing active Price for exactly this amount, when there is one. */
  existingPriceId: string | null;
};

/** Pure: which annual amount matches a monthly amount under the price schedule. */
export function grandfatheredAnnualCents(monthlyCents: number, schedule: PriceSchedule = DEFAULT_PRICE_SCHEDULE): number | null {
  if (monthlyCents === schedule.before.monthlyCents) return schedule.before.annualCents;
  if (monthlyCents === schedule.after.monthlyCents) return schedule.after.annualCents;
  return null;
}

export async function resolveAnnualTarget(subscription: Stripe.Subscription): Promise<AnnualTarget | null> {
  const item = subscription.items.data[0];
  const price = item?.price;
  if (!price || price.recurring?.interval !== "month" || (price.recurring.interval_count ?? 1) !== 1) return null;
  const monthlyCents = price.unit_amount;
  if (monthlyCents == null) return null;
  const productId = typeof price.product === "string" ? price.product : price.product?.id;
  if (!productId) return null;
  const currency = price.currency;
  const { stripe } = getStripe();

  const planKey = await findPlanKeyByStripePriceId(price.id).catch(() => null);
  const schedule = await loadPriceSchedule().catch(() => DEFAULT_PRICE_SCHEDULE);
  let annualCents = planKey === schedule.planKey || planKey == null ? grandfatheredAnnualCents(monthlyCents, schedule) : null;

  // Off-schedule monthly price: the plan's current catalog annual Price.
  let catalogAnnualId: string | null = null;
  if (planKey) {
    const catalog = await loadPlanPriceForMode(planKey, getStripeMode()).catch(() => null);
    catalogAnnualId = catalog?.stripe_price_annual_id ?? null;
  }
  if (annualCents == null) {
    if (!catalogAnnualId) return null;
    const catalogAnnual = await stripe.prices.retrieve(catalogAnnualId);
    if (catalogAnnual.unit_amount == null || catalogAnnual.currency !== currency) return null;
    annualCents = catalogAnnual.unit_amount;
  }
  // Never switch someone to an annual price that costs more than a year of their monthly price.
  if (annualCents > monthlyCents * 12) return null;

  let existingPriceId: string | null = null;
  if (catalogAnnualId) {
    try {
      const c = await stripe.prices.retrieve(catalogAnnualId);
      const cProduct = typeof c.product === "string" ? c.product : c.product?.id;
      if (c.active && c.unit_amount === annualCents && c.currency === currency && cProduct === productId && c.recurring?.interval === "year") {
        existingPriceId = c.id;
      }
    } catch {
      /* look it up below */
    }
  }
  if (!existingPriceId) {
    const listed = await stripe.prices.list({ product: productId, active: true, type: "recurring", limit: 100 });
    const match = listed.data.find(
      (p) =>
        p.unit_amount === annualCents &&
        p.currency === currency &&
        p.recurring?.interval === "year" &&
        (p.recurring.interval_count ?? 1) === 1 &&
        p.recurring.usage_type !== "metered"
    );
    existingPriceId = match?.id ?? null;
  }

  return { annualCents, currency, productId, planKey, existingPriceId };
}

/** The annual Price to put on the subscription; creates it on the plan's product if it's missing. */
export async function ensureAnnualPrice(target: AnnualTarget): Promise<string> {
  if (target.existingPriceId) return target.existingPriceId;
  const { stripe } = getStripe();
  const created = await stripe.prices.create(
    {
      product: target.productId,
      currency: target.currency,
      unit_amount: target.annualCents,
      recurring: { interval: "year" },
      metadata: {
        ...(target.planKey ? { shootportal_plan_key: target.planKey } : {}),
        shootportal_billing_interval: "annual",
        shootportal_created_by: "annual_switch",
      },
    },
    { idempotencyKey: `sp-annual-switch-price-${target.productId}-${target.currency}-${target.annualCents}` }
  );
  return created.id;
}

export type AnnualSwitchQuote = {
  monthlyCents: number;
  annualCents: number;
  /** Unused part of the current month, credited against the annual charge. */
  creditCents: number;
  /** Discounts or account credit Stripe applies to today's invoice. */
  otherAdjustmentsCents: number;
  chargeTodayCents: number;
  /** Savings over 12 monthly payments at the current monthly price. */
  yearlySavingsCents: number;
  renewsAt: string;
  prorationDate: number;
  currency: string;
};

/** What switching costs today: Stripe's own preview, priced at a pinned proration moment. */
export async function buildAnnualSwitchQuote(subscription: Stripe.Subscription, target: AnnualTarget, prorationDate: number): Promise<AnnualSwitchQuote> {
  const { stripe } = getStripe();
  const item = subscription.items.data[0]!;
  const monthlyCents = (item.price.unit_amount ?? 0) * (item.quantity ?? 1);
  const customerId = typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id;

  const preview = await stripe.invoices.createPreview({
    customer: customerId,
    subscription: subscription.id,
    subscription_details: {
      items: [
        target.existingPriceId
          ? { id: item.id, price: target.existingPriceId, quantity: item.quantity ?? 1 }
          : {
              id: item.id,
              quantity: item.quantity ?? 1,
              price_data: {
                currency: target.currency,
                product: target.productId,
                unit_amount: target.annualCents,
                recurring: { interval: "year" },
              },
            },
      ],
      proration_behavior: "always_invoice",
      proration_date: prorationDate,
    },
  });

  let creditCents = 0;
  for (const line of preview.lines.data) {
    if (line.amount < 0) creditCents += -line.amount;
  }
  const annualCents = target.annualCents * (item.quantity ?? 1);
  const chargeTodayCents = Math.max(0, preview.amount_due);
  const otherAdjustmentsCents = Math.max(0, annualCents - creditCents - chargeTodayCents);
  const renewsAt = new Date(prorationDate * 1000);
  renewsAt.setUTCFullYear(renewsAt.getUTCFullYear() + 1);

  return {
    monthlyCents,
    annualCents,
    creditCents,
    otherAdjustmentsCents,
    chargeTodayCents,
    yearlySavingsCents: Math.max(0, monthlyCents * 12 - annualCents),
    renewsAt: renewsAt.toISOString(),
    prorationDate,
    currency: target.currency,
  };
}


/**
 * Swap the subscription's only item to the annual Price and charge today (prorated). A declined card
 * or required authentication throws and leaves the subscription unchanged (error_if_incomplete).
 */
export async function applyAnnualSwitch(
  subscription: Stripe.Subscription,
  annualPriceId: string,
  prorationDate: number,
  idempotencyKey: string
): Promise<Stripe.Subscription> {
  const item = subscription.items.data[0]!;
  return getStripe().stripe.subscriptions.update(
    subscription.id,
    {
      items: [{ id: item.id, price: annualPriceId, quantity: item.quantity ?? 1 }],
      proration_behavior: "always_invoice",
      proration_date: prorationDate,
      payment_behavior: "error_if_incomplete",
      metadata: {
        sp_switched_to_annual_at: String(prorationDate),
        sp_switched_from_price: item.price.id,
      },
    },
    { idempotencyKey }
  );
}
