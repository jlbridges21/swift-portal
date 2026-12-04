import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadBusinessDetail, loadPlatformAuditPage } from "@/lib/platform-dashboard";
import { listAllPlans, type PlanRow } from "@/lib/entitlements";
import { loadEconomicsDataset } from "@/lib/platform-economics";
import { getSubscriptionState } from "@/lib/subscription";
import { businessStatusLabel, sourceLabel } from "@/lib/platform-labels";
import { consoleDate, consoleDateTime, consoleRelative } from "@/lib/platform-time";
import { cn } from "@/lib/utils";
import { ConsolePage, ConsolePageHeader, ConsoleSection, EmptyLine } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { BusinessAcquisitionCard } from "@/components/platform/analytics/business-acquisition-card";
import { BusinessEconomicsHistoryCharts } from "@/components/platform/economics/business-history";
import {
  BusinessAdminsCard,
  BusinessCompCard,
  BusinessHeaderActions,
  BusinessIdentityCard,
  BusinessLifecycleEmailsCard,
  BusinessPlanCard,
  BusinessSettingsJson,
  BusinessSubscriptionCard,
} from "@/components/platform/business-detail-actions";
import { BusinessDomainPanel } from "@/components/platform/businesses/domain-panel";
import { BusinessUsageSummary } from "@/components/platform/businesses/usage-summary";
import { AuditTable } from "@/components/platform/businesses/audit-table";
import { BusinessNoticeBanner } from "@/components/platform/businesses/notice-banner";
import { auditSentence, groupAuditEvents } from "@/components/platform/businesses/audit-actions";
import { subscriptionDisplay } from "@/components/platform/businesses/segments";
import { requestNow } from "@/components/platform/businesses/request-time";
import { money } from "@/lib/platform-format";
import { loadSentEmails } from "@/lib/platform-email-log";
import { SentEmailsActivity } from "@/components/platform/emails/sent-emails-activity";
import { loadBusinessRetentionSummary } from "@/lib/retention/console";

