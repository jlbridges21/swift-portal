"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, ImageIcon, MapPin, Pencil, PenLine, ScanSearch } from "lucide-react";
import type { PageTypeView, PageView, Recommendation, ReportsPayload, SeoDashboardData } from "@/lib/google-seo/types";
import { fmtInt, fmtPct, fmtPos, type Metrics } from "@/lib/google-seo/metrics";
import { SIMPLE_STATUS_META, simpleGoogleStatus, type SimpleGoogleStatus } from "@/lib/google-seo/inspection-status";
import { searchConsoleUiUrl } from "@/lib/google-seo/property";
import { DataTable, ChangeBadge } from "@/components/admin/sites/seo/data-table";
import { PerformanceChart } from "@/components/admin/sites/seo/performance-chart";
import { RangePicker, rangeQuery, type RangeInput } from "@/components/admin/sites/seo/performance";
import { InspectButton, RequestIndexingDialog } from "@/components/admin/sites/seo/indexing";
import { RecRow } from "@/components/admin/sites/seo/recommendations";
import { Disclosure, Drawer, Notice, SkeletonRows, StatusPill, copyText, displayUrl, fmtDate } from "@/components/admin/sites/seo/ui";
import { cn } from "@/lib/utils";

export const TYPE_LABEL: Record<PageTypeView, string> = {
  home: "Homepage",
  services: "Services",
  about: "About",
  faq: "FAQ",
  service_areas: "Service Areas",
  city: "Service Area page",
  portfolio: "Portfolio",
  project: "Portfolio project",
  contact: "Contact",
  request: "Booking request",
  other: "Page",
};

type Group = "main" | "areas" | "portfolio";
const GROUPS: { key: "all" | Group; label: string }[] = [
  { key: "all", label: "All pages" },
  { key: "main", label: "Main pages" },
  { key: "areas", label: "Service Areas" },
  { key: "portfolio", label: "Portfolio" },
];

function groupOf(t: PageTypeView): Group {
  if (t === "city" || t === "service_areas") return "areas";
  if (t === "portfolio" || t === "project") return "portfolio";
  return "main";
}

export type PageRow = {
  url: string;
  name: string;
  type: PageTypeView;
  live: boolean;
  page: PageView | null;
  cur: Metrics | null;
  prev: Metrics | null;
  status: SimpleGoogleStatus;
  group: Group;
};

/** Published inventory is the source of truth; Google's page report adds numbers (and old addresses). */
export function buildPageRows(pages: PageView[], reports: ReportsPayload | null): PageRow[] {
  const byUrl = new Map<string, ReportsPayload["pages"]["rows"][number]>();
  if (reports?.pages.state === "ok") for (const r of reports.pages.rows) byUrl.set(r.url.replace(/\/$/, ""), r);
  const zero: Metrics | null = reports?.pages.state === "ok" ? { clicks: 0, impressions: 0, ctr: null, position: null } : null;
  const seen = new Set<string>();
  const rows: PageRow[] = pages.map((p) => {
    const key = p.url.replace(/\/$/, "");
    seen.add(key);
    const r = byUrl.get(key);
    return { url: p.url, name: p.name, type: p.type, live: true, page: p, cur: r?.cur ?? zero, prev: r?.prev ?? (reports?.range.previous && zero ? zero : null), status: simpleGoogleStatus(p.inspection.key), group: groupOf(p.type) };
  });
  if (reports?.pages.state === "ok") {
    for (const r of reports.pages.rows) {
      const key = r.url.replace(/\/$/, "");
      if (seen.has(key) || r.live) continue;
      rows.push({ url: r.url, name: r.name, type: "other", live: false, page: null, cur: r.cur, prev: r.prev, status: "unavailable", group: "main" });
    }
  }
  return rows;
}

