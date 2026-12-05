/**
 * The card a business pays ShootPortal with, read from Stripe (never stored). Used by sequence X
 * (card_expiring): the trigger lists live subscriptions once an hour and flags cards that expire
 * before the next charge; the email reads the card's last 4 digits and expiry when it sends.
 */
import type Stripe from "stripe";
import { getStripe, getStripeMode } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import type { LifecycleContext } from "@/lib/lifecycle/context";

export type CardOnFile = { last4: string; expMonth: number; expYear: number; brand: string | null };

/** First instant after the card stops working (the 1st of the month after its expiry month, UTC). */
export function cardExpiresAt(card: Pick<CardOnFile, "expMonth" | "expYear">): number {
  return Date.UTC(card.expYear, card.expMonth, 1);
}

function cardFrom(pm: string | Stripe.PaymentMethod | null | undefined): CardOnFile | null {
  if (!pm || typeof pm === "string" || !pm.card) return null;
  return { last4: pm.card.last4, expMonth: pm.card.exp_month, expYear: pm.card.exp_year, brand: pm.card.brand ?? null };
}

/** The card a subscription will charge: its own default payment method, else the customer's. */
function subscriptionCard(sub: Stripe.Subscription): CardOnFile | null {
  const own = cardFrom(sub.default_payment_method as Stripe.PaymentMethod | null);
  if (own) return own;
  const customer = sub.customer;
  if (customer && typeof customer !== "string" && !("deleted" in customer && customer.deleted)) {
    return cardFrom((customer as Stripe.Customer).invoice_settings?.default_payment_method as Stripe.PaymentMethod | null);
  }
  return null;
}

function periodEndOf(sub: Stripe.Subscription): number | null {
  const item = sub.items?.data?.[0] as (Stripe.SubscriptionItem & { current_period_end?: number }) | undefined;
  const end = item?.current_period_end ?? (sub as Stripe.Subscription & { current_period_end?: number }).current_period_end;
  return typeof end === "number" ? end * 1000 : null;
}

export type ExpiringCard = CardOnFile & { businessId: string; renewsAt: number };

/**
 * Live subscriptions whose card expires before their next charge, with that charge within
 * `withinDays`. One paged Stripe list (100 per call) with the payment methods expanded.
 */
export async function findCardsExpiringBeforeRenewal(now: Date, withinDays = 30): Promise<ExpiringCard[]> {
  const mode = getStripeMode();
  const db = await createServiceClient();
  const column = mode === "live" ? "stripe_customer_id_live" : "stripe_customer_id_test";
  const { data: rows } = await db.from("businesses").select(`id, ${column}`).not(column, "is", null).limit(20000);
  const byCustomer = new Map<string, string>();
  for (const r of (rows ?? []) as unknown as Record<string, string | null>[]) {
    const c = r[column];
    if (c && r.id) byCustomer.set(c, r.id);
  }
  if (!byCustomer.size) return [];

  const { stripe } = getStripe();
  const out: ExpiringCard[] = [];
  const horizon = now.getTime() + withinDays * 24 * 60 * 60 * 1000;
  for await (const sub of stripe.subscriptions.list({
    status: "active",
    limit: 100,
    expand: ["data.default_payment_method", "data.customer.invoice_settings.default_payment_method"],
  })) {
    if (sub.cancel_at_period_end) continue;
    const customerId = typeof sub.customer === "string" ? sub.customer : sub.customer?.id;
    const businessId = customerId ? byCustomer.get(customerId) : undefined;
    if (!businessId) continue;
    const renewsAt = periodEndOf(sub);
    if (!renewsAt || renewsAt < now.getTime() || renewsAt > horizon) continue;
    const card = subscriptionCard(sub);
    if (!card || cardExpiresAt(card) > renewsAt) continue;
    out.push({ ...card, businessId, renewsAt });
  }
  return out;
}

/** Fills {{cardLast4}} / {{cardExpiry}} and dates.cardExpiry for an email that needs them. */
export async function attachCardOnFile(ctx: LifecycleContext): Promise<void> {
  if (ctx.audience !== "business" || ctx.meta?.isSample || ctx.vars.cardExpiry) return;
  try {
    const mode = getStripeMode();
    const db = await createServiceClient();
    const column = mode === "live" ? "stripe_customer_id_live" : "stripe_customer_id_test";
    const { data } = await db.from("businesses").select(column).eq("id", ctx.subjectId).maybeSingle();
    const customerId = (data as Record<string, string | null> | null)?.[column];
    if (!customerId) return;
    const { stripe } = getStripe();
    const customer = await stripe.customers.retrieve(customerId, { expand: ["invoice_settings.default_payment_method"] });
    let card = "deleted" in customer && customer.deleted ? null : cardFrom((customer as Stripe.Customer).invoice_settings?.default_payment_method as Stripe.PaymentMethod | null);
    if (!card) {
      const subs = await stripe.subscriptions.list({ customer: customerId, status: "active", limit: 1, expand: ["data.default_payment_method"] });
      card = subs.data[0] ? cardFrom(subs.data[0].default_payment_method as Stripe.PaymentMethod | null) : null;
    }
    if (!card) return;
    ctx.vars.cardLast4 = card.last4;
    ctx.vars.cardExpiry = `${String(card.expMonth).padStart(2, "0")}/${String(card.expYear).slice(-2)}`;
    ctx.dates.cardExpiry = new Date(cardExpiresAt(card)).toISOString();
  } catch (err) {
    console.warn("[lifecycle] card on file lookup failed", err instanceof Error ? err.message : err);
  }
}
