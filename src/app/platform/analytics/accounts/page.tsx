import Link from "next/link";
import { X } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadDashboard, rangeQuery, type DashboardSearchParams } from "@/lib/analytics/dashboard";
import {
  BILLING_FILTERS,
  DRILL_EVENT_TEXT,
  DRILL_EVENTS,
  applySignupFilters,
  buildJourney,
  channelName,
  lastTouchChannel,
  paidDetails,
  parseSignupFilters,
  sourceText,
  type DrillEvent,
  type SignupFilters,
} from "@/lib/analytics/drill";
import { loadConversionSummary } from "@/lib/analytics/conversions";
import { loadPartnerLabel } from "@/lib/analytics/report-data";
import { getArticleAnyStatus } from "@/lib/blog/registry";
import { consoleDay } from "@/lib/platform-time";
import { cn } from "@/lib/utils";
import { AnalyticsPageHeader } from "@/components/platform/analytics/page-header";
import { SignupsTable, type SignupRow } from "@/components/platform/analytics/signups-table";
import { KpiCard, Notice, Panel, RateCard, fmtInt } from "@/components/platform/analytics/ui";

export const dynamic = "force-dynamic";

const FILTER_KEYS = ["event", "date", "channel", "article", "partner", "model", "internal"] as const;

/**
 * Signups: the full list every Analytics drill-down opens. URL filters (?event, date, channel,
 * article, partner) show as removable chips; "Include internal" adds comped and demo accounts.
 */
