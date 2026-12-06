import type { PartnerRow } from "@/lib/partners";
import { partnerLandingPublicUrl, partnerReferralLink } from "@/lib/partner-urls";
import { getPartnerLandingByPartnerId } from "@/lib/partner-landing";
import { loadPartnerProgramSettings, resolveReferralDiscountForPartner } from "@/lib/partner-referral-discount";
import { loadPriceFacts } from "@/lib/price-facts-server";
import { kitOfferShort, type PartnerKitContext } from "@/lib/partner-kit-content";

/** Everything the marketing kit personalizes, for one partner. Each part falls back on its own. */
export async function loadPartnerKitContext(partner: PartnerRow): Promise<PartnerKitContext> {
  const [landing, discount, price] = await Promise.all([
    getPartnerLandingByPartnerId(partner.id).catch(() => null),
    resolveReferralDiscountForPartner(partner.id).catch(() => null),
    loadPriceFacts(),
  ]);
  const cfg = discount?.eligible ? discount.config : undefined;
  return {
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
  };
}
