import { getProfile } from "@/lib/auth";
import { getCapabilities, partnerNavHref, partnerNavLabel, showPartnerNavItem } from "@/lib/capabilities";
import { getAppSettings } from "@/lib/app-settings";
import { getPortalBrandFromSettings } from "@/lib/portal-brand";
import { BrandProvider } from "@/components/brand/brand-provider";
import { AdminCapabilitiesProvider } from "@/components/admin/admin-capabilities-context";
import { AdminChromeProviders } from "@/components/admin/admin-chrome-providers";
import { Header } from "@/components/layout/header";
import { PartnerTabNav } from "@/components/partner/partner-tab-nav";
import { DEFAULT_APP_SETTINGS } from "@/lib/app-settings";
import { Button } from "@/components/ui/button";
import { getUiExperience } from "@/lib/ui-rollout-server";

type Props = {
  children: React.ReactNode;
  /** Partner section sidebar — active partners on dashboard routes only. */
  showPartnerSectionNav: boolean;
  /** Shown in the program surface badge when the user has a partner record. */
  partnerBrandName?: string | null;
};

/**
 * Shared partner shell for /partner (entry) and /partner/* (dashboard).
 *
 * Header / main nav: tenant branding when the user has a business (matches /admin).
 * Content area: ShootPortal partner-program branding via nested BrandProvider.
 *
 * Business+Partner: AdminChromeProviders so search / ⌘K / PWA nav work.
 * Partner-only (no tenant): minimal header — search stays hidden (tenant-scoped API).
 */
export async function PartnerShell({
  children,
  showPartnerSectionNav,
  partnerBrandName,
}: Props) {
  const profile = await getProfile();
  const caps = await getCapabilities();
  const hasBusiness = caps.business.active && caps.business.role === "admin";
  const showPartner = showPartnerNavItem(caps);
  const navPartnerLabel = partnerNavLabel(caps);
  const navPartnerHref = partnerNavHref(caps);

  const experience = hasBusiness && profile ? await getUiExperience(profile) : undefined;
  const shootPortalBrand = getPortalBrandFromSettings(DEFAULT_APP_SETTINGS);
  let tenantBrand = shootPortalBrand;
  if (hasBusiness && caps.business.businessId) {
    const settings = await getAppSettings(caps.business.businessId);
    tenantBrand = getPortalBrandFromSettings(settings);
  }

  const body = (
    <div className="min-h-screen bg-background">
      {hasBusiness ? (
        <Header
          variant="dashboard"
          userRole="admin"
          userName={profile?.full_name}
          userAvatar={profile?.avatar_url}
          showPartner={showPartner}
          partnerNavLabel={navPartnerLabel}
          partnerNavHref={navPartnerHref}
        />
      ) : (
        <header className="border-b border-border bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                ShootPortal Partners
              </p>
              <p className="text-sm font-medium text-heading">
                {partnerBrandName ?? "Partner Program"}
              </p>
            </div>
            <form action="/api/auth/signout" method="POST">
              <Button type="submit" variant="ghost" size="sm" className="min-h-11">
                Sign out
              </Button>
            </form>
          </div>
        </header>
      )}

      <BrandProvider brand={shootPortalBrand} surfaceMode="light">
        <div className="app-page mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 lg:px-8" data-partner-program-surface>
          {showPartnerSectionNav ? (
            <div className="mb-6">
              <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Partner program</p>
                {partnerBrandName ? <span className="text-sm font-medium text-heading">{partnerBrandName}</span> : null}
              </div>
              <PartnerTabNav />
            </div>
          ) : null}
          {children}
        </div>
      </BrandProvider>
    </div>
  );

  return (
    <BrandProvider brand={tenantBrand} surfaceMode="light">
      <AdminCapabilitiesProvider
        showPartner={showPartner}
        partnerActive={caps.partner.active}
        partnerSuspended={caps.partner.suspended}
        partnerNavLabel={navPartnerLabel}
        partnerNavHref={navPartnerHref}
        userRole={hasBusiness ? "admin" : null}
      >
        {hasBusiness ? (
          <AdminChromeProviders
            experience={experience}
            shellUser={{
              name: profile?.full_name ?? null,
              avatarUrl: profile?.avatar_url ?? null,
              businessName: tenantBrand.name ?? null,
            }}
            showPartner={showPartner}
            partnerNavLabel={navPartnerLabel}
            partnerNavHref={navPartnerHref}
          >
            {body}
          </AdminChromeProviders>
        ) : (
          body
        )}
      </AdminCapabilitiesProvider>
    </BrandProvider>
  );
}

/** @deprecated Use PartnerShell — kept for imports during transition. */
export const PartnerDashboardShell = PartnerShell;
