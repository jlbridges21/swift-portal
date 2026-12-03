"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2, Circle, Loader2, Sparkles, X } from "lucide-react";
import type { PageView, Recommendation, ReportsPayload, SeoDashboardData } from "@/lib/google-seo/types";
import type { PerformanceView } from "@/lib/google-business-profile/types";
import { fmtInt } from "@/lib/google-seo/metrics";
import { simpleGoogleStatus } from "@/lib/google-seo/inspection-status";
import { EDITOR_ANCHOR_HREFS } from "@/lib/google-seo/editor-links";
import { PerformanceChart } from "@/components/admin/sites/seo/performance-chart";
import { RangePicker, type RangeInput } from "@/components/admin/sites/seo/performance";
import { CONNECT_HREF } from "@/components/admin/sites/seo/gsc-panel";
import { RecRow } from "@/components/admin/sites/seo/recommendations";
import { patchProfile } from "@/components/admin/sites/seo/review-tools";
import { Section, SkeletonRows, StatCard, StatusPill, type Tone } from "@/components/admin/sites/seo/ui";
import { cn } from "@/lib/utils";

export const ONBOARDING_DISMISS_ID = "onboarding:v1";

export type OverviewNav = { tab: (t: "performance" | "gbp" | "pages") => void; settings: (section?: string) => void; allRecs: () => void };

function changeText(cur: number | null | undefined, prev: number | null | undefined): string | null {
  if (cur == null || prev == null || prev === 0) return null;
  const pct = Math.round(((cur - prev) / prev) * 100);
  return `${pct > 0 ? "+" : ""}${pct}% vs previous period`;
}

// ── Website health (only reassuring when real checks support it) ─────────────

export function websiteHealth(data: SeoDashboardData): { tone: Tone; label: string; detail: string } {
  const w = data.website;
  const g = data.gsc;
  const gscReady = g.status === "connected" || g.status === "limited";
  if (!w.published) return { tone: "warn", label: "Website not published", detail: "Search engines can only find your website once it’s published." };
  const issues = [
    g.status === "needs_reconnect" ? "Google Search Console needs reconnecting" : null,
    gscReady && ["failed", "invalid", "unavailable"].includes(g.sitemap.status) ? "Google didn’t accept your sitemap" : null,
    data.indexNow.state === "problem" ? "Bing and other engines couldn’t confirm your website" : null,
    data.pages.some((p) => p.inspection.key === "blocked_robots" || p.inspection.key === "noindex" || p.inspection.key === "fetch_error") ? "Google reported a problem on a page" : null,
  ].filter((x): x is string => Boolean(x));
  if (issues.length) return { tone: "issue", label: issues.length === 1 ? "One issue needs attention" : `${issues.length} issues need attention`, detail: issues.join(" · ") };
  if (gscReady && g.sitemap.status === "submitted") return { tone: "good", label: "Search discovery is active", detail: "Your sitemap is with Google and search engines are notified when pages change." };
  if (data.indexNow.state === "active") return { tone: "good", label: "No technical issues detected", detail: "Search engines are notified automatically when your pages change." };
  if (data.indexNow.state === "starting" || data.indexNow.state === "queued" || g.status === "authorized" || g.status === "verification_pending") return { tone: "info", label: "Website checks pending", detail: "ShootPortal is finishing its first checks." };
  return { tone: "good", label: "Website live", detail: "Your sitemap and search-crawler access are set up automatically." };
}

// ── Onboarding (dismissible, automatic) ──────────────────────────────────────

