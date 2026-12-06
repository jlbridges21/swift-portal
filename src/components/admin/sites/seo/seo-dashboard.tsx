"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ExternalLink, Globe, Settings2 } from "lucide-react";
import type { PageView, Recommendation, ReportsPayload, SeoDashboardData } from "@/lib/google-seo/types";
import { cn } from "@/lib/utils";
import { CONNECT_HREF, SearchConsolePanel, gscStatusMeta, postGsc } from "@/components/admin/sites/seo/gsc-panel";
import { BusinessProfileTab } from "@/components/admin/sites/seo/gbp/gbp-manager";
import { PerformanceSection, rangeQuery, type RangeInput } from "@/components/admin/sites/seo/performance";
import { OverviewTab } from "@/components/admin/sites/seo/overview-tab";
import { PagesTab } from "@/components/admin/sites/seo/pages-tab";
import { VisibilitySettings, type SettingsSection } from "@/components/admin/sites/seo/settings-drawer";
import { AllRecommendations } from "@/components/admin/sites/seo/recommendations";
import { patchProfile } from "@/components/admin/sites/seo/review-tools";
import { Notice, StatusPill, displayUrl } from "@/components/admin/sites/seo/ui";

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "performance", label: "Website Performance" },
  { key: "gbp", label: "Google Business" },
  { key: "pages", label: "Pages" },
] as const;
type TabKey = (typeof TABS)[number]["key"];

