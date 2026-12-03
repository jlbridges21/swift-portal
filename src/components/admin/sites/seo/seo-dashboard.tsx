"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowRight, Check, CheckCircle2, Circle, ExternalLink, Globe, Lightbulb, X } from "lucide-react";
import type { PageView, Recommendation, ReportsPayload, SeoDashboardData } from "@/lib/google-seo/types";
import { cn } from "@/lib/utils";
import { CONNECT_HREF, SearchConsolePanel, gscStatusMeta, postGsc } from "@/components/admin/sites/seo/gsc-panel";
import { BusinessProfileTab } from "@/components/admin/sites/seo/gbp/gbp-manager";
import { GbpPerformanceSummary } from "@/components/admin/sites/seo/gbp/gbp-performance";
import { MetricTiles, PerformanceSection, rangeQuery, type RangeInput } from "@/components/admin/sites/seo/performance";
import { PagesSection, ServiceAreaSection } from "@/components/admin/sites/seo/pages-reports";
import { DiscoverySection, IndexingSection } from "@/components/admin/sites/seo/indexing";
import { patchProfile } from "@/components/admin/sites/seo/review-tools";
import { Notice, Section, StatusPill, displayUrl, type Tone } from "@/components/admin/sites/seo/ui";

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "performance", label: "Search performance" },
  { key: "pages", label: "Pages & Service Areas" },
  { key: "indexing", label: "Indexing" },
  { key: "profile", label: "Business Profile" },
  { key: "setup", label: "Setup" },
] as const;
type TabKey = (typeof TABS)[number]["key"];

const SEVERITY: Record<Recommendation["severity"], { label: string; tone: Tone }> = {
  critical: { label: "Fix", tone: "issue" },
  important: { label: "Important", tone: "warn" },
  opportunity: { label: "Opportunity", tone: "accent" },
};

const OAUTH_ERRORS: Record<string, string> = {
  cancelled: "Google sign-in was cancelled. Nothing was changed.",
  insufficient_scopes: "Search Console access wasn’t granted. Try again and leave the Search Console permission ticked.",
  invalid_state: "That sign-in link expired. Please try connecting again.",
  exchange_failed: "Google didn’t complete the sign-in. Please try again.",
  no_refresh_token: "Google didn’t grant ongoing access. Remove ShootPortal from your Google Account’s third-party access, then connect again.",
};

function useReports(initial: ReportsPayload | null, connected: boolean) {
  const [range, setRange] = useState<RangeInput>({ preset: "28d" });
  const [reports, setReports] = useState<ReportsPayload | null>(initial);
  const [loading, setLoading] = useState(false);
  const seq = useRef(0);

  const load = useCallback(async (r: RangeInput) => {
    const id = ++seq.current;
    setLoading(true);
    try {
      const res = await fetch(`/api/seo/reports?${rangeQuery(r)}`, { cache: "no-store" });
      const j = (await res.json().catch(() => ({}))) as { reports?: ReportsPayload; error?: string };
      if (id !== seq.current) return;
      if (!res.ok) toast.error(j.error ?? "Couldn’t load search data.");
      else if (j.reports) setReports(j.reports);
    } finally {
      if (id === seq.current) setLoading(false);
    }
  }, []);

  // First view: the server sent cached data; fetch whatever is missing.
  useEffect(() => {
    if (!connected) return;
    const r = initial;
    if (!r || r.summary.state !== "ok" || r.queries.state !== "ok" || r.pages.state !== "ok") void load({ preset: "28d" });
  }, [connected, initial, load]);

  const change = (r: RangeInput) => {
    if (r.preset === "custom" && (!r.start || !r.end)) {
      setRange(r);
      return;
    }
    setRange(r);
    void load(r);
  };
  return { range, setRange: change, reports, loading };
}

