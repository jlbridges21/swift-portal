/**
 * Discounts on estimates / proposals, and the one place a quote's total is worked out.
 *
 * A line item can carry its own discount (stored inside the line_items JSON), and the
 * whole estimate can carry one more (project_quotes.discount, migration v142). Both are
 * either a percent (0–100) or a fixed amount in cents.
 *
 *   line price − line discount = line net   (never below $0)
 *   Σ line nets                = subtotal
 *   subtotal − estimate discount = total    (never below $0)
 *
 * project_quotes.total_cents stores the final total, so every payment path (deposit,
 * approval invoice, payment links, Stripe checkout) charges the discounted amount without
 * knowing discounts exist. The editor, the quotes API, the PDF and the client views all
 * call computeQuoteTotals so they cannot drift.
 *
 * Pure module: no React, no database. Integer cents throughout.
 */

import type { QuoteDiscount } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export type { QuoteDiscount };
export type QuoteDiscountType = QuoteDiscount["type"];

/** Largest fixed discount accepted ($10M), so a typo cannot overflow anything downstream. */
const MAX_FIXED_DISCOUNT_CENTS = 1_000_000_000;

/** Clamp a discount into range. Keeps a zero value (the editor shows an empty control). */
export function clampQuoteDiscount(discount: QuoteDiscount): QuoteDiscount {
  const raw = Number(discount.value);
  const value = Number.isFinite(raw) ? raw : 0;
  if (discount.type === "percent") {
    return { type: "percent", value: Math.round(Math.min(100, Math.max(0, value)) * 100) / 100 };
  }
  return { type: "fixed", value: Math.round(Math.min(MAX_FIXED_DISCOUNT_CENTS, Math.max(0, value))) };
}

/**
 * Untrusted input (request body, a stored JSON row) to a discount, or null for "no
 * discount". A zero discount is stored as null, so a quote without a real discount
 * looks exactly like one from before discounts existed.
 */
export function normalizeQuoteDiscount(raw: unknown): QuoteDiscount | null {
  if (!raw || typeof raw !== "object") return null;
  const { type, value } = raw as { type?: unknown; value?: unknown };
  if (type !== "percent" && type !== "fixed") return null;
  const n = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : NaN;
  if (!Number.isFinite(n)) return null;
  const clamped = clampQuoteDiscount({ type, value: n });
  return clamped.value > 0 ? clamped : null;
}

/** Cents taken off `baseCents` by `discount`: 0…base, never more than the base. */
export function discountOffCents(baseCents: number, discount: QuoteDiscount | null | undefined): number {
  const base = Math.round(Number(baseCents) || 0);
  if (!discount || base <= 0) return 0;
  const { type, value } = clampQuoteDiscount(discount);
  const off = type === "percent" ? Math.round((base * value) / 100) : value;
  return Math.min(base, Math.max(0, off));
}

/** Effective percent for display: "40", "33" (33.33…), "2.5", "0.4". Whole from 10% up, one decimal below. */
export function formatPercentValue(percent: number): string {
  if (!Number.isFinite(percent) || percent <= 0) return "0";
  const rounded = Math.round(percent * 100) / 100;
  if (Number.isInteger(rounded)) return String(rounded);
  if (percent >= 10) return String(Math.round(percent));
  const oneDecimal = Math.round(percent * 10) / 10;
  return oneDecimal > 0 ? String(oneDecimal) : String(rounded);
}

/**
 * Badge text for a discount that took `offCents` off `baseCents`.
 * Percent discounts read as typed ("20% off"). Fixed ones read as the amount by default
 * ("$25 off", used per line) or, with `asPercent`, as the effective percent ("40% off",
 * used for the whole-estimate discount).
 */
export function discountLabel(
  discount: QuoteDiscount,
  baseCents: number,
  offCents: number,
  options: { asPercent?: boolean } = {}
): string {
  // Typed percents are kept to 2 decimals by clampQuoteDiscount, so String() prints them as typed.
  if (discount.type === "percent") return `${String(clampQuoteDiscount(discount).value)}% off`;
  if (options.asPercent && baseCents > 0) return `${formatPercentValue((offCents / baseCents) * 100)}% off`;
  return `${formatWholeCurrency(offCents)} off`;
}

