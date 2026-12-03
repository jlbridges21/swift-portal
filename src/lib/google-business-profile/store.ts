/** google_business_profiles row access (tenant-scoped service client). */
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { isMissingTable, SeoSetupRequiredError } from "@/lib/google-seo/store";
import { EMPTY_WIZARD, sanitizeWizard, type WizardState } from "@/lib/google-business-profile/wizard";

export type BusinessProfileRecord = {
  profileUrl: string | null;
  reviewUrl: string | null;
  wizard: WizardState;
  setupConfirmedAt: string | null;
  verificationConfirmedAt: string | null;
  /** Dismissed optional SEO suggestions: id → ISO date. */
  dismissed: Record<string, string>;
  /** Pages the owner says they requested indexing for in Search Console: URL → ISO date. */
  indexingRequests: Record<string, string>;
  /** Last "Request indexing for all pages" (sitemap resubmission + IndexNow). */
  allRequestedAt: string | null;
  updatedAt: string | null;
};

export const EMPTY_PROFILE: BusinessProfileRecord = {
  profileUrl: null,
  reviewUrl: null,
  wizard: EMPTY_WIZARD,
  setupConfirmedAt: null,
  verificationConfirmedAt: null,
  dismissed: {},
  indexingRequests: {},
  allRequestedAt: null,
  updatedAt: null,
};

type Row = {
  profile_url: string | null;
  review_url: string | null;
  wizard: unknown;
  setup_confirmed_at: string | null;
  verification_confirmed_at: string | null;
  dashboard_prefs?: unknown;
  updated_at: string | null;
};

function cleanDismissed(raw: unknown): Record<string, string> {
  const d = raw && typeof raw === "object" ? (raw as { dismissed?: unknown }).dismissed : null;
  const out: Record<string, string> = {};
  if (d && typeof d === "object") {
    for (const [k, v] of Object.entries(d as Record<string, unknown>).slice(0, 300)) {
      if (/^[a-z0-9:_.-]{1,160}$/i.test(k) && typeof v === "string") out[k] = v.slice(0, 30);
    }
  }
  return out;
}

const MAX_INDEXING_REQUESTS = 2000;

function cleanIndexingRequests(raw: unknown): Record<string, string> {
  const d = raw && typeof raw === "object" ? (raw as { indexingRequests?: unknown }).indexingRequests : null;
  const out: Record<string, string> = {};
  if (d && typeof d === "object") {
    for (const [k, v] of Object.entries(d as Record<string, unknown>).slice(0, MAX_INDEXING_REQUESTS)) {
      if (/^https:\/\/[^\s]{1,1000}$/.test(k) && typeof v === "string" && Number.isFinite(Date.parse(v))) out[k] = v.slice(0, 30);
    }
  }
  return out;
}

function cleanIso(raw: unknown, key: string): string | null {
  const v = raw && typeof raw === "object" ? (raw as Record<string, unknown>)[key] : null;
  return typeof v === "string" && Number.isFinite(Date.parse(v)) ? v.slice(0, 30) : null;
}

type Prefs = { dismissed: Record<string, string>; indexingRequests: Record<string, string>; allRequestedAt: string | null };

function prefsOf(r: Pick<BusinessProfileRecord, "dismissed" | "indexingRequests" | "allRequestedAt">): Prefs {
  return { dismissed: r.dismissed, indexingRequests: r.indexingRequests, allRequestedAt: r.allRequestedAt };
}

function toRecord(r: Row | null): BusinessProfileRecord {
  if (!r) return EMPTY_PROFILE;
  return {
    profileUrl: r.profile_url,
    reviewUrl: r.review_url,
    wizard: sanitizeWizard(r.wizard),
    setupConfirmedAt: r.setup_confirmed_at,
    verificationConfirmedAt: r.verification_confirmed_at,
    dismissed: cleanDismissed(r.dashboard_prefs),
    indexingRequests: cleanIndexingRequests(r.dashboard_prefs),
    allRequestedAt: cleanIso(r.dashboard_prefs, "allRequestedAt"),
    updatedAt: r.updated_at,
  };
}

