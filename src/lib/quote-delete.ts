/** Payment statuses (payments.status) that may reference a proposal through quote_id. */
export type LinkedPaymentStatus =
  | "pending"
  | "paid"
  | "cancelled"
  | "draft"
  | "sent"
  | "failed"
  | "expired"
  | "processing";

/** Invoices that no longer ask the client for money and never took any. */
const CLOSED_UNPAID = new Set<string>(["cancelled", "draft", "failed", "expired"]);

/**
 * Why a proposal can't be deleted, or null when it can.
 * - Accepted proposals are the client's agreement: kept.
 * - A paid (or processing) invoice made from it: kept, so the payment keeps its source.
 * - An open invoice made from it: cancel that invoice first.
 */
export function quoteDeleteBlock(quoteStatus: string, linkedPaymentStatuses: string[]): string | null {
  if (quoteStatus === "approved") {
    return "Accepted proposals can't be deleted. They're your client's record of what they agreed to.";
  }
  if (linkedPaymentStatuses.some((s) => s === "paid" || s === "processing")) {
    return "This proposal has a payment made from it, so it can't be deleted.";
  }
  if (linkedPaymentStatuses.some((s) => !CLOSED_UNPAID.has(s))) {
    return "This proposal has an open invoice. Cancel the invoice first, then delete the proposal.";
  }
  return null;
}

/** Client-side hint: whether to offer Delete at all (the server makes the final call). */
export function canOfferQuoteDelete(quoteStatus: string): boolean {
  return quoteStatus !== "approved";
}