/** $25 rather than $25.00 when there are no cents. */
export function formatWholeCurrency(cents: number): string {
  const text = formatCurrency(cents);
  return text.endsWith(".00") ? text.slice(0, -3) : text;
}

type LineInput = { description?: string | null; amount_cents?: number | null; discount?: unknown };

export type QuoteLineTotal = {
  description: string;
  /** Price as typed, before its discount. */
  originalCents: number;
  discountCents: number;
  netCents: number;
  discount: QuoteDiscount | null;
  /** "20% off" / "$25 off", or null when nothing was taken off. */
  discountLabel: string | null;
};

export type QuoteTotals = {
  lines: QuoteLineTotal[];
  /** Σ original line prices. */
  lineOriginalCents: number;
  /** Σ per-line discounts. */
  lineDiscountCents: number;
  /** Σ line nets (after per-line discounts). */
  subtotalCents: number;
  quoteDiscount: QuoteDiscount | null;
  /** Taken off the subtotal by the whole-estimate discount. */
  quoteDiscountCents: number;
  /** "40% off" for the whole-estimate discount, or null. */
  quoteDiscountLabel: string | null;
  totalCents: number;
  hasLineDiscounts: boolean;
  hasDiscounts: boolean;
};

/**
 * The one total. Without discounts this is exactly the old Σ amount_cents (negative
 * lines included), so existing quotes compute the same total as before.
 */
export function computeQuoteTotals(
  items: readonly LineInput[] | null | undefined,
  quoteDiscount?: unknown
): QuoteTotals {
  const lines: QuoteLineTotal[] = (items ?? []).map((item) => {
    const originalCents = Math.round(Number(item.amount_cents) || 0);
    const discount = normalizeQuoteDiscount(item.discount);
    const discountCents = discountOffCents(originalCents, discount);
    return {
      description: item.description ?? "",
      originalCents,
      discountCents,
      netCents: originalCents - discountCents,
      discount: discountCents > 0 ? discount : null,
      discountLabel: discount && discountCents > 0 ? discountLabel(discount, originalCents, discountCents) : null,
    };
  });
  const lineOriginalCents = lines.reduce((sum, line) => sum + line.originalCents, 0);
  const lineDiscountCents = lines.reduce((sum, line) => sum + line.discountCents, 0);
  const subtotalCents = lineOriginalCents - lineDiscountCents;
  const normalized = normalizeQuoteDiscount(quoteDiscount);
  const quoteDiscountCents = discountOffCents(subtotalCents, normalized);
  const applied = quoteDiscountCents > 0 ? normalized : null;
  return {
    lines,
    lineOriginalCents,
    lineDiscountCents,
    subtotalCents,
    quoteDiscount: applied,
    quoteDiscountCents,
    quoteDiscountLabel: applied
      ? discountLabel(applied, subtotalCents, quoteDiscountCents, { asPercent: true })
      : null,
    totalCents: subtotalCents - quoteDiscountCents,
    hasLineDiscounts: lineDiscountCents > 0,
    hasDiscounts: lineDiscountCents > 0 || quoteDiscountCents > 0,
  };
}

/**
 * Line items as stored: description + integer price, plus `discount` only when the line
 * really has one. Untrusted input in, clean JSON out (no stray keys, no zero discounts).
 */
export function sanitizeQuoteLineItems(
  raw: unknown
): { description: string; amount_cents: number; discount?: QuoteDiscount }[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
    .map((item) => {
      const amount = Number(item.amount_cents);
      const discount = normalizeQuoteDiscount(item.discount);
      return {
        description: typeof item.description === "string" ? item.description.slice(0, 500) : "",
        amount_cents: Number.isFinite(amount) ? Math.round(amount) : 0,
        ...(discount ? { discount } : {}),
      };
    });
}

/** Supabase/PostgREST error for project_quotes.discount before migration v142 is applied. */
export function isMissingQuoteDiscountColumn(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  if (error.code !== "42703" && error.code !== "PGRST204") return false;
  return /discount/i.test(error.message ?? "");
}
