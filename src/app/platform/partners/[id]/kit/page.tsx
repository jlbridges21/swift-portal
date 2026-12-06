import { notFound } from "next/navigation";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { getPartnerById } from "@/lib/partners";
import { createServiceClient } from "@/lib/supabase/server";
import { loadPartnerKitContext } from "@/lib/partner-kit";
import { PartnerMarketingKit } from "@/components/partner/partner-marketing-kit";

export const dynamic = "force-dynamic";

const HELP_EMAIL = process.env.LIFECYCLE_FOUNDER_EMAIL?.trim() || "jackson@shootportal.app";

/** This partner's marketing kit exactly as they see it at /partner/kit. */
export default async function PlatformPartnerKitPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdminPage();
  const { id } = await params;
  const partner = await getPartnerById(id);
  if (!partner) notFound();
  const ctx = await loadPartnerKitContext(partner);
  let usesShootPortal = false;
  if (partner.user_id) {
    const db = await createServiceClient();
    const { data } = await db.from("profiles").select("business_id").eq("id", partner.user_id).maybeSingle();
    usesShootPortal = Boolean(data?.business_id);
  }
  return <PartnerMarketingKit ctx={ctx} helpEmail={HELP_EMAIL} photoQuery={`partner=${encodeURIComponent(partner.id)}`} usesShootPortal={usesShootPortal} preview />;
}
