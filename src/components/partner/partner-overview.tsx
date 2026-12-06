import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { PartnerEarningsChart } from "@/components/partner/partner-earnings-chart";
import { PartnerEarningsCalculator } from "@/components/partner/partner-earnings-calculator";
import { PartnerShareLinks } from "@/components/partner/partner-share-links";
import type {
  MonthlyEarningsBucket,
  PartnerClickStats,
  PartnerDashboardSummary,
} from "@/lib/partner-dashboard";

export type PartnerOverviewProps = {
  summary: PartnerDashboardSummary;
  monthly: MonthlyEarningsBucket[];
  plans: React.ComponentProps<typeof PartnerEarningsCalculator>["plans"];
  clicks: PartnerClickStats;
  landingUrl: string | null;
  payoutsReady: boolean;
  welcome: boolean;
};

function pct(numerator: number, denominator: number): string {
  if (denominator <= 0) return "—";
  const v = (numerator / denominator) * 100;
  return `${v >= 10 || v === 0 ? Math.round(v) : v.toFixed(1)}%`;
}

function MoneyTile({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-heading">{value}</p>
      <p className="mt-1 text-xs leading-snug text-muted">{hint}</p>
    </div>
  );
}

function FunnelStep({
  label,
  value,
  sub,
  rate,
  rateLabel,
}: {
  label: string;
  value: string;
  sub?: string;
  rate?: string;
  rateLabel?: string;
}) {
  return (
    <div className="relative flex-1 rounded-2xl border border-indigo-100 bg-white p-4">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-1 text-3xl font-bold tabular-nums text-heading">{value}</p>
      {sub ? <p className="mt-0.5 text-xs text-muted">{sub}</p> : null}
      {rate && rate !== "—" ? (
        <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
          {rate} <span className="font-normal text-indigo-600/80">{rateLabel}</span>
        </p>
      ) : null}
    </div>
  );
}

