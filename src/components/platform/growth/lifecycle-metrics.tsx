"use client";

import { useMemo, useState } from "react";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import { DrillSheet, useDrillParam } from "@/components/platform/console/drill-sheet";
import type { TableColumn, TableRow } from "@/components/platform/console/data-table";
import { ChangeText, ConsoleBadge } from "@/components/platform/console/status-badge";
import { BarChart, type BarPoint } from "@/components/platform/economics/bar-chart";
import { dayLabels } from "@/lib/platform-format";
import type { ConsoleTone } from "@/lib/platform-labels";
import type { LifecycleMetricKey, LifecycleMetricReport, MetricDefinition } from "@/lib/lifecycle/metrics";

const n = (v: number) => v.toLocaleString("en-US");
const pct = (v: number | null, digits = 0) => (v == null ? "—" : `${(v * 100).toFixed(digits)}%`);

/** Column headings for each metric's drill-down. */
const DRILL_DATES: Record<LifecycleMetricKey, { start: string; end: string }> = {
  trial_to_paid: { start: "Trial ended", end: "First paid" },
  first_gallery_7d: { start: "Trial started", end: "First delivery" },
  won_back: { start: "Trial ended", end: "First paid" },
  monthly_to_annual: { start: "Last monthly payment", end: "Switched to annual" },
  referral_trials: { start: "Trial started", end: "Referred" },
};

function targetTone(rate: number | null, den: number, def: MetricDefinition): { tone: ConsoleTone; label: string } {
  if (rate == null || den === 0) return { tone: "neutral", label: "No data yet" };
  if (rate >= def.target.low) return { tone: "good", label: def.target.high != null && rate > def.target.high ? "Above target" : "On target" };
  if (rate >= def.target.low * 0.8) return { tone: "warn", label: "Close" };
  return { tone: "bad", label: "Below target" };
}

/** 0 to 100% track with the target band shaded and a marker at the value. */
function TargetBar({ rate, def }: { rate: number | null; def: MetricDefinition }) {
  // Scale so the band sits comfortably inside: at least 0..100%, or 0..2x the band for small targets.
  const top = Math.min(1, Math.max((def.target.high ?? def.target.low) * 1.6, rate ?? 0, 0.25));
  const x = (v: number) => `${Math.min(100, (v / top) * 100)}%`;
  const high = def.target.high ?? Math.min(top, def.target.low + top * 0.04);
  return (
    <div className="relative mt-3 h-2 rounded-full bg-slate-100" aria-hidden>
      <div className="absolute inset-y-0 rounded-full bg-emerald-200" style={{ left: x(def.target.low), width: `calc(${x(high)} - ${x(def.target.low)})`, minWidth: 4 }} />
      {rate != null ? <div className="absolute -top-1 h-4 w-1 -translate-x-1/2 rounded-full bg-slate-900" style={{ left: x(rate) }} /> : null}
    </div>
  );
}

