import { requireSuperAdminPage } from "@/lib/admin-access";
import { listAllPlans } from "@/lib/entitlements";
import { PlansManager } from "@/components/platform/plans-manager";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { PlanStripePriceConsistencyAlert } from "@/components/platform/plan-stripe-price-consistency-alert";
import { getPlanSubscriberPriceBreakdown } from "@/lib/plan-subscriber-prices";
import { checkPlanStripePriceConsistency } from "@/lib/sync-plan-stripe-prices";

export const dynamic = "force-dynamic";

export default async function PlatformPlansPage() {
  await requireSuperAdminPage();
  const [plans, consistency] = await Promise.all([
    listAllPlans(),
    checkPlanStripePriceConsistency(),
  ]);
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
      <PlanStripePriceConsistencyAlert mode={consistency.modeChecked} mismatches={consistency.mismatches} />
      <PlansManager initialPlans={plans} subscriberBreakdowns={subscriberBreakdowns} />
    </ConsolePage>
  );
}
