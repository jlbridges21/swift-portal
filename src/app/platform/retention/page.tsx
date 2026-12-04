import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadRetentionConsole } from "@/lib/retention/console";
import { NOTICE_MIN_DAYS, RETENTION_DAYS } from "@/lib/retention/policy";
import { bytes } from "@/lib/platform-format";
import { ConsolePage, ConsolePageHeader, ConsoleSection } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { RetentionTable } from "@/components/platform/retention/retention-table";

export const dynamic = "force-dynamic";

export default async function DataRetentionPage() {
  await requireSuperAdminPage();
  const data = await loadRetentionConsole().catch(() => null);
  const c = data?.counts;
  const kpis = [
    { label: "In the 90-day window", value: c?.inWindow ?? 0 },
    { label: "Due now", value: c?.dueNow ?? 0 },
    { label: "Due in 7 days", value: c?.dueNext7 ?? 0 },
    { label: "Due in 30 days", value: c?.dueNext30 ?? 0 },
    { label: "Purged (30 days)", value: c?.purged30 ?? 0 },
    { label: "Exempt / excluded", value: `${c?.exempt ?? 0} / ${c?.excluded ?? 0}` },
    { label: "Storage to free", value: bytes(data?.storageToFreeBytes ?? 0) },
  ];

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Data retention"
        description={`Businesses that stopped paying keep their data for ${RETENTION_DAYS} days after access ends, then their clients, projects and media are deleted. The account, logins, branding and billing history stay.`}
        meta={
          <>
            <ConsoleBadge tone={data?.policyOn ? "good" : "neutral"}>Policy {data?.policyOn ? "On" : "Off"}</ConsoleBadge>
            <Link href="/platform/automations/data_retention" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Notice sequence (H) <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </>
        }
      />

      {!data?.ready ? (
        <p className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          Data retention isn&apos;t set up in the database yet (update v150). Nothing is tracked or deleted until then.
        </p>
      ) : !data.policyOn ? (
        <p className="flex items-start gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          The policy is off: no notices send and nothing is deleted. The table shows who would be due. Turn it on by activating the notice sequence.
        </p>
      ) : null}

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
        {kpis.map((k) => (
          <div key={k.label} className="min-w-0 rounded-xl border border-border bg-card px-4 py-3">
            <dt className="truncate text-xs font-medium uppercase tracking-wide text-muted">{k.label}</dt>
            <dd className="mt-1 truncate text-2xl font-semibold tabular-nums text-heading">{typeof k.value === "number" ? k.value.toLocaleString("en-US") : k.value}</dd>
          </div>
        ))}
      </dl>

      <ConsoleSection
        title="Businesses"
        description={`Deletion date = access ended + ${RETENTION_DAYS} days, but never sooner than ${NOTICE_MIN_DAYS} days after the first notice, and only after the final notice was sent. Purges run once a day while the policy is on.`}
      >
        <RetentionTable rows={data?.rows ?? []} policyOn={Boolean(data?.policyOn)} />
      </ConsoleSection>
    </ConsolePage>
  );
}
