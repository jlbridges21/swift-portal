import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { parsePeriod } from "@/lib/platform-period";
import { LIFECYCLE_METRICS, loadLifecycleMetrics } from "@/lib/lifecycle/metrics";
import { ConsolePage, ConsolePageHeader, ConsoleSection } from "@/components/platform/console/page-header";
import { PeriodPicker } from "@/components/platform/console/period-picker";
import { LifecycleDefinitionsMenu, LifecycleMetricTiles, LifecycleTrend } from "@/components/platform/growth/lifecycle-metrics";

export const dynamic = "force-dynamic";

type SearchParams = { period?: string | string[]; from?: string | string[]; to?: string | string[] };

export default async function LifecycleMetricsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requireSuperAdminPage();
  const period = parsePeriod(await searchParams, new Date(), "90d");
  let result: Awaited<ReturnType<typeof loadLifecycleMetrics>>;
  try {
    result = await loadLifecycleMetrics(period);
  } catch (err) {
    console.warn("[growth] lifecycle metrics failed:", err instanceof Error ? err.message : err);
    result = { reports: [], notes: ["The metrics couldn't be loaded right now."], businesses: 0 };
  }

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Lifecycle metrics"
        description="The five numbers the email plan is built to move, each against its target. Click a tile to see the businesses behind it."
        actions={
          <>
            <PeriodPicker value={period.key} fromDay={period.fromDay} toDay={period.toDay} />
            <LifecycleDefinitionsMenu definitions={LIFECYCLE_METRICS} />
          </>
        }
        meta={
          <Link href="/platform/automations" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
            Automations <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        }
      />

      {result.notes.length ? (
        <p className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          Some records couldn&apos;t be read, so these numbers may be low: {result.notes.join(" · ")}
        </p>
      ) : null}

      {result.reports.length ? (
        <>
          <LifecycleMetricTiles reports={result.reports} periodLabel={period.label} hasPrevious={Boolean(period.prevFrom)} />
          <ConsoleSection title="Weekly trend" description="Each bar pair is one week's cohort and how many reached the outcome.">
            <LifecycleTrend reports={result.reports} />
          </ConsoleSection>
        </>
      ) : null}

      <p className="text-xs text-muted">
        {result.businesses.toLocaleString("en-US")} self-serve businesses counted. Comped, demo and placeholder accounts are left out, the same as Analytics.
      </p>
    </ConsolePage>
  );
}
