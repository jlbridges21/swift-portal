/**
 * Subdomain labels that always belong to the ShootPortal platform.
 * Keep in sync with supabase/migration-v41-reserved-subdomains.sql.
 */
export const RESERVED_PLATFORM_SUBDOMAINS = [
  "www",
  "api",
  "admin",
  "app",
  "mail",
  "smtp",
  "ftp",
  "cdn",
  "static",
  "assets",
  "status",
  "help",
  "support",
  "docs",
  "blog",
  "platform",
  "dashboard",
] as const;

/**
 * Top-level path segments that must never be partner landing slugs or referral codes.
 *
 * Re-derived from src/app filesystem (phase 6) plus Next/meta reserves and known
 * path prefixes. A partner claiming /pricing would take down a real page.
 *
 * Verify with: npx tsx scripts/verify-reserved-app-routes.ts
 */
export const RESERVED_APP_ROUTE_SLUGS = [
  // Top-level app route segments (src/app/*/page.tsx or route groups)
  "admin",
  "api",
  "app",
  "auth",
  "billing",
  "blog",
  "contact",
  "dashboard",
  "how-it-works",
  "login",
  "onboarding",
  "partner",
  "partners",
  // Partner invite acceptance: /partner-invite/{token}
  "partner-invite",
  "photo",
  "platform",
  "pricing",
  "privacy",
  "pwa",
  "request",
  // Business Website internal route (tenant /portfolio, /services, /contact rewrite here)
  "site",
  "portfolio",
  "services",
  "signup",
  "staff",
  "finish-setup",
  "get-started",
  "terms",
  // Marketing "Solutions" landing pages (src/lib/solutions.ts)
  "real-estate-photography-software",
  "drone-business-management-software",
  "photography-client-portal",
  "real-estate-photography-crm",
  "photo-video-delivery-software",
  "photography-booking-software",
  "photography-invoicing-software",
  "video-review-approval-software",
  "real-estate-photography-workflow-software",
  "photography-business-management-software",
  "real-estate-photography-website",
  "local-seo-for-photographers",
  "property-websites",
  "team-scheduling-and-pay",
  "photography-business-analytics",
  "real-estate-photo-editor",
  "features",
  "about",
  "compare",
  // Free tools and template library
  "tools",
  "resources",
  // Next.js / metadata / asset path segments that must not be shadowed
  "robots",
  "sitemap",
  "manifest",
  "apple-icon",
  "icon",
  "opengraph-image",
  "twitter-image",
  "favicon",
  "favicon.ico",
  "_next",
  // Other reserved path prefixes used by the app
  "b",
  // Property websites (Marketing Kit): /l/{site_slug}
  "l",
  // Customer referral links (/r/{code}) and lifecycle email preferences
  "r",
  "email-preferences",
] as const;

export type ReservedPlatformSubdomain = (typeof RESERVED_PLATFORM_SUBDOMAINS)[number];

/** Same pattern as business slugs — lowercase alphanumeric with hyphens. */
export const BUSINESS_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Alias for referral codes / landing slugs (identical grammar). */
export const REFERRAL_CODE_RE = BUSINESS_SLUG_RE;
export const LANDING_SLUG_RE = BUSINESS_SLUG_RE;

export const RESERVED_BUSINESS_SLUG_ERROR =
  "This slug is reserved for the ShootPortal platform and cannot be used as a business subdomain.";

export const RESERVED_REFERRAL_CODE_ERROR =
  "This referral code is reserved and cannot be used.";

export const RESERVED_LANDING_SLUG_ERROR =
  "This slug is reserved for a ShootPortal route and cannot be used as a partner landing page.";

const RESERVED_SUBDOMAIN_SET = new Set<string>(RESERVED_PLATFORM_SUBDOMAINS);
const RESERVED_APP_ROUTE_SET = new Set<string>(RESERVED_APP_ROUTE_SLUGS);

/** Union of platform subdomain labels and top-level app routes. */
export function isReservedReferralCode(label: string): boolean {
  const normalized = normalizeBusinessSlug(label);
  return RESERVED_SUBDOMAIN_SET.has(normalized) || RESERVED_APP_ROUTE_SET.has(normalized);
}

export function isReservedAppRouteSlug(label: string): boolean {
  return RESERVED_APP_ROUTE_SET.has(normalizeBusinessSlug(label));
}

