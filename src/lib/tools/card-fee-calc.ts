/**
 * Credit card fee calculator for photographers. Pure: no React, no network.
 *
 * Standard published US rates for a domestic payment on an invoice or online checkout, each
 * from the processor's own pricing page, checked December 16, 2026. Negotiated, international,
 * in-person, keyed-in and currency-conversion rates are not included.
 *
 * Fee = amount x percent + fixed, rounded to the cent, then any minimum and cap.
 * Pass the fee on (gross-up): charge G = (amount + fixed) / (1 - percent), so after the
 * processor takes its fee on G you keep the amount. The added line is G - amount.
 */

import { cardFeeCents, CARD_SURCHARGE_CAP_PERCENT } from "@/lib/card-fee";

export const RATES_CHECKED = "December 16, 2026";

export const SOURCES = {
  stripe: "https://stripe.com/pricing",
  stripeInvoicing: "https://stripe.com/invoicing/pricing",
  square: "https://squareup.com/us/en/pricing",
  squareHelp: "https://squareup.com/help/us/en/article/6109-processing-fees",
  paypal: "https://www.paypal.com/us/webapps/mpp/merchant-fees",
  visaSurcharge: "https://usa.visa.com/content/dam/VCOM/global/support-legal/documents/merchant-surcharging-considerations-and-requirements.pdf",
} as const;

export type Processor = "stripe" | "square" | "paypal";
export type SquarePlan = "free" | "plus";

export type Rate = {
  /** Percent, e.g. 2.9. */
  pct: number;
  /** Cents. */
  fixedCents: number;
  /** Cents, or null. */
  minCents: number | null;
  capCents: number | null;
};

export type Method = {
  id: string;
  processor: Processor;
  kind: "card" | "bank" | "wallet";
  label: string;
  rateText: string;
  rate: Rate;
};

export type CardFeeState = {
  /** Invoice amount, dollars. */
  amount: number;
  squarePlan: SquarePlan;
  /** Add Stripe Invoicing's per-paid-invoice fee (Starter 0.4%). */
  stripeInvoicing: boolean;
  passFee: boolean;
};

export const CARD_FEE_DEFAULTS: CardFeeState = {
  amount: 500,
  squarePlan: "free",
  stripeInvoicing: false,
  passFee: false,
};

const r = (pct: number, fixedCents: number, minCents: number | null = null, capCents: number | null = null): Rate => ({ pct, fixedCents, minCents, capCents });

/** Stripe Invoicing Starter: 0.4% per paid invoice, on top of payment pricing (stripe.com/invoicing/pricing). */
export const STRIPE_INVOICING_PCT = 0.4;

export function methodsFor(s: Pick<CardFeeState, "squarePlan" | "stripeInvoicing">): Method[] {
  const inv = s.stripeInvoicing ? STRIPE_INVOICING_PCT : 0;
  const invNote = s.stripeInvoicing ? " + 0.4% Stripe Invoicing" : "";
  const sqFree = s.squarePlan === "free";
  return [
    { id: "stripe-card", processor: "stripe", kind: "card", label: "Stripe, card", rateText: `2.9% + 30¢${invNote}`, rate: r(2.9 + inv, 30) },
    { id: "stripe-ach", processor: "stripe", kind: "bank", label: "Stripe, ACH bank debit", rateText: `0.8%, $5 cap${invNote}`, rate: r(0.8, 0, null, 500) },
    {
      id: "square-card",
      processor: "square",
      kind: "card",
      label: `Square ${sqFree ? "Free" : "Plus or Premium"}, card on an invoice`,
      rateText: sqFree ? "3.3% + 30¢" : "2.9% + 30¢",
      rate: sqFree ? r(3.3, 30) : r(2.9, 30),
    },
    {
      id: "square-ach",
      processor: "square",
      kind: "bank",
      label: `Square ${sqFree ? "Free" : "Plus or Premium"}, ACH on an invoice`,
      rateText: sqFree ? "1%, $1 minimum" : "1%, $1 minimum, $10 cap",
      rate: sqFree ? r(1, 0, 100) : r(1, 0, 100, 1000),
    },
    { id: "paypal-card", processor: "paypal", kind: "card", label: "PayPal invoice, card", rateText: "2.99% + 49¢", rate: r(2.99, 49) },
    { id: "paypal-wallet", processor: "paypal", kind: "wallet", label: "PayPal invoice, PayPal or Venmo balance", rateText: "3.49% + 49¢", rate: r(3.49, 49) },
    { id: "paypal-ach", processor: "paypal", kind: "bank", label: "PayPal invoice, Pay by Bank (ACH)", rateText: "1%, $10 cap", rate: r(1, 0, null, 1000) },
  ];
}