export function PagesTab({
  data,
  pages,
  reports,
  range,
  onRange,
  loading,
  recs,
  onRecAction,
  onInspected,
  focusUrl,
  onFocusDone,
}: {
  data: SeoDashboardData;
  pages: PageView[];
  reports: ReportsPayload | null;
  range: RangeInput;
  onRange: (r: RangeInput) => void;
  loading: boolean;
  recs: Recommendation[];
  onRecAction: (r: Recommendation) => void;
  onInspected: (p: PageView) => void;
  focusUrl?: string | null;
  onFocusDone?: () => void;
}) {
  const gscReady = data.gsc.status === "connected" || data.gsc.status === "limited";
  const [group, setGroup] = useState<"all" | Group>("all");
  const [status, setStatus] = useState<"all" | SimpleGoogleStatus>("all");
  const [showOld, setShowOld] = useState(false);
  const [openUrl, setOpenUrl] = useState<string | null>(null);

  useEffect(() => {
    if (focusUrl) {
      setOpenUrl(focusUrl);
      onFocusDone?.();
    }
  }, [focusUrl, onFocusDone]);

  const rows = useMemo(() => buildPageRows(pages, gscReady ? reports : null), [pages, reports, gscReady]);
  const live = rows.filter((r) => r.live);
  const counts = useMemo(() => {
    const c = { published: live.length, indexed: 0, checked: 0, attention: 0 };
    for (const r of live) {
      if (r.status === "indexed") c.indexed++;
      if (r.status !== "not_checked" && r.status !== "unavailable") c.checked++;
      if (r.status === "attention") c.attention++;
    }
    return c;
  }, [live]);

  const filtered = rows.filter((r) => (showOld ? true : r.live) && (group === "all" || r.group === group) && (status === "all" || r.status === status));
  const openRow = openUrl ? rows.find((r) => r.url === openUrl) ?? null : null;
  const hasOld = rows.some((r) => !r.live);

  if (!data.website.published) {
    return <Notice tone="warn" title="Publish your website to see its pages">Once your Business Website is live, every public page appears here with its Google status.</Notice>;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-heading">Pages</h2>
          <p className="text-sm text-muted">
            {counts.published} published page{counts.published === 1 ? "" : "s"}
            {gscReady ? (
              <>
                {" "}· <span className="text-heading">{counts.indexed}</span> confirmed indexed · {counts.checked} of {counts.published} checked with Google
                {counts.attention ? (
                  <>
                    {" "}· <span className="font-medium text-amber-700 surface-dark:text-amber-300">{counts.attention} {counts.attention === 1 ? "needs" : "need"} attention</span>
                  </>
                ) : null}
              </>
            ) : null}
          </p>
        </div>
        {gscReady && reports ? (
          <div className="flex flex-wrap items-center gap-2">
            <RangePicker value={range} onChange={onRange} latest={reports.latestDataDate} earliest={reports.earliestDate} loading={loading} />
            <details className="relative">
              <summary className="inline-flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium hover:bg-subtle [&::-webkit-details-marker]:hidden">
                <Download className="h-4 w-4" aria-hidden /> Export
              </summary>
              <div className="absolute right-0 z-20 mt-1 w-48 overflow-hidden rounded-lg border border-border bg-card py-1 shadow-lg">
                <a href={`/api/seo/export?report=pages&${rangeQuery(range)}`} className="block px-3 py-2 text-sm hover:bg-subtle">All pages (CSV)</a>
                <a href={`/api/seo/export?report=areas&${rangeQuery(range)}`} className="block px-3 py-2 text-sm hover:bg-subtle">Service Areas (CSV)</a>
              </div>
            </details>
          </div>
        ) : null}
      </div>

      {!gscReady ? (
        <Notice tone="muted" title="Google numbers appear after connecting Search Console">
          Your published pages are listed below. Connect Google Search Console (Overview) to see impressions, clicks and whether Google has indexed each page.
        </Notice>
      ) : null}

      <div className="rounded-xl bg-card p-4 ring-1 ring-inset ring-border sm:p-5">
        <DataTable
          rows={filtered}
          rowKey={(r) => r.url}
          searchText={(r) => `${r.name} ${r.url} ${r.page?.city?.city ?? ""}`}
          searchPlaceholder="Search by page, city or address"
          initialSort={gscReady ? { key: "impressions", dir: "desc" } : undefined}
          pageSize={25}
          onRowClick={(r) => setOpenUrl(r.url)}
          empty="No pages match these filters."
          toolbar={
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-lg bg-subtle p-0.5" role="tablist" aria-label="Page group">
                {GROUPS.map((g) => (
                  <button key={g.key} type="button" role="tab" aria-selected={group === g.key} onClick={() => setGroup(g.key)} className={cn("whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium", group === g.key ? "bg-card text-heading shadow-sm" : "text-muted hover:text-heading")}>
                    {g.label}
                  </button>
                ))}
              </div>
              {gscReady ? (
                <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} aria-label="Google status" className="h-8 rounded-lg border border-border bg-card px-2 text-xs">
                  <option value="all">Any Google status</option>
                  {(Object.keys(SIMPLE_STATUS_META) as SimpleGoogleStatus[]).map((k) => (
                    <option key={k} value={k}>{SIMPLE_STATUS_META[k].label}</option>
                  ))}
                </select>
              ) : null}
              {hasOld ? (
                <label className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <input type="checkbox" checked={showOld} onChange={(e) => setShowOld(e.target.checked)} className="h-3.5 w-3.5 rounded border-border" /> Old addresses
                </label>
              ) : null}
            </div>
          }
          columns={[
            {
              key: "page",
              label: "Page",
              sort: (r) => r.name,
              render: (r) => (
                <div className="min-w-0 max-w-[420px]">
                  <span className="block truncate font-medium text-heading">{r.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {r.live ? (r.type === "city" && r.page?.city ? `${r.page.city.localProjects} local project${r.page.city.localProjects === 1 ? "" : "s"}` : TYPE_LABEL[r.type]) : "No longer a website page"}
                    <span className="hidden md:inline"> · {displayUrl(r.url)}</span>
                  </span>
                </div>
              ),
            },
            ...(gscReady
              ? [
                  { key: "impressions", label: "Impressions", align: "right" as const, sort: (r: PageRow) => r.cur?.impressions ?? null, render: (r: PageRow) => <Num cur={r.cur} prev={r.prev} m="impressions" /> },
                  { key: "clicks", label: "Clicks", align: "right" as const, sort: (r: PageRow) => r.cur?.clicks ?? null, render: (r: PageRow) => <Num cur={r.cur} prev={r.prev} m="clicks" /> },
                  {
                    key: "status",
                    label: "Google",
                    hideBelow: "sm" as const,
                    sort: (r: PageRow) => SIMPLE_STATUS_META[r.status].label,
                    render: (r: PageRow) => (r.live ? <StatusPill tone={SIMPLE_STATUS_META[r.status].tone}>{SIMPLE_STATUS_META[r.status].label}</StatusPill> : <span className="text-xs text-muted">—</span>),
                  },
                ]
              : [{ key: "type", label: "Type", hideBelow: "sm" as const, sort: (r: PageRow) => TYPE_LABEL[r.type], render: (r: PageRow) => <span className="text-xs text-muted">{TYPE_LABEL[r.type]}</span> }]),
          ]}
        />
        <p className="mt-3 text-xs text-muted">Select a page for its search details, local content and Google’s exact status.</p>
      </div>

      <PageDrawer row={openRow} data={data} range={range} recs={recs} onRecAction={onRecAction} onClose={() => setOpenUrl(null)} onInspected={onInspected} />
    </div>
  );
}

