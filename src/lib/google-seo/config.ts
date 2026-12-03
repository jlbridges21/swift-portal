/**
 * Google Search Console integration — configuration in one place.
 *
 * OAuth client: GOOGLE_SEARCH_CONSOLE_CLIENT_ID / GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET.
 * A dedicated client keeps the Search Console grant independent of Google Calendar: Google
 * revokes a user's whole grant per OAuth client, so sharing the Calendar client would make
 * "Disconnect Search Console" able to break Calendar. If only the Calendar client is set we
 * still work (GOOGLE_SEARCH_CONSOLE_USE_CALENDAR_CLIENT=1), but disconnect then skips the
 * Google-side revoke (see disconnect in connection.ts).
 *
 * Redirect URI: https://{PLATFORM_ROOT_DOMAIN}/api/integrations/google-search-console/callback
 * (override with GOOGLE_SEARCH_CONSOLE_REDIRECT_URI for local development).
 *
 * Quotas: documented Google limits live here as defaults; the internal budgets we actually
 * spend are deliberately lower and env-configurable (GSC_* variables below).
 */
import { getPlatformRootDomain } from "@/lib/site-metadata";

export const SEARCH_CONSOLE_SCOPES = [
  // Read reports, list/add properties, submit sitemaps. (webmasters.readonly cannot add a
  // property or submit a sitemap, which automatic setup needs.)
  "https://www.googleapis.com/auth/webmasters",
  // Verify ownership of NEW sites only — cannot read or remove existing verifications.
  "https://www.googleapis.com/auth/siteverification.verify_only",
  // Which Google account connected (shown in the dashboard).
  "openid",
  "email",
] as const;

export const SCOPE_WEBMASTERS = "https://www.googleapis.com/auth/webmasters";
export const SCOPE_WEBMASTERS_READONLY = "https://www.googleapis.com/auth/webmasters.readonly";
export const SCOPE_VERIFY_ONLY = "https://www.googleapis.com/auth/siteverification.verify_only";
export const SCOPE_SITEVERIFICATION = "https://www.googleapis.com/auth/siteverification";

type ClientCreds = { id: string; secret: string; sharedWithCalendar: boolean };

export function searchConsoleClient(): ClientCreds | null {
  const id = process.env.GOOGLE_SEARCH_CONSOLE_CLIENT_ID?.trim();
  const secret = process.env.GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET?.trim();
  if (id && secret) return { id, secret, sharedWithCalendar: false };
  if (process.env.GOOGLE_SEARCH_CONSOLE_USE_CALENDAR_CLIENT === "1") {
    const cid = process.env.GOOGLE_CALENDAR_CLIENT_ID?.trim();
    const csecret = process.env.GOOGLE_CALENDAR_CLIENT_SECRET?.trim();
    if (cid && csecret) return { id: cid, secret: csecret, sharedWithCalendar: true };
  }
  return null;
}

/**
 * The Connect button only shows when this is true. Production also needs
 * GOOGLE_SEARCH_CONSOLE_ENABLED=1 so the button never appears before Google has approved the
 * OAuth consent screen (testing-mode apps only work for listed test users).
 */
export function searchConsoleConfigured(): boolean {
  if (!searchConsoleClient()) return false;
  if (process.env.NODE_ENV === "production" && process.env.GOOGLE_SEARCH_CONSOLE_ENABLED !== "1") return false;
  return true;
}

export function searchConsoleRedirectUri(): string {
  const override = process.env.GOOGLE_SEARCH_CONSOLE_REDIRECT_URI?.trim();
  if (override) return override;
  return `https://${getPlatformRootDomain()}/api/integrations/google-search-console/callback`;
}

function intEnv(name: string, fallback: number): number {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

/**
 * Google's published limits (developers.google.com/webmaster-tools/limits) — reference values.
 * We never plan to approach them; budgets below are what workers may actually use.
 */
export const GOOGLE_DOCUMENTED_LIMITS = {
  urlInspectionPerSitePerDay: 2000,
  urlInspectionPerSitePerMinute: 600,
  searchAnalyticsPerSitePerMinute: 1200,
  searchAnalyticsMaxRows: 25000,
  searchAnalyticsHistoryMonths: 16,
} as const;

export function quotaBudgets() {
  return {
    /** URL inspections per property per day, background + manual combined. */
    inspectionsPerPropertyPerDay: intEnv("GSC_INSPECTIONS_PER_PROPERTY_PER_DAY", 300),
    /** Of those, kept free for "Check index status" clicks. */
    inspectionsManualReservePerProperty: intEnv("GSC_INSPECTIONS_MANUAL_RESERVE", 50),
    /** Platform-wide inspections per day across every business. */
    inspectionsPlatformPerDay: intEnv("GSC_INSPECTIONS_PLATFORM_PER_DAY", 20000),
    /** Max inspections one business gets in one worker run (fairness). */
    inspectionsPerBusinessPerRun: intEnv("GSC_INSPECTIONS_PER_BUSINESS_PER_RUN", 25),
    /** Max inspections in one worker run, all businesses together. */
    inspectionsPerRun: intEnv("GSC_INSPECTIONS_PER_RUN", 400),
    /** Search Analytics requests per property per day (sync + custom ranges). */
    analyticsPerPropertyPerDay: intEnv("GSC_ANALYTICS_PER_PROPERTY_PER_DAY", 300),
    /** Platform-wide Search Analytics requests per day. */
    analyticsPlatformPerDay: intEnv("GSC_ANALYTICS_PLATFORM_PER_DAY", 200000),
    /** Businesses synced per worker run. */
    syncsPerRun: intEnv("GSC_SYNCS_PER_RUN", 60),
  };
}

/** Manual "Refresh data": once per this many minutes per business. */
export const MANUAL_REFRESH_COOLDOWN_MIN = 15;
/** "Check index status" on one URL reuses a result younger than this. */
export const MANUAL_INSPECTION_REUSE_MIN = 60;
/** Background sync when the last sync is older than this. */
export const SYNC_STALE_HOURS = 20;
