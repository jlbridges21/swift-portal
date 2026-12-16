"use client";

import { isRoutesTravelLine } from "@/lib/booking/travel-pricing";
import type { ReactNode } from "react";
import type { ProjectQuote } from "@/lib/types";
import { preliminaryEstimateDisclaimer } from "@/lib/preliminary-disclaimer";
import { usePortalBrand } from "@/components/brand/brand-provider";
import {
  getQuoteIntroText,
  getQuotePackageName,
  getQuotePriceDisplay,
  parseQuoteIncludes,
} from "@/lib/quote-display";
import { quotePaymentTermsText, resolveQuoteDepositTerms, type DepositTerms } from "@/lib/payment-quote";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import { estimateTotalPending, parseEstimateDescription, sectionIsCustomQuote } from "@/lib/estimate-sections";
import { EstimatePriceTable, EstimateSectionsView } from "@/components/projects/estimate-sections-view";
import { DiscountBadge, DiscountedPrice, QuoteDiscountSummary } from "@/components/projects/quote-discount-display";
import { computeQuoteTotals, formatWholeCurrency } from "@/lib/quote-discounts";
import { cn } from "@/lib/utils";
import { useHydrated, viewerDateArgs } from "@/lib/use-hydrated";

interface ProposalCardProps {
  quote: ProjectQuote;
  kind: "preliminary" | "official";
  isAdmin?: boolean;
  actions?: ReactNode;
  className?: string;
  /** Business deposit setting, used only when this quote never captured terms. */
  depositFallback?: DepositTerms;
}