/** Old links keep working: removed tabs resolve to where their content lives now. */
function resolveTab(raw: string | null): { tab: TabKey; settings: SettingsSection | null } {
  switch (raw) {
    case "performance":
    case "pages":
    case "gbp":
    case "overview":
      return { tab: raw, settings: null };
    case "profile":
      return { tab: "gbp", settings: null };
    case "indexing":
      return { tab: "pages", settings: null };
    case "setup":
      return { tab: "overview", settings: "accounts" };
    default:
      return { tab: "overview", settings: null };
  }
}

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

  // First view: the server sent cached data; fetch only what is missing (one shared request).
  useEffect(() => {
    if (!connected) return;
    const r = initial;
    if (!r || r.summary.state !== "ok" || r.queries.state !== "ok" || r.pages.state !== "ok") void load({ preset: "28d" });
  }, [connected, initial, load]);

  // New server data (router.refresh after "Refresh data", reconnect, sitemap…) replaces what's
  // on screen: the server's reports are the default range, so use them directly when that range
  // is showing, otherwise re-fetch the range the owner picked.
  const rangeRef = useRef(range);
  rangeRef.current = range;
  const firstInitial = useRef(initial);
  useEffect(() => {
    if (initial === firstInitial.current) return;
    firstInitial.current = initial;
    const r = rangeRef.current;
    if (r.preset === "28d" && initial) setReports(initial);
    else if (connected && !(r.preset === "custom" && (!r.start || !r.end))) void load(r);
  }, [initial, connected, load]);

  const change = (r: RangeInput) => {
    setRange(r);
    if (r.preset === "custom" && (!r.start || !r.end)) return;
    void load(r);
  };
  return { range, setRange: change, reports, loading };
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
  const start = resolveTab(initialTab);
  const [tab, setTab] = useState<TabKey>(start.tab);
  const [settings, setSettings] = useState<{ open: boolean; section: SettingsSection | null }>({ open: Boolean(start.settings), section: start.settings });
  const [allRecs, setAllRecs] = useState(false);
  const { range, setRange, reports, loading } = useReports(data.reports, connected);
  const [pages, setPages] = useState<PageView[]>(data.pages);
  const [dismissedNow, setDismissedNow] = useState<Record<string, boolean>>({});
  const [focusUrl, setFocusUrl] = useState<string | null>(null);
  const [gbpSection, setGbpSection] = useState<string | null>(initialGbpSection);

  useEffect(() => setPages(data.pages), [data.pages]);

  // Keep the active tab visible when the tab row scrolls on phones.
  useEffect(() => {
    document.querySelector<HTMLElement>('nav[aria-label="SEO & Visibility sections"] [aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [tab]);

  useEffect(() => {
    if (!oauthResult) return;
    if (oauthResult.result === "connected") toast.success("Google connected — finishing setup");
    else toast.error(OAUTH_ERRORS[oauthResult.reason ?? ""] ?? "Google Search Console couldn’t be connected.");
    const url = new URL(window.location.href);
    url.searchParams.delete("gsc");
    url.searchParams.delete("reason");
    window.history.replaceState(null, "", url.toString());
  }, [oauthResult]);

  const selectTab = useCallback((t: TabKey) => {
    setTab(t);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", t);
    window.history.replaceState(null, "", url.toString());
  }, []);

  // One authoritative dismissal set (server prefs + this session's changes).
  const dismissed = useMemo(() => {
    const s = new Set(Object.keys(data.dismissed));
    for (const [k, on] of Object.entries(dismissedNow)) {
      if (on) s.add(k);
      else s.delete(k);
    }
    return s;
  }, [data.dismissed, dismissedNow]);
  const onDismissed = useCallback((id: string, on: boolean) => setDismissedNow((d) => ({ ...d, [id]: on })), []);

  const recs = useMemo(() => data.recommendations.filter((r) => !r.dismissible || !dismissed.has(r.id)), [data.recommendations, dismissed]);

  const onInspected = (p: PageView) => setPages((prev) => prev.map((x) => (x.url === p.url ? p : x)));
  const openSettings = (section?: string) => setSettings({ open: true, section: (section as SettingsSection) ?? null });

  const onRecAction = async (r: Recommendation) => {
    const t = r.action?.target;
    if (t === "gbp") selectTab("gbp");
    else if (t === "gsc-connect") window.location.href = CONNECT_HREF;
    else if (t === "gsc-review") openSettings("accounts");
    else if (t === "gsc-verify" || t === "gsc-sitemap") {
      const { ok, data: d } = await postGsc({ action: t === "gsc-verify" ? "verify" : "sitemap" });
      if (!ok) toast.error(typeof d.error === "string" ? d.error : "Something went wrong.");
      else toast.success(t === "gsc-verify" ? "Verification attempted" : "Sitemap submitted");
      router.refresh();
    } else if (t === "inspect" && r.page) {
      setFocusUrl(r.page.url);
      selectTab("pages");
    }
  };

  const onRecDismiss = async (r: Recommendation) => {
    onDismissed(r.id, true);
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
  const siteStatus = !data.website.published
    ? { tone: "warn" as const, label: "Not published" }
    : data.gsc.status === "needs_reconnect"
      ? { tone: "issue" as const, label: "Connection needs attention" }
      : { tone: "good" as const, label: "Website live" };

  return (
    <div className="min-w-0 space-y-5 pb-10">
      {/* Compact website header */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <Globe className="h-4 w-4 shrink-0 text-muted" aria-hidden />
          {data.website.origin && data.website.published ? (
            <a href={`${data.website.origin}/`} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-0 items-center gap-1 truncate text-[15px] font-semibold text-heading hover:text-accent">
              {displayUrl(data.website.origin)} <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden />
            </a>
          ) : (
            <span className="text-[15px] font-semibold text-heading">Your Business Website</span>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusPill tone={siteStatus.tone}>{siteStatus.label}</StatusPill>
          {data.gsc.status !== "unavailable" ? <StatusPill tone={gscMeta.tone} dot={false}>Search Console: {gscMeta.label}</StatusPill> : null}
        </div>
      </div>

      {/* Secondary navigation + settings */}
      <div className="flex items-end gap-2 border-b border-border">
        <nav aria-label="SEO & Visibility sections" className="-mb-px min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex min-w-max gap-1">
            {TABS.map((t) => (
              <li key={t.key}>
                <button
                  type="button"
                  onClick={() => selectTab(t.key)}
                  aria-current={tab === t.key ? "page" : undefined}
                  className={cn("border-b-2 px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40", tab === t.key ? "border-accent text-heading" : "border-transparent text-muted hover:text-heading")}
                >
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => openSettings()}
          className="group relative mb-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          aria-label="Visibility settings"
          title="Visibility settings"
        >
          <Settings2 className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {tab === "overview" ? (
        <OverviewTab
          data={data}
          reports={reports}
          range={range}
          onRange={setRange}
          loading={loading}
          pages={pages}
          recs={recs}
          dismissed={dismissed}
          onDismissed={onDismissed}
          onRecAction={onRecAction}
          onRecDismiss={onRecDismiss}
          nav={{ tab: selectTab, settings: openSettings, allRecs: () => setAllRecs(true) }}
        />
      ) : null}

      {tab === "performance" ? (
        connected ? (
          reports ? (
            <PerformanceSection reports={reports} range={range} onRange={setRange} loading={loading} />
          ) : (
            <Notice tone="muted" title={loading ? "Loading Google data…" : "Your first Google data is on its way"}>
              {loading ? null : "Search Console is connected. Google’s reports arrive after the first daily update and usually lag 2–3 days."}
            </Notice>
          )
        ) : (
          <SearchConsolePanel data={data} compact />
        )
      ) : null}

      {tab === "gbp" ? <BusinessProfileTab gbp={data.gbp} oauthResult={gbpOauthResult} initialSection={gbpSection} onSectionUsed={() => setGbpSection(null)} /> : null}

      {tab === "pages" ? (
        <PagesTab data={data} pages={pages} reports={reports} range={range} onRange={setRange} loading={loading} recs={recs} onRecAction={onRecAction} onInspected={onInspected} focusUrl={focusUrl} onFocusDone={() => setFocusUrl(null)} />
      ) : null}

      <VisibilitySettings
        open={settings.open}
        section={settings.section}
        onClose={() => setSettings({ open: false, section: null })}
        data={data}
        dismissed={dismissed}
        onDismissed={onDismissed}
        onGbp={() => {
          setSettings({ open: false, section: null });
          selectTab("gbp");
        }}
      />
      <AllRecommendations open={allRecs} onClose={() => setAllRecs(false)} recs={recs} onAction={onRecAction} onDismiss={onRecDismiss} />
    </div>
  );
}
