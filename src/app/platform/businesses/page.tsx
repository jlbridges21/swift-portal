import Link from "next/link";
import { Plus } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadPlatformBusinesses } from "@/lib/platform-dashboard";
import { loadBusinessEconomicsMap } from "@/lib/platform-economics";
import { buttonVariants } from "@/components/ui/button";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { PlatformBusinessesTable, type BusinessEconomicsCell } from "@/components/platform/platform-businesses-table";
import { BusinessNoticeBanner } from "@/components/platform/businesses/notice-banner";
import { requestNow } from "@/components/platform/businesses/request-time";

export const dynamic = "force-dynamic";

export default async function PlatformBusinessesPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; sort?: string; notice?: string; name?: string }>;
}) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const [businesses, economicsMap] = await Promise.all([loadPlatformBusinesses(), loadBusinessEconomicsMap()]);
  const economics: Record<string, BusinessEconomicsCell> | null = economicsMap
    ? Object.fromEntries(
        [...economicsMap.rows.entries()].map(([id, r]) => [
          id,
          {
            storageBytes: r.storageBytes,
            allowanceGb: r.allowanceGb,
            utilization: r.utilization,
            monthlyCost: r.cost.total,
            storageCost: r.cost.storage,
            bandwidthCost: r.cost.supabaseEgress + r.cost.vercelTransfer,
            monthlyEgressBytes: r.monthlyEgressBytes,
            mrr: r.mrr,
          },
        ])
      )
    : null;

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Businesses"
        description="Every studio on ShootPortal. Open one to view it, change its plan or help its admins."
        actions={
          <Link href="/platform/businesses/new" className={buttonVariants({ variant: "accent" })}>
            <Plus className="h-4 w-4" aria-hidden />
            New business
          </Link>
        }
      />
      <BusinessNoticeBanner notice={sp.notice} name={sp.name} />
      <PlatformBusinessesTable
        businesses={businesses}
        economics={economics}
        initialFilter={sp.filter ?? "all"}
        initialSort={sp.sort === "created" ? "created" : "activity"}
        now={requestNow()}
      />
    </ConsolePage>
  );
}
