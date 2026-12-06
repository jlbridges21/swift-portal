import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getProfile } from "@/lib/auth";
import { resolvePartnerAccess } from "@/lib/partner-dashboard";
import { loadPartnerKitContext } from "@/lib/partner-kit";
import { PartnerMarketingKit } from "@/components/partner/partner-marketing-kit";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Marketing kit", robots: { index: false } };

const HELP_EMAIL = process.env.LIFECYCLE_FOUNDER_EMAIL?.trim() || "jackson@shootportal.app";

/**
 * Partner marketing kit. Lives outside (dashboard) so a signed-out partner clicking the email
 * link gets the sign-in page (not a 404), and super admins land on the platform preview.
 */
export default async function PartnerKitPage() {
  const profile = await getProfile();
  if (!profile) redirect("/login?redirect=/partner/kit");
  const access = await resolvePartnerAccess(profile.id);
  if (access.kind !== "active") {
    if (profile.role === "super_admin") redirect("/platform/partners/kit");
    redirect("/partner");
  }
  const ctx = await loadPartnerKitContext(access.partner);
  return <PartnerMarketingKit ctx={ctx} helpEmail={HELP_EMAIL} usesShootPortal={Boolean(profile.business_id)} />;
}