export default async function SignupsPage({ searchParams }: { searchParams: Promise<DashboardSearchParams> }) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const { range, loaded, lifecycles } = await loadDashboard(sp);
  const f = parseSignupFilters(sp as Record<string, string | undefined>);
  const input = loaded.current;
  const matches = applySignupFilters(input, lifecycles, f);
  const [summary, partnerLabel] = await Promise.all([
    loadConversionSummary(range, { excludeIds: input.excludedBusinessIds }),
    f.partner ? loadPartnerLabel(f.partner) : Promise.resolve(null),
  ]);
  const paid = paidDetails(input, lifecycles);

  const rows: SignupRow[] = matches.map(({ lifecycle: l, at, detail }) => {
    const src = sourceText(l.attribution);
    const lt = lastTouchChannel(l.attribution);
    const ltLabel = l.attribution?.status === "attributed" && lt !== l.attribution.ft_channel ? channelName(lt) : null;
    return {
      id: l.id,
      name: l.name,
      slug: l.slug,
      internal: l.internal,
      at,
      detail,
      source: src.label,
      sourceDetail: src.detail,
      lastSource: ltLabel,
      status: l.subscriptionStatus,
      revenueCents: l.revenueCentsAllTime,
      journey: buildJourney(l, paid.get(l.id)),
    };
  });

  // URL helpers: keep the range and the other filters, change one.
  const current: Record<string, string | undefined> = { ...Object.fromEntries(FILTER_KEYS.map((k) => [k, sp[k]])) };
  const href = (change: Record<string, string | null>) => {
    const next: Record<string, string | null | undefined> = { ...current, ...change };
    return `/platform/analytics/accounts${rangeQuery(range, next as Record<string, string | null | undefined>)}`;
  };
  // Card counts: businesses with the event in the range (no other filters).
  const countFor = (event: SignupFilters["event"]) => applySignupFilters(input, lifecycles, { ...f, event, date: null, channel: null, article: null, partner: null }).length;

  const eventText = (ev: SignupFilters["event"]) => (ev ? (DRILL_EVENT_TEXT[ev as DrillEvent]?.column ?? BILLING_FILTERS[ev] ?? ev) : "Signed up");
  const chips: { label: string; remove: string }[] = [];
  if (f.event) chips.push({ label: eventText(f.event), remove: href({ event: null }) });
  if (f.date) chips.push({ label: `On ${consoleDay(`${f.date}T12:00:00Z`)}`, remove: href({ date: null }) });
  if (f.channel) chips.push({ label: `Source: ${channelName(f.channel)}${f.model === "last" ? " (last touch)" : ""}`, remove: href({ channel: null, model: null }) });
  if (f.article) chips.push({ label: `Read: ${getArticleAnyStatus(f.article)?.title ?? f.article}`, remove: href({ article: null }) });
  if (f.partner) chips.push({ label: `Partner: ${partnerLabel ?? "Referred by a partner"}`, remove: href({ partner: null }) });

  const conversionCards: { label: string; event: string; definition: string; accent?: boolean }[] = [
    { label: "Free trial sign-ups", event: "free_trial_started", definition: "Businesses whose free trial started in this range." },
    { label: "Subscribe Now sign-ups", event: "subscribe_now", definition: "Businesses that signed up through Subscribe Now or Choose a plan (no trial)." },
    { label: "Paid straight away", event: "immediate_subscription_activated", definition: "Businesses that never had a trial and whose subscription became active (paid).", accent: true },
    {
      label: "Trials converted (any start date)",
      event: "trial_converted_to_paid",
      definition: "First paid invoice in this range for a business that had a trial, whenever that trial started. The cohort rate below only follows trials that started in this range.",
      accent: true,
    },
    { label: "Plans scheduled in trial", event: "trial_subscription_scheduled", definition: "Trial users who picked a plan that bills when the trial ends." },
    { label: "Trials ended unpaid", event: "trial_ended_unpaid", definition: "Self-serve trials that ended in this range with no payment." },
    { label: "Payments failed", event: "subscription_payment_failed", definition: "Businesses with a failed ShootPortal invoice in this range." },
  ];

  const listTitle = f.event ? eventText(f.event) : "Sign-ups";
  const dateHeader = f.event ? eventText(f.event) : "Signed up";
  const filterActive = chips.length > 0;

  return (
    <div className="space-y-6">
      <AnalyticsPageHeader title="Signups" range={range} loaded={loaded}>
        <Link
          href={href({ internal: loaded.includeInternal ? null : "1" })}
          aria-pressed={loaded.includeInternal}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium",
            loaded.includeInternal ? "border-indigo-300 bg-indigo-50 text-indigo-700" : "border-border bg-card text-muted hover:text-heading"
          )}
          title="Comped, demo and placeholder accounts"
        >
          <span className={cn("h-3 w-3 rounded-sm border", loaded.includeInternal ? "border-indigo-600 bg-indigo-600" : "border-slate-400")} aria-hidden />
          Include internal{loaded.internalIds.length ? ` (${loaded.internalIds.length})` : ""}
        </Link>
      </AnalyticsPageHeader>

      {/* Signup path & trial conversion (formerly the Conversions tab). Cards filter the list below. */}
      <section aria-label="Signup paths and trial conversion" className="space-y-3">
        {!summary.ready ? <Notice tone="warn">Sign-up path tracking isn&apos;t switched on yet, so these cards stay at zero.</Notice> : null}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {conversionCards.map((c) => {
            const count = countFor(c.event as SignupFilters["event"]);
            return (
              <KpiCard
                key={c.event}
                label={c.label}
                value={fmtInt(count)}
                accent={c.accent}
                definition={c.definition}
                href={`${href({ event: c.event, date: null })}#list`}
                actionLabel={`Show ${count} ${count === 1 ? "business" : "businesses"}: ${c.label}`}
                className={f.event === c.event ? "ring-2 ring-indigo-500" : undefined}
              />
            );
          })}
          <KpiCard
            label="Monthly / annual"
            value={`${fmtInt(summary.intervals.monthly)} / ${fmtInt(summary.intervals.annual)}`}
            definition="Billing interval of plans that started straight away or were scheduled in this range."
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <RateCard label="Subscribe Now → paid" rate={summary.rates.subscribeActivation} definition="Of Subscribe Now sign-ups in this range, the share whose subscription became active." />
          <RateCard label="Trial → scheduled plan" rate={summary.rates.trialScheduled} definition="Of trials started in this range, the share that scheduled a plan during the trial." />
          <RateCard label="Trial → paid (this range's trials)" rate={summary.rates.trialToPaid} definition="Of trials started in this range, the share with a first paid invoice so far. Trials still running lower this rate." />
          <RateCard label="Demo checkout → paid or scheduled" rate={summary.rates.demoCheckoutToPaid} definition="Of businesses that started checkout from /get-started or a demo link, the share that paid or scheduled a plan." />
        </div>
      </section>

      <Panel
        id="list"
        title={`${listTitle}: ${fmtInt(rows.length)}`}
        description={
          filterActive
            ? "Filtered list. Remove a filter to widen it."
            : "Self-serve businesses that signed up in this range. Expand a row for its journey from first visit to first payment."
        }
      >
        <div className="mb-4 space-y-2">
          <nav aria-label="Show" className="flex flex-wrap gap-1.5">
            {[null, ...DRILL_EVENTS.filter((e) => e !== "registered")].map((ev) => {
              const active = (f.event ?? null) === ev || (ev === null && f.event === "registered");
              return (
                <Link
                  key={ev ?? "all"}
                  href={`${href({ event: ev, date: null })}#list`}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "inline-flex h-8 items-center rounded-full border px-3 text-xs font-medium",
                    active ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-border bg-card text-muted hover:text-heading"
                  )}
                >
                  {ev ? DRILL_EVENT_TEXT[ev].column : "Signed up"}
                </Link>
              );
            })}
          </nav>
          {chips.length ? (
            <ul className="flex flex-wrap items-center gap-1.5" aria-label="Active filters">
              {chips.map((c) => (
                <li key={c.label}>
                  <Link
                    href={`${c.remove}#list`}
                    className="inline-flex h-8 items-center gap-1 rounded-full bg-heading px-3 text-xs font-medium text-white hover:opacity-90"
                    aria-label={`Remove filter: ${c.label}`}
                  >
                    {c.label}
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`/platform/analytics/accounts${rangeQuery(range, { internal: sp.internal })}#list`} className="px-2 text-xs font-medium text-indigo-600 hover:underline">
                  Clear all
                </Link>
              </li>
            </ul>
          ) : null}
        </div>
        <SignupsTable rows={rows} dateHeader={dateHeader} exportName={`signups-${range.startDay}-to-${range.endDay}`} />
        <p className="mt-3 text-xs text-muted">
          Platform-created, protected and deleted businesses are never listed.
          {loaded.includeInternal ? " Comped, demo and placeholder accounts are included and marked Internal." : " Comped, demo and placeholder accounts are hidden; turn on Include internal to see them."}
        </p>
      </Panel>

      <details className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <summary className="cursor-pointer text-sm font-semibold text-heading">Post-demo page and trial reminders</summary>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-heading">Post-demo page (/get-started)</p>
            <dl className="mt-2 grid grid-cols-3 gap-3 text-sm">
              <div>
                <dt className="text-muted">Page views</dt>
                <dd className="text-xl font-semibold text-heading">{fmtInt(summary.counts.demoViews)}</dd>
              </div>
              <div>
                <dt className="text-muted">Checkouts started</dt>
                <dd className="text-xl font-semibold text-heading">{fmtInt(summary.counts.demoCheckouts)}</dd>
              </div>
              <div>
                <dt className="text-muted">Paid</dt>
                <dd className="text-xl font-semibold text-heading">{fmtInt(summary.counts.demoActivated)}</dd>
              </div>
            </dl>
          </div>
          <div>
            <p className="text-sm font-medium text-heading">Trial reminder pop-ups</p>
            <table className="mt-2 w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
                  <th className="py-2 font-medium">Shown on</th>
                  <th className="py-2 text-right font-medium">Viewed</th>
                  <th className="py-2 text-right font-medium">Dismissed</th>
                </tr>
              </thead>
              <tbody>
                {summary.modals.map((m) => (
                  <tr key={m.milestone} className="border-b border-border/60">
                    <td className="py-2">Day {m.milestone.replace("day", "")}</td>
                    <td className="py-2 text-right tabular-nums">{fmtInt(m.viewed)}</td>
                    <td className="py-2 text-right tabular-nums">{fmtInt(m.dismissed)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>
    </div>
  );
}
