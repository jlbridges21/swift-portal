import { requireSuperAdminPage } from "@/lib/admin-access";
import { listAllPlans } from "@/lib/entitlements";
import { PlansManager } from "@/components/platform/plans-manager";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { PlanStripePriceConsistencyAlert } from "@/components/platform/plan-stripe-price-consistency-alert";
import { getPlanSubscriberPriceBreakdown } from "@/lib/plan-subscriber-prices";
import { checkPlanStripePriceConsistency } from "@/lib/sync-plan-stripe-prices";
import { PriceChangeCard } from "@/components/platform/price-change-card";
import { PRICE_TIME_ZONE, isLockInWindow, lockInLastDayLabel, priceChangeDateValue, priceFigures } from "@/lib/pricing-schedule";
import { loadAppliedAt, loadPriceSchedule } from "@/lib/pricing-schedule-store";

export const dynamic = "force-dynamic";

export default async function PlatformPlansPage() {
  await requireSuperAdminPage();
  const [plans, consistency, schedule, appliedAt] = await Promise.all([
    listAllPlans(),
    checkPlanStripePriceConsistency(),
    loadPriceSchedule(),
    loadAppliedAt(),
  ]);
  const now = new Date();
  const longDate = (iso: string) =>
    new Intl.DateTimeFormat("en-US", { timeZone: PRICE_TIME_ZONE, month: "long", day: "numeric", year: "numeric" }).format(new Date(iso));
  const before = priceFigures(schedule.before);
  const after = priceFigures(schedule.after);
  const breakdownEntries = await Promise.all(
    plans
      .filter((p) => p.key !== "founding")
      .map(async (p) => [p.key, await getPlanSubscriberPriceBreakdown(p.key)] as const)
  );
  const subscriberBreakdowns = Object.fromEntries(breakdownEntries);

  return (
    <ConsolePage width="narrow">
      <ConsolePageHeader
        title="Plans"
        description="The plans businesses can buy. A new price applies to new checkouts only; existing subscribers keep the price they signed up at until they change plans. Features marked “not yet enforced” are not switched off for anyone yet."
      />
      <PriceChangeCard
        changeLabel={longDate(schedule.effectiveAt)}
        changeValue={priceChangeDateValue(schedule)}
        lastDayLabel={lockInLastDayLabel(schedule)}
        campaignStartLabel={longDate(schedule.campaignStartsAt)}
        before={{ monthly: before.monthly, annual: before.annual }}
        after={{ monthly: after.monthly, annual: after.annual }}
        campaign={isLockInWindow(now, schedule) ? "running" : now.getTime() < new Date(schedule.campaignStartsAt).getTime() ? "not_started" : "ended"}
        appliedAt={appliedAt}
        minDate={priceChangeDateValue({ ...schedule, effectiveAt: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString() })}
      />
      <PlanStripePriceConsistencyAlert mode={consistency.modeChecked} mismatches={consistency.mismatches} />
      <PlansManager initialPlans={plans} subscriberBreakdowns={subscriberBreakdowns} />
    </ConsolePage>
  );
}
