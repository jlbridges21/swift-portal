"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ExternalLink, Loader2, Pencil, ScanSearch } from "lucide-react";
import type { PageView, SeoDashboardData } from "@/lib/google-seo/types";
import { searchConsoleUiUrl } from "@/lib/google-seo/property";
import { DataTable } from "@/components/admin/sites/seo/data-table";
import { CopyButton, ExternalLinkText, Notice, Section, StatusPill, displayUrl, fmtDate, type Tone } from "@/components/admin/sites/seo/ui";

function toneOf(t: string): Tone {
  return t === "good" || t === "issue" || t === "warn" || t === "info" ? t : "muted";
}

export function InspectButton({ page, onDone, compact = false }: { page: PageView; onDone: (p: PageView) => void; compact?: boolean }) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async (e) => {
        e.stopPropagation();
        setBusy(true);
        try {
          const res = await fetch("/api/seo/inspect", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: page.url }) });
          const j = (await res.json().catch(() => ({}))) as { page?: PageView | null; reused?: boolean; error?: string };
          if (!res.ok) return toast.error(j.error ?? "Couldn’t check this page.");
          if (j.page) onDone(j.page);
          toast.success(j.reused ? "Showing a check from the last hour" : "Index status updated");
        } finally {
          setBusy(false);
        }
      }}
      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium hover:bg-accent-subtle disabled:opacity-50"
    >
      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <ScanSearch className="h-3.5 w-3.5" aria-hidden />}
      {compact ? "Check" : "Check index status"}
    </button>
  );
}

const FILTERS = [
  { key: "all", label: "All pages" },
  { key: "indexed", label: "Indexed" },
  { key: "not_indexed", label: "Not indexed" },
  { key: "issues", label: "Issues" },
  { key: "pending", label: "Awaiting check" },
] as const;

