import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { getSequences } from "@/lib/lifecycle/registry";
import { getSequenceStates } from "@/lib/lifecycle/store";
import { loadLifecycleCounts } from "@/lib/lifecycle/console-data";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { AutomationsOverview } from "@/components/platform/automations/automations-overview";
import { summarizeSequence, type SequenceStateMap } from "@/components/platform/automations/summaries";
import type { SequenceDefinition } from "@/lib/lifecycle/types";

export const dynamic = "force-dynamic";

async function safe<T>(label: string, fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.warn(`[automations] ${label} failed:`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

export default async function AutomationsPage() {
  await requireSuperAdminPage();
  let sequences: SequenceDefinition[] = [];
  try {
    sequences = getSequences();
  } catch {
    sequences = [];
  }
  // Eligible counts ("Enroll existing (N eligible)") load in the browser after the page, one at a time.
  const [states, counts] = await Promise.all([safe<SequenceStateMap>("sequence states", () => getSequenceStates(), {}), loadLifecycleCounts()]);
  const summaries = sequences.map((s) => summarizeSequence(s, states, counts.bySequence[s.key], null));

  const kpis = [
    { label: "Active sequences", value: `${summaries.filter((s) => s.status === "active").length} of ${summaries.length}` },
    { label: "Enrolled now", value: summaries.reduce((a, s) => a + s.enrolledNow, 0).toLocaleString("en-US") },
    { label: "Emails sent (30 days)", value: summaries.reduce((a, s) => a + s.sent30, 0).toLocaleString("en-US") },
    { label: "Goals reached", value: summaries.reduce((a, s) => a + s.goal, 0).toLocaleString("en-US") },
  ];

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Automations"
        description="Every lifecycle email sequence, from trial to customer, and how many accounts are on each one right now. Click a sequence to open its workflow."
        actions={
          <>
            <Link href="/platform/growth" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Lifecycle metrics <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link href="/platform/emails" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Sent emails <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </>
        }
      />

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-border bg-card px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">{k.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-heading">{k.value}</dd>
          </div>
        ))}
      </dl>

      {!counts.ready ? (
        <p className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          Automations aren&apos;t switched on in the database yet (update v150). Until then every count is zero and nothing sends.
        </p>
      ) : null}

      <AutomationsOverview sequences={summaries} />
    </ConsolePage>
  );
}
