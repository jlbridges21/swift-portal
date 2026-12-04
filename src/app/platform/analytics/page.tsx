import { requireSuperAdminPage } from "@/lib/admin-access";
import { buildArticles, buildChannels, buildFunnel, buildLifecycles, buildOverview, buildTimeseries } from "@/lib/analytics/aggregate";
import { loadDashboard, rangeQuery, type DashboardSearchParams } from "@/lib/analytics/dashboard";
import { buildDrillPayload, buildTrafficBreakdowns, channelName, paidSplit } from "@/lib/analytics/drill";
import { changeLabel } from "@/lib/platform-labels";
import { AnalyticsPageHeader } from "@/components/platform/analytics/page-header";
import { BarList, TrendChart } from "@/components/platform/analytics/charts";
import { DrillProvider } from "@/components/platform/analytics/drill-provider";
import { DrillChannelList, DrillDayChart, DrillFunnel, DrillKpi } from "@/components/platform/analytics/overview-drills";
import { KpiCard, Notice, Panel, RateCard, fmtInt, fmtMoney } from "@/components/platform/analytics/ui";
import { METRICS } from "@/lib/analytics/metrics-dictionary";
import Link from "next/link";

export const dynamic = "force-dynamic";

const def = (key: string) => METRICS.find((m) => m.key === key)?.definition;
const plural = (n: number, one: string, many: string) => `${fmtInt(n)} ${n === 1 ? one : many}`;

