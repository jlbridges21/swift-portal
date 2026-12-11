import { computeQuoteTotals, normalizeQuoteDiscount, sanitizeQuoteLineItems } from "@/lib/quote-discounts";
import type { QuoteDiscount, QuoteLineItem } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

/** Most lines an invoice may have (Stripe allows 20 on a Payment Link, one is kept for the card fee). */
export const MAX_INVOICE_LINES = 19;

export type InvoiceLines = {
  lineItems: QuoteLineItem[];
  discount: QuoteDiscount | null;
};

/** Line items and discount from a request body: cleaned, empty lines dropped. */
export function parseInvoiceLines(body: { line_items?: unknown; discount?: unknown }): InvoiceLines {
  const raw = Array.isArray(body.line_items) ? body.line_items : [];
  const lineItems = sanitizeQuoteLineItems(raw as QuoteLineItem[]).filter(
    (item) => item.description.trim() || item.amount_cents > 0
  );
  return { lineItems, discount: normalizeQuoteDiscount(body.discount) };
}

/** What the client pays: lines after their own discounts, then the whole-invoice discount. */
export function invoiceTotalCents(lines: InvoiceLines): number {
  return computeQuoteTotals(lines.lineItems, lines.discount).totalCents;
}

export type StripeInvoiceLine = { name: string; description?: string; amountCents: number };

/**
 * The lines Stripe shows at checkout. Stripe can't show a negative line, so each line carries
 * its price after discounts: a line's own discount comes off that line, and a whole-invoice
 * discount is spread across the lines in proportion to their price (the last line takes the
 * rounding). Their sum is always exactly `amountCents`. Returns one line (`fallbackName`)
 * when there are no line items or they don't add up to the amount charged.
 */
export function stripeInvoiceLines(
  lines: InvoiceLines | null | undefined,
  amountCents: number,
  fallbackName: string
): StripeInvoiceLine[] {
  const single = [{ name: fallbackName.slice(0, 250) || "Invoice", amountCents }];
  if (!lines?.lineItems.length) return single;
  const totals = computeQuoteTotals(lines.lineItems, lines.discount);
  if (totals.totalCents !== amountCents || totals.subtotalCents <= 0) return single;

  const priced = totals.lines.filter((line) => line.netCents > 0);
  let left = totals.quoteDiscountCents;
  const out: StripeInvoiceLine[] = priced.map((line, i) => {
    const share =
      i === priced.length - 1
        ? left
        : Math.min(left, Math.round((totals.quoteDiscountCents * line.netCents) / totals.subtotalCents));
    left -= share;
    const amount = line.netCents - share;
    const discounted = line.discountCents > 0 || share > 0;
    return {
      name: (line.description.trim() || "Item").slice(0, 250),
      ...(discounted ? { description: `Was ${formatCurrency(line.originalCents)}, discount applied` } : {}),
      amountCents: amount,
    };
  });
  const usable = out.filter((line) => line.amountCents > 0);
  if (!usable.length || usable.length > MAX_INVOICE_LINES) return single;
  if (usable.reduce((sum, line) => sum + line.amountCents, 0) !== amountCents) return single;
  return usable;
}

/** Plain-text breakdown added to the invoice email under the message. */
export function invoiceBreakdownText(title: string, lines: InvoiceLines | null, amountCents: number): string {
  const rows: string[] = [title.trim() || "Invoice"];
  if (lines?.lineItems.length) {
    const totals = computeQuoteTotals(lines.lineItems, lines.discount);
    for (const line of totals.lines) {
      if (!line.description.trim() && line.netCents === 0) continue;
      rows.push(`• ${line.description.trim() || "Item"}: ${formatCurrency(line.netCents)}`);
    }
    if (totals.quoteDiscountCents > 0) rows.push(`• Discount: −${formatCurrency(totals.quoteDiscountCents)}`);
  }
  rows.push(`Total due: ${formatCurrency(amountCents)}`);
  return rows.join("\n");
}
