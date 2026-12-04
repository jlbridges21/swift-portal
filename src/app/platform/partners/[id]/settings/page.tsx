import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { getPartnerById } from "@/lib/partners";
import { loadPartnerPlatformActivity } from "@/lib/partner-program";
import { getLivePartnerConnectStatus } from "@/lib/partner-stripe-connect";
import { getPartnerLandingByPartnerId } from "@/lib/partner-landing";
import { partnerLandingPublicUrl } from "@/lib/partner-urls";
import { consoleDate, consoleDateTime } from "@/lib/platform-time";
import { ConsoleSection, EmptyLine } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { PartnerPlatformSettingsForm } from "@/components/platform/partner-platform-settings-form";
import { PartnerCommissionEligibilityCard } from "@/components/platform/partner-commission-eligibility-card";
import {
  activityDetails,
  partnerActivitySentence,
  payoutAccountLabel,
  payoutAccountSentence,
  payoutAccountState,
  taxStatusLabel,
} from "@/components/platform/partner-owner-copy";

export const dynamic = "force-dynamic";

export default async function PlatformPartnerProfilePage({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdminPage();
  const { id } = await params;
  const partner = await getPartnerById(id);
  if (!partner) notFound();

  const [connect, landing, activity] = await Promise.all([
    getLivePartnerConnectStatus(partner.id),
    getPartnerLandingByPartnerId(partner.id).catch(() => null),
    loadPartnerPlatformActivity(partner.id).catch(() => []),
  ]);

  const name = partner.brand_name || partner.name;
  const account = payoutAccountLabel(payoutAccountState(connect.status));
  const tax = taxStatusLabel(connect.taxDocumentStatus);
  const landingUrl = landing?.slug ? partnerLandingPublicUrl(landing.slug) : null;

  return (
    <>
      <ConsoleSection id="settings" title="Partner settings" description="Contact details, commission rate, status, notes and this partner's referral discount.">
        <div className="space-y-4">
          <PartnerCommissionEligibilityCard
            partnerId={partner.id}
            eligible={partner.commission_eligible !== false}
            note={partner.commission_eligibility_note ?? null}
            updatedAt={partner.commission_eligibility_updated_at ?? null}
            migrationPending={partner.commission_eligible === undefined}
          />
          <PartnerPlatformSettingsForm partner={partner} />
        </div>
      </ConsoleSection>

      <ConsoleSection
        id="payout-account"
        title="Payout account"
        description="Where Stripe payouts go. The partner sets this up from their partner portal; you can see it but not change it."
        actions={<ConsoleBadge tone={account.tone}>{account.label}</ConsoleBadge>}
      >
        <div className="space-y-3 text-sm">
          <p>{payoutAccountSentence(connect.status, name)}</p>
          {connect.modeMismatch ? (
            <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-amber-950">
              Their account was connected while Stripe was in the other mode (test vs live). They need to connect again from their partner portal.
            </p>
          ) : null}
          {connect.requirementsDue && connect.requirementsSummary ? (
            <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-amber-950">
              Stripe is asking them for: <strong>{connect.requirementsSummary}</strong>
            </p>
          ) : null}
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <dt className="text-muted">Can receive payouts</dt>
              <dd className="text-heading">{connect.payoutsEnabled ? "Yes" : "No"}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-muted">W-9 / tax info</dt>
              <dd className="text-heading">
                {tax.label}
                {connect.taxDocumentSummary ? <span className="block text-xs text-muted">Missing: {connect.taxDocumentSummary}</span> : null}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-muted">Connected</dt>
              <dd className="text-heading">{connect.connectedAt ? consoleDate(connect.connectedAt) : "—"}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-muted">Stripe account</dt>
              <dd className="break-all font-mono text-xs text-heading">{partner.stripe_connect_account_id || "—"}</dd>
            </div>
          </dl>
          {partner.stripe_connect_account_id ? (
            <a
              href={`${connect.dashboardUrl}/connect/accounts/${partner.stripe_connect_account_id}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
            >
              Open in Stripe <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          ) : null}
        </div>
      </ConsoleSection>

      <ConsoleSection
        id="landing"
        title="Landing page"
        description="The partner's own sign-up page. Visitors who sign up from it are credited to this partner."
        actions={
          <Link
            href={`/platform/partners/${partner.id}/settings/landing`}
            className="inline-flex min-h-10 items-center rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-subtle"
          >
            {landing ? "Edit landing page" : "Create landing page"}
          </Link>
        }
      >
        {landing ? (
          <dl className="grid gap-3 text-sm sm:grid-cols-3">
            <div className="min-w-0">
              <dt className="text-muted">Status</dt>
              <dd>
                <ConsoleBadge tone={landing.is_active ? "good" : "neutral"}>{landing.is_active ? "Live" : "Off"}</ConsoleBadge>
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-muted">Address</dt>
              <dd className="break-all">
                {landingUrl ? (
                  <a href={landingUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    {landingUrl.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-muted">Last edited</dt>
              <dd className="text-heading">{consoleDate(landing.updated_at)}</dd>
            </div>
          </dl>
        ) : (
          <EmptyLine>No landing page yet.</EmptyLine>
        )}
      </ConsoleSection>

      <ConsoleSection id="activity" title="Activity" description="Changes made to this partner, newest first.">
        {activity.length === 0 ? (
          <EmptyLine>No activity yet.</EmptyLine>
        ) : (
          <ol className="divide-y divide-border">
            {activity.map((row) => {
              const details = activityDetails(row.metadata);
              return (
                <li key={row.id} className="py-3 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <p className="min-w-0 font-medium text-heading">{partnerActivitySentence(row.action, row.metadata)}</p>
                    <time dateTime={row.created_at} className="whitespace-nowrap text-xs text-muted">
                      {consoleDateTime(row.created_at)}
                    </time>
                  </div>
                  <p className="text-xs text-muted">{row.actor_email ? `By ${row.actor_email}` : "By the system"}</p>
                  {details.length ? (
                    <details className="mt-1.5">
                      <summary className="cursor-pointer text-xs text-muted hover:text-heading">Details</summary>
                      <dl className="mt-1.5 grid gap-x-4 gap-y-1 rounded-lg bg-subtle/60 p-3 text-xs sm:grid-cols-2">
                        {details.map((d) => (
                          <div key={d.label} className="min-w-0">
                            <dt className="text-muted">{d.label}</dt>
                            <dd className="break-words text-heading">{d.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                  ) : null}
                </li>
              );
            })}
          </ol>
        )}
      </ConsoleSection>
    </>
  );
}