export async function loadBusinessProfile(businessId: string): Promise<BusinessProfileRecord> {
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db
    .from("google_business_profiles")
    .select("profile_url, review_url, wizard, setup_confirmed_at, verification_confirmed_at, dashboard_prefs, updated_at")
    .maybeSingle();
  if (error) {
    if (isMissingTable(error)) throw new SeoSetupRequiredError();
    throw new Error("Could not load Business Profile settings.");
  }
  return toRecord(data as Row | null);
}

export type BusinessProfilePatch = {
  profileUrl?: string | null;
  reviewUrl?: string | null;
  wizard?: WizardState;
  setupConfirmed?: boolean;
  verificationConfirmed?: boolean;
  dismissed?: Record<string, string>;
};

export async function saveBusinessProfile(businessId: string, userId: string, patch: BusinessProfilePatch): Promise<BusinessProfileRecord> {
  const current = await loadBusinessProfile(businessId);
  const db = await createTenantServiceClient(businessId);
  const now = new Date().toISOString();
  const row: Record<string, unknown> = {
    profile_url: patch.profileUrl !== undefined ? patch.profileUrl : current.profileUrl,
    review_url: patch.reviewUrl !== undefined ? patch.reviewUrl : current.reviewUrl,
    wizard: patch.wizard ?? current.wizard,
    setup_confirmed_at: patch.setupConfirmed === undefined ? current.setupConfirmedAt : patch.setupConfirmed ? current.setupConfirmedAt ?? now : null,
    verification_confirmed_at:
      patch.verificationConfirmed === undefined ? current.verificationConfirmedAt : patch.verificationConfirmed ? current.verificationConfirmedAt ?? now : null,
    dashboard_prefs: { ...prefsOf(current), dismissed: patch.dismissed ? cleanDismissed({ dismissed: patch.dismissed }) : current.dismissed },
    updated_by: userId,
  };
  const { data, error } = await db
    .from("google_business_profiles")
    .upsert(row, { onConflict: "business_id" })
    .select("profile_url, review_url, wizard, setup_confirmed_at, verification_confirmed_at, dashboard_prefs, updated_at")
    .maybeSingle();
  if (error) {
    if (isMissingTable(error)) throw new SeoSetupRequiredError();
    throw new Error("Could not save Business Profile settings.");
  }
  return toRecord(data as Row | null);
}

/**
 * Records indexing requests on the dashboard prefs (no other column changes). `urls` must already
 * be validated against the website's current public pages; entries for pages that no longer exist
 * are dropped so the map stays bounded.
 */
export async function recordIndexingRequests(
  businessId: string,
  userId: string,
  input: { urls?: string[]; all?: boolean; currentUrls: string[] }
): Promise<BusinessProfileRecord> {
  const current = await loadBusinessProfile(businessId);
  const now = new Date().toISOString();
  const live = new Set(input.currentUrls);
  const requests: Record<string, string> = {};
  for (const [u, at] of Object.entries(current.indexingRequests)) if (live.has(u)) requests[u] = at;
  for (const u of input.urls ?? []) if (live.has(u)) requests[u] = now;
  const prefs: Prefs = {
    ...prefsOf(current),
    indexingRequests: Object.fromEntries(Object.entries(requests).slice(-MAX_INDEXING_REQUESTS)),
    allRequestedAt: input.all ? now : current.allRequestedAt,
  };
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db
    .from("google_business_profiles")
    .upsert({ dashboard_prefs: prefs, updated_by: userId }, { onConflict: "business_id" })
    .select("profile_url, review_url, wizard, setup_confirmed_at, verification_confirmed_at, dashboard_prefs, updated_at")
    .maybeSingle();
  if (error) {
    if (isMissingTable(error)) throw new SeoSetupRequiredError();
    throw new Error("Could not save the indexing request.");
  }
  return toRecord(data as Row | null);
}