export function ProposalCard({ quote, kind, isAdmin, actions, className, depositFallback }: ProposalCardProps) {
  const brand = usePortalBrand();
  const { locale: viewerLocale, timeZone: viewerTimeZone } = viewerDateArgs(useHydrated());
  const packageName = getQuotePackageName(quote);
  const { showPrice, priceLabel, priceCents } = getQuotePriceDisplay(quote);
  // Combined (multi-service) estimates group deliverables under each service heading.
  const parsed = parseEstimateDescription(quote.description);
  const sectioned = parsed.sections.length > 0;
  const totalPending = sectioned && estimateTotalPending(quote.notes);
  const customCount = parsed.sections.filter(sectionIsCustomQuote).length;
  const includes = sectioned ? [] : parseQuoteIncludes(quote.description);
  const intro = sectioned ? parsed.intro || null : getQuoteIntroText(quote.description);
  const totals = computeQuoteTotals(quote.line_items, quote.discount);
  // Lines the card lists: priced ones. A discounted quote lists them even when there is only one.
  const pricedLines = totals.lines.filter((line) => line.originalCents > 0);
  const showLineList = !sectioned && (pricedLines.length > 1 || (totals.hasDiscounts && pricedLines.length > 0));
  const isApproved = quote.status === "approved";
  const isPreliminary = kind === "preliminary";
  const needsReview = !isAdmin && kind === "official" && quote.status === "sent";
  const paymentTerms =
    // The business also sees the terms on a preliminary estimate: Send Estimate sends them as-is.
    (kind === "official" || isAdmin) && quote.total_cents > 0
      ? quotePaymentTermsText(
          quote.total_cents,
          resolveQuoteDepositTerms(
            quote,
            depositFallback ?? { depositMode: "none", depositPercent: 50, depositAmountCents: 0 }
          )
        )
      : null;

  return (
    <div
      className={cn(
        "rounded-2xl bg-gradient-to-b from-white via-white to-slate-50/60 p-5 sm:p-6 surface-dark:from-background surface-dark:to-background",
        "shadow-[0_2px_24px_-10px_rgba(15,23,42,0.12)] ring-1 ring-black/[0.04]",
        className
      )}
    >
      {isPreliminary && !isAdmin && (
        <div className="mb-5 space-y-2 rounded-xl bg-sky-50/70 surface-dark:bg-subtle px-4 py-3">
          <p className="text-sm font-semibold tracking-tight text-slate-900 surface-dark:text-heading">
            About this Preliminary Estimate
          </p>
          <p className="text-sm leading-relaxed text-slate-600 surface-dark:text-foreground">
            {preliminaryEstimateDisclaimer(brand.name, brand.preliminaryDisclaimer)}
          </p>
          <p className="text-xs leading-relaxed text-slate-500 surface-dark:text-muted">
            This is not the final proposal. Final pricing will be confirmed after {brand.name}{" "}
            reviews the property, schedules the shoot, and confirms the project scope.
          </p>
        </div>
      )}

      {needsReview && (
        <p className="mb-4 text-sm font-medium text-accent">
          Please review and approve this proposal to continue.
        </p>
      )}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          {sectioned && (showPrice || totalPending) && (
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              {totalPending ? "Priced services so far" : "Estimated total"}
            </p>
          )}
          {!sectioned && showPrice && priceLabel.toLowerCase().includes("starting") && (
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              {priceLabel}
            </p>
          )}
          <h3 className="text-xl font-semibold tracking-tight text-slate-900 surface-dark:text-heading sm:text-2xl">
            {packageName}
          </h3>
          {sectioned && totalPending && (
            <>
              <p className="text-3xl font-bold tracking-tight text-slate-900 surface-dark:text-heading sm:text-4xl">
                {formatCurrency(priceCents)}
              </p>
              <p className="max-w-md text-sm leading-relaxed text-slate-600 surface-dark:text-foreground">
                Plus a custom quote for {customCount === 1 ? "the remaining service" : "the remaining services"}. The
                full total is pending.
              </p>
            </>
          )}
          {showPrice && (
            <p className="text-3xl font-bold tracking-tight text-slate-900 surface-dark:text-heading sm:text-4xl">
              {priceLabel.toLowerCase().includes("starting") ? formatCurrency(priceCents) : priceLabel}
            </p>
          )}
          {showPrice && totals.hasDiscounts && (
            <p className="flex flex-wrap items-center gap-2 text-sm">
              <s className="tabular-nums text-slate-400 surface-dark:text-muted">
                <span className="sr-only">Was </span>
                {formatCurrency(totals.lineOriginalCents)}
              </s>
              <DiscountBadge label={`You save ${formatWholeCurrency(totals.lineDiscountCents + totals.quoteDiscountCents)}`} />
            </p>
          )}
          {!showPrice && !totalPending && (
            <p className="text-lg font-semibold tracking-tight text-slate-700 surface-dark:text-foreground">{priceLabel}</p>
          )}
          {paymentTerms && (
            <p className="max-w-md text-sm leading-relaxed text-slate-600 surface-dark:text-foreground">{paymentTerms}</p>
          )}
        </div>
        {isAdmin && (
          <Badge
            variant={
              isApproved ? "success" : quote.status === "changes_requested" ? "warning" : "default"
            }
          >
            {isPreliminary ? "Preliminary" : isApproved ? "Approved" : quote.status.replace("_", " ")}
          </Badge>
        )}
      </div>

      {intro && (
        <p className="mt-4 text-sm leading-relaxed text-slate-600 surface-dark:text-foreground">{intro}</p>
      )}

      {sectioned && <EstimatePriceTable quote={quote} sections={parsed.sections} className="mt-5" />}

      {showLineList && (
        <ul className="mt-5 space-y-2">
          {pricedLines.map((line, index) => (
            <li key={`${line.description}-${index}`} className="flex items-start justify-between gap-3 text-sm text-slate-700 surface-dark:text-foreground">
              <span>
                {line.description}
                {line.discountLabel ? <DiscountBadge label={line.discountLabel} className="ml-2 align-middle" /> : null}
              </span>
              <span className="shrink-0 font-medium text-slate-900 surface-dark:text-heading">
                {line.discountLabel ? (
                  <DiscountedPrice originalCents={line.originalCents} netCents={line.netCents} />
                ) : (
                  formatCurrency(line.originalCents)
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
      {showLineList && totals.hasDiscounts && (
        <QuoteDiscountSummary
          totals={totals}
          totalCents={quote.total_cents}
          className="mt-3"
        />
      )}

      {isAdmin && quote.travel_one_way_miles != null && (
        <p className="mt-3 text-xs text-slate-500 surface-dark:text-muted">
          {(quote.line_items ?? []).some((item) => isRoutesTravelLine(item.description))
            ? "Driving distance used"
            : "Straight-line distance used (older ZIP-based estimate)"}
          : {quote.travel_one_way_miles} miles one way. Clients do not see this.
        </p>
      )}

      {sectioned && <EstimateSectionsView sections={parsed.sections} className="mt-5" />}

      {includes.length > 0 && (
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 surface-dark:text-muted">Includes</p>
          <ul className="mt-3 space-y-2">
            {includes.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-700 surface-dark:text-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {quote.notes && (() => {
        const filteredNotes = quote.notes
          .split("\n\n")
          .filter(
            (note) =>
              !/^starting at/i.test(note.trim()) &&
              note.trim() !== "Custom Proposal Required" &&
              note.trim() !== "Custom Quote" &&
              !/archived.*superseded|superseded by a newer/i.test(note.trim())
          );
        if (!filteredNotes.length) return null;
        return (
          <div className="mt-5 space-y-2 rounded-xl bg-slate-50/80 surface-dark:bg-subtle/80 px-4 py-3">
            {filteredNotes.map((note) => (
              <p key={note.slice(0, 40)} className="text-sm leading-relaxed text-slate-600 surface-dark:text-foreground">
                {note}
              </p>
            ))}
          </div>
        );
      })()}

      {quote.expires_at && (
        <p className="mt-4 text-xs text-slate-500 surface-dark:text-muted">
          Valid until {new Date(quote.expires_at).toLocaleDateString(viewerLocale, { timeZone: viewerTimeZone })}
        </p>
      )}

      {isApproved && !isAdmin && (
        <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-emerald-50/80 px-4 py-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            Proposal approved
            {quote.approved_at ? ` on ${new Date(quote.approved_at).toLocaleDateString(viewerLocale, { timeZone: viewerTimeZone })}` : ""}
          </span>
        </div>
      )}

      {actions && <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-5">{actions}</div>}
    </div>
  );
}
