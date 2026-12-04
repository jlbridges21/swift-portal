import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadEconomicsDataset } from "@/lib/platform-economics";
import { parsePeriod, periodQuery } from "@/lib/platform-period";
import {
  ConsolePage,
  ConsolePageHeader,
  ConsoleSection,
} from "@/components/platform/console/page-header";
import { DataTable } from "@/components/platform/console/data-table";
import { DataStatus } from "@/components/platform/economics/data-status";
import { BusinessComparison } from "@/components/platform/economics/business-comparison";
import { SourceTag } from "@/components/platform/economics/ui";

export const dynamic = "force-dynamic";

export default async function BusinessEconomicsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;
  const focus = first(sp.focus) ?? null;
  const view = first(sp.view) ?? null;
  const pq = periodQuery(
    parsePeriod(sp as { period?: string; from?: string; to?: string }),
  );
  const ds = await loadEconomicsDataset();
  const live = ds.rows.filter((r) => r.status === "active" && !r.deleted);

  const byPlan = new Map<
    string,
    {
      name: string;
      n: number;
      paying: number;
      mrr: number;
      cost: number;
      stripe: number;
      storage: number;
      allowanceGb: number | null;
    }
  >();
  for (const r of live) {
    const cur = byPlan.get(r.plan) ?? {
      name: r.planName,
      n: 0,
      paying: 0,
      mrr: 0,
      cost: 0,
      stripe: 0,
      storage: 0,
      allowanceGb: r.allowanceGb,
    };
    cur.n += 1;
    cur.paying += r.isPaying ? 1 : 0;
    cur.mrr += r.mrr;
    cur.cost += r.cost.total;
    cur.stripe += r.stripeFees;
    cur.storage += r.storageBytes;
    byPlan.set(r.plan, cur);
  }

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Costs by business"
        description="What each business pays, what it costs to serve, and what is left. Click a business for its breakdown and history."
        actions={
          <Link
            href={`/platform/economics/storage?${pq}`}
            className="text-sm font-medium text-accent underline"
          >
            Biggest accounts on Usage
          </Link>
        }
      />

      <DataStatus
        migrated={ds.settings.migrated}
        source={ds.snapshot.source}
        computedAt={ds.snapshot.computedAt}
        trackingStartedAt={ds.settings.trackingStartedAt}
        meteredDays={ds.egressWindow.meteredDays}
        windowDays={ds.egressWindow.windowDays}
      />

      <ConsoleSection
        title="By plan"
        description="Live businesses on each plan. Revenue counts paying businesses only; costs count everyone on the plan, because trials and free access cost money too."
        actions={<SourceTag kind="estimated" />}
      >
        <DataTable
          id="economics-by-plan"
          searchable={false}
          exportName="plan-profitability"
          columns={[
            { key: "plan", header: "Plan" },
            { key: "allowance", header: "Storage per business" },
            { key: "n", header: "Businesses", type: "number" },
            { key: "paying", header: "Paying", type: "number" },
            { key: "mrr", header: "MRR", type: "money" },
            { key: "avgStored", header: "Avg stored", type: "bytes" },
            { key: "infra", header: "Infrastructure / month", type: "money" },
            { key: "stripe", header: "Stripe fees", type: "money" },
            { key: "contribution", header: "Contribution", type: "money" },
            { key: "margin", header: "Margin %", type: "number" },
          ]}
          rows={[...byPlan.entries()].map(([key, v]) => {
            const contribution = v.mrr - v.cost - v.stripe;
            return {
              _id: key,
              plan: v.name,
              allowance:
                v.allowanceGb != null
                  ? `${v.allowanceGb.toLocaleString("en-US")} GB`
                  : "No limit",
              n: v.n,
              paying: v.paying,
              mrr: Math.round(v.mrr * 100),
              avgStored: v.n ? Math.round(v.storage / v.n) : 0,
              infra: Math.round(v.cost * 100),
              stripe: Math.round(v.stripe * 100),
              contribution: Math.round(contribution * 100),
              margin:
                v.mrr > 0
                  ? Math.round((contribution / v.mrr) * 1000) / 10 + 0
                  : null,
            };
          })}
        />
      </ConsoleSection>

      <ConsoleSection title="Every business">
        <BusinessComparison
          rows={ds.rows}
          windowDays={ds.egressWindow.windowDays}
          initialFocus={focus}
          initialView={view}
          hasGrowth={ds.growthBaseline != null}
        />
      </ConsoleSection>
    </ConsolePage>
  );
}
