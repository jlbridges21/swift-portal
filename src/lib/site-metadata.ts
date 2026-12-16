import { pwaAppleIcon, pwaAppleMetadata, pwaIconVersion } from "@/lib/pwa/metadata";
import type { Metadata } from "next";

/** Brand guide: Portal Indigo — PWA theme / status bar. */
export const SITE_THEME_COLOR = "#4F46E5" as const;
/** Brand guide: Cloud — app/page background. */
export const SITE_BACKGROUND_COLOR = "#F8FAFC" as const;

export const DEFAULT_PLATFORM_ROOT_DOMAIN = "shootportal.app";
export const DEFAULT_PLATFORM_EMAIL_DOMAIN = "shootportal.app";
export const DEFAULT_PLATFORM_FROM_ADDRESS = "noreply@shootportal.app";

/**
 * Platform chrome icons (ShootPortal monogram).
 * `favicon` is the global tab icon, set once on the root layout.
 * `/icons/icon-*.png` paths are also stored on business settings — do not replace those files.
 */
export const SITE_ICONS = {
  favicon: "/icons/icon-48.png",
  apple: "/apple-icon.png",
  icon48: "/icons/icon-48.png",
  icon192: "/icons/sp-icon-192.png",
  icon512: "/icons/sp-icon-512.png",
  icon512Maskable: "/icons/sp-icon-512-maskable.png",
  /** Social link previews (Open Graph + Twitter). Landscape ~1.9:1, per platform specs.
   *  Not the partner landing default photo — that is PARTNER_DEFAULT_PHOTO_PATH. */
  ogBrand: "/icons/og-brand.png",
  /** Rounded SP monogram — favicon / compact nav */
  logoPrimary: "/icons/sp-app-icon.png",
  /** Full logo mark for marketing headers (light backgrounds) */
  logoMark: "/icons/sp-logo-primary.png",
  logoWhite: "/icons/sp-logo-white.png",
  appIcon: "/icons/sp-app-icon.png",
} as const;

export function getPlatformRootDomain(): string {
  return process.env.PLATFORM_ROOT_DOMAIN?.trim() || DEFAULT_PLATFORM_ROOT_DOMAIN;
}

/**
 * Canonical marketing origin.
 * Production Vercel already 308s apex → www; we treat www as canonical so
 * Open Graph / sitemap / canonical tags match the live host.
 * If NEXT_PUBLIC_APP_URL is the bare apex, normalize to www.
 */
export function getCanonicalSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "").trim();
  if (fromEnv && !/localhost|127\.0\.0\.1/i.test(fromEnv)) {
    try {
      const u = new URL(fromEnv);
      const root = getPlatformRootDomain().toLowerCase();
      if (u.hostname.toLowerCase() === root) {
        u.hostname = `www.${root}`;
      }
      return u.origin;
    } catch {
      return fromEnv;
    }
  }
  return `https://www.${getPlatformRootDomain()}`;
}

/**
 * App origin for absolute links in this runtime (may be localhost in dev).
 * Prefer getCanonicalSiteUrl() for SEO metadata.
 */
export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ?? getCanonicalSiteUrl();
}

/** Root-layout metadata. Platform-generic — no tenant context at `/`. */
export const SITE = {
  name: "ShootPortal",
  company: "ShootPortal",
  title: "ShootPortal | Software for Real Estate & Drone Photographers",
  /**
   * Quotable product definition for marketing pages, JSON-LD and llms.txt. Keep it factual
   * (see docs/marketing/MARKETING-SITE-AUDIT-2026-12.md §2).
   */
  /** Price-free so it can never go stale; pages that know the live price use siteDefinitionWithPrice(). */
  definition:
    "ShootPortal is all-in-one business software for real estate photographers, drone pilots and videographers. It builds your website and local SEO pages, lets clients book and pay online, and runs every job from request to delivery, plus property websites you can sell to agents, all in one plan.",
  /** Tenant fallback: describes a business's own client portal (used when a business has no tagline). */
  description:
    "Manage estimates, scheduling, client communication, media review, payments, and delivery from one professional portal built for photographers, videographers, drone operators, and media teams.",
  tagline: "From request to delivery. One portal.",
  themeColor: SITE_THEME_COLOR,
  backgroundColor: SITE_BACKGROUND_COLOR,
} as const;

export function metadataFromBusiness(business: {
  portalName: string;
  businessName: string;
  tagline?: string;
  faviconUrl?: string;
  logoUrl?: string;
  brandPrimaryColor?: string;
}): Metadata {
  const title = `${business.portalName} | ${business.businessName}`;
  const description = business.tagline?.trim() || SITE.description;
  const favicon = business.faviconUrl?.trim() || SITE_ICONS.favicon;
  return {
    title: {
      default: title,
      template: `%s | ${business.portalName}`,
    },
    description,
    applicationName: business.portalName,
    icons: {
      icon: [{ url: favicon }],
      // Home Screen icon: the business logo on a proper 180px square, not the 48px favicon.
      apple: pwaAppleIcon(pwaIconVersion(business.logoUrl ?? "", business.brandPrimaryColor ?? "")),
    },
    ...pwaAppleMetadata(business.businessName || business.portalName),
    openGraph: {
      siteName: business.portalName,
      title,
      description,
    },
    twitter: {
      title,
      description,
    },
  };
}

/**
 * SITE.definition with the live monthly price ("... for $29 a month."). Pass the price from the plan
 * catalog (loadPriceFacts / the plans the page loaded), which flips at the scheduled price change.
 */
export function siteDefinitionWithPrice(monthly: string | null | undefined): string {
  return monthly ? SITE.definition.replace(/, all in one plan\.$/, `, for ${monthly} a month.`) : SITE.definition;
}

/** Short marketing description (≤155 characters) for the platform homepage, with the live monthly price. */
export function marketingDescriptionFor(monthly: string | null | undefined, trialDays = 14): string {
  const trial = trialDays > 0 ? ` Free ${trialDays}-day trial.` : "";
  return `Website, local SEO, online booking, client portal, delivery and payments in one ${monthly ? `${monthly}/month ` : ""}plan. Sell property websites to agents.${trial}`;
}
