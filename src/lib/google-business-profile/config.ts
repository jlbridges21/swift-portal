/**
 * Google Business Profile API integration — configuration in one place.
 *
 * OAuth client: GOOGLE_BUSINESS_PROFILE_CLIENT_ID / GOOGLE_BUSINESS_PROFILE_CLIENT_SECRET.
 * A dedicated client (in the same Google Cloud project that Google approved for Business
 * Profile API access) keeps this grant independent: Google revokes a user's grant per OAuth
 * client, so "Disconnect Business Profile" can never break Search Console or Calendar.
 * There is deliberately no fallback to another integration's client.
 *
 * Feature gate: production also needs GOOGLE_BUSINESS_PROFILE_ENABLED=1, set only after Google
 * has (1) approved the project for Business Profile API access and (2) verified the OAuth
 * consent screen for the business.manage scope. Until then the tab shows the manual guided
 * setup, checklist and review tools exactly as before.
 *
 * Redirect URI: https://{PLATFORM_ROOT_DOMAIN}/api/integrations/google-business-profile/callback
 * (override with GOOGLE_BUSINESS_PROFILE_REDIRECT_URI for local development).
 */
import { getPlatformRootDomain } from "@/lib/site-metadata";

/** The only Business Profile scope. openid + email identify which Google account connected. */
export const SCOPE_BUSINESS_MANAGE = "https://www.googleapis.com/auth/business.manage";
export const GBP_SCOPES = [SCOPE_BUSINESS_MANAGE, "openid", "email"] as const;

export type GbpClient = { id: string; secret: string };

export function gbpClient(): GbpClient | null {
  const id = process.env.GOOGLE_BUSINESS_PROFILE_CLIENT_ID?.trim();
  const secret = process.env.GOOGLE_BUSINESS_PROFILE_CLIENT_SECRET?.trim();
  return id && secret ? { id, secret } : null;
}

/** Businesses allowed to use the integration before it's enabled for everyone (founder testing / demo video). */
export function gbpBetaBusinessIds(): Set<string> {
  return new Set(
    (process.env.GOOGLE_BUSINESS_PROFILE_BETA_BUSINESS_IDS ?? "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => /^[0-9a-f-]{36}$/.test(s))
  );
}

/**
 * Connect button + every Google call. Production needs GOOGLE_BUSINESS_PROFILE_ENABLED=1, or the
 * business listed in GOOGLE_BUSINESS_PROFILE_BETA_BUSINESS_IDS. Without a business id (platform
 * jobs) only the global switch counts — beta businesses are handled per row.
 */
export function gbpConfigured(businessId?: string | null): boolean {
  if (!gbpClient()) return false;
  if (process.env.NODE_ENV !== "production" || process.env.GOOGLE_BUSINESS_PROFILE_ENABLED === "1") return true;
  return Boolean(businessId && gbpBetaBusinessIds().has(businessId.toLowerCase()));
}

export function gbpRedirectUri(): string {
  const override = process.env.GOOGLE_BUSINESS_PROFILE_REDIRECT_URI?.trim();
  if (override) return override;
  return `https://${getPlatformRootDomain()}/api/integrations/google-business-profile/callback`;
}

function intEnv(name: string, fallback: number): number {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

export { GBP_DOCUMENTED_LIMITS } from "@/lib/google-business-profile/limits";

export function gbpBudgets() {
  return {
    /** Read requests per business per day (profile, reviews, media, posts, performance). */
    readsPerBusinessPerDay: intEnv("GBP_READS_PER_BUSINESS_PER_DAY", 400),
    /** Write requests per business per day (profile edits, replies, uploads, posts). */
    writesPerBusinessPerDay: intEnv("GBP_WRITES_PER_BUSINESS_PER_DAY", 150),
    /** Writes per location per minute (Google allows 10). */
    writesPerLocationPerMinute: intEnv("GBP_WRITES_PER_LOCATION_PER_MINUTE", 6),
    /** All Business Profile API requests per day, every business together. */
    platformPerDay: intEnv("GBP_PLATFORM_REQUESTS_PER_DAY", 150_000),
    /** Platform-wide requests per minute (Google's default project quota is 300 QPM). */
    platformPerMinute: intEnv("GBP_PLATFORM_REQUESTS_PER_MINUTE", 200),
    /** Businesses refreshed per background run. */
    refreshesPerRun: intEnv("GBP_REFRESHES_PER_RUN", 40),
    /** Photos one business can publish in one request. */
    photosPerBatch: intEnv("GBP_PHOTOS_PER_BATCH", 10),
  };
}

/**
 * Cache lifetimes. Google-derived content is cached only to display it inside ShootPortal and is
 * never kept longer than GBP_CONTENT_MAX_DAYS (hard cap, enforced by expires_at + daily cleanup).
 */
export const GBP_CONTENT_MAX_DAYS = 30;
export const GBP_CACHE_TTL_MIN = {
  location: 6 * 60,
  reviews: 60,
  media: 6 * 60,
  posts: 6 * 60,
  performance: 12 * 60,
  keywords: 24 * 60,
  categories: 7 * 24 * 60,
  verification: 6 * 60,
  placeActions: 6 * 60,
} as const;

/** "Refresh" button: once per this many minutes per business. */
export const GBP_MANUAL_REFRESH_COOLDOWN_MIN = 5;
/** Background refresh of the connected profile when older than this. */
export const GBP_BACKGROUND_STALE_HOURS = 24;

export const GBP_LINKS_OFFICIAL = {
  home: "https://business.google.com/",
  locations: "https://business.google.com/locations",
  verifyHelp: "https://support.google.com/business/answer/7107242",
  editsHelp: "https://support.google.com/business/answer/3039617",
  reviewsPolicy: "https://support.google.com/contributionpolicy/answer/7400114",
  photoHelp: "https://support.google.com/business/answer/6103862",
  postsHelp: "https://support.google.com/business/answer/7342169",
  guidelines: "https://support.google.com/business/answer/3038177",
  permissions: "https://myaccount.google.com/permissions",
} as const;
