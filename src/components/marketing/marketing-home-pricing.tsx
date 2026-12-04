"use client";

import { useState } from "react";
import Link from "next/link";
import type { PlanRow } from "@/lib/plan-catalog";
import {
  formatAnnualSavingsLabel,
  formatPlanPrice,
} from "@/lib/plan-catalog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { signupHref } from "@/lib/signup-intent";
import { introOfferSavingsLabel, quoteInterval } from "@/lib/intro-offer";

type BillingInterval = "monthly" | "annual";

/** Marketing copy for the one plan; the catalog's internal description is not shown here. */
const STUDIO_DESCRIPTION =
  "Your website, local SEO pages, booking, client portal, delivery, payments, and property websites. Every feature, one price.";

export function MarketingHomePricing({
  plan,
  trialDays,
  ctaId,
  headingLevel = "h3",
}: {
  plan: PlanRow | null;
  trialDays: number;
  /** Analytics CTA id for the signup button (e.g. home:pricing, pricing:card). */
  ctaId?: string;
  /** Heading level for the plan name: h3 under a section h2, h2 directly under the page h1. */
  headingLevel?: "h2" | "h3";
}) {
  const [interval, setInterval] = useState<BillingInterval>("monthly");

  const monthlyCents = plan?.price_monthly_cents;
  const annualMonthlyCents = plan?.price_annual_cents;
  const hasAnnual = annualMonthlyCents != null;
  const monthlyLabel = formatPlanPrice(monthlyCents);
  const annualMonthlyLabel = formatPlanPrice(annualMonthlyCents);
  const savingsLabel = formatAnnualSavingsLabel(monthlyCents, annualMonthlyCents);
  // Subscribe & Save is the intro coupon only ($15 monthly, $25 annual). Annual billing's own
  // saving is shown separately, so the two discounts are never added into one bigger number.
  const planName = plan?.name ?? "Studio";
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

        {/* One primary path (the free trial), with paying today as a quieter option below it. */}
        <div className="mt-6">
          {trialDays > 0 ? (
            <>
              <Link href={signupHref()} className="block" data-sp-cta={ctaId}>
                <Button className="min-h-12 w-full bg-[#4F46E5] text-base font-semibold text-white hover:bg-[#4338CA]">
                  Start your {trialDays}-day free trial
                </Button>
              </Link>
              <p className="mt-2 text-center text-xs text-[#475569]">No credit card required.</p>
            </>
          ) : null}
          <div className={cn("text-center", trialDays > 0 ? "mt-5 border-t border-[#E2E8F0] pt-4" : undefined)}>
            <Link
              href={signupHref({ interval })}
              className={cn(
                trialDays > 0
                  ? "inline-flex min-h-11 items-center text-sm font-semibold text-[#4F46E5] underline-offset-4 hover:underline"
                  : "block"
              )}
              data-sp-cta={ctaId ? `${ctaId}_subscribe_${interval}` : undefined}
            >
              {trialDays > 0 ? (
                <>Ready now? Subscribe today and save {introOfferSavingsLabel(interval)}</>
              ) : (
                <Button className="min-h-12 w-full bg-[#4F46E5] text-base font-semibold text-white hover:bg-[#4338CA]">
                  Subscribe &amp; Save {introOfferSavingsLabel(interval)}
                </Button>
              )}
            </Link>
            <p className="mt-1 text-xs text-[#475569]">
              {interval === "annual" && annualMonthlyCents != null
                ? `${quoteInterval("annual", annualMonthlyCents * 12, true).summary}. Billed today.`
                : monthlyCents != null
                  ? `${quoteInterval("monthly", monthlyCents, true).summary}. Billed today.`
                  : "Billed today. No trial needed."}
            </p>
          </div>
        </div>
      </article>

      <p className="mt-6 text-center text-sm text-[#475569]">
        No tiers. No feature hunting. Every account gets the whole platform.
      </p>
    </div>
  );
}