/** Stripe Invoicing's 0.4% also applies to an ACH-paid invoice; added outside the ACH cap. */
function extraPct(m: Method, s: Pick<CardFeeState, "stripeInvoicing">): number {
  return m.id === "stripe-ach" && s.stripeInvoicing ? STRIPE_INVOICING_PCT : 0;
}

export function feeCents(rate: Rate, amountCents: number, extraPercent = 0): number {
  if (!Number.isFinite(amountCents) || amountCents <= 0) return 0;
  let fee = Math.round((amountCents * rate.pct) / 100) + rate.fixedCents;
  if (rate.minCents != null) fee = Math.max(fee, rate.minCents);
  if (rate.capCents != null) fee = Math.min(fee, rate.capCents);
  return fee + Math.round((amountCents * extraPercent) / 100);
}

/** Smallest charge G (cents) whose fee leaves at least amountCents. Card rates only (no caps). */
export function grossUpCents(rate: Rate, amountCents: number): number {
  if (amountCents <= 0) return 0;
  let g = Math.ceil((amountCents + rate.fixedCents) / (1 - rate.pct / 100));
  // Rounding of the fee can leave a cent short; step up until it nets the amount.
  while (g - feeCents(rate, g) < amountCents) g += 1;
  while (g - 1 - feeCents(rate, g - 1) >= amountCents) g -= 1;
  return g;
}

export type MethodResult = Method & {
  feeCents: number;
  keepCents: number;
  /** Fee as a share of the amount, percent. */
  effectivePct: number;
  /** Card and wallet only: the line to add so you keep the full amount. */
  passCents: number | null;
  passPct: number | null;
  /** The pass-through line is above Visa's 3% surcharge cap. */
  overCap: boolean;
};

export function compareFees(s: CardFeeState): MethodResult[] {
  const amountCents = Math.round(s.amount * 100);
  return methodsFor(s).map((m) => {
    const fee = feeCents(m.rate, amountCents, extraPct(m, s));
    const pass = m.kind === "bank" ? null : grossUpCents(m.rate, amountCents) - amountCents;
    const passPct = pass != null && amountCents > 0 ? (pass / amountCents) * 100 : null;
    return {
      ...m,
      feeCents: fee,
      keepCents: amountCents - fee,
      effectivePct: amountCents > 0 ? (fee / amountCents) * 100 : 0,
      passCents: pass,
      passPct,
      overCap: passPct != null && passPct > CARD_SURCHARGE_CAP_PERCENT + 1e-9,
    };
  });
}

/** What ShootPortal's optional card fee would add (Stripe 2.9% + 30¢ grossed up, capped at 3%). */
export function shootPortalCardFeeCents(amount: number): number {
  return cardFeeCents(Math.round(amount * 100));
}

export function money(cents: number): string {
  const dollars = cents / 100;
  return dollars.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pct(n: number): string {
  return `${n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 })}%`;
}

export function sanitizeCardFee(s: CardFeeState): CardFeeState {
  const a = typeof s.amount === "number" && Number.isFinite(s.amount) ? s.amount : CARD_FEE_DEFAULTS.amount;
  return {
    amount: Math.min(100_000, Math.max(0, a)),
    squarePlan: s.squarePlan === "plus" ? "plus" : "free",
    stripeInvoicing: typeof s.stripeInvoicing === "boolean" ? s.stripeInvoicing : false,
    passFee: typeof s.passFee === "boolean" ? s.passFee : false,
  };
}