function Onboarding({ data, nav, onDismiss }: { data: SeoDashboardData; nav: OverviewNav; onDismiss: () => void }) {
  const gscReady = data.gsc.status === "connected" || data.gsc.status === "limited";
  const cities = data.pages.filter((p) => p.type === "city").length;
  const gbpConn = data.gbp.manage.connection;
  const gbpDone = gbpConn.status === "connected" || Boolean(data.gbp.profileUrl);
  const steps = [
    { key: "site", label: "Publish your business website", done: data.website.published, action: <Link href={EDITOR_ANCHOR_HREFS.appearance} className="text-sm font-medium text-accent hover:underline">Open editor</Link> },
    {
      key: "gsc",
      label: "Connect Google Search Console",
      note: "Optional — shows how people find you on Google",
      done: gscReady,
      action: data.gsc.configured && data.website.published ? <a href={CONNECT_HREF} className="text-sm font-medium text-accent hover:underline">Connect</a> : null,
    },
    { key: "areas", label: "Add the cities you serve", note: "If you travel to clients", done: cities > 0, action: <Link href={EDITOR_ANCHOR_HREFS.serviceAreas} className="text-sm font-medium text-accent hover:underline">Add cities</Link> },
    {
      key: "gbp",
      label: gbpConn.configured ? "Connect your Google Business Profile" : "Link your Google Business Profile",
      note: "If your business meets clients in person",
      done: gbpDone,
      action: (
        <button type="button" onClick={() => nav.tab("gbp")} className="text-sm font-medium text-accent hover:underline">
          {gbpConn.configured ? "Connect" : "Set up"}
        </button>
      ),
    },
  ];
  const done = steps.filter((s) => s.done).length;
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-subtle via-card to-card p-5 ring-1 ring-inset ring-border sm:p-6" aria-labelledby="onboarding-title">
      <button type="button" onClick={onDismiss} className="absolute right-3 top-3 rounded-md p-1.5 text-muted hover:bg-card hover:text-heading" aria-label="Hide setup guide">
        <X className="h-4 w-4" aria-hidden />
      </button>
      <div className="flex items-center gap-2 text-accent">
        <Sparkles className="h-4 w-4" aria-hidden />
        <span className="text-xs font-semibold uppercase tracking-wide">{done} of {steps.length} done</span>
      </div>
      <h2 id="onboarding-title" className="mt-1 text-lg font-semibold text-heading">Get your business discovered</h2>
      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {steps.map((s) => (
          <li key={s.key} className="flex items-start gap-2.5">
            {s.done ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-label="Done" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-label="Not done" />}
            <div className="min-w-0 flex-1">
              <p className={cn("text-sm", s.done ? "text-muted" : "font-medium text-heading")}>{s.label}</p>
              {!s.done && s.note ? <p className="text-xs text-muted">{s.note}</p> : null}
            </div>
            {!s.done ? <span className="shrink-0">{s.action}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

// ── Google Business interactions (only when connected) ───────────────────────

function useGbpInteractions(enabled: boolean) {
  const [state, setState] = useState<{ value: number | null; prev: number | null; loading: boolean }>({ value: null, prev: null, loading: enabled });
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    fetch("/api/seo/gbp/performance?preset=28d", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { performance?: PerformanceView } | null) => {
        if (!alive) return;
        const t = j?.performance?.totals;
        const p = j?.performance?.previous;
        const sum = (x: PerformanceView["totals"] | null | undefined) => (x ? (x.websiteClicks ?? 0) + (x.calls ?? 0) + (x.directions ?? 0) + (x.bookings ?? 0) : null);
        setState({ value: sum(t), prev: sum(p), loading: false });
      })
      .catch(() => alive && setState({ value: null, prev: null, loading: false }));
    return () => {
      alive = false;
    };
  }, [enabled]);
  return state;
}

// ── Main ─────────────────────────────────────────────────────────────────────

export function OverviewTab({
  data,
  reports,
  range,
  onRange,
  loading,
  pages,
  recs,
  dismissed,
  onDismissed,
  onRecAction,
  onRecDismiss,
  nav,
}: {
  data: SeoDashboardData;
  reports: ReportsPayload | null;
  range: RangeInput;
  onRange: (r: RangeInput) => void;
  loading: boolean;
  pages: PageView[];
  recs: Recommendation[];
  dismissed: Set<string>;
  onDismissed: (id: string, on: boolean) => void;
  onRecAction: (r: Recommendation) => void;
  onRecDismiss: (r: Recommendation) => void;
  nav: OverviewNav;
}) {
  const [metric, setMetric] = useState<"impressions" | "clicks">("impressions");
  const g = data.gsc;
  const gscReady = g.status === "connected" || g.status === "limited";
  const gbpConnected = data.gbp.manage.connection.status === "connected";
  const gbp = useGbpInteractions(gbpConnected);

  const idx = useMemo(() => {
    let indexed = 0;
    let checked = 0;
    for (const p of pages) {
      const s = simpleGoogleStatus(p.inspection.key);
      if (s === "indexed") indexed++;
      if (s !== "not_checked" && s !== "unavailable") checked++;
    }
    return { indexed, checked, total: pages.length };
  }, [pages]);

  const onboardingDone = data.website.published && (gscReady || !g.configured) && (data.gbp.manage.connection.status === "connected" || Boolean(data.gbp.profileUrl)) && pages.some((p) => p.type === "city");
  const showOnboarding = !dismissed.has(ONBOARDING_DISMISS_ID) && !onboardingDone;

  const s = reports?.summary;
  const cur = s?.state === "ok" ? s.current : null;
  const prev = s?.state === "ok" ? s.previous : null;
  const hasActivity = Boolean(cur && cur.impressions > 0);
  const health = websiteHealth(data);

  const dismissOnboarding = async () => {
    onDismissed(ONBOARDING_DISMISS_ID, true);
    const r = await patchProfile({ dismiss: ONBOARDING_DISMISS_ID });
    if (!r.ok) toast.error("Couldn’t save that — it may show again.");
    else toast.message("Setup guide hidden", { description: "Reopen it anytime from Visibility settings." });
  };

  // ── Performance block ──
  const perf = (() => {
    if (!data.website.published) return null;
    if (g.status === "needs_reconnect") {
      return (
        <EmptyJourney
          title="Search data paused"
          body="Google access expired or was removed, so search data stopped updating. Reconnecting keeps your setup."
          action={<a href={CONNECT_HREF} className="inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-semibold text-accent-foreground hover:bg-accent-hover">Reconnect Google</a>}
        />
      );
    }
    if (!gscReady) {
      if (!g.configured) return null;
      if (g.status === "authorized" || g.status === "verification_pending") {
        return <EmptyJourney title="Connecting to Google…" body="ShootPortal is setting up Search Console for your website. This usually takes under a minute." />;
      }
      return (
        <EmptyJourney
          title="See how customers find you on Google"
          body="Connect Google Search Console to see the searches that show your website, clicks from Google and which pages are indexed."
          action={<a href={CONNECT_HREF} className="inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-semibold text-accent-foreground hover:bg-accent-hover">Connect Google Search Console</a>}
          secondary={g.status === "property_required" || g.status === "verification_failed" || g.status === "review_required" ? <button type="button" onClick={() => nav.settings("accounts")} className="text-sm font-medium text-accent hover:underline">Finish setup in Visibility settings</button> : null}
        />
      );
    }
    if (!reports || s?.state !== "ok") {
      if (loading) return <Section title="Website search visibility"><SkeletonRows rows={4} /></Section>;
      const delayed = reports?.errorReason;
      return (
        <EmptyJourney
          title={delayed ? "Google’s data is delayed" : "Your first Google data is on its way"}
          body={delayed ? "Google couldn’t be reached for the latest update. ShootPortal tries again automatically." : "Search Console is connected. Google’s reports arrive after the first daily update and usually lag 2–3 days."}
          milestones={journey(data, null)}
        />
      );
    }
    if (!hasActivity) {
      return <EmptyJourney title="Your search journey has started" body="Your website is connected to Google. As people discover your business, your search performance will appear here. New websites often take a few weeks." milestones={journey(data, false)} />;
    }
    const points = reports.chart.points;
    return (
      <Section
        title="Website search visibility"
        description="From Google Search Console"
        actions={
          <>
            <RangePicker value={range} onChange={onRange} latest={reports.latestDataDate} earliest={reports.earliestDate} loading={loading} />
            <button type="button" onClick={() => nav.tab("performance")} className="inline-flex h-9 items-center gap-1 rounded-lg px-2 text-sm font-medium text-accent hover:bg-accent-subtle">
              Full report <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </>
        }
      >
        <div className="mb-3 inline-flex rounded-lg bg-subtle p-0.5" role="tablist" aria-label="Chart metric">
          {(["impressions", "clicks"] as const).map((m) => (
            <button key={m} type="button" role="tab" aria-selected={metric === m} onClick={() => setMetric(m)} className={cn("rounded-md px-3 py-1 text-xs font-medium", metric === m ? "bg-card text-heading shadow-sm" : "text-muted hover:text-heading")}>
              {m === "impressions" ? "Appeared in searches" : "Clicks"}
            </button>
          ))}
        </div>
        {reports.chart.state === "ok" && points.length ? <PerformanceChart points={points} metric={metric} bucket={reports.chart.bucket} /> : <SkeletonRows rows={3} />}
      </Section>
    );
  })();

  const top = recs.slice(0, 3);

  return (
    <div className="space-y-5">
      {showOnboarding ? <Onboarding data={data} nav={nav} onDismiss={() => void dismissOnboarding()} /> : null}

      {/* Headline numbers — only real data, never placeholders */}
      {gscReady || gbpConnected ? (
      <div className={cn("grid gap-3", gscReady && gbpConnected ? "grid-cols-2 lg:grid-cols-4" : gscReady ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-2")}>
        {gscReady && cur ? (
          <>
            <StatCard label="Appeared in Google searches" value={fmtInt(cur.impressions)} sub={changeText(cur.impressions, prev?.impressions) ?? reports?.range.current.label} help="Times a link to your website appeared in Google Search results (impressions). Not unique people." onClick={() => (setMetric("impressions"), nav.tab("performance"))} />
            <StatCard label="Clicks from Google" value={fmtInt(cur.clicks)} sub={changeText(cur.clicks, prev?.clicks) ?? reports?.range.current.label} help="Clicks from Google Search results to your website. Not unique visitors or confirmed leads." onClick={() => nav.tab("performance")} />
          </>
        ) : gscReady ? (
          <>
            <StatCard label="Appeared in Google searches" value={loading ? <Loader2 className="h-5 w-5 animate-spin text-muted" aria-label="Loading" /> : "—"} sub="Waiting for Google’s data" />
            <StatCard label="Clicks from Google" value={loading ? <Loader2 className="h-5 w-5 animate-spin text-muted" aria-label="Loading" /> : "—"} sub="Waiting for Google’s data" />
          </>
        ) : null}
        {gbpConnected ? (
          <StatCard
            label="Google Business interactions"
            value={gbp.loading ? <Loader2 className="h-5 w-5 animate-spin text-muted" aria-label="Loading" /> : gbp.value == null ? "—" : fmtInt(gbp.value)}
            sub={gbp.value != null ? changeText(gbp.value, gbp.prev) ?? "Last 28 days" : "Last 28 days"}
            help="Website clicks, call-button taps, direction requests and bookings from your Google Business Profile in the last 28 days. Separate from website search clicks; not unique people, calls answered or visits."
            onClick={() => nav.tab("gbp")}
          />
        ) : null}
        {gscReady ? (
        <StatCard
          label="Pages indexed by Google"
          value={fmtInt(idx.indexed)}
          sub={`${idx.checked} of ${idx.total} pages checked`}
          help="Pages Google confirmed as indexed in ShootPortal’s checks with Google’s URL Inspection tool. Pages not checked yet may still be indexed."
          onClick={() => nav.tab("pages")}
        />
        ) : null}
      </div>
      ) : null}

      {perf}

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Section
          title="Recommended actions"
          actions={
            recs.length > top.length ? (
              <button type="button" onClick={nav.allRecs} className="text-sm font-medium text-accent hover:underline">
                View all {recs.length}
              </button>
            ) : null
          }
        >
          {top.length ? (
            <ul className="-my-3 divide-y divide-border">
              {top.map((r) => (
                <RecRow key={r.id} r={r} onAction={onRecAction} onDismiss={onRecDismiss} />
              ))}
            </ul>
          ) : (
            <p className="flex items-center gap-2 text-sm text-muted">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden /> You’re all caught up.
            </p>
          )}
        </Section>

        <Section title="Website health">
          <div className="flex items-start gap-3">
            <StatusPill tone={health.tone}>{health.label}</StatusPill>
          </div>
          <p className="mt-2 text-sm text-muted">{health.detail}</p>
          <button type="button" onClick={() => nav.settings("health")} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
            View details <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        </Section>
      </div>
    </div>
  );
}

type Milestone = { label: string; done: boolean };

function journey(data: SeoDashboardData, activity: boolean | null): Milestone[] {
  return [
    { label: "Website published", done: data.website.published },
    { label: "Google Search Console connected", done: data.gsc.status === "connected" || data.gsc.status === "limited" },
    { label: "Sitemap submitted to Google", done: data.gsc.sitemap.status === "submitted" },
    { label: "First search activity recorded", done: activity === true },
  ];
}

function EmptyJourney({ title, body, action, secondary, milestones }: { title: string; body: string; action?: ReactNode; secondary?: ReactNode; milestones?: Milestone[] }) {
  return (
    <section className="rounded-xl bg-card p-5 ring-1 ring-inset ring-border sm:p-6">
      <div className="grid gap-5 md:grid-cols-[1.3fr_1fr] md:items-center">
        <div>
          <h2 className="text-base font-semibold text-heading">{title}</h2>
          <p className="mt-1 text-sm text-muted">{body}</p>
          {action || secondary ? (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {action}
              {secondary}
            </div>
          ) : null}
        </div>
        {milestones ? (
          <ol className="space-y-2">
            {milestones.map((m) => (
              <li key={m.label} className="flex items-center gap-2.5 text-sm">
                {m.done ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-label="Done" /> : <Circle className="h-4 w-4 shrink-0 text-muted" aria-label="Not yet" />}
                <span className={m.done ? "text-foreground" : "text-muted"}>{m.label}</span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
