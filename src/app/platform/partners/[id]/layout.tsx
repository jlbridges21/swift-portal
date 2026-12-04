import { notFound } from "next/navigation";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { getPartnerById } from "@/lib/partners";
import { isPartnerCommissionEligible } from "@/lib/partner-commissions";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { partnerStatusLabel } from "@/components/platform/partner-owner-copy";

export const dynamic = "force-dynamic";

export default async function PlatformPartnerDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  await requireSuperAdminPage();
  const { id } = await params;
  const partner = await getPartnerById(id);
  if (!partner) notFound();

  const name = partner.brand_name || partner.name;
  const status = partnerStatusLabel(partner.status);

  return (
    <ConsolePage>
      {/* Section tabs (Summary, Money, Referrals, Profile) live in the console top bar. */}
      <ConsolePageHeader
        crumbs={[{ label: "Partners", href: "/platform/partners" }, { label: name }]}
        title={name}
        description={
          <span className="break-words">
            {partner.name} · {partner.email}
          </span>
        }
        meta={
          <>
            <ConsoleBadge tone={status.tone}>{status.label}</ConsoleBadge>
            <ConsoleBadge tone="neutral">{Number(partner.commission_rate_pct)}% commission</ConsoleBadge>
            <ConsoleBadge tone="neutral" title="Referral code">
              <span className="font-mono">{partner.referral_code}</span>
            </ConsoleBadge>
            {!isPartnerCommissionEligible(partner) ? <ConsoleBadge tone="warn">Demo: commissions off</ConsoleBadge> : null}
          </>
        }
      />
      <div className="min-w-0 space-y-6">{children}</div>
    </ConsolePage>
  );
}
