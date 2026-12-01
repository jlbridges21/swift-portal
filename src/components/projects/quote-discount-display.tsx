import type { QuoteTotals } from "@/lib/quote-discounts";
import { formatWholeCurrency } from "@/lib/quote-discounts";
import { cn, formatCurrency } from "@/lib/utils";

/** Small "20% off" pill. Same look in the editor, the proposal card and the price table. */
export function DiscountBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold leading-none text-emerald-700",
        "surface-dark:bg-emerald-500/15 surface-dark:text-emerald-300",
        className
      )}
    >
      {label}
    </span>
  );
}

/** ~~$250.00~~ $200.00, or just $250.00 when nothing was taken off. */
export function DiscountedPrice({
  originalCents,
  netCents,
  className,
}: {
  originalCents: number;
  netCents: number;
  className?: string;
}) {
  if (netCents === originalCents) {
    return <span className={cn("tabular-nums", className)}>{formatCurrency(netCents)}</span>;
  }
  return (
    <span className={cn("inline-flex items-baseline gap-1.5 tabular-nums", className)}>
      <s className="text-xs font-normal text-slate-400 surface-dark:text-muted">
        <span className="sr-only">Was </span>
        {formatCurrency(originalCents)}
      </s>
      <span>
        <span className="sr-only">now </span>
        {formatCurrency(netCents)}
      </span>
    </span>
  );
}

/**
 * Subtotal / Discount / Total for a discounted quote. Subtotal and Discount rows show only
 * with a whole-estimate discount; "You save" sums both kinds. Renders nothing for a quote
 * without discounts, so callers keep their own total row unchanged.
 */
export function QuoteDiscountSummary({
  totals,
  totalCents,
  totalLabel = "Total",
  className,
}: {
  totals: QuoteTotals;
  /** The stored total (what the client pays). */
  totalCents: number;
  totalLabel?: string;
  className?: string;
}) {
  if (!totals.hasDiscounts) return null;
  const savedCents = totals.lineDiscountCents + totals.quoteDiscountCents;
  return (
    <dl className={cn("space-y-1.5 text-sm", className)}>
      {totals.quoteDiscount && totals.quoteDiscountLabel ? (
        <>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-slate-500 surface-dark:text-muted">Subtotal</dt>
            <dd className="tabular-nums text-slate-700 surface-dark:text-foreground">
              {formatCurrency(totals.subtotalCents)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-slate-500 surface-dark:text-muted">
              Discount <DiscountBadge label={totals.quoteDiscountLabel} />
            </dt>
            <dd className="tabular-nums font-medium text-emerald-700 surface-dark:text-emerald-300">
              −{formatCurrency(totals.quoteDiscountCents)}
            </dd>
          </div>
        </>
      ) : null}
      <div className="flex items-baseline justify-between gap-3 border-t border-slate-200 pt-2 surface-dark:border-border">
        <dt className="font-semibold text-slate-900 surface-dark:text-heading">{totalLabel}</dt>
        <dd className="text-base font-bold tabular-nums text-slate-900 surface-dark:text-heading">
          {formatCurrency(totalCents)}
        </dd>
      </div>
      <p className="text-right text-xs font-semibold text-emerald-700 surface-dark:text-emerald-300">
        You save {formatWholeCurrency(savedCents)}
      </p>
    </dl>
  );
}
