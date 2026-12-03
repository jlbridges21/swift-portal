"use client";

import { useState } from "react";
import { Download, Loader2, Monitor, Smartphone, Tablet } from "lucide-react";
import { RANGE_PRESETS, formatDay } from "@/lib/google-seo/dates";
import { fmtInt, fmtPct, fmtPos, type Metrics } from "@/lib/google-seo/metrics";
import type { ReportsPayload } from "@/lib/google-seo/types";
import { cn } from "@/lib/utils";
import { PerformanceChart, METRIC_META, type ChartMetric } from "@/components/admin/sites/seo/performance-chart";
import { ChangeBadge, DataTable, metricColumns } from "@/components/admin/sites/seo/data-table";
import { HelpTip, Notice, Section, SkeletonRows, displayUrl, fmtDate } from "@/components/admin/sites/seo/ui";

export type RangeInput = { preset: string; start?: string; end?: string };

export function rangeQuery(r: RangeInput): string {
  const q = new URLSearchParams({ preset: r.preset });
  if (r.preset === "custom" && r.start && r.end) {
    q.set("start", r.start);
    q.set("end", r.end);
  }
  return q.toString();
}

const HELP: Record<ChartMetric, string> = {
  clicks: "Recorded clicks from Google Search results to your website.",
  impressions: "Times a link to your website appeared in Google Search results.",
  ctr: "Click rate (CTR): clicks divided by impressions.",
  position: "Average search position: Google’s average for your top result across searches. Not a fixed, real-time ranking — a lower number means a more prominent result.",
};

export function RangePicker({ value, onChange, latest, earliest, loading }: { value: RangeInput; onChange: (r: RangeInput) => void; latest: string | null; earliest: string; loading: boolean }) {
  const [custom, setCustom] = useState({ start: value.start ?? "", end: value.end ?? latest ?? "" });
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="sr-only" htmlFor="seo-range">Date range</label>
      <select
        id="seo-range"
        value={value.preset}
        onChange={(e) => (e.target.value === "custom" ? onChange({ preset: "custom", start: custom.start, end: custom.end }) : onChange({ preset: e.target.value }))}
        className="h-9 rounded-lg border border-border bg-card px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30"
      >
        {RANGE_PRESETS.map((p) => (
          <option key={p.key} value={p.key}>{p.label}</option>
        ))}
        <option value="custom">Custom range</option>
      </select>
      {value.preset === "custom" ? (
        <form
          className="flex flex-wrap items-center gap-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            onChange({ preset: "custom", start: custom.start, end: custom.end });
          }}
        >
          <input type="date" aria-label="Start date" min={earliest} max={latest ?? undefined} value={custom.start} onChange={(e) => setCustom({ ...custom, start: e.target.value })} className="h-9 rounded-lg border border-border bg-card px-2 text-sm" />
          <span className="text-muted">–</span>
          <input type="date" aria-label="End date" min={earliest} max={latest ?? undefined} value={custom.end} onChange={(e) => setCustom({ ...custom, end: e.target.value })} className="h-9 rounded-lg border border-border bg-card px-2 text-sm" />
          <button type="submit" className="h-9 rounded-lg border border-border px-3 text-sm font-medium hover:bg-subtle">Apply</button>
        </form>
      ) : null}
      {loading ? <Loader2 className="h-4 w-4 animate-spin text-muted" aria-label="Loading" /> : null}
    </div>
  );
}

export function MetricTiles({ cur, prev, active, onSelect, compareLabel }: { cur: Metrics | null; prev: Metrics | null; active?: ChartMetric; onSelect?: (m: ChartMetric) => void; compareLabel?: string | null }) {
  const items: { key: ChartMetric; value: string }[] = [
    { key: "clicks", value: fmtInt(cur?.clicks) },
    { key: "impressions", value: fmtInt(cur?.impressions) },
    { key: "ctr", value: fmtPct(cur?.ctr) },
    { key: "position", value: fmtPos(cur?.position) },
  ];
  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      {items.map((it) => {
        const selected = active === it.key;
        const color = METRIC_META[it.key].color;
        const inner = (
          <>
            <span className="block pr-5 text-xs font-medium text-muted">{METRIC_META[it.key].label}</span>
            <span className="mt-1 block text-2xl font-semibold tracking-tight text-heading tabular-nums">{it.value}</span>
            <span className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
              <ChangeBadge metric={it.key} cur={cur} prev={prev} />
              {prev && compareLabel ? <span>vs previous</span> : null}
            </span>
          </>
        );
        return (
          <div key={it.key} className={cn("relative rounded-xl border transition-colors", selected ? "border-transparent" : "border-border")} style={selected ? { boxShadow: `inset 0 0 0 2px ${color}` } : undefined}>
            {onSelect ? (
              <button type="button" onClick={() => onSelect(it.key)} aria-pressed={selected} className={cn("block w-full rounded-xl px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40", !selected && "hover:bg-subtle/60")}>
                {inner}
              </button>
            ) : (
              <div className="px-3.5 py-3">{inner}</div>
            )}
            <span className="absolute right-2.5 top-2.5">
              <HelpTip text={HELP[it.key]} />
            </span>
          </div>
        );
      })}
    </div>
  );
}

const DEVICE_ICON: Record<string, typeof Monitor> = { mobile: Smartphone, desktop: Monitor, tablet: Tablet };

