import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/admin-access";
import { loadSeoDashboard } from "@/lib/google-seo/dashboard";
import { SeoVisibilityDashboard } from "@/components/admin/sites/seo/seo-dashboard";

export const metadata: Metadata = { title: "SEO & Visibility · Sites" };
export const dynamic = "force-dynamic";

/**
 * Sites → SEO & Visibility: website search readiness, Google Business Profile guided setup,
 * and (optionally) Google Search Console data. Owner admins only (Sites layout + this check).
 * Loads from ShootPortal's own data and cached Google reports — never calls Google on render.
 */
export default async function AdminSitesSeoPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { tenant } = await requireAdminPage({ adminOnly: true });
  const sp = await searchParams;
  const data = await loadSeoDashboard(tenant.businessId);
  const flag = typeof sp.gsc === "string" ? sp.gsc : null;
  const reason = typeof sp.reason === "string" ? sp.reason.slice(0, 60) : null;
  const tab = typeof sp.tab === "string" ? sp.tab : null;
  const gbpFlag = typeof sp.gbp === "string" ? sp.gbp : null;
  const gbpSection = typeof sp.gbpSection === "string" ? sp.gbpSection.slice(0, 20) : null;
  return (
    <SeoVisibilityDashboard
      initial={data}
      oauthResult={flag === "connected" || flag === "error" ? { result: flag, reason } : null}
      gbpOauthResult={gbpFlag === "connected" || gbpFlag === "error" ? { result: gbpFlag, reason } : null}
      initialTab={tab}
      initialGbpSection={gbpSection}
    />
  );
}