export function normalizeBusinessSlug(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isReservedPlatformSubdomain(label: string): boolean {
  return RESERVED_SUBDOMAIN_SET.has(normalizeBusinessSlug(label));
}

export type BusinessSlugResult =
  | { ok: true; slug: string }
  | { ok: false; error: string };

export type ReferralCodeResult =
  | { ok: true; code: string }
  | { ok: false; error: string };

export type LandingSlugResult =
  | { ok: true; slug: string }
  | { ok: false; error: string };

/** Validate a business slug for create/edit. Rejects reserved platform labels. */
export function validateBusinessSlug(raw: unknown): BusinessSlugResult {
  if (typeof raw !== "string" || !raw.trim()) {
    return { ok: false, error: "A business slug is required." };
  }
  const slug = normalizeBusinessSlug(raw);
  if (!BUSINESS_SLUG_RE.test(slug)) {
    return {
      ok: false,
      error: "Slug must be lowercase letters, numbers, and hyphens (e.g. acme-media).",
    };
  }
  if (isReservedPlatformSubdomain(slug)) {
    return { ok: false, error: RESERVED_BUSINESS_SLUG_ERROR };
  }
  return { ok: true, slug };
}

/**
 * Validate a partner referral code.
 * Same grammar as business slugs, plus reserved app routes (pricing, partners, …).
 */
export function validateReferralCode(raw: unknown): ReferralCodeResult {
  if (typeof raw !== "string" || !raw.trim()) {
    return { ok: false, error: "A referral code is required." };
  }
  const code = normalizeBusinessSlug(raw);
  if (!REFERRAL_CODE_RE.test(code)) {
    return {
      ok: false,
      error: "Referral code must be lowercase letters, numbers, and hyphens (e.g. acme-media).",
    };
  }
  if (isReservedReferralCode(code)) {
    return { ok: false, error: RESERVED_REFERRAL_CODE_ERROR };
  }
  if (isBlockedReferralCodeLabel(code)) {
    return { ok: false, error: RESERVED_REFERRAL_CODE_ERROR };
  }
  return { ok: true, code };
}

/**
 * Validate an optional partner checkout promo code (e.g. SWIFT5).
 * Distinct from referral_code URL slugs — short, memorable, alphanumeric.
 * Stored uppercase; uniqueness is case-insensitive.
 */
export type PromoCodeResult =
  | { ok: true; code: string }
  | { ok: false; error: string };

export const PROMO_CODE_MIN_LEN = 4;
export const PROMO_CODE_MAX_LEN = 16;
const PROMO_CODE_RE = /^[A-Z0-9]+$/;

export function normalizePromoCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function validatePromoCode(raw: unknown): PromoCodeResult {
  if (typeof raw !== "string" || !raw.trim()) {
    return { ok: false, error: "A promo code is required." };
  }
  const code = normalizePromoCode(raw);
  if (code.length < PROMO_CODE_MIN_LEN || code.length > PROMO_CODE_MAX_LEN) {
    return {
      ok: false,
      error: `Promo code must be ${PROMO_CODE_MIN_LEN}–${PROMO_CODE_MAX_LEN} letters or numbers (e.g. SWIFT5).`,
    };
  }
  if (!PROMO_CODE_RE.test(code)) {
    return {
      ok: false,
      error: "Promo code may only contain letters and numbers (no spaces or symbols).",
    };
  }
  const asSlug = normalizeBusinessSlug(code);
  if (isReservedReferralCode(asSlug) || isBlockedReferralCodeLabel(asSlug)) {
    return { ok: false, error: RESERVED_REFERRAL_CODE_ERROR };
  }
  return { ok: true, code };
}

/**
 * Validate a partner landing page slug (apex /{slug}).
 * Rejects reserved app routes and platform subdomain labels.
 */
export function validateLandingSlug(raw: unknown): LandingSlugResult {
  if (typeof raw !== "string" || !raw.trim()) {
    return { ok: false, error: "A landing page slug is required." };
  }
  const slug = normalizeBusinessSlug(raw);
  if (!LANDING_SLUG_RE.test(slug) || slug.length < 2 || slug.length > 48) {
    return {
      ok: false,
      error: "Slug must be 2–48 characters: lowercase letters, numbers, and hyphens.",
    };
  }
  if (isReservedReferralCode(slug)) {
    return { ok: false, error: RESERVED_LANDING_SLUG_ERROR };
  }
  return { ok: true, slug };
}

export function parseBusinessSlugOrThrow(raw: unknown): string {
  const result = validateBusinessSlug(raw);
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.slug;
}

/**
 * Impersonation / policy-blocked referral codes (exact match after slugify).
 * Also covered indirectly by isReservedReferralCode for app routes.
 */
export const BLOCKED_REFERRAL_CODE_LABELS = [
  "admin",
  "superadmin",
  "super-admin",
  "shootportal",
  "shoot-portal",
  "support",
  "billing",
  "help",
  "platform",
  "login",
  "signup",
  "root",
  "system",
  "official",
  "staff",
  "security",
  "noreply",
  "webmaster",
  "abuse",
  "postmaster",
  "mailer",
] as const;

const BLOCKED_REFERRAL_SET = new Set<string>(BLOCKED_REFERRAL_CODE_LABELS);

export function isBlockedReferralCodeLabel(label: string): boolean {
  return BLOCKED_REFERRAL_SET.has(normalizeBusinessSlug(label));
}

/** Max length for generated base codes — leaves room for -2 / -3 collision suffixes (max 48). */
export const REFERRAL_CODE_BASE_MAX_LEN = 40;

/**
 * Slugify a brand name for referral codes: lowercase, hyphenated, strip accents
 * and non-alphanumerics. Empty/junk → "partner".
 */
export function slugifyReferralCodeBase(brandName: string): string {
  const stripped = brandName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, REFERRAL_CODE_BASE_MAX_LEN)
    .replace(/-+$/g, "");
  return stripped || "partner";
}

/**
 * Suggest a referral code from a brand name (not yet uniqueness-checked).
 * Never returns empty. Avoids reserved app routes and blocked impersonation labels.
 */
export function suggestReferralCodeFromBrand(brandName: string): string {
  let base = slugifyReferralCodeBase(brandName);

  if (!REFERRAL_CODE_RE.test(base) || isReservedReferralCode(base) || isBlockedReferralCodeLabel(base)) {
    base = `${base}-media`.replace(/-+/g, "-").replace(/^-+|-+$/g, "").slice(0, REFERRAL_CODE_BASE_MAX_LEN);
  }
  if (!REFERRAL_CODE_RE.test(base) || isReservedReferralCode(base) || isBlockedReferralCodeLabel(base)) {
    base = `partner-${Date.now().toString(36)}`.slice(0, REFERRAL_CODE_BASE_MAX_LEN);
  }
  return base;
}