export default async function AnalyticsOverviewPage({ searchParams }: { searchParams: Promise<DashboardSearchParams> }) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const { range, loaded, lifecycles } = await loadDashboard(sp, { withPrevious: true });
  const o = buildOverview(loaded.current, lifecycles);
  const prev = loaded.previous ? buildOverview(loaded.previous, buildLifecycles(loaded.previous)) : null;
  const series = buildTimeseries(loaded.current, lifecycles);
  const channels = buildChannels(loaded.current, lifecycles, "first").sort((a, b) => b.sessions - a.sessions);
  const articles = buildArticles(loaded.current, lifecycles).sort((a, b) => b.pageviews - a.pageviews).slice(0, 6);
  const payload = buildDrillPayload(loaded.current, lifecycles);
  const breakdowns = buildTrafficBreakdowns(loaded.current);
  const split = paidSplit(payload.hits.first_paid);
  const change = (k: keyof typeof o) => (prev ? changeLabel(o[k] as number, prev[k] as number) : null);
  const unknownShare = payload.hits.registered.filter((h) => payload.accounts[h.id]?.source === "Unknown").length;

  const q = rangeQuery(range);
  const signupsHref = `/platform/analytics/accounts${q}`;
  // The revenue page reads ?period=custom&from&to (inclusive days).
  const revenueHref = `/platform/revenue/subscriptions?period=custom&from=${range.startDay}&to=${range.endDay}`;
  const channelStats = channels.map((c) => ({ channel: c.channel, label: channelName(c.channel), sessions: c.sessions, visitors: c.visitors, registrations: c.registrations }));
  const n = (v: number) => fmtInt(v);

  return (
    <div className="space-y-6">
      <AnalyticsPageHeader title="Overview" range={range} loaded={loaded} />

      <DrillProvider payload={payload} breakdowns={breakdowns} channels={channelStats} signupsHref={signupsHref}>
        <div className="space-y-6">
          {/* Key four first (Trials, Paid, Revenue, Visitors); 2 columns on phones. */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            <DrillKpi
              drill="event:trial_started"
              actionLabel={`Show ${plural(o.trials, "trial", "trials")} started in this range`}
              label="New trials"
              value={n(o.trials)}
              change={change("trials")}
              definition={def("trials")}
              definitionKey="trials"
              accent
            />
            <DrillKpi
              drill="event:first_paid"
              actionLabel={`Show ${plural(o.newPaid, "new paid customer", "new paid customers")}`}
              label="New paid"
              value={n(o.newPaid)}
              hint={o.newPaid ? `(${fmtInt(split.direct)} paid straight away, ${fmtInt(split.fromTrial)} from trial)` : undefined}
              change={change("newPaid")}
              definition={def("new_paid")}
              definitionKey="new_paid"
              accent
            />
            <KpiCard
              href={revenueHref}
              actionLabel="Open subscription payments for this range"
              label="Subscription revenue"
              value={fmtMoney(o.revenueCents)}
              change={change("revenueCents")}
              definition={def("revenue")}
              definitionKey="revenue"
              accent
            />
            <DrillKpi
              drill="traffic:visitors"
              actionLabel={`Show where the ${n(o.visitors)} visitors came from`}
              label="Unique visitors"
              value={n(o.visitors)}
              change={change("visitors")}
              definition={def("visitors")}
              definitionKey="visitors"
              hint={`${n(o.consentedVisitors)} allowed tracking`}
            />
            <DrillKpi
              drill="event:registered"
              actionLabel={`Show ${plural(o.registrations, "sign-up", "sign-ups")} in this range`}
              label="Sign-ups"
              value={n(o.registrations)}
              change={change("registrations")}
              definition={def("registrations")}
              definitionKey="registrations"
              accent
            />
            <DrillKpi
              drill="event:activated"
              actionLabel={`Show ${plural(o.activated, "business", "businesses")} that created a first project`}
              label="Activated"
              value={n(o.activated)}
              change={change("activated")}
              definition={def("activated")}
              definitionKey="activated"
              accent
            />
            <DrillKpi drill="traffic:sessions" actionLabel="Show where visits came from" label="Visits" value={n(o.sessions)} change={change("sessions")} definition={def("sessions")} definitionKey="sessions" />
            <DrillKpi drill="traffic:pageviews" actionLabel="Show the most viewed pages" label="Pageviews" value={n(o.pageviews)} change={change("pageviews")} definition={def("pageviews")} definitionKey="pageviews" />
            <DrillKpi drill="traffic:blog" actionLabel="Show the most read articles" label="Blog views" value={n(o.blogViews)} change={change("blogViews")} definition={def("blog_views")} definitionKey="blog_views" />
            <DrillKpi drill="traffic:cta" actionLabel="Show which sign-up buttons were clicked" label="Sign-up button clicks" value={n(o.ctaClicks)} change={change("ctaClicks")} definition={def("cta_clicks")} definitionKey="cta_clicks" />
            <DrillKpi drill="traffic:signup_start" actionLabel="Show where sign-up visits came from" label="Opened sign-up" value={n(o.signupStarts)} change={change("signupStarts")} definition={def("signup_starts")} definitionKey="signup_starts" />
            <KpiCard
              href={revenueHref}
              actionLabel="Open subscription payments for this range"
              label="From tracked sources"
              value={fmtMoney(o.attributedRevenueCents)}
              definition={def("attributed_revenue")}
              definitionKey="attributed_revenue"
              hint={`${fmtMoney(o.unknownRevenueCents)} from unknown sources`}
            />
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <RateCard label="Visitor → sign-up" rate={o.visitorToSignup} definition={def("visitor_to_signup") ?? ""} definitionKey="visitor_to_signup" />
            <RateCard label="Sign-up → first project" rate={o.signupToActivation} definition={def("signup_to_activation") ?? ""} definitionKey="signup_to_activation" />
            <RateCard label="Trial → paid" rate={o.trialToPaid} definition={def("trial_to_paid") ?? ""} definitionKey="trial_to_paid" />
          </div>

          {o.cancellations || o.paymentFailures ? (
            <Notice>
              {plural(o.cancellations, "subscription was", "subscriptions were")} canceled and {plural(o.paymentFailures, "payment", "payments")} failed in this
              range.{" "}
              <Link href={`${signupsHref}&event=subscription_payment_failed`} className="font-medium text-indigo-700 hover:underline">
                See failed payments
              </Link>
            </Notice>
          ) : null}

          <div className="grid gap-6 lg:grid-cols-2">
            <Panel title={`New trials: ${plural(o.trials, "trial", "trials")}`} description="Trials started per day. Click a bar to see who.">
              <DrillDayChart event="trial_started" days={range.days} hits={payload.hits.trial_started} accounts={payload.accounts} color="#4F46E5" label="Trials" />
            </Panel>
            <Panel
              title={`New paid customers: ${fmtInt(o.newPaid)}`}
              description={o.newPaid ? `${fmtInt(split.direct)} paid straight away, ${fmtInt(split.fromTrial)} from trial. Click a bar to see who.` : "First subscription payment per day."}
            >
              <DrillDayChart event="first_paid" days={range.days} hits={payload.hits.first_paid} accounts={payload.accounts} color="#10B981" label="Paid customers" />
            </Panel>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-3">
            <Panel title="Traffic" description="Daily unique visitors and visits" className="lg:col-span-2">
              <TrendChart
                points={series}
                height={180}
                series={[
                  { key: "visitors", label: "Visitors", color: "#4F46E5" },
                  { key: "sessions", label: "Visits", color: "#A855F7" },
                ]}
              />
            </Panel>
            <Panel title="Funnel" description="Each step has its own unit. Click a step for details.">
              <DrillFunnel stages={buildFunnel(o)} />
            </Panel>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Panel
              title="Traffic sources"
              description="Visits by source. Click a source for its sign-ups."
              actions={
                <Link href={`/platform/analytics/acquisition${q}`} className="text-sm font-medium text-indigo-600 hover:underline">
                  Traffic details
                </Link>
              }
            >
              <DrillChannelList channels={channelStats} />
            </Panel>
            <Panel
              title="Top blog articles"
              description="By pageviews in this range"
              actions={
                <Link href={`/platform/analytics/blog${q}`} className="text-sm font-medium text-indigo-600 hover:underline">
                  All articles
                </Link>
              }
            >
              <BarList
                metric="Pageviews"
                rows={articles
                  .filter((a) => a.pageviews > 0)
                  .map((a) => ({
                    key: a.slug,
                    label: a.title,
                    value: a.pageviews,
                    href: `/platform/analytics/blog/${a.slug}${q}`,
                    actionLabel: `Open ${a.title}: ${fmtInt(a.pageviews)} pageviews`,
                    sub: a.first.registrations ? `${a.first.registrations} sign-up${a.first.registrations === 1 ? "" : "s"}` : undefined,
                    details: [
                      { label: "Visitors", value: a.visitors },
                      { label: "Sign-up button clicks", value: a.ctaClicks },
                      { label: "Sign-ups (first touch)", value: a.first.registrations },
                    ],
                  }))}
                empty="No blog views in this range yet."
              />
            </Panel>
          </div>
        </div>
      </DrillProvider>

      {o.registrations ? (
        <p className="text-xs text-muted">
          {fmtInt(unknownShare)} of {plural(o.registrations, "sign-up", "sign-ups")} in this range have an unknown source (they didn&apos;t allow tracking, or
          signed up before tracking began). They are never guessed into a source.
        </p>
      ) : null}
    </div>
  );
}