/** Partner Overview — presentational; data is loaded by the /partner/dashboard page. */
export function PartnerOverview({
  summary,
  monthly,
  plans,
  clicks,
  landingUrl,
  payoutsReady,
  welcome,
}: PartnerOverviewProps) {
  const firstName = (summary.partner.name || "").split(" ")[0] || summary.partner.brandName;

  const steps = [
    { done: true, label: "Create your partner account", href: null },
    {
      done: payoutsReady,
      label: "Connect Stripe so we can pay you",
      href: "/partner/payout-details",
    },
    {
      done: Boolean(landingUrl),
      label: "Personalize your landing page",
      href: "/partner/landing",
    },
    {
      done: clicks.available ? clicks.totalClicks > 0 : summary.totalReferredCustomers > 0,
      label: "Share your link (ready-made posts are in your marketing kit)",
      href: "/partner/kit",
    },
  ];
  const stepsDone = steps.filter((s) => s.done).length;
  const showChecklist = stepsDone < steps.length;

  // New partners: links first. Set-up partners: numbers first, links below.
  const shareTools = (
    <section className={showChecklist ? "mt-6" : "mt-8"}>
        <PartnerShareLinks
          referralLink={summary.referralLink}
          landingUrl={landingUrl}
          referralCode={summary.partner.referralCode}
          promoCode={summary.partner.promoCode}
        />
      </section>
  );

  return (
    <>
      {welcome ? (
        <div
          role="status"
          className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
          <strong>You&apos;re all set.</strong> Next time, sign in at shootportal.app with the
          email and password you just created.
        </div>
      ) : null}

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-heading">Hi {firstName} 👋</h1>
          <p className="mt-1 text-sm text-muted">
            You earn <strong className="text-heading">{summary.partner.commissionRatePct}%</strong>{" "}
            of what every business you refer pays ShootPortal, for as long as they stay
            subscribed.
          </p>
        </div>
        <span className="rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-medium text-indigo-700">
          Code <span className="font-mono">{summary.partner.referralCode}</span>
        </span>
      </div>

      {showChecklist ? (
        <Card className="mt-6 border-indigo-200">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-base">Get set up</CardTitle>
              <span className="text-xs font-medium text-muted">
                {stepsDone} of {steps.length} done
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-indigo-100">
              <div
                className="h-full rounded-full bg-indigo-600"
                style={{ width: `${(stepsDone / steps.length) * 100}%` }}
              />
            </div>
          </CardHeader>
          <CardContent>
            <ol className="grid gap-2 sm:grid-cols-2">
              {steps.map((step) => {
                const body = (
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        step.done
                          ? "bg-emerald-500 text-white"
                          : "border-2 border-indigo-200 bg-white text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                    <span
                      className={
                        step.done ? "text-muted line-through decoration-slate-300" : "text-heading"
                      }
                    >
                      {step.label}
                    </span>
                  </span>
                );
                return (
                  <li key={step.label}>
                    {step.href && !step.done ? (
                      <Link
                        href={step.href}
                        className="block min-h-11 rounded-xl border border-border bg-white px-3 py-2.5 text-sm transition hover:border-indigo-300 hover:bg-indigo-50/50"
                      >
                        {body}
                      </Link>
                    ) : (
                      <div className="min-h-11 rounded-xl border border-border bg-white px-3 py-2.5 text-sm">
                        {body}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </CardContent>
        </Card>
      ) : null}

      {showChecklist ? shareTools : null}

      <section className="mt-8">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold text-heading">Performance</h2>
          <Link href="/partner/referrals" className="text-sm font-medium text-accent hover:underline">
            See all referrals →
          </Link>
        </div>
        <div className="flex flex-col gap-3 md:flex-row">
          {clicks.available ? (
            <FunnelStep
              label="Link & landing page visits"
              value={clicks.totalClicks.toLocaleString()}
              sub={`${clicks.clicksLast30Days.toLocaleString()} in the last 30 days`}
            />
          ) : null}
          <FunnelStep
            label="Signed up"
            value={summary.totalReferredCustomers.toLocaleString()}
            sub="Businesses that joined through you"
            rate={clicks.available ? pct(summary.totalReferredCustomers, clicks.totalClicks) : undefined}
            rateLabel="of visits"
          />
          <FunnelStep
            label="Paying customers"
            value={summary.activePayingReferrals.toLocaleString()}
            sub="Active subscriptions earning you commission"
            rate={pct(summary.activePayingReferrals, summary.totalReferredCustomers)}
            rateLabel="of signups"
          />
          {clicks.available ? (
            <FunnelStep
              label="Conversion rate"
              value={pct(summary.activePayingReferrals, clicks.totalClicks)}
              sub="Visits that became paying customers"
            />
          ) : null}
        </div>
        {clicks.available ? (
          <p className="mt-2 text-xs text-muted">
            Visits count each browser once per 30 minutes and skip bots and link previews.
          </p>
        ) : null}
      </section>

      <section className="mt-8">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold text-heading">Earnings</h2>
          <Link href="/partner/payouts" className="text-sm font-medium text-accent hover:underline">
            Payout history →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MoneyTile
            label="Total earned"
            value={formatCurrency(summary.balance.lifetimeEarnedCents)}
            hint={
              summary.balance.reversedCents > 0
                ? `${formatCurrency(summary.balance.reversedCents)} reversed for refunds`
                : `From ${formatCurrency(summary.totalRevenueGeneratedCents)} your referrals paid`
            }
          />
          <MoneyTile
            label="On hold"
            value={formatCurrency(summary.balance.pendingCents)}
            hint={`Held ${summary.holdDays} days after each payment in case of refunds`}
          />
          <MoneyTile
            label="Ready for next payout"
            value={formatCurrency(summary.balance.payableCents)}
            hint={payoutsReady ? "Sent to your Stripe account" : "Connect Stripe to get paid"}
          />
          <MoneyTile
            label="Paid to you"
            value={formatCurrency(summary.balance.paidCents)}
            hint={`About ${formatCurrency(summary.balance.recurringMonthlyEstimateCents)}/mo recurring right now`}
          />
        </div>
      </section>

      {showChecklist ? null : shareTools}

      <section className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Earnings over time</CardTitle>
            <p className="text-sm text-muted">Monthly commissions. Refund reversals shown separately.</p>
          </CardHeader>
          <CardContent>
            <PartnerEarningsChart buckets={monthly} />
          </CardContent>
        </Card>
      </section>

      <section className="mt-8 mb-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Earnings calculator</CardTitle>
            <p className="text-sm text-muted">An estimate to plan with. Not part of your real totals.</p>
          </CardHeader>
          <CardContent>
            <PartnerEarningsCalculator
              commissionRatePct={summary.partner.commissionRatePct}
              plans={plans}
            />
          </CardContent>
        </Card>
      </section>
    </>
  );
}
