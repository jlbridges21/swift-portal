import type { PartnerRow } from "@/lib/partners";
import { partnerLandingPublicUrl, partnerReferralLink } from "@/lib/partner-urls";
import { getPartnerLandingByPartnerId } from "@/lib/partner-landing";
import { loadPartnerProgramSettings, resolveReferralDiscountForPartner } from "@/lib/partner-referral-discount";
import { loadPriceFacts } from "@/lib/price-facts-server";
import { kitOfferShort, type PartnerKitContext } from "@/lib/partner-kit-content";
import { createServiceClient } from "@/lib/supabase/server";
import { getAppSettings } from "@/lib/app-settings";
import { getPortalBrandFromSettings } from "@/lib/portal-brand";
import { SHOOTPORTAL_LANDING_ACCENT, SHOOTPORTAL_LANDING_PRIMARY } from "@/lib/partner-landing.constants";

const HEX = /^#[0-9a-f]{6}$/i;

/** Partner's colors: landing page first, then their ShootPortal business branding. */
async function partnerBrandColors(partner: PartnerRow, landing: { brand_primary_color: string | null; brand_accent_color: string | null } | null): Promise<{ primary: string; accent: string }> {
  let primary = landing?.brand_primary_color && HEX.test(landing.brand_primary_color) ? landing.brand_primary_color : null;
  let accent = landing?.brand_accent_color && HEX.test(landing.brand_accent_color) ? landing.brand_accent_color : null;
  if ((!primary || !accent) && partner.user_id) {
    try {
      const db = await createServiceClient();
      const { data } = await db.from("profiles").select("business_id").eq("id", partner.user_id).maybeSingle();
      if (data?.business_id) {
        const brand = getPortalBrandFromSettings(await getAppSettings(data.business_id as string));
        if (!primary && HEX.test(brand.primaryColor)) primary = brand.primaryColor;
        if (!accent && HEX.test(brand.accentColor)) accent = brand.accentColor;
      }
    } catch {
      /* fall back to ShootPortal colors */
    }
  }
  return { primary: primary ?? SHOOTPORTAL_LANDING_PRIMARY, accent: accent ?? SHOOTPORTAL_LANDING_ACCENT };
}

/** Everything the marketing kit personalizes, for one partner. Each part falls back on its own. */
export async function loadPartnerKitContext(partner: PartnerRow): Promise<PartnerKitContext> {
  const [landing, discount, price] = await Promise.all([
    getPartnerLandingByPartnerId(partner.id).catch(() => null),
    resolveReferralDiscountForPartner(partner.id).catch(() => null),
    loadPriceFacts(),
  ]);
  const cfg = discount?.eligible ? discount.config : undefined;
  const colors = await partnerBrandColors(partner, landing);
  return {
    brandPrimary: colors.primary,
    brandAccent: colors.accent,
    firstName: (partner.name || "").trim().split(/\s+/)[0] || partner.brand_name,
    brandName: partner.brand_name || partner.name,
    link: partnerReferralLink(partner.referral_code),
    landingUrl: landing?.slug && landing.is_active ? partnerLandingPublicUrl(landing.slug) : null,
    referralCode: partner.referral_code,
    promoCode: partner.promo_code ?? null,
    offerShort: cfg?.enabled ? kitOfferShort({ amountOffCents: cfg.amountOffCents, durationMonths: cfg.durationMonths }) : null,
    offerText: discount?.eligible ? discount.offerText ?? null : null,
    monthlyPrice: price.monthly,
    trialDays: price.trialDays,
    commissionPct: Number(partner.commission_rate_pct) || 0,
  };
}

/** A stand-in partner for super admins previewing the kit without picking a real partner. */
export async function samplePartnerKitContext(): Promise<PartnerKitContext> {
  const [program, price] = await Promise.all([loadPartnerProgramSettings().catch(() => null), loadPriceFacts()]);
  const offerShort = program?.referral_discount_enabled
    ? kitOfferShort({ amountOffCents: program.referral_discount_amount_cents, durationMonths: program.referral_discount_duration_months })
    : null;
  return {
    firstName: "Alex",
    brandName: "Sample Partner Media",
    link: partnerReferralLink("samplepartner"),
    landingUrl: null,
    referralCode: "samplepartner",
    promoCode: null,
    offerShort,
    offerText: null,
    monthlyPrice: price.monthly,
    trialDays: price.trialDays,
    commissionPct: Number(program?.default_commission_rate_pct) || 20,
    brandPrimary: SHOOTPORTAL_LANDING_PRIMARY,
    brandAccent: SHOOTPORTAL_LANDING_ACCENT,
  };
}