export function IndexingSection({ data, pages, onInspected }: { data: SeoDashboardData; pages: PageView[]; onInspected: (p: PageView) => void }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [requestFor, setRequestFor] = useState<PageView | null>(null);
  const connected = data.gsc.status === "connected" || data.gsc.status === "limited";
  const counts = useMemo(() => {
    const c = { total: pages.length, inspected: 0, indexed: 0, notIndexed: 0, issues: 0, pending: 0 };
    for (const p of pages) {
      const k = p.inspection.key;
      if (k === "not_inspected" || k === "pending") c.pending++;
      else if (k !== "unavailable") c.inspected++;
      if (k === "indexed") c.indexed++;
      else if (["discovered_not_indexed", "crawled_not_indexed", "unknown_to_google", "not_indexed", "alternate_canonical"].includes(k)) c.notIndexed++;
      if (p.inspection.tone === "issue") c.issues++;
    }
    return c;
  }, [pages]);

  const filtered = pages.filter((p) => {
    const k = p.inspection.key;
    if (filter === "indexed") return k === "indexed";
    if (filter === "not_indexed") return ["discovered_not_indexed", "crawled_not_indexed", "unknown_to_google", "not_indexed", "alternate_canonical"].includes(k);
    if (filter === "issues") return p.inspection.tone === "issue";
    if (filter === "pending") return k === "not_inspected" || k === "pending";
    return true;
  });

  if (!connected) {
    return (
      <Section id="indexing" title="Google indexing">
        <Notice tone="muted" title="See which pages Google has indexed">Connect Google Search Console and ShootPortal checks each public page of your website with Google, gradually and within Google’s limits.</Notice>
      </Section>
    );
  }

  return (
    <Section id="indexing" title="Google indexing" description="Google’s last-known status for your website’s current public pages.">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {[
          ["Public pages", counts.total],
          ["Checked", counts.inspected],
          ["Indexed", counts.indexed],
          ["Not indexed", counts.notIndexed],
          ["Issues", counts.issues],
          ["Awaiting check", counts.pending],
        ].map(([l, v]) => (
          <div key={l as string} className="rounded-lg border border-border px-3 py-2">
            <p className="text-xs text-muted">{l}</p>
            <p className="text-xl font-semibold text-heading tabular-nums">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted">From ShootPortal’s latest checks with Google’s URL Inspection tool — not Google’s full Page Indexing report. Checking a page doesn’t ask Google to index it.</p>
      <div className="mt-4">
        <DataTable
          rows={filtered}
          rowKey={(p) => p.url}
          searchText={(p) => `${p.name} ${p.url}`}
          searchPlaceholder="Search pages"
          pageSize={20}
          empty="No pages in this view."
          toolbar={
            <div className="flex flex-wrap gap-1">
              {FILTERS.map((f) => (
                <button key={f.key} type="button" onClick={() => setFilter(f.key)} aria-pressed={filter === f.key} className={`h-8 rounded-full px-3 text-xs font-medium ${filter === f.key ? "bg-accent text-accent-foreground" : "border border-border text-muted hover:text-heading"}`}>
                  {f.label}
                </button>
              ))}
            </div>
          }
          columns={[
            {
              key: "page",
              label: "Page",
              sort: (p) => p.name,
              render: (p) => (
                <div className="min-w-0 max-w-[320px]">
                  <span className="block truncate font-medium text-heading">{p.name}</span>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="block truncate text-xs text-muted hover:text-accent">{displayUrl(p.url)}</a>
                </div>
              ),
            },
            {
              key: "status",
              label: "Status",
              sort: (p) => p.inspection.label,
              render: (p) => (
                <div className="max-w-[260px]">
                  <StatusPill tone={toneOf(p.inspection.tone)}>{p.inspection.label}</StatusPill>
                  {p.inspection.key !== "indexed" && p.inspection.key !== "not_inspected" && p.inspection.key !== "pending" ? <p className="mt-1 line-clamp-2 text-xs text-muted">{p.inspection.explanation}</p> : null}
                </div>
              ),
            },
            { key: "crawl", label: <span className="whitespace-nowrap">Last crawl</span>, hideBelow: "md", sort: (p) => p.inspection.lastCrawlTime, render: (p) => <span className="whitespace-nowrap text-xs text-muted">{fmtDate(p.inspection.lastCrawlTime)}</span> },
            { key: "checked", label: "Checked", hideBelow: "lg", sort: (p) => p.inspection.inspectedAt, render: (p) => <span className="whitespace-nowrap text-xs text-muted">{fmtDate(p.inspection.inspectedAt)}</span> },
            {
              key: "actions",
              label: <span className="sr-only">Actions</span>,
              render: (p) => (
                <div className="flex justify-end gap-1">
                  <InspectButton page={p} onDone={onInspected} compact />
                  {p.inspection.key !== "indexed" ? (
                    <button type="button" onClick={() => setRequestFor(p)} className="hidden h-8 items-center rounded-md px-2 text-xs font-medium text-accent hover:bg-accent-subtle sm:inline-flex">
                      Request indexing
                    </button>
                  ) : null}
                  <Link href={p.editHref} aria-label={`Edit ${p.name}`} className="rounded-md p-1.5 text-muted hover:bg-subtle hover:text-heading">
                    <Pencil className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              ),
            },
          ]}
        />
      </div>
      {requestFor ? (
        <Notice
          tone="info"
          title={`Request indexing for ${requestFor.name}`}
          action={
            <>
              <CopyButton text={requestFor.url} label="Copy page address" />
              <a href={searchConsoleUiUrl(data.gsc.property?.siteUrl ?? null, requestFor.url)} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent px-3 text-xs font-semibold text-accent-foreground hover:bg-accent-hover">
                Open in Search Console <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
              <button type="button" onClick={() => setRequestFor(null)} className="h-8 px-2 text-xs text-muted hover:text-heading">Close</button>
            </>
          }
        >
          Google only accepts indexing requests in Search Console. Open the page’s inspection there (paste the address in the top search bar if it doesn’t open automatically) and click <strong>Request indexing</strong>. Google decides whether and when to index it.
        </Notice>
      ) : null}
    </Section>
  );
}

export function DiscoverySection({ data }: { data: SeoDashboardData }) {
  const w = data.website;
  const g = data.gsc;
  const rows: { label: string; value: React.ReactNode; tone: Tone; status: string }[] = [
    { label: "Website address", value: w.origin ? <ExternalLinkText href={`${w.origin}/`}>{displayUrl(w.origin)}</ExternalLinkText> : "Not available", tone: w.published ? "good" : "warn", status: w.published ? "Live" : "Not published" },
    { label: "XML sitemap", value: w.sitemapUrl ? <ExternalLinkText href={w.sitemapUrl}>{displayUrl(w.sitemapUrl)}</ExternalLinkText> : "Available once published", tone: w.sitemapUrl ? "good" : "muted", status: w.sitemapUrl ? "Automatic" : "—" },
    { label: "robots.txt", value: w.robotsUrl ? <ExternalLinkText href={w.robotsUrl}>{displayUrl(w.robotsUrl)}</ExternalLinkText> : "Available once published", tone: w.robotsUrl ? "good" : "muted", status: w.robotsUrl ? "Search crawlers allowed" : "—" },
    {
      label: "Sitemap submitted to Google",
      value: g.sitemap.status === "submitted" ? `Submitted ${fmtDate(g.sitemap.submittedAt)}` : g.status === "connected" || g.status === "limited" ? "Not yet" : "Connect Search Console",
      tone: g.sitemap.status === "submitted" ? "good" : g.sitemap.status === "failed" || g.sitemap.status === "invalid" || g.sitemap.status === "unavailable" ? "issue" : "muted",
      status: g.sitemap.status === "submitted" ? "Submitted" : g.sitemap.status === "none" ? "—" : "Needs attention",
    },
    { label: "IndexNow (Bing, Yandex and others)", value: "Not set up on ShootPortal yet", tone: "muted", status: "Not available" },
  ];
  return (
    <Section id="discovery" title="Search engine discovery" description="How search engines find your pages.">
      <dl className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
            <dt className="text-sm text-muted">{r.label}</dt>
            <dd className="flex min-w-0 items-center gap-2 text-sm">
              <span className="min-w-0 truncate">{r.value}</span>
              <StatusPill tone={r.tone}>{r.status}</StatusPill>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-muted">
        Google Search Console shows real Google data and is where your sitemap is submitted. IndexNow is a separate protocol that notifies participating engines (not Google) about changed pages — neither guarantees indexing.
      </p>
    </Section>
  );
}
