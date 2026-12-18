import { getAppSettings } from "@/lib/app-settings";
import { getPortalBrandFromSettings } from "@/lib/portal-brand";
import { BrandProvider } from "@/components/brand/brand-provider";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminCapabilitiesProvider } from "@/components/admin/admin-capabilities-context";
import { SubscriptionBanner } from "@/components/admin/subscription-banner";
import { ImpersonationBanner } from "@/components/platform/impersonation-banner";
import { FinishSetupBanner } from "@/components/admin/finish-setup-banner";
import { ConfirmEmailBanner } from "@/components/admin/confirm-email-banner";
import { pendingSignupVerification } from "@/lib/signup-email-verification";
import { requireAdminPage } from "@/lib/admin-access";
import { getCapabilities, partnerNavHref, partnerNavLabel, showPartnerNavItem } from "@/lib/capabilities";
import { getTenantContext } from "@/lib/tenant";
import { metadataFromBusiness } from "@/lib/site-metadata";
import { parseSurfaceMode } from "@/lib/brand-color";
import { parseThemePreference } from "@/lib/staff-account-shared";
import { showFinishSetupBanner } from "@/lib/onboarding";
import { staffCan, staffVisibleNavAreas } from "@/lib/staff-access";
import { w9CountryDecision } from "@/lib/w9-country";
import { TrialConversionModal } from "@/components/admin/trial-conversion-modal";
import { HeldEmailsGate } from "@/components/admin/held-emails-gate";
import { loadTrialUiContext } from "@/lib/billing-journey";
import { decideTrialModal, formatBillingDate, getScheduledPlan, trialModalCopy } from "@/lib/trial-conversion";
import { assertActivePlanKey, resolvePlanTrialDays } from "@/lib/entitlements";
import { offerDisplayForBusiness } from "@/lib/intro-offer-server";
import { requestNowMs, subscribeSaveLabel, type OfferDisplay } from "@/lib/intro-offer";
import type { Metadata, Viewport } from "next";
import { appChromeThemeColor } from "@/lib/pwa/metadata";
import { getUiExperience } from "@/lib/ui-rollout-server";
import { teamPayVisibility } from "@/lib/team-pay/server";
import { studioEnabledFor } from "@/lib/studio/config";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenantContext();
  if (!tenant) return {};
  const settings = await getAppSettings(tenant.businessId);
  return metadataFromBusiness(settings.business);
}

export async function generateViewport(): Promise<Viewport> {
  const tenant = await getTenantContext();
  if (!tenant) return {};
  const settings = await getAppSettings(tenant.businessId);
  // Status bar = app header surface (one continuous solid top), not the gray page background.
  return appChromeThemeColor(settings.business);
}