export function PerformanceSection({ reports, range, onRange, loading }: { reports: ReportsPayload; range: RangeInput; onRange: (r: RangeInput) => void; loading: boolean }) {
  const [metric, setMetric] = useState<ChartMetric>("clicks");
  const r = reports;
  const missing = r.summary.state !== "ok";
  const totalDevice = r.devices.rows.reduce((s, d) => s + d.clicks, 0);
  const totalDeviceImpr = r.devices.rows.reduce((s, d) => s + d.impressions, 0);
  const cmp = r.range.previous ? `${formatDay(r.range.previous.start)} – ${formatDay(r.range.previous.end)}` : null;

  return (
    <div className="space-y-5">
      <Section
        id="performance"
        title="Website performance"
        description={
          <>
            How customers find {displayUrl(r.siteOrigin)} on Google · {formatDay(r.range.current.start)} – {formatDay(r.range.current.end)}
            {cmp ? <span className="hidden sm:inline"> · compared with {cmp}</span> : null}
          </>
        }
        actions={<RangePicker value={range} onChange={onRange} latest={r.latestDataDate} earliest={r.earliestDate} loading={loading} />}
      >
        {missing && loading ? (
          <SkeletonRows rows={5} />
        ) : missing ? (
          <Notice tone={r.summary.state === "error" ? "warn" : "muted"} title={r.errorReason === "quota" ? "Daily data limit reached" : "Search data isn’t available yet"}>
            {r.errorReason === "quota" ? "We’ve used today’s Google data budget for your site. Try again tomorrow." : "Google’s data for this range will appear after the next update."}
          </Notice>
        ) : (
          <div className="space-y-4">
            <MetricTiles cur={r.summary.current} prev={r.summary.previous} active={metric} onSelect={setMetric} compareLabel={cmp} />
            {r.summary.current && r.summary.current.impressions === 0 ? (
              <Notice tone="muted" title="No recorded search activity in this period">
                Google reported no impressions for your website in these dates. That’s normal for new websites — it can take a few weeks.
              </Notice>
            ) : null}
            {r.chart.state === "ok" && r.chart.points.length ? <PerformanceChart points={r.chart.points} metric={metric} bucket={r.chart.bucket} /> : null}
            <p className="text-xs text-muted">
              Google’s numbers lag 2–3 days{r.latestDataDate ? ` (latest complete day: ${fmtDate(r.latestDataDate)})` : ""}. They cover Google Search only — not Google Maps profile views or all website visits.
              {r.scopedByFilter ? " Filtered to your website’s pages within a Domain property." : ""}
              {r.stale ? " Showing saved data — Google couldn’t be reached for the latest update." : ""}
            </p>
          </div>
        )}
      </Section>

      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <Section
          id="queries"
          title="What customers are searching for"
          description="Google searches where your website appeared."
          actions={
            r.queries.state === "ok" && r.queries.rows.length ? (
              <a href={`/api/seo/export?report=queries&${rangeQuery(range)}`} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent-subtle">
                <Download className="h-3.5 w-3.5" aria-hidden /> CSV
              </a>
            ) : null
          }
        >
          {r.queries.state !== "ok" ? (
            loading ? <SkeletonRows /> : <p className="text-sm text-muted">Query data will appear after the next update.</p>
          ) : (
            <>
              <DataTable
                rows={r.queries.rows}
                rowKey={(x) => x.query}
                searchText={(x) => x.query}
                searchPlaceholder="Search terms"
                initialSort={{ key: "impressions", dir: "desc" }}
                pageSize={15}
                empty="Google hasn’t reported any search queries for this period."
                columns={[{ key: "query", label: "Search term", sort: (x) => x.query, render: (x) => <span className="line-clamp-2 break-words font-medium text-heading">{x.query}</span> }, ...metricColumns<ReportsPayload["queries"]["rows"][number]>((x) => x.cur, r.range.previous ? (x) => x.prev : undefined)]}
              />
              <p className="mt-3 text-xs text-muted">
                Google hides rare searches for privacy, so queries don’t add up to your totals.{r.queries.truncated ? " Showing Google’s top 1,000 queries." : ""} No search volume or competitor data is estimated.
              </p>
            </>
          )}
        </Section>

        <Section id="devices" title="How customers search" description="Share of impressions by device.">
          {r.devices.state !== "ok" ? (
            loading ? <SkeletonRows rows={3} /> : <p className="text-sm text-muted">Device data will appear after the next update.</p>
          ) : r.devices.rows.length === 0 ? (
            <p className="text-sm text-muted">No recorded activity by device for this period.</p>
          ) : (
            <ul className="space-y-3">
              {[...r.devices.rows].sort((a, b) => b.impressions - a.impressions).map((d) => {
                const Icon = DEVICE_ICON[d.device] ?? Monitor;
                const share = totalDeviceImpr ? d.impressions / totalDeviceImpr : 0;
                return (
                  <li key={d.device}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 font-medium capitalize text-heading">
                        <Icon className="h-4 w-4 text-muted" aria-hidden /> {d.device}
                      </span>
                      <span className="text-xs text-muted tabular-nums">{fmtInt(d.clicks)} clicks · {fmtInt(d.impressions)} impr.</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-subtle" aria-hidden>
                      <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(2, share * 100)}%` }} />
                    </div>
                    <p className="mt-1 text-[11px] text-muted tabular-nums">{Math.round(share * 100)}% of impressions · click rate {fmtPct(d.ctr)} · avg. position {fmtPos(d.position)}{totalDevice ? ` · ${Math.round((d.clicks / totalDevice) * 100)}% of clicks` : ""}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </Section>
      </div>
    </div>
  );
}