function Num({ cur, prev, m }: { cur: Metrics | null; prev: Metrics | null; m: "clicks" | "impressions" }) {
  return (
    <div className="flex flex-col items-end leading-tight">
      <span className="font-medium tabular-nums text-heading">{fmtInt(cur?.[m] ?? null)}</span>
      {prev && prev.impressions > 0 ? <ChangeBadge metric={m} cur={cur} prev={prev} /> : null}
    </div>
  );
}

type Detail = { chart: { state: string; points: (Metrics & { date: string; endDate: string })[] }; queries: { state: string; rows: (Metrics & { query: string })[]; truncated: boolean } };

function PageDrawer({ row, data, range, recs, onRecAction, onClose, onInspected }: { row: PageRow | null; data: SeoDashboardData; range: RangeInput; recs: Recommendation[]; onRecAction: (r: Recommendation) => void; onClose: () => void; onInspected: (p: PageView) => void }) {
  const gscReady = data.gsc.status === "connected" || data.gsc.status === "limited";
  const [detail, setDetail] = useState<Detail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [requestFor, setRequestFor] = useState<PageView | null>(null);
  const url = row?.url ?? null;
  const live = Boolean(row?.live);

  useEffect(() => {
    setDetail(null);
    setError(null);
    if (!url || !gscReady || !live) return;
    let alive = true;
    fetch(`/api/seo/reports?${rangeQuery(range)}&page=${encodeURIComponent(url)}`, { cache: "no-store" })
      .then(async (res) => {
        const j = (await res.json().catch(() => ({}))) as { detail?: Detail; error?: string };
        if (!alive) return;
        if (!res.ok || !j.detail) setError(j.error ?? "Couldn’t load this page’s search details.");
        else setDetail(j.detail);
      })
      .catch(() => alive && setError("Couldn’t load this page’s search details."));
    return () => {
      alive = false;
    };
  }, [url, gscReady, live, range]);

  if (!row) return null;
  const p = row.page;
  const ins = p?.inspection;
  const meta = SIMPLE_STATUS_META[row.status];
  const pageRecs = recs.filter((r) => r.page && r.page.url.replace(/\/$/, "") === row.url.replace(/\/$/, ""));
  const city = p?.city;

  return (
    <Drawer
      open
      onClose={onClose}
      width="lg"
      title={row.name}
      subtitle={
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{row.live ? TYPE_LABEL[row.type] : "No longer a website page"}</span>
          <span aria-hidden>·</span>
          <span className="truncate">{displayUrl(row.url)}</span>
        </span>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          {row.live && gscReady ? <StatusPill tone={meta.tone}>{meta.label}</StatusPill> : null}
          <span className="flex-1" />
          <a href={row.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium hover:bg-subtle">
            View live page <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
          {p ? (
            <Link href={p.editHref} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-semibold text-accent-foreground hover:bg-accent-hover">
              <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit page
            </Link>
          ) : null}
        </div>

        {/* Performance */}
        <section aria-labelledby="pd-perf">
          <h3 id="pd-perf" className="text-sm font-semibold text-heading">Search performance</h3>
          {!gscReady ? (
            <p className="mt-1 text-sm text-muted">Connect Google Search Console to see how this page performs on Google.</p>
          ) : (
            <>
              <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  ["Impressions", fmtInt(row.cur?.impressions ?? null), "impressions"],
                  ["Clicks", fmtInt(row.cur?.clicks ?? null), "clicks"],
                  ["Click rate", fmtPct(row.cur?.ctr ?? null), "ctr"],
                  ["Avg. position", fmtPos(row.cur?.position ?? null), "position"],
                ].map(([l, v, m]) => (
                  <div key={l} className="rounded-lg bg-subtle/60 px-3 py-2">
                    <dt className="text-xs text-muted">{l}</dt>
                    <dd className="text-lg font-semibold tabular-nums text-heading">{v}</dd>
                    {row.prev && row.prev.impressions > 0 ? <ChangeBadge metric={m as keyof Metrics} cur={row.cur} prev={row.prev} /> : null}
                  </div>
                ))}
              </dl>
              <p className="mt-1.5 text-xs text-muted">Average position is Google’s average for this page’s top result — lower is more prominent, and it changes by search and location.</p>
              {row.live ? (
                error ? (
                  <p className="mt-3 text-sm text-muted">{error}</p>
                ) : !detail ? (
                  <div className="mt-3"><SkeletonRows rows={3} /></div>
                ) : (
                  <div className="mt-3 space-y-4">
                    {detail.chart.points.some((x) => x.impressions > 0) ? (
                      <PerformanceChart points={detail.chart.points} metric="impressions" bucket={detail.chart.points[0] && detail.chart.points[0].date !== detail.chart.points[0].endDate ? "week" : "day"} />
                    ) : (
                      <p className="text-sm text-muted">Google hasn’t recorded impressions for this page in this period. New pages often take a few weeks.</p>
                    )}
                    {detail.queries.rows.length ? (
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted">What people searched for</p>
                        <ul className="mt-1 divide-y divide-border">
                          {detail.queries.rows.slice(0, 10).map((q) => (
                            <li key={q.query} className="flex items-center justify-between gap-3 py-1.5 text-sm">
                              <span className="min-w-0 truncate">{q.query}</span>
                              <span className="shrink-0 text-xs tabular-nums text-muted">{fmtInt(q.impressions)} impr. · {fmtInt(q.clicks)} clicks</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                )
              ) : null}
            </>
          )}
        </section>

        {/* Local content */}
        {city ? (
          <section aria-labelledby="pd-local">
            <h3 id="pd-local" className="text-sm font-semibold text-heading">Local content</h3>
            <ul className="mt-2 divide-y divide-border rounded-lg ring-1 ring-inset ring-border">
              {[
                { icon: MapPin, label: "Local portfolio projects", value: `${city.localProjects}`, ok: city.localProjects > 0, href: "/admin/sites/business#settings-website-portfolio", cta: "Add a project" },
                { icon: ImageIcon, label: "City photo", value: city.hasHero ? "Added" : "Not added", ok: city.hasHero, href: p!.editHref, cta: "Add photo" },
                { icon: PenLine, label: "Your local experience", value: city.hasLocalInfo ? "Added" : "Not added", ok: city.hasLocalInfo, href: p!.editHref, cta: "Write a few lines" },
              ].map((x) => (
                <li key={x.label} className="flex items-center gap-3 px-3 py-2.5 text-sm">
                  <x.icon className="h-4 w-4 shrink-0 text-muted" aria-hidden />
                  <span className="flex-1 text-foreground">{x.label}</span>
                  <span className={cn("text-xs", x.ok ? "text-emerald-700 surface-dark:text-emerald-400" : "text-muted")}>{x.value}</span>
                  {!x.ok ? (
                    <Link href={x.href} className="text-xs font-medium text-accent hover:underline">
                      {x.cta}
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="mt-1.5 text-xs text-muted">All optional — they make the page more useful, but a city page works without them.</p>
          </section>
        ) : null}

        {pageRecs.length ? (
          <section aria-labelledby="pd-recs">
            <h3 id="pd-recs" className="text-sm font-semibold text-heading">Suggestions for this page</h3>
            <ul className="divide-y divide-border">
              {pageRecs.map((r) => (
                <RecRow
                  key={r.id}
                  r={{ ...r, page: null, action: r.action?.target === "inspect" ? null : r.action }}
                  onAction={(x) => {
                    onClose();
                    onRecAction(x);
                  }}
                />
              ))}
            </ul>
          </section>
        ) : null}

        {/* Technical */}
        {p && ins ? (
          <Disclosure title="Technical details" description="Google’s exact status, crawl dates and indexing tools">
            {!gscReady ? (
              <p className="text-sm text-muted">Connect Google Search Console to see Google’s indexing status for this page.</p>
            ) : (
              <div className="space-y-4">
                <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  <Fact label="Google’s status" value={ins.label} />
                  <Fact label="Google’s coverage report" value={ins.coverageState ?? "—"} />
                  <Fact label="Last crawled by Google" value={fmtDate(ins.lastCrawlTime)} />
                  <Fact label="Last checked by ShootPortal" value={fmtDate(ins.inspectedAt)} />
                  <Fact label="Your main address (canonical)" value={ins.userCanonical ?? "—"} />
                  <Fact label="Google’s chosen address" value={ins.googleCanonical ?? "—"} />
                  <Fact label="In your sitemap" value={p.inSitemap ? "Yes" : "No"} />
                  {p.indexingRequestedAt ? <Fact label="You requested indexing" value={fmtDate(p.indexingRequestedAt)} /> : null}
                </dl>
                <p className="rounded-lg bg-subtle/60 px-3 py-2 text-sm text-foreground">{ins.explanation}</p>
                <div className="flex flex-wrap gap-2">
                  <InspectButton page={p} onDone={onInspected} />
                  <a href={searchConsoleUiUrl(data.gsc.property?.siteUrl ?? null, p.url, ins.resultLink)} onClick={() => (ins.resultLink ? undefined : void copyText(p.url, "Page address copied — paste it into Search Console’s inspect bar"))} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent-subtle">
                    Open in Search Console <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  {ins.key !== "indexed" ? (
                    <button type="button" onClick={() => setRequestFor(p)} className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-accent hover:bg-accent-subtle">
                      <ScanSearch className="h-3.5 w-3.5" aria-hidden /> {p.indexingRequestedAt ? "Request indexing again" : "Request indexing in Google"}
                    </button>
                  ) : null}
                </div>
                <p className="text-xs text-muted">
                  <strong>Check index status</strong> asks Google what it currently knows about this page — it doesn’t change anything. <strong>Request indexing</strong> happens in Search Console and is worth it only for an important new or updated page; ShootPortal already keeps your sitemap and IndexNow up to date for every page.
                </p>
              </div>
            )}
          </Disclosure>
        ) : null}
      </div>
      <RequestIndexingDialog page={requestFor} propertyUrl={data.gsc.property?.siteUrl ?? null} onClose={() => setRequestFor(null)} onMarked={onInspected} />
    </Drawer>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 break-words text-heading">{value}</dd>
    </div>
  );
}