function SetupProgress({ data, onAction }: { data: SeoDashboardData; onAction: (target: string) => void }) {
  const items = data.checklist;
  const done = items.filter((i) => i.done).length;
  return (
    <Section id="setup-checklist" title="Search setup checklist" description={`${done} of ${items.length} setup steps completed`}>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-subtle" role="progressbar" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={done} aria-label="Setup progress">
        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(done / items.length) * 100}%` }} />
      </div>
      <ul className="grid gap-x-6 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i.key} className="flex items-start gap-3 border-b border-border py-2.5">
            {i.done ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-label="Done" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-label="Not done" />}
            <div className="min-w-0 flex-1">
              <p className={cn("text-sm", i.done ? "text-foreground" : "font-medium text-heading")}>
                {i.label}
                {i.optional ? <span className="ml-1.5 text-xs font-normal text-muted">Recommended</span> : null}
              </p>
              <p className="text-xs text-muted">{i.done ? (i.source === "user" ? "Confirmed by you" : i.source === "saved" ? "Saved by you" : "Checked by ShootPortal") : i.hint}</p>
            </div>
            {!i.done && i.action ? (
              i.action.href ? (
                <Link href={i.action.href} className="shrink-0 text-xs font-medium text-accent hover:underline">{i.action.label}</Link>
              ) : (
                <button type="button" onClick={() => onAction(i.action!.target!)} className="shrink-0 text-xs font-medium text-accent hover:underline">{i.action.label}</button>
              )
            ) : null}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">This checklist shows readiness, not rankings. Google decides what to show in search results.</p>
    </Section>
  );
}

function RecommendationList({ recs, onAction, onDismiss, limit }: { recs: Recommendation[]; onAction: (r: Recommendation) => void; onDismiss: (r: Recommendation) => void; limit?: number }) {
  const [showAll, setShowAll] = useState(false);
  const visible = limit && !showAll ? recs.slice(0, limit) : recs;
  if (!recs.length) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-dashed border-border px-4 py-6 text-sm text-muted">
        <Check className="h-5 w-5 text-emerald-600" aria-hidden /> No recommendations right now. New ones appear here as ShootPortal learns more about your website.
      </div>
    );
  }
  return (
    <div>
      <ul className="space-y-2">
        {visible.map((r) => (
          <li key={r.id} className={cn("rounded-xl border px-4 py-3", r.severity === "critical" ? "border-red-200 surface-dark:border-red-500/30" : "border-border")}>
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusPill tone={SEVERITY[r.severity].tone}>{SEVERITY[r.severity].label}</StatusPill>
                  <p className="text-sm font-semibold text-heading">{r.title}</p>
                </div>
                <p className="mt-1 text-sm text-muted">{r.body}</p>
                {r.page ? (
                  <a href={r.page.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-muted hover:text-accent">
                    {displayUrl(r.page.url)} <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                ) : null}
                {r.facts?.length ? (
                  <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
                    {r.facts.map((f) => (
                      <span key={f}>{f}</span>
                    ))}
                  </p>
                ) : null}
              </div>
              {r.dismissible ? (
                <button type="button" onClick={() => onDismiss(r)} className="rounded-md p-1 text-muted hover:bg-subtle hover:text-heading" aria-label={`Dismiss: ${r.title}`}>
                  <X className="h-4 w-4" aria-hidden />
                </button>
              ) : null}
            </div>
            {r.action ? (
              <div className="mt-2">
                {r.action.href ? (
                  r.action.external ? (
                    <a href={r.action.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                      {r.action.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  ) : (
                    <Link href={r.action.href} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                      {r.action.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  )
                ) : (
                  <button type="button" onClick={() => onAction(r)} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                    {r.action.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </button>
                )}
              </div>
            ) : null}
          </li>
        ))}
      </ul>
      {limit && recs.length > limit ? (
        <button type="button" onClick={() => setShowAll(!showAll)} className="mt-3 text-sm font-medium text-accent hover:underline">
          {showAll ? "Show fewer" : `Show all ${recs.length} recommendations`}
        </button>
      ) : null}
    </div>
  );
}

export function SeoVisibilityDashboard({
  initial,
  oauthResult,
  gbpOauthResult = null,
  initialTab,
  initialGbpSection = null,
}: {
  initial: SeoDashboardData;
  oauthResult: { result: "connected" | "error"; reason: string | null } | null;
  gbpOauthResult?: { result: "connected" | "error"; reason: string | null } | null;
  initialTab: string | null;
  initialGbpSection?: string | null;
}) {
  const router = useRouter();
  const data = initial;
  const connected = data.gsc.status === "connected" || data.gsc.status === "limited";
  const [tab, setTab] = useState<TabKey>((TABS.find((t) => t.key === initialTab)?.key ?? "overview") as TabKey);
  const { range, setRange, reports, loading } = useReports(data.reports, connected);
  const [pages, setPages] = useState<PageView[]>(data.pages);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [wizardAt, setWizardAt] = useState<number | null>(null);

  useEffect(() => setPages(data.pages), [data.pages]);

  useEffect(() => {
    if (!oauthResult) return;
    if (oauthResult.result === "connected") toast.success("Google connected — finishing setup");
    else toast.error(OAUTH_ERRORS[oauthResult.reason ?? ""] ?? "Google Search Console couldn’t be connected.");
    const url = new URL(window.location.href);
    url.searchParams.delete("gsc");
    url.searchParams.delete("reason");
    window.history.replaceState(null, "", url.toString());
  }, [oauthResult]);

  const selectTab = (t: TabKey) => {
    setTab(t);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", t);
    window.history.replaceState(null, "", url.toString());
  };

  const recs = useMemo(() => data.recommendations.filter((r) => !dismissed.has(r.id)), [data.recommendations, dismissed]);

  const onInspected = (p: PageView) => setPages((prev) => prev.map((x) => (x.url === p.url ? p : x)));

  const handleTarget = (target: string) => {
    if (target === "gsc") selectTab("setup");
    else if (target === "gbp") selectTab("profile");
    else if (target === "gbp-wizard") {
      selectTab("profile");
      setWizardAt(data.gbp.wizard.step);
    } else if (target === "gbp-checklist") {
      selectTab("profile");
      setTimeout(() => document.getElementById("gbp-checklist")?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  };

  const onRecAction = async (r: Recommendation) => {
    const t = r.action?.target;
    if (t === "gbp") selectTab("profile");
    else if (t === "gsc-connect") window.location.href = CONNECT_HREF;
    else if (t === "gsc-review") selectTab("setup");
    else if (t === "gsc-verify" || t === "gsc-sitemap") {
      const { ok, data: d } = await postGsc({ action: t === "gsc-verify" ? "verify" : "sitemap" });
      if (!ok) toast.error(typeof d.error === "string" ? d.error : "Something went wrong.");
      else toast.success(t === "gsc-verify" ? "Verification attempted" : "Sitemap submitted");
      router.refresh();
    } else if (t === "inspect" && r.page) {
      const res = await fetch("/api/seo/inspect", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: r.page.url }) });
      const j = (await res.json().catch(() => ({}))) as { error?: string; page?: PageView };
      if (!res.ok) toast.error(j.error ?? "Couldn’t check this page.");
      else {
        if (j.page) onInspected(j.page);
        toast.success("Index status updated");
      }
    }
  };

  const onDismiss = async (r: Recommendation) => {
    setDismissed((s) => new Set(s).add(r.id));
    const res = await patchProfile({ dismiss: r.id });
    if (!res.ok) toast.error("Couldn’t save that — it may show again.");
  };

  if (data.setupRequired) {
    return (
      <Notice tone="warn" title="SEO & Visibility needs a database update">
        Ask your ShootPortal administrator to apply migration v146 (supabase/migration-v146-google-seo-visibility.sql). Your website and everything else keep working normally.
      </Notice>
    );
  }

  const gscMeta = gscStatusMeta(data.gsc.status);
  const gbpConnected = data.gbp.manage.connection.status === "connected";
  const doneCount = data.checklist.filter((i) => i.done).length;

  return (
    <div className="min-w-0 space-y-5 pb-10">
      {/* Visibility overview strip */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card px-4 py-3.5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent">
            <Globe className="h-5 w-5" aria-hidden />
          </div>
          <div className="min-w-0">
            {data.website.origin && data.website.published ? (
              <a href={`${data.website.origin}/`} target="_blank" rel="noopener noreferrer" className="block truncate text-[15px] font-semibold text-heading hover:text-accent">
                {displayUrl(data.website.origin)}
              </a>
            ) : (
              <p className="text-[15px] font-semibold text-heading">Your Business Website</p>
            )}
            <div className="mt-1 flex flex-wrap gap-1.5">
              <StatusPill tone={data.website.published ? "good" : "warn"}>{data.website.published ? "Published" : "Not published"}</StatusPill>
              <StatusPill tone={data.website.customDomainConnected ? "good" : "muted"}>{data.website.customDomainConnected ? "Custom domain" : "ShootPortal address"}</StatusPill>
              <StatusPill tone={gscMeta.tone}>Search Console: {gscMeta.label}</StatusPill>
            </div>
          </div>
        </div>
        <button type="button" onClick={() => selectTab("setup")} className="flex shrink-0 items-center gap-2 text-left text-sm text-muted hover:text-heading">
          <span className="relative h-9 w-9">
            <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90" aria-hidden>
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" className="stroke-subtle" />
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-emerald-500" strokeDasharray={`${(doneCount / data.checklist.length) * 94.2} 94.2`} />
            </svg>
          </span>
          <span>
            <span className="block font-semibold text-heading">{doneCount} of {data.checklist.length}</span>
            <span className="block text-xs">setup steps completed</span>
          </span>
        </button>
      </div>

      {/* In-page navigation */}
      <nav aria-label="SEO & Visibility sections" className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <ul className="flex min-w-max gap-1 border-b border-border">
          {TABS.map((t) => (
            <li key={t.key}>
              <button
                type="button"
                onClick={() => selectTab(t.key)}
                aria-current={tab === t.key ? "page" : undefined}
                className={cn("-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors", tab === t.key ? "border-accent text-heading" : "border-transparent text-muted hover:text-heading")}
              >
                {t.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {tab === "overview" ? (
        <div className="space-y-5">
          <Section id="recommendations" title="Recommended improvements" description="Based on your website and real Google data — nothing here changes your website automatically." actions={<Lightbulb className="h-4 w-4 text-muted" aria-hidden />}>
            <RecommendationList recs={recs} onAction={onRecAction} onDismiss={onDismiss} limit={5} />
          </Section>
          {connected && reports ? (
            <Section
              title="Website search performance · last 28 days"
              description="Powered by Google Search Console — clicks, impressions, click rate and average position for your website."
              actions={
                <button type="button" onClick={() => selectTab("performance")} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                  Full report <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </button>
              }
            >
              {reports.summary.state === "ok" ? (
                <MetricTiles cur={reports.summary.current} prev={reports.summary.previous} compareLabel={reports.range.previous ? "previous" : null} />
              ) : (
                <p className="text-sm text-muted">{loading ? "Loading Google data…" : "Your first Google data will appear after the initial sync (Google’s data lags 2–3 days)."}</p>
              )}
            </Section>
          ) : (
            <SearchConsolePanel data={data} compact />
          )}
          <div className="grid gap-5 lg:grid-cols-2">
            {gbpConnected ? (
              <Section title="Google Business Profile performance" description="Powered by the Business Profile Performance API — your listing on Search and Maps." actions={<button type="button" onClick={() => selectTab("profile")} className="text-sm font-medium text-accent hover:underline">Open</button>}>
                <GbpPerformanceSummary />
              </Section>
            ) : (
            <Section title="Google Business Profile" description="Your listing on Google Search and Maps." actions={<button type="button" onClick={() => selectTab("profile")} className="text-sm font-medium text-accent hover:underline">Open</button>}>
              <p className="text-sm text-muted">
                {data.gbp.profileUrl
                  ? "Your profile link is saved. Keep your checklist up to date and share your review link."
                  : data.gbp.wizard.completed.length
                    ? `Setup in progress — ${data.gbp.wizard.completed.length} of 8 steps done.`
                    : "Help local customers discover your business on Google Search and Google Maps. We’ll prepare your business information and guide you through setup."}
              </p>
              <button type="button" onClick={() => handleTarget(data.gbp.profileUrl ? "gbp" : "gbp-wizard")} className="mt-3 inline-flex h-9 items-center rounded-lg border border-border px-3 text-sm font-medium hover:bg-accent-subtle">
                {data.gbp.profileUrl ? "View Business Profile tools" : data.gbp.wizard.completed.length ? "Continue setup" : "Set up Google Business Profile"}
              </button>
            </Section>
            )}
            <DiscoverySection data={data} />
          </div>
        </div>
      ) : null}

      {tab === "performance" ? (
        connected ? (
          reports ? <PerformanceSection reports={reports} range={range} onRange={setRange} loading={loading} /> : <Notice tone="muted">{loading ? "Loading Google data…" : "Search data will appear after the first sync."}</Notice>
        ) : (
          <SearchConsolePanel data={data} />
        )
      ) : null}

      {tab === "pages" ? (
        <div className="space-y-5">
          {connected && reports ? <PagesSection reports={reports} range={range} loading={loading} /> : null}
          <ServiceAreaSection reports={connected ? reports : null} pages={pages} range={range} loading={loading} onInspected={onInspected} />
          {!connected ? <SearchConsolePanel data={data} compact /> : null}
        </div>
      ) : null}

      {tab === "indexing" ? (
        <div className="space-y-5">
          <IndexingSection data={data} pages={pages} onInspected={onInspected} />
          <DiscoverySection data={data} />
        </div>
      ) : null}

      {tab === "profile" ? <BusinessProfileTab gbp={data.gbp} openWizardAt={wizardAt} onWizardOpened={() => setWizardAt(null)} oauthResult={gbpOauthResult} initialSection={initialGbpSection} /> : null}

      {tab === "setup" ? (
        <div className="space-y-5">
          <SearchConsolePanel data={data} />
          <SetupProgress data={data} onAction={handleTarget} />
          <Section title="Your data and Google" description="What ShootPortal does with your Google connection.">
            <ul className="space-y-1.5 text-sm text-muted">
              <li>• Reads Search Console reports and URL Inspection results for your website only, to show them here. Nothing is shared with other businesses or used to train AI.</li>
              <li>• Uses Google’s Site Verification permission only to verify your own website, and Search Console permission to add its property and submit its sitemap.</li>
              <li>• Stores Google access tokens encrypted. Cached reports are kept up to 35 days; disconnecting deletes them and ShootPortal’s access.</li>
              <li>• Business Profile: if you connect it, ShootPortal reads your profile, reviews, photos, posts and performance to show them here, and changes Google only when you approve a specific update. Google content is kept temporarily (at most 30 days) and deleted when you disconnect.</li>
            </ul>
            <p className="mt-3 text-xs text-muted">
              You can also remove access anytime from your Google Account → Security → Third-party connections. Read our <a href="/privacy" target="_blank" className="text-accent hover:underline">privacy policy</a>.
            </p>
          </Section>
        </div>
      ) : null}
    </div>
  );
}
