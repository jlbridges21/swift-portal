"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, Loader2, Pencil } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import type { CityRow, PageTypeView, PageView, ReportsPayload } from "@/lib/google-seo/types";
import { fmtInt, fmtPct, fmtPos, type Metrics } from "@/lib/google-seo/metrics";
import { cn } from "@/lib/utils";
import { DataTable, metricColumns } from "@/components/admin/sites/seo/data-table";
import { Notice, Section, SkeletonRows, StatusPill, displayUrl, fmtDate } from "@/components/admin/sites/seo/ui";
import { PerformanceChart } from "@/components/admin/sites/seo/performance-chart";
import { rangeQuery, type RangeInput } from "@/components/admin/sites/seo/performance";
import { InspectButton } from "@/components/admin/sites/seo/indexing";

const TYPE_LABEL: Record<PageTypeView, string> = {
  home: "Homepage",
  services: "Services",
  about: "About",
  faq: "FAQ",
  service_areas: "Service Areas",
  city: "City page",
  portfolio: "Portfolio",
  project: "Project",
  contact: "Contact",
  request: "Request form",
  other: "Other",
};

const CITY_STATE_LABEL: Record<CityRow["dataState"], { label: string; tone: "good" | "muted" | "info" | "warn" }> = {
  activity: { label: "Search activity", tone: "good" },
  no_activity: { label: "No recorded activity", tone: "muted" },
  not_in_sitemap: { label: "Not in sitemap", tone: "warn" },
  awaiting: { label: "New — awaiting discovery", tone: "info" },
  unavailable: { label: "Data unavailable", tone: "muted" },
};

export function PagesSection({ reports, range, loading }: { reports: ReportsPayload; range: RangeInput; loading: boolean }) {
  const [type, setType] = useState<string>("all");
  const rows = reports.pages.rows;
  const types = useMemo(() => [...new Set(rows.map((r) => r.type))], [rows]);
  const filtered = type === "all" ? rows : type === "historical" ? rows.filter((r) => !r.live) : rows.filter((r) => r.type === type && r.live);
  return (
    <Section
      id="landing-pages"
      title="Landing pages"
      description="Google search performance for each page of your website."
      actions={
        reports.pages.state === "ok" && rows.length ? (
          <a href={`/api/seo/export?report=pages&${rangeQuery(range)}`} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent-subtle">
            <Download className="h-3.5 w-3.5" aria-hidden /> CSV
          </a>
        ) : null
      }
    >
      {reports.pages.state !== "ok" ? (
        loading ? <SkeletonRows /> : <p className="text-sm text-muted">Page data will appear after the next update.</p>
      ) : (
        <DataTable
          rows={filtered}
          rowKey={(x) => x.url}
          searchText={(x) => `${x.name} ${x.url}`}
          searchPlaceholder="Search pages"
          initialSort={{ key: "clicks", dir: "desc" }}
          pageSize={20}
          empty="Google hasn’t reported search activity for any page in this period."
          toolbar={
            <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Page type" className="h-9 rounded-lg border border-border bg-card px-3 text-sm">
              <option value="all">All pages</option>
              {types.map((t) => (
                <option key={t} value={t}>{TYPE_LABEL[t]}</option>
              ))}
              {rows.some((r) => !r.live) ? <option value="historical">Not a current website page</option> : null}
            </select>
          }
          columns={[
            {
              key: "page",
              label: "Page",
              sort: (x) => x.name,
              render: (x) => (
                <div className="min-w-0 max-w-[340px]">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate font-medium text-heading">{x.name}</span>
                    {!x.live ? <StatusPill tone="muted" dot={false}>Not a current website page</StatusPill> : null}
                  </div>
                  <a href={x.url} target="_blank" rel="noopener noreferrer" className="block truncate text-xs text-muted hover:text-accent">
                    {displayUrl(x.url)}
                  </a>
                </div>
              ),
            },
            { key: "type", label: "Type", hideBelow: "md", sort: (x) => TYPE_LABEL[x.type], render: (x) => <span className="text-xs text-muted">{x.live ? TYPE_LABEL[x.type] : "—"}</span> },
            ...metricColumns<ReportsPayload["pages"]["rows"][number]>((x) => x.cur, reports.range.previous ? (x) => x.prev : undefined),
          ]}
        />
      )}
      {reports.pages.truncated ? <p className="mt-3 text-xs text-muted">Showing Google’s top 1,000 pages.</p> : null}
    </Section>
  );
}

type Detail = { chart: { state: string; points: (Metrics & { date: string; endDate: string })[] }; queries: { state: string; rows: (Metrics & { query: string })[]; truncated: boolean } };

