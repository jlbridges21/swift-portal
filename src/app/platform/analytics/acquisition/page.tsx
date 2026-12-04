import Link from "next/link";
import { requireSuperAdminPage } from "@/lib/admin-access";
import {
  buildChannels,
  buildCtaBreakdown,
  buildEngagement,
  buildLandingFunnel,
  buildLandingPages,
  type LandingFunnelRow,
} from "@/lib/analytics/aggregate";
import { TOOLS } from "@/lib/tools/registry";
import { RESOURCES } from "@/lib/resources/registry";
import { SOLUTION_PAGES } from "@/lib/solutions";
import { loadDashboard, rangeQuery, type DashboardSearchParams } from "@/lib/analytics/dashboard";
import { buildDrillPayload, channelName, ctaName } from "@/lib/analytics/drill";
import { AnalyticsPageHeader } from "@/components/platform/analytics/page-header";
import { ModelToggle } from "@/components/platform/analytics/controls";
import { BarList } from "@/components/platform/analytics/charts";
import { DrillProvider } from "@/components/platform/analytics/drill-provider";
import { ChannelTable } from "@/components/platform/analytics/channel-table";
import { EmptyChart, Panel, fmtInt, fmtMoney } from "@/components/platform/analytics/ui";

export const dynamic = "force-dynamic";

const SECTIONS = [
  { id: "sources", label: "Sources" },
  { id: "referrers", label: "Referring sites" },
  { id: "campaigns", label: "Campaigns" },
  { id: "seo-pages", label: "SEO pages" },
  { id: "tools", label: "Free tools" },
  { id: "landing", label: "Landing pages" },
  { id: "buttons", label: "Sign-up buttons" },
];

const hasActivity = (r: LandingFunnelRow) => r.entrances + r.visitors + r.ctaClicks + r.registrations + r.revenueCents > 0;

function FunnelTable({ rows, name, hidden, showAllHref }: { rows: LandingFunnelRow[]; name: (path: string) => string; hidden: number; showAllHref: string }) {
  const num = "px-2 py-2.5 text-right tabular-nums";
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[44rem] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
              <th className="py-2 pr-2 font-medium">Page</th>
              <th className="px-2 py-2 text-right font-medium" title="Visits that started on this page">Entrances</th>
              <th className="px-2 py-2 text-right font-medium">Visitors</th>
              <th className="px-2 py-2 text-right font-medium" title="Clicks on sign-up buttons on this page">Button clicks</th>
              <th className="px-2 py-2 text-right font-medium">Sign-ups</th>
              <th className="px-2 py-2 text-right font-medium">Trials</th>
              <th className="px-2 py-2 text-right font-medium" title="Created a first project">Activated</th>
              <th className="px-2 py-2 text-right font-medium" title="Made a first subscription payment">Paid</th>
              <th className="py-2 pl-2 text-right font-medium">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.path} className="border-b border-border/70 last:border-0">
                <td className="max-w-[16rem] py-2.5 pr-2">
                  <span className="block truncate font-medium text-heading">{name(r.path)}</span>
                  <span className="block truncate text-xs text-muted">{r.path}</span>
                </td>
                <td className={num}>{fmtInt(r.entrances)}</td>
                <td className={num}>{fmtInt(r.visitors)}</td>
                <td className={num}>{fmtInt(r.ctaClicks)}</td>
                <td className={`${num} font-semibold text-heading`}>{fmtInt(r.registrations)}</td>
                <td className={num}>{fmtInt(r.trials)}</td>
                <td className={num}>{fmtInt(r.activated)}</td>
                <td className={num}>{fmtInt(r.paid)}</td>
                <td className="py-2.5 pl-2 text-right tabular-nums">{fmtMoney(r.revenueCents)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {hidden ? (
        <p className="mt-2 text-xs text-muted">
          {fmtInt(hidden)} pages with no activity hidden.{" "}
          <Link href={showAllHref} className="font-medium text-indigo-600 hover:underline">
            Show all
          </Link>
        </p>
      ) : null}
    </>
  );
}