export function LifecycleMetricTiles({ reports, periodLabel, hasPrevious }: { reports: LifecycleMetricReport[]; periodLabel: string; hasPrevious: boolean }) {
  const [drill, setDrill] = useDrillParam("metric");
  const open = reports.find((r) => r.def.key === drill) ?? null;

  const drillColumns = (key: LifecycleMetricKey): TableColumn[] => [
    { key: "business", header: "Business", type: "link" },
    { key: "outcome", header: "Result", type: "badge" },
    { key: "start", header: DRILL_DATES[key].start, type: "date" },
    { key: "end", header: DRILL_DATES[key].end, type: "date" },
  ];
  const drillRows: TableRow[] = open
    ? open.current.rows.map((r) => ({
        _id: r.id,
        business: { label: r.name, href: `/platform/businesses/${r.id}` },
        outcome: { label: r.note, tone: r.outcome === "yes" ? "good" : "neutral" },
        start: r.start,
        end: r.end,
      }))
    : [];

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {reports.map(({ def, current, previous }) => {
          const status = targetTone(current.rate, current.den, def);
          const diff = previous && previous.rate != null && current.rate != null ? Math.round((current.rate - previous.rate) * 100) : null;
          return (
            <button
              key={def.key}
              type="button"
              onClick={() => setDrill(def.key)}
              aria-label={`${def.label}: ${pct(current.rate)}. Show the ${n(current.den)} businesses behind it.`}
              className="group flex flex-col rounded-xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-accent/40 hover:bg-accent-subtle/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-sm font-medium text-heading">{def.label}</span>
                <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-muted group-hover:text-accent" aria-hidden />
              </span>
              <span className="mt-1 text-3xl font-semibold tabular-nums text-heading">{pct(current.rate)}</span>
              <span className="text-xs text-muted">
                {n(current.num)} of {n(current.den)} {def.denominator.toLowerCase()}
              </span>
              <TargetBar rate={current.rate} def={def} />
              <span className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <ConsoleBadge tone={status.tone}>{status.label}</ConsoleBadge>
                <span className="text-xs text-muted">Target {def.targetLabel}</span>
              </span>
              {hasPrevious ? (
                <span className="mt-1.5">
                  {diff == null ? (
                    <ChangeText tone="neutral">No prior data</ChangeText>
                  ) : (
                    <ChangeText tone={diff > 0 ? "good" : diff < 0 ? "bad" : "neutral"}>
                      {diff > 0 ? "+" : ""}
                      {diff} pts vs prior ({pct(previous?.rate ?? null)})
                    </ChangeText>
                  )}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <DrillSheet
        open={Boolean(open)}
        onClose={() => setDrill(null)}
        title={open ? open.def.label : ""}
        subtitle={open ? `${pct(open.current.rate)} · ${periodLabel}` : undefined}
        columns={open ? drillColumns(open.def.key) : []}
        rows={drillRows}
        limit={200}
        emptyText="No businesses in this period."
      />
    </>
  );
}

export function LifecycleTrend({ reports }: { reports: LifecycleMetricReport[] }) {
  const [key, setKey] = useState<LifecycleMetricKey>(reports[0]?.def.key ?? "trial_to_paid");
  const report = reports.find((r) => r.def.key === key) ?? reports[0];
  const points: BarPoint[] = useMemo(
    () =>
      (report?.weekly ?? []).map((w) => {
        const l = dayLabels(w.week);
        return { key: w.week, label: l.label, title: `Week of ${l.title} · ${pct(w.rate)}`, den: w.den, num: w.num };
      }),
    [report]
  );
  if (!report) return null;
  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="Metric" className="flex flex-wrap gap-1.5">
        {reports.map((r) => (
          <button
            key={r.def.key}
            type="button"
            role="tab"
            aria-selected={r.def.key === key}
            onClick={() => setKey(r.def.key)}
            className={cn(
              "min-h-9 rounded-full border px-3 text-sm font-medium",
              r.def.key === key ? "border-accent bg-accent-subtle text-accent" : "border-border bg-card text-muted hover:text-heading"
            )}
          >
            {r.def.label}
          </button>
        ))}
      </div>
      <BarChart
        points={points}
        series={[
          { key: "den", label: report.def.denominator, color: "#CBD5E1" },
          { key: "num", label: report.def.numerator, color: "#4F46E5" },
        ]}
        ariaLabel={`${report.def.label} by week`}
        empty="Nothing to chart in these weeks yet."
      />
      <p className="text-xs text-muted">
        Weekly cohorts (Monday start, Central time). Target {report.def.targetLabel}. Hover a week for its rate.
      </p>
    </div>
  );
}

/** The ⋯ menu: how each metric is counted. */
export function LifecycleDefinitionsMenu({ definitions }: { definitions: MetricDefinition[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="How these metrics are counted"
        title="Definitions"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted hover:bg-subtle hover:text-heading"
      >
        <MoreHorizontal className="h-5 w-5" aria-hidden />
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="How these metrics are counted" className="sm:max-w-2xl">
        <div className="space-y-4 pb-4 text-sm">
          {definitions.map((d) => (
            <section key={d.key}>
              <h3 className="font-semibold text-heading">
                {d.label} <span className="font-normal text-muted">· target {d.targetLabel}</span>
              </h3>
              <p className="mt-1 text-foreground">{d.definition}</p>
            </section>
          ))}
          <p className="border-t border-border pt-3 text-xs text-muted">
            Self-serve sign-ups only. Comped, demo and placeholder accounts, protected and deleted businesses, and ANALYTICS_EXCLUDED_BUSINESS_IDS are left out, the same as
            Analytics. Test-mode payments don&apos;t count. Computed from billing, delivery and referral records, so history from before the automations is included.
          </p>
        </div>
      </Modal>
    </>
  );
}