function CityDetail({ city, page, range, onClose, onInspected }: { city: CityRow; page: PageView | undefined; range: RangeInput; onClose: () => void; onInspected: (p: PageView) => void }) {
  const [detail, setDetail] = useState<Detail | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    fetch(`/api/seo/reports?${rangeQuery(range)}&page=${encodeURIComponent(city.url)}`, { cache: "no-store" })
      .then(async (res) => {
        const j = (await res.json().catch(() => ({}))) as { detail?: Detail; error?: string };
        if (!alive) return;
        if (!res.ok || !j.detail) setError(j.error ?? "Couldn’t load details.");
        else setDetail(j.detail);
      })
      .catch(() => alive && setError("Couldn’t load details."));
    return () => {
      alive = false;
    };
  }, [city.url, range]);

  const ins = page?.inspection ?? city.inspection;
  return (
    <Modal open onClose={onClose} title={`${city.city}, ${city.stateAbbr}`} className="sm:max-w-3xl">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <a href={city.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
            {displayUrl(city.url)} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
          <Link href={city.editHref} className="inline-flex items-center gap-1 text-xs text-muted hover:text-heading">
            <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit Service Area
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ["Clicks", fmtInt(city.cur?.clicks)],
            ["Impressions", fmtInt(city.cur?.impressions)],
            ["CTR", fmtPct(city.cur?.ctr)],
            ["Avg. position", fmtPos(city.cur?.position)],
          ].map(([l, v]) => (
            <div key={l} className="rounded-lg border border-border px-3 py-2">
              <p className="text-xs text-muted">{l}</p>
              <p className="text-lg font-semibold text-heading tabular-nums">{v}</p>
            </div>
          ))}
        </div>
        {error ? <Notice tone="warn">{error}</Notice> : !detail ? <SkeletonRows rows={3} /> : (
          <>
            {detail.chart.points.some((p) => p.impressions > 0) ? <PerformanceChart points={detail.chart.points} metric="impressions" bucket={detail.chart.points[0] && detail.chart.points[0].date !== detail.chart.points[0].endDate ? "week" : "day"} /> : <p className="text-sm text-muted">No recorded search impressions for this page in this period.</p>}
            <div>
              <p className="text-sm font-semibold text-heading">Searches that showed this page</p>
              {detail.queries.rows.length ? (
                <ul className="mt-2 divide-y divide-border rounded-lg border border-border text-sm">
                  {detail.queries.rows.slice(0, 15).map((q) => (
                    <li key={q.query} className="flex items-center justify-between gap-3 px-3 py-2">
                      <span className="min-w-0 truncate">{q.query}</span>
                      <span className="shrink-0 text-xs text-muted tabular-nums">{fmtInt(q.clicks)} clicks · {fmtInt(q.impressions)} impr. · pos {fmtPos(q.position)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-sm text-muted">Google didn’t report any queries for this page (rare searches are hidden for privacy).</p>
              )}
            </div>
          </>
        )}
        <div className="rounded-lg border border-border p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs text-muted">Google indexing</p>
              <StatusPill tone={ins.tone === "issue" ? "issue" : ins.tone === "good" ? "good" : ins.tone === "warn" ? "warn" : ins.tone === "info" ? "info" : "muted"}>{ins.label}</StatusPill>
            </div>
            {page ? <InspectButton page={page} onDone={onInspected} /> : null}
          </div>
          <p className="mt-2 text-xs text-muted">{ins.explanation}</p>
          {ins.inspectedAt ? <p className="mt-1 text-xs text-muted">Checked {fmtDate(ins.inspectedAt)}{ins.lastCrawlTime ? ` · Google last crawled ${fmtDate(ins.lastCrawlTime)}` : ""}</p> : null}
        </div>
        <p className="text-xs text-muted">{city.localProjects} public local project{city.localProjects === 1 ? "" : "s"} on this page. Page performance counts searches that showed this page — not every search that mentions {city.city}.</p>
      </div>
    </Modal>
  );
}

export function ServiceAreaSection({ reports, pages, range, loading, onInspected }: { reports: ReportsPayload | null; pages: PageView[]; range: RangeInput; loading: boolean; onInspected: (p: PageView) => void }) {
  const [open, setOpen] = useState<CityRow | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const cityPages = pages.filter((p) => p.type === "city");
  if (!cityPages.length) {
    return (
      <Section id="service-areas" title="Service Area performance">
        <Notice tone="muted" title="No Service Area pages yet" action={<Link href="/admin/sites/business#settings-website-service-areas" className="inline-flex h-8 items-center rounded-md border border-border px-3 text-xs font-medium hover:bg-subtle">Add cities</Link>}>
          Add the cities you serve and ShootPortal creates a page for each one, enriched with your local projects.
        </Notice>
      </Section>
    );
  }
  const rows: CityRow[] = reports?.cities.rows ?? cityPages.map((p) => ({ slug: p.city!.slug, city: p.city!.city, stateAbbr: p.city!.stateAbbr, url: p.url, cur: null, prev: null, dataState: "unavailable", inspection: p.inspection, localProjects: p.city!.localProjects, editHref: p.editHref }));
  const filtered = filter === "all" ? rows : rows.filter((r) => r.dataState === filter || (filter === "issues" && (r.inspection.tone === "issue" || r.inspection.tone === "warn")));
  const byUrl = new Map(pages.map((p) => [p.url, p]));
  return (
    <Section
      id="service-areas"
      title="Service Area performance"
      description="Google search performance for each city page."
      actions={
        reports?.cities.state === "ok" ? (
          <a href={`/api/seo/export?report=areas&${rangeQuery(range)}`} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent-subtle">
            <Download className="h-3.5 w-3.5" aria-hidden /> CSV
          </a>
        ) : null
      }
    >
      {loading && reports?.cities.state !== "ok" ? <SkeletonRows /> : null}
      <DataTable
        rows={filtered}
        rowKey={(x) => x.slug}
        searchText={(x) => `${x.city} ${x.stateAbbr}`}
        searchPlaceholder="Search cities"
        initialSort={{ key: "impressions", dir: "desc" }}
        pageSize={20}
        onRowClick={reports ? (x) => setOpen(x) : undefined}
        empty="No city pages match."
        toolbar={
          <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter cities" className="h-9 rounded-lg border border-border bg-card px-3 text-sm">
            <option value="all">All cities</option>
            <option value="activity">With search activity</option>
            <option value="no_activity">No recorded activity</option>
            <option value="awaiting">New — awaiting discovery</option>
            <option value="not_in_sitemap">Not in sitemap</option>
            <option value="issues">Indexing issues</option>
          </select>
        }
        columns={[
          {
            key: "city",
            label: "City",
            sort: (x) => x.city,
            render: (x) => (
              <div className="min-w-0">
                <span className="font-medium text-heading">{x.city}, {x.stateAbbr}</span>
                <span className="mt-0.5 flex flex-wrap items-center gap-1.5">
                  <StatusPill tone={CITY_STATE_LABEL[x.dataState].tone} dot={false} className="text-[10px]">{CITY_STATE_LABEL[x.dataState].label}</StatusPill>
                </span>
              </div>
            ),
          },
          { key: "local", label: "Local projects", align: "right", hideBelow: "md", sort: (x) => x.localProjects, render: (x) => <span className={cn("tabular-nums", x.localProjects ? "text-heading" : "text-muted")}>{x.localProjects}</span> },
          {
            key: "index",
            label: "Google",
            hideBelow: "lg",
            sort: (x) => x.inspection.label,
            render: (x) => <StatusPill tone={x.inspection.tone === "issue" ? "issue" : x.inspection.tone === "good" ? "good" : x.inspection.tone === "warn" ? "warn" : x.inspection.tone === "info" ? "info" : "muted"}>{x.inspection.label}</StatusPill>,
          },
          ...metricColumns<CityRow>((x) => x.cur, reports?.range.previous ? (x) => x.prev : undefined),
          {
            key: "actions",
            label: <span className="sr-only">Actions</span>,
            render: (x) => (
              <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                <a href={x.url} target="_blank" rel="noopener noreferrer" aria-label={`View live page for ${x.city}`} className="rounded-md p-1.5 text-muted hover:bg-subtle hover:text-heading">
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
                <Link href={x.editHref} aria-label={`Edit ${x.city} Service Area`} className="rounded-md p-1.5 text-muted hover:bg-subtle hover:text-heading">
                  <Pencil className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            ),
          },
        ]}
      />
      {!reports ? <p className="mt-3 text-xs text-muted">Connect Google Search Console to see clicks, impressions and indexing for each city page.</p> : <p className="mt-3 text-xs text-muted">Click a city for its chart, searches and indexing details.</p>}
      {open ? <CityDetail city={open} page={byUrl.get(open.url)} range={range} onClose={() => setOpen(null)} onInspected={onInspected} /> : null}
      {loading ? <Loader2 className="sr-only" aria-hidden /> : null}
    </Section>
  );
}