export default async function AcquisitionPage({ searchParams }: { searchParams: Promise<DashboardSearchParams> }) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const showAll = sp.all === "1";
  const { range, loaded, lifecycles, model } = await loadDashboard(sp);
  const touch = model === "first" ? "first-touch" : "last-touch";
  const rows = buildChannels(loaded.current, lifecycles, model).sort((a, b) => b.registrations - a.registrations || b.sessions - a.sessions);
  const channelRows = rows.filter((r) => showAll || r.sessions > 0 || r.registrations > 0);
  const totalSessions = rows.reduce((n, r) => n + r.sessions, 0);
  const solutionPaths = new Set<string>(SOLUTION_PAGES.map((p) => p.path));
  const landing = buildLandingPages(loaded.current, lifecycles)
    .filter((r) => r.entrances > 0 || r.pageviews > 0 || r.firstTouchRegistrations > 0 || r.lastTouchRegistrations > 0)
    .sort((a, b) => Number(solutionPaths.has(b.path)) - Number(solutionPaths.has(a.path)) || b.entrances - a.entrances || b.pageviews - a.pageviews)
    .slice(0, 30);
  const ctaRows = buildCtaBreakdown(loaded.current);
  const seoAll = buildLandingFunnel(loaded.current, lifecycles, model, SOLUTION_PAGES.map((p) => p.path));
  const seoFunnel = showAll ? seoAll : seoAll.filter(hasActivity);
  const seoTitle = new Map<string, string>(SOLUTION_PAGES.map((p) => [p.path, p.primaryKeyword]));
  const toolPages = [
    { path: "/tools", name: "Free tools hub" },
    ...TOOLS.map((t) => ({ path: t.path, name: t.name })),
    { path: "/resources", name: "Template library" },
    ...RESOURCES.map((r) => ({ path: r.path, name: r.name })),
  ];
  const toolAll = buildLandingFunnel(loaded.current, lifecycles, model, toolPages.map((p) => p.path));
  const toolFunnel = showAll ? toolAll : toolAll.filter(hasActivity);
  const toolName = new Map(toolPages.map((p) => [p.path, p.name]));
  const engagement = buildEngagement(loaded.current);
  const payload = buildDrillPayload(loaded.current, lifecycles);

  const campaigns = new Map<string, { source: string; medium: string; campaign: string; sessions: number }>();
  for (const s of loaded.current.sessions) {
    if (!s.utm_source && !s.utm_campaign) continue;
    const key = `${s.utm_source}|${s.utm_medium}|${s.utm_campaign}`;
    const c = campaigns.get(key) ?? { source: s.utm_source ?? "—", medium: s.utm_medium ?? "—", campaign: s.utm_campaign ?? "—", sessions: 0 };
    c.sessions++;
    campaigns.set(key, c);
  }
  const referrers = new Map<string, number>();
  for (const s of loaded.current.sessions) if (s.referrer_host) referrers.set(s.referrer_host, (referrers.get(s.referrer_host) ?? 0) + 1);

  const q = rangeQuery(range, { model: model === "last" ? "last" : null });
  const toggleAll = `/platform/analytics/acquisition${rangeQuery(range, { model: model === "last" ? "last" : null, all: showAll ? null : "1" })}`;
  const channelStats = rows.map((c) => ({ channel: c.channel, label: channelName(c.channel), sessions: c.sessions, visitors: c.visitors, registrations: c.registrations }));

  return (
    <div className="space-y-6">
      <AnalyticsPageHeader title="Traffic" range={range} loaded={loaded}>
        <ModelToggle model={model} />
      </AnalyticsPageHeader>

      <nav aria-label="Jump to" className="-mt-2 flex flex-wrap items-center gap-1.5 text-xs">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full border border-border bg-card px-3 py-1.5 font-medium text-muted hover:text-heading">
            {s.label}
          </a>
        ))}
        <Link href={toggleAll} className="ml-auto rounded-full px-3 py-1.5 font-medium text-indigo-600 hover:underline" aria-pressed={showAll}>
          {showAll ? "Hide rows with no activity" : "Show all rows"}
        </Link>
      </nav>

      <DrillProvider payload={payload} channels={channelStats} model={model} signupsHref={`/platform/analytics/accounts${rangeQuery(range)}`}>
        <Panel
          id="sources"
          title="Sources"
          description={`Visits that started from each source in this range. Sign-ups, trials, paid and revenue credit businesses that signed up in this range by their ${touch} source. Click a source to see the businesses.`}
        >
          {channelRows.length ? <ChannelTable rows={channelRows.map((r) => ({ ...r, label: channelName(r.channel) }))} totalSessions={totalSessions} /> : <EmptyChart>No visits in this range.</EmptyChart>}
          <p className="mt-2 text-xs text-muted">Unknown means there&apos;s no tracking evidence (no consent or before tracking began). It is not the same as Direct.</p>
        </Panel>
      </DrillProvider>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Panel id="referrers" title="Referring sites" description="Other websites that sent visits">
          <BarList
            metric="Visits"
            rows={[...referrers.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([host, n]) => ({ key: host, label: host, value: n, color: "#10B981" }))}
            empty="No other websites sent visits in this range."
          />
        </Panel>
        <Panel id="campaigns" title="Campaigns" description="Visits from links tagged with a campaign">
          {campaigns.size ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[28rem] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
                    <th className="py-2 pr-3 font-medium">Source</th>
                    <th className="py-2 pr-3 font-medium">Medium</th>
                    <th className="py-2 pr-3 font-medium">Campaign</th>
                    <th className="py-2 text-right font-medium">Visits</th>
                  </tr>
                </thead>
                <tbody>
                  {[...campaigns.values()]
                    .sort((a, b) => b.sessions - a.sessions)
                    .map((c) => (
                      <tr key={`${c.source}|${c.medium}|${c.campaign}`} className="border-b border-border/70 last:border-0">
                        <td className="py-2 pr-3 text-heading">{c.source}</td>
                        <td className="py-2 pr-3">{c.medium}</td>
                        <td className="py-2 pr-3">{c.campaign}</td>
                        <td className="py-2 text-right tabular-nums">{fmtInt(c.sessions)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyChart>
              No tagged campaign links yet. Add tags to links you share, e.g.{" "}
              <code className="rounded bg-subtle px-1 text-xs">?utm_source=instagram&amp;utm_campaign=fall-launch</code>
            </EmptyChart>
          )}
        </Panel>
      </div>

      <Panel id="seo-pages" title="SEO pages" description={`Solutions pages, credited by ${touch} landing page`}>
        {seoFunnel.length ? (
          <FunnelTable rows={seoFunnel} name={(p) => seoTitle.get(p) ?? p} hidden={seoAll.length - seoFunnel.length} showAllHref={`${toggleAll}#seo-pages`} />
        ) : (
          <EmptyChart>
            None of the {fmtInt(seoAll.length)} SEO pages had visits or sign-ups in this range.{" "}
            <Link href={`${toggleAll}#seo-pages`} className="font-medium text-indigo-600 hover:underline">
              Show all
            </Link>
          </EmptyChart>
        )}
      </Panel>

      <Panel id="tools" title="Free tools & templates" description={`/tools and /resources pages, credited by ${touch} landing page, plus what visitors did with them`}>
        {toolFunnel.length ? (
          <FunnelTable rows={toolFunnel} name={(p) => toolName.get(p) ?? p} hidden={toolAll.length - toolFunnel.length} showAllHref={`${toggleAll}#tools`} />
        ) : (
          <EmptyChart>
            None of the {fmtInt(toolAll.length)} tool and template pages had visits or sign-ups in this range.{" "}
            <Link href={`${toggleAll}#tools`} className="font-medium text-indigo-600 hover:underline">
              Show all
            </Link>
          </EmptyChart>
        )}
        <div className="mt-5">
          <p className="text-sm font-medium text-heading">What visitors did</p>
          <p className="mb-3 text-xs text-muted">Calculator use, copies, prints, PDF exports and template downloads. Only the action is recorded, never what visitors typed.</p>
          <BarList
            metric="Times"
            rows={engagement.slice(0, 20).map((e) => ({
              key: e.id,
              label: `${e.subject.replace(/[-_]+/g, " ")} · ${e.action.replace(/[-_]+/g, " ")}`,
              value: e.count,
              sub: e.kind === "tool" ? "Free tool" : "Template",
              details: [{ label: "Visitors", value: e.visitors }],
            }))}
            empty="No tool or template use in this range."
          />
        </div>
      </Panel>

      <Panel id="landing" title="Landing pages" description="Where visits started and which pages led to sign-ups. SEO pages first.">
        {landing.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
                  <th className="py-2 pr-2 font-medium">Page</th>
                  <th className="px-2 py-2 text-right font-medium" title="Visits that started on this page">Entrances</th>
                  <th className="px-2 py-2 text-right font-medium">Pageviews</th>
                  <th className="px-2 py-2 text-right font-medium">Visitors</th>
                  <th className="px-2 py-2 text-right font-medium">Button clicks</th>
                  <th className="px-2 py-2 text-right font-medium" title="Sign-ups whose first tracked visit landed here">Sign-ups (first)</th>
                  <th className="py-2 pl-2 text-right font-medium" title="Sign-ups whose last visit from a source landed here">Sign-ups (last)</th>
                </tr>
              </thead>
              <tbody>
                {landing.map((r) => (
                  <tr key={r.path} className="border-b border-border/70 last:border-0">
                    <td className="max-w-[18rem] py-2.5 pr-2">
                      <span className="break-all font-medium text-heading">{r.path}</span>
                      {solutionPaths.has(r.path) ? <span className="ml-2 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">SEO page</span> : null}
                    </td>
                    <td className="px-2 py-2.5 text-right tabular-nums">{fmtInt(r.entrances)}</td>
                    <td className="px-2 py-2.5 text-right tabular-nums">{fmtInt(r.pageviews)}</td>
                    <td className="px-2 py-2.5 text-right tabular-nums">{fmtInt(r.visitors)}</td>
                    <td className="px-2 py-2.5 text-right tabular-nums">{fmtInt(r.ctaClicks)}</td>
                    <td className="px-2 py-2.5 text-right font-semibold tabular-nums text-heading">{fmtInt(r.firstTouchRegistrations)}</td>
                    <td className="py-2.5 pl-2 text-right tabular-nums">{fmtInt(r.lastTouchRegistrations)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyChart>No tracked page visits in this range.</EmptyChart>
        )}
      </Panel>

      <Panel id="buttons" title="Sign-up buttons" description="Clicks on links to the sign-up page, by button">
        <BarList
          metric="Clicks"
          rows={ctaRows.slice(0, 15).map((c) => ({
            key: c.ctaId,
            label: ctaName(c.ctaId),
            value: c.clicks,
            sub: c.location.replace(/[-_]+/g, " "),
            details: [{ label: "Pages", value: c.pages }],
          }))}
          empty="No sign-up button clicks in this range."
        />
      </Panel>

      <p className="text-xs text-muted">
        <Link href={`/platform/analytics${q}`} className="font-medium text-indigo-600 hover:underline">
          ← Back to overview
        </Link>
      </p>
    </div>
  );
}