/** Team members can pick light or dark for themselves (Settings → Preferences); otherwise the studio look. */
function viewerSurfaceMode(profile: { role: string }, businessMode: unknown) {
  const pref = parseThemePreference((profile as Record<string, unknown>).theme_preference);
  if (profile.role === "staff" && pref !== "studio") return pref;
  return parseSurfaceMode(businessMode);
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { profile, tenant } = await requireAdminPage();
  const isStaff = profile.role === "staff";
  // Trial / scheduled-plan UI for owner admins. Best-effort: any failure just hides it.
  const subStatus = tenant.business.subscription_status;
  const wantsTrialUi = !isStaff && (subStatus === "trialing" || subStatus === "active");
  const ownerTrialing = wantsTrialUi && subStatus === "trialing" && profile.role === "admin" && !tenant.impersonating;
  // Everything below depends only on profile + tenant, so it runs in one parallel batch
  // instead of a chain of round trips on every admin request.
  const wantsVerifyBanner = profile.role === "admin" && !tenant.impersonating;
  const [settings, experience, caps, showTax, trialUi, activePlan, teamPay, pendingVerification] = await Promise.all([
    getAppSettings(tenant.businessId),
    getUiExperience(profile),
    getCapabilities(),
    isStaff ? Promise.resolve(false) : w9CountryDecision(tenant.businessId).then((d) => d.us),
    wantsTrialUi
      ? loadTrialUiContext(tenant.businessId, profile.id, { needModalState: ownerTrialing })
      : Promise.resolve(null),
    wantsTrialUi
      ? assertActivePlanKey(tenant.business.plan || "studio").catch((err: unknown) => {
          console.warn("[admin] plan lookup skipped", err instanceof Error ? err.message : err);
          return null;
        })
      : Promise.resolve(null),
    teamPayVisibility(tenant.businessId, profile.id),
    // New self-serve signups only (no row = nothing to show); one primary-key read.
    wantsVerifyBanner ? pendingSignupVerification(tenant.businessId) : Promise.resolve(null),
  ]);
  const brand = getPortalBrandFromSettings(settings);
  // Team pay stays out of sight unless the business turned it on and has a team.
  const showTeamPay = teamPay.manage && (!isStaff || staffCan(profile, "teampay.approve"));
  const showMyPay = teamPay.mine;
  // Studio (video editor): server-side rollout gate + the Media area (pages/APIs re-check both).
  const showStudio = studioEnabledFor(tenant.businessId) && (!isStaff || staffCan(profile, "area.media"));
  // Force showPartner false when profile.role === 'staff'.
  const showPartner = isStaff ? false : showPartnerNavItem(caps);
  const navPartnerLabel = isStaff ? "" : partnerNavLabel(caps);
  const navPartnerHref = isStaff ? "" : partnerNavHref(caps);
  const staffAreas = isStaff ? staffVisibleNavAreas(profile) : null;
  const navCreate = {
    project: staffCan(profile, "projects.create"),
    client: staffCan(profile, "clients.create"),
    media: staffCan(profile, "media.upload"),
  };
  const headerRole = isStaff ? ("staff" as const) : ("admin" as const);
  const finishBanner =
    !isStaff &&
    showFinishSetupBanner({
      onboardingCompletedAt: tenant.business.onboarding_completed_at,
      onboardingState: tenant.business.onboarding_state,
      role: profile.role,
      impersonating: tenant.impersonating,
    });

  const scheduledPlan = trialUi ? getScheduledPlan({ ...tenant.business, journey: trialUi.journey }) : null;

  // Subscribe & Save prompts: trial users (and scheduled-plan users still inside their original
  // window). DB-only and best-effort — any failure just hides the promotion. Paying customers
  // never reach this (no trial UI), so they never see trial conversion prompts.
  const wantsOffer =
    !isStaff && (subStatus === "trialing" || Boolean(scheduledPlan && !scheduledPlan.canceled));
  let offer: OfferDisplay | null = null;
  if (wantsOffer) {
    try {
      if (!activePlan) throw new Error("plan unavailable");
      const plan = activePlan;
      offer = await offerDisplayForBusiness(
        {
          id: tenant.businessId,
          subscription_status: subStatus,
          trial_ends_at: tenant.business.trial_ends_at,
        },
        { monthlyCents: plan.price_monthly_cents, annualPerMonthCents: plan.price_annual_cents },
        // Scheduled plan stand-in; the billing page re-checks Stripe (existing discounts) before offering.
        { liveSubscription: scheduledPlan ? { status: "trialing", hasDiscount: false } : null }
      );
    } catch (err) {
      console.warn("[admin] offer display skipped", err instanceof Error ? err.message : err);
    }
  }
  const nowMs = requestNowMs();
  const introOffer = offer?.kind === "intro" && offer.endsAt ? { endsAt: offer.endsAt, nowMs } : null;
  let trialModal: React.ReactNode = null;
  if (ownerTrialing && trialUi) {
    const decision = decideTrialModal({
      subscription_status: subStatus,
      trial_ends_at: tenant.business.trial_ends_at,
      trialStartedAt: trialUi.journey?.trial_started_at ?? trialUi.businessCreatedAt,
      scheduled: Boolean(scheduledPlan),
      seen: trialUi.seen,
    });
    const plan = activePlan;
    if (decision.show && plan) {
      trialModal = (
        <TrialConversionModal
          milestone={decision.milestone}
          trialDay={decision.trialDay}
          copy={trialModalCopy(
            decision.milestone,
            decision.msRemaining,
            resolvePlanTrialDays(plan, "trial_modal"),
            introOffer ? subscribeSaveLabel(offer?.quotes) : null
          )}
          offer={offer}
          planKey={plan.key}
          monthlyCents={plan.price_monthly_cents}
          annualPerMonthCents={plan.price_annual_cents}
          trialEndLabel={formatBillingDate(decision.trialEndsAt)}
          canCheckout={plan.is_public && plan.key !== "founding"}
        />
      );
    }
  }

  return (
    <BrandProvider brand={brand} surfaceMode={viewerSurfaceMode(profile, settings.business.surfaceMode)}>
      <AdminCapabilitiesProvider
        showPartner={showPartner}
        partnerActive={caps.partner.active}
        partnerSuspended={caps.partner.suspended}
        partnerNavLabel={navPartnerLabel}
        partnerNavHref={navPartnerHref}
        staffAreas={staffAreas}
        userRole={headerRole}
        navCreate={navCreate}
        showTax={showTax}
        showTeamPay={showTeamPay}
        showMyPay={showMyPay}
        showStudio={showStudio}
      >
        <AdminShell
          showPartner={showPartner}
          partnerNavLabel={navPartnerLabel}
          partnerNavHref={navPartnerHref}
          staffAreas={staffAreas ?? undefined}
          userRole={headerRole}
          experience={experience}
          shellUser={{
            name: profile.full_name ?? null,
            avatarUrl: profile.avatar_url ?? null,
            businessName: tenant.business.name ?? null,
          }}
          banner={
            <>
              {tenant.impersonating && (
                <ImpersonationBanner
                  businessName={tenant.business.name}
                  businessId={tenant.businessId}
                  allowWrites={tenant.allowWrites}
                  subscriptionStatus={tenant.business.subscription_status}
                  trialEndsAt={tenant.business.trial_ends_at}
                  compedUntil={tenant.business.comped_until}
                  compedReason={tenant.business.comped_reason}
                />
              )}
              {!isStaff && (
                <SubscriptionBanner
                  subscriptionStatus={tenant.business.subscription_status}
                  trialEndsAt={tenant.business.trial_ends_at}
                  compedUntil={tenant.business.comped_until}
                  subscriptionCurrentPeriodEnd={tenant.business.subscription_current_period_end}
                  subscriptionCancelAtPeriodEnd={tenant.business.subscription_cancel_at_period_end}
                  scheduled={scheduledPlan}
                  introOffer={introOffer}
                  offer={offer}
                />
              )}
              {trialModal}
              {finishBanner ? <FinishSetupBanner /> : null}
              {pendingVerification ? <ConfirmEmailBanner email={pendingVerification.email} /> : null}
            </>
          }
        >
          {children}
          <HeldEmailsGate />
        </AdminShell>
      </AdminCapabilitiesProvider>
    </BrandProvider>
  );
}