export const dynamic = "force-dynamic";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "billing", label: "Billing & plan" },
  { id: "domain", label: "Domain" },
  { id: "usage", label: "Usage & cost" },
  { id: "activity", label: "Activity" },
  { id: "settings", label: "Settings" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default async function PlatformBusinessDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string; notice?: string; name?: string }>;
}) {
  await requireSuperAdminPage();
  const { id } = await params;
  const sp = await searchParams;
  const tab: TabId = (TABS.find((t) => t.id === sp.tab)?.id ?? "overview") as TabId;
  const now = requestNow();

  const [detail, plans] = await Promise.all([loadBusinessDetail(id), listAllPlans()]);
  if (!detail) notFound();
  const { business } = detail;
  const currentPlan: PlanRow | null = plans.find((p) => p.key === business.plan) ?? null;
  const sub = getSubscriptionState(business);
  const subShown = subscriptionDisplay({ subscription_status: business.subscription_status, requiresPayment: sub.requiresPayment, isComped: sub.isComped });
  const status = business.deleted_at ? businessStatusLabel("deleted") : businessStatusLabel(business.status);
  const source = sourceLabel(business.created_via);

  const meta = (
    <>
      <ConsoleBadge tone={subShown.tone}>{subShown.label}</ConsoleBadge>
      {business.deleted_at || business.status !== "active" ? <ConsoleBadge tone={status.tone}>{status.label}</ConsoleBadge> : null}
      <ConsoleBadge tone="neutral">{currentPlan?.name ?? business.plan} plan</ConsoleBadge>
      <ConsoleBadge tone={source.tone}>{source.label}</ConsoleBadge>
      {business.is_protected ? (
        <ConsoleBadge tone="accent" title="Can't be deleted from the console">
          Protected
        </ConsoleBadge>
      ) : null}
      {sub.daysLeftInTrial != null && !sub.requiresPayment ? <span className="text-xs text-muted">Trial ends in {sub.daysLeftInTrial} days</span> : null}
      {business.subscription_cancel_at_period_end && business.subscription_current_period_end ? (
        <span className="text-xs text-amber-800">Cancels {consoleDate(business.subscription_current_period_end)}</span>
      ) : null}
    </>
  );

  return (
    <ConsolePage>
      <ConsolePageHeader
        crumbs={[{ label: "Businesses", href: "/platform/businesses" }, { label: business.name }]}
        title={business.name}
        description={
          <a href={detail.portalUrl} target="_blank" rel="noreferrer" className="break-all hover:text-accent hover:underline">
            {detail.portalUrl.replace(/^https?:\/\//, "")}
          </a>
        }
        meta={meta}
        actions={<BusinessHeaderActions business={business} portalUrl={detail.portalUrl} isProtected={business.is_protected === true} isComped={sub.isComped} />}
      />

      <BusinessNoticeBanner notice={sp.notice} name={sp.name} />

      <nav aria-label="Business sections" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <ul className="flex min-w-max gap-1 border-b border-border">
          {TABS.map((t) => (
            <li key={t.id}>
              <Link
                href={t.id === "overview" ? `/platform/businesses/${id}` : `/platform/businesses/${id}?tab=${t.id}`}
                aria-current={tab === t.id ? "page" : undefined}
                scroll={false}
                className={cn(
                  "-mb-px inline-flex h-10 items-center whitespace-nowrap border-b-2 px-3 text-sm font-medium",
                  tab === t.id ? "border-accent text-heading" : "border-transparent text-muted hover:text-heading"
                )}
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {tab === "overview" ? <OverviewTab detail={detail} id={id} now={now} /> : null}
      {tab === "billing" ? (
        <div className="grid gap-6 xl:grid-cols-2">
          <BusinessSubscriptionCard business={business} />
          <BusinessCompCard business={business} />
          <BusinessPlanCard business={business} plans={plans} currentPlan={currentPlan} />
          <BusinessLifecycleEmailsCard business={business} />
        </div>
      ) : null}
      {tab === "domain" ? <BusinessDomainPanel businessId={id} initialState={detail.domainState} now={now} /> : null}
      {tab === "usage" ? <UsageTab id={id} /> : null}
      {tab === "activity" ? <ActivityTab id={id} name={business.name} now={now} /> : null}
      {tab === "settings" ? (
        <div className="max-w-3xl space-y-6">
          <BusinessIdentityCard business={business} />
          <BusinessSettingsJson settingsJson={JSON.stringify(detail.settings, null, 2)} />
        </div>
      ) : null}
    </ConsolePage>
  );
}

type Detail = NonNullable<Awaited<ReturnType<typeof loadBusinessDetail>>>;

async function OverviewTab({ detail, id, now }: { detail: Detail; id: string; now: number }) {
  const { business, stats } = detail;
  const audit = await loadPlatformAuditPage({ businessId: id, limit: 60 }).catch(() => ({ rows: [], total: 0 }));
  const groups = groupAuditEvents(audit.rows).slice(0, 8);
  const retention = await loadBusinessRetentionSummary(id).catch(() => null);

  const numbers: Array<{ label: string; value: string; title?: string }> = [
    { label: "Clients", value: (stats?.clientCount ?? 0).toLocaleString("en-US") },
    { label: "Projects", value: (stats?.projectCount ?? 0).toLocaleString("en-US") },
    { label: "Photos and files", value: (stats?.mediaCount ?? 0).toLocaleString("en-US") },
    { label: "Paid by their clients", value: money(stats?.lifetimeRevenueCents ?? 0) },
    { label: "Last activity", value: stats?.lastActivityAt ? consoleRelative(stats.lastActivityAt, now) : "—", title: consoleDateTime(stats?.lastActivityAt) },
    { label: "Joined", value: consoleDate(business.created_at), title: consoleRelative(business.created_at, now) },
  ];

  return (
    <div className="space-y-6">
      {detail.inviteNeedsAttention ? (
        <div role="status" className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          {detail.admins.length === 0
            ? "This business has no admin, so nobody can sign in. Invite one below."
            : "An admin hasn't confirmed their email yet. Use Resend invite so they can sign in."}
        </div>
      ) : null}

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {numbers.map((n) => (
          <div key={n.label} className="min-w-0 rounded-xl border border-border bg-card p-4" title={n.title}>
            <dt className="truncate text-xs font-medium uppercase tracking-wide text-muted">{n.label}</dt>
            <dd className="mt-1 truncate text-xl font-semibold tabular-nums text-heading">{n.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 xl:grid-cols-2">
        <BusinessAdminsCard business={business} admins={detail.admins} now={now} />

        <ConsoleSection
          title="Recent activity"
          actions={
            <Link href={`/platform/businesses/${id}?tab=activity`} scroll={false} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              All activity <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        >
          {groups.length === 0 ? (
            <EmptyLine>Nothing recorded for this business yet.</EmptyLine>
          ) : (
            <ul className="divide-y divide-border">
              {groups.map((g) => (
                <li key={g.first.id} className="flex items-start justify-between gap-3 py-2.5 text-sm first:pt-0 last:pb-0">
                  <span className="min-w-0 text-heading">
                    {auditSentence(g.first.action, business.name)}
                    {g.count > 1 ? <span className="text-muted"> · {g.count} times</span> : null}
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-xs text-muted" title={consoleDateTime(g.latestAt)}>
                    {consoleRelative(g.latestAt, now)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </ConsoleSection>
      </div>

      {retention ? (
        <ConsoleSection
          title="Data retention"
          actions={
            <Link href="/platform/retention" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Data retention <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        >
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <ConsoleBadge
              tone={retention.status === "due" ? "bad" : retention.status === "purged" ? "warn" : retention.status === "exempt" ? "good" : retention.status === "counting_down" ? "info" : "neutral"}
            >
              {retention.status === "counting_down"
                ? "Counting down"
                : retention.status === "due"
                  ? "Due for deletion"
                  : retention.status === "purged"
                    ? "Data purged"
                    : retention.status === "exempt"
                      ? "Exempt"
                      : retention.status === "excluded"
                        ? `Excluded: ${retention.excludedBecause ?? "not eligible"}`
                        : "Has access"}
            </ConsoleBadge>
            {!retention.policyOn ? <ConsoleBadge tone="neutral">Policy off</ConsoleBadge> : null}
          </div>
          <p className="mt-2 text-sm text-muted">
            {retention.status === "purged"
              ? `Client data, projects and media were deleted on ${consoleDate(retention.purgedAt)}.`
              : retention.accessEndedAt
                ? `Access ended ${consoleDate(retention.accessEndedAt)}${
                    retention.status === "counting_down" || retention.status === "due"
                      ? `. Deletion date ${consoleDate(retention.deletionDueAt)}${retention.daysLeft != null ? ` (${retention.daysLeft} days left)` : ""}${retention.firstNoticeAt ? "" : ", provisional until the first notice is sent"}.`
                      : "."
                  }`
                : "Access hasn't ended."}
            {retention.exempt && retention.exemptNote ? ` Exempt: ${retention.exemptNote}` : ""}
          </p>
        </ConsoleSection>
      ) : null}

      <ConsoleSection title="Partner referral">
        <p className="text-sm text-muted">
          {detail.referral ? (
            <>
              Referred by{" "}
              {detail.referral.partner ? (
                <Link className="font-medium text-heading hover:text-accent hover:underline" href={`/platform/partners/${detail.referral.partner.id}`}>
                  {detail.referral.partner.brandName}
                </Link>
              ) : (
                <span className="font-medium text-heading">an unknown partner</span>
              )}{" "}
              with code <span className="font-mono text-heading">{detail.referral.referralCodeUsed}</span> on {consoleDate(detail.referral.attributedAt)} (
              {detail.referral.source === "manual" ? "added by hand" : detail.referral.source}).
            </>
          ) : (
            "Not referred by a partner."
          )}
        </p>
      </ConsoleSection>
      <div className="[&>*]:mb-0">
        <BusinessAcquisitionCard
          businessId={business.id}
          createdVia={business.created_via}
          createdAt={business.created_at}
          trialEndsAt={business.trial_ends_at ?? null}
          subscriptionStatus={business.subscription_status ?? null}
        />
      </div>
    </div>
  );
}

async function UsageTab({ id }: { id: string }) {
  const economics = await loadEconomicsDataset().catch((err) => {
    console.error("[platform/business] economics failed", err instanceof Error ? err.message : err);
    return null;
  });
  const row = economics?.rows.find((r) => r.id === id) ?? null;
  if (!economics || !row) {
    return <EmptyLine>Usage and cost figures aren&apos;t available right now.</EmptyLine>;
  }
  return (
    <div className="space-y-6">
      <ConsoleSection
        title="Income and cost"
        actions={
          <Link href={`/platform/economics/businesses?focus=${id}`} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
            Compare with other businesses <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        }
      >
        <BusinessUsageSummary row={row} windowDays={economics.egressWindow.windowDays} />
      </ConsoleSection>
      <ConsoleSection title="History">
        <BusinessEconomicsHistoryCharts businessId={id} />
      </ConsoleSection>
    </div>
  );
}

async function ActivityTab({ id, name, now }: { id: string; name: string; now: number }) {
  const [{ rows, total }, emails] = await Promise.all([
    loadPlatformAuditPage({ businessId: id, limit: 1000 }).catch(() => ({ rows: [], total: 0 })),
    loadSentEmails({ businessId: id, limit: 200 }).catch(() => ({ rows: [], truncated: false })),
  ]);
  return (
    <div className="space-y-6">
      <ConsoleSection
        title="Emails from ShootPortal"
        description="Trial and billing emails this business was sent. Open one to see it exactly as it arrived."
        actions={
          <Link href="/platform/emails" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
            All sent emails <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        }
      >
        <SentEmailsActivity
          rows={emails.rows}
          pageSize={5}
          showWho={false}
          showFilters={emails.rows.length > 5}
          emptyText="ShootPortal hasn't emailed this business yet."
        />
      </ConsoleSection>
      <ConsoleSection
        title="Activity"
        description={total > rows.length ? `Latest ${rows.length.toLocaleString("en-US")} of ${total.toLocaleString("en-US")} events.` : undefined}
        actions={
          <Link href={`/platform/audit?business=${id}`} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
            Open in audit log <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        }
      >
        <AuditTable
          id="business-activity"
          rows={rows.map((r) => ({ ...r, businessName: name }))}
          now={now}
          showBusiness={false}
          searchable
          exportName={`activity-${id}`}
          filters={[{ id: "changes", label: "Hide 'viewed as'", field: "_kind", values: ["change"] }]}
          defaultFilter="changes"
          emptyText="Nothing recorded for this business."
        />
      </ConsoleSection>
    </div>
  );
}
