"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import type { PlanRow } from "@/lib/plan-catalog";
import {
  formatAnnualSavingsLabel,
  formatPlanPrice,
} from "@/lib/plan-catalog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { signupHref } from "@/lib/signup-intent";
import { introOfferTerms } from "@/lib/intro-offer";

type BillingInterval = "monthly" | "annual";

/** Marketing copy for the one plan; the catalog's internal description is not shown here. */
const STUDIO_DESCRIPTION =
  "Your website, local SEO pages, booking, client portal, delivery, payments, and property websites.";

export function MarketingHomePricing({
  plan,
  trialDays,
  ctaId,
  headingLevel = "h3",
  notice,
}: {
  plan: PlanRow | null;
  trialDays: number;
  /** Analytics CTA id for the signup button (e.g. home:pricing, pricing:card). */
  ctaId?: string;
  /** Heading level for the plan name: h3 under a section h2, h2 directly under the page h1. */
  headingLevel?: "h2" | "h3";
  /** Optional server-rendered note inside the card, under the price (e.g. PriceLockInNote). */
  notice?: ReactNode;
}) {
  const [interval, setInterval] = useState<BillingInterval>("monthly");

  const monthlyCents = plan?.price_monthly_cents;
  const annualMonthlyCents = plan?.price_annual_cents;
  const hasAnnual = annualMonthlyCents != null;
  const monthlyLabel = formatPlanPrice(monthlyCents);
  const annualMonthlyLabel = formatPlanPrice(annualMonthlyCents);
  const savingsLabel = formatAnnualSavingsLabel(monthlyCents, annualMonthlyCents);
  // Subscribe & Save on annual: $25 off the first year (annual list price - $25), same terms checkout applies.
  const annualIntro = introOfferTerms("annual");
  const annualFirstYearCents =
    annualMonthlyCents != null && annualIntro ? annualMonthlyCents * 12 - annualIntro.amountOffCents : null;
  // One plan, so no plan name to learn: the heading says what you get.
  const planName = "Every feature, one price";
  const description = STUDIO_DESCRIPTION;

  return (
    <div className="mx-auto max-w-lg">
      {hasAnnual ? (
        <div className="mb-6 flex justify-center">
          <div
            className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-1 shadow-sm"
            role="group"
            aria-label="Billing interval"
          >
            <button
              type="button"
              className={cn(
                "rounded-md px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2",
                interval === "monthly"
                  ? "bg-[#4F46E5] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              )}
              aria-pressed={interval === "monthly"}
              onClick={() => setInterval("monthly")}
            >
              Monthly
            </button>
            <button
              type="button"
              className={cn(
                "rounded-md px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2",
                interval === "annual"
                  ? "bg-[#4F46E5] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              )}
              aria-pressed={interval === "annual"}
              onClick={() => setInterval("annual")}
            >
              Annual
              {savingsLabel ? (
                <span
                  className={cn(
                    "ml-1.5 text-xs font-medium",
                    interval === "annual" ? "text-indigo-100" : "text-[#4F46E5]"
                  )}
                >
                  ({savingsLabel})
                </span>
              ) : null}
            </button>
          </div>
        </div>
      ) : null}

      <article className="rounded-2xl border border-[#4F46E5] bg-white p-8 shadow-sm ring-2 ring-[#4F46E5]/10">
        {headingLevel === "h2" ? (
          <h2 className="text-lg font-semibold text-[#0F172A]">{planName}</h2>
        ) : (
          <h3 className="text-lg font-semibold text-[#0F172A]">{planName}</h3>
        )}
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{description}</p>

        <div className="mt-6 space-y-1">
          {monthlyCents != null ? (
            <p
              className={cn(
                interval === "monthly"
                  ? "text-4xl font-bold tracking-tight text-[#0F172A]"
                  : "text-sm text-[#64748B]"
              )}
            >
              {monthlyLabel}/month
            </p>
          ) : (
            <p className="text-sm text-[#475569]">Pricing loads from the live catalog.</p>
          )}
          {hasAnnual ? (
            <p
              className={cn(
                interval === "annual"
                  ? "text-4xl font-bold tracking-tight text-[#0F172A]"
                  : "text-sm text-[#64748B]"
              )}
            >
              or {annualMonthlyLabel}/month billed annually
            </p>
          ) : null}
          {interval === "annual" && annualMonthlyCents != null ? (
            <p className="text-sm font-semibold text-[#4F46E5]">
              {formatPlanPrice(annualMonthlyCents * 12)} a year{savingsLabel ? `. ${savingsLabel} compared with monthly.` : "."}
            </p>
          ) : null}
        </div>

        <p className="mt-4 text-sm text-[#475569]">Cancel anytime.</p>

        {notice ? <div className="mt-4">{notice}</div> : null}

        {/* One action: the free trial. */}
        <div className="mt-6">
          {trialDays > 0 ? (
            <>
              <Link href={signupHref()} className="block" data-sp-cta={ctaId}>
                <Button className="min-h-12 w-full bg-[#4F46E5] text-base font-semibold text-white hover:bg-[#4338CA]">
                  Start your {trialDays}-day free trial
                </Button>
              </Link>
              <p className="mt-2 text-center text-xs text-[#475569]">No credit card required.</p>
              {/* Annual view: the same pay-today offer /signup shows, as a quiet second option. */}
              {interval === "annual" && annualFirstYearCents != null ? (
                <p className="mt-3 text-center text-sm">
                  <Link
                    href={signupHref({ interval: "annual" })}
                    className="font-semibold text-[#4F46E5] underline-offset-4 hover:underline"
                    data-sp-cta={ctaId ? `${ctaId}_subscribe_annual` : undefined}
                  >
                    Or subscribe today: {formatPlanPrice(annualFirstYearCents)} for your first year
                  </Link>
                </p>
              ) : null}
            </>
          ) : null}
          {/* Paying today is offered inside the trial (Subscribe & Save), where it applies. Without a trial, subscribe here. */}
          {trialDays > 0 ? null : (
            <Link href={signupHref({ interval })} className="block" data-sp-cta={ctaId ? `${ctaId}_subscribe_${interval}` : undefined}>
              <Button className="min-h-12 w-full bg-[#4F46E5] text-base font-semibold text-white hover:bg-[#4338CA]">Subscribe</Button>
            </Link>
          )}
        </div>
      </article>

      <p className="mt-6 text-center text-sm text-[#475569]">
        No tiers. No feature hunting. Every account gets the whole platform.
      </p>
    </div>
  );
}
