import { assertActivePlanKey, resolvePlanTrialDays } from "@/lib/entitlements";
import { FALLBACK_TRIAL_DAYS, formatPlanPrice } from "@/lib/plan-catalog";
import type { PriceFacts } from "@/lib/product-facts";

/** Live plan price and trial length; used by /llms.txt and partner landing pages. */
export async function loadPriceFacts(): Promise<PriceFacts> {
  try {
    const studio = await assertActivePlanKey("studio");
    const limits = (studio.limits ?? {}) as Record<string, unknown>;
    return {
      monthly: studio.price_monthly_cents != null ? formatPlanPrice(studio.price_monthly_cents) : null,
      annual: studio.price_annual_cents != null ? formatPlanPrice(studio.price_annual_cents) : null,
      trialDays: resolvePlanTrialDays(studio, "marketing"),
      storageGb: typeof limits.storage_gb === "number" ? limits.storage_gb : null,
      unlimitedProjects: limits.projects_per_month === null,
    };
  } catch {
    return { monthly: null, annual: null, trialDays: FALLBACK_TRIAL_DAYS, storageGb: null, unlimitedProjects: false };
  }
}
