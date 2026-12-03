/**
 * Business Profile API client — the ONLY module that talks to Google's Business Profile endpoints.
 *
 *   Account Management v1      accounts.list
 *   Business Information v1    accounts.locations.list, locations.get / patch / getGoogleUpdated,
 *                              categories.list
 *   Verifications v1           locations.getVoiceOfMerchantState
 *   Business Profile Perf. v1  locations.fetchMultiDailyMetricsTimeSeries,
 *                              locations.searchkeywords.impressions.monthly.list
 *   Place Actions v1           locations.placeActionLinks list / create / delete
 *   My Business v4             reviews (list, reply, delete reply), media (list, startUpload,
 *                              upload bytes, create, delete), localPosts (list, create, patch, delete)
 *
 * No generic proxy: every function builds its own URL from ids the server resolved from the
 * business's own connection row (ids from the browser are format-checked AND placed under the
 * connected location's path). Writes are never retried automatically.
 */
import { call, GoogleApiError, type ApiCtx } from "@/lib/google-seo/google-api";
import { redactSecrets } from "@/lib/google-seo/oauth";

export { GoogleApiError };
export type { ApiCtx };

const AM = "https://mybusinessaccountmanagement.googleapis.com/v1";
const BI = "https://mybusinessbusinessinformation.googleapis.com/v1";
const VF = "https://mybusinessverifications.googleapis.com/v1";
const PF = "https://businessprofileperformance.googleapis.com/v1";
const PA = "https://mybusinessplaceactions.googleapis.com/v1";
const V4 = "https://mybusiness.googleapis.com/v4";
const UPLOAD = "https://mybusiness.googleapis.com/upload/v1/media";

// ── Id validation ───────────────────────────────────────────────────────────

export const ACCOUNT_RE = /^accounts\/[0-9]{1,40}$/;
export const LOCATION_RE = /^locations\/[0-9]{1,40}$/;
const SEGMENT_RE = /^[A-Za-z0-9_-]{1,200}$/;

export function isAccountName(v: unknown): v is string {
  return typeof v === "string" && ACCOUNT_RE.test(v);
}
export function isLocationName(v: unknown): v is string {
  return typeof v === "string" && LOCATION_RE.test(v);
}
export function isResourceSegment(v: unknown): v is string {
  return typeof v === "string" && SEGMENT_RE.test(v);
}

/** v4 parent path: accounts/{a}/locations/{l}. */
export function v4Parent(accountName: string, locationName: string): string {
  if (!isAccountName(accountName) || !isLocationName(locationName)) throw new Error("Invalid Business Profile ids.");
  return `${accountName}/${locationName}`;
}

// ── Errors ──────────────────────────────────────────────────────────────────

export type GbpErrorState = "api_disabled" | "api_not_approved" | "auth" | "permission" | "quota" | "transient" | "invalid" | "not_found";

/** Business-Profile-specific reading of Google errors (unapproved projects get 0 quota). */
export function gbpErrorState(err: unknown): GbpErrorState {
  if (!(err instanceof GoogleApiError)) return "transient";
  const text = `${err.reason ?? ""} ${err.message}`;
  if (/SERVICE_DISABLED|accessNotConfigured|has not been used in project|is disabled/i.test(text)) return "api_disabled";
  if ((err.status === 429 || err.kind === "quota") && /limit[^0-9]{0,40}\b0\b|quota_limit_value"?\s*:?\s*"?0\b|Requests per minute.*: 0/i.test(text)) return "api_not_approved";
  return err.kind;
}

export function isRetryable(err: unknown): boolean {
  const s = gbpErrorState(err);
  return s === "transient" || s === "quota";
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Reads only: up to 2 retries with exponential backoff + jitter, honoring Retry-After (≤ 8s). */
export async function withReadRetry<T>(fn: () => Promise<T>, attempts = 3): Promise<T> {
  let last: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      last = err;
      if (!isRetryable(err) || i === attempts - 1) throw err;
      const ra = err instanceof GoogleApiError && err.retryAfterSec ? err.retryAfterSec * 1000 : 0;
      await sleep(Math.min(8000, Math.max(ra, 400 * 2 ** i + Math.floor(Math.random() * 250))));
    }
  }
  throw last;
}

// ── Accounts + locations ────────────────────────────────────────────────────

export type GAccount = { name: string; accountName?: string; type?: string; role?: string; verificationState?: string; vettedState?: string };

export async function listAccounts(ctx: ApiCtx): Promise<GAccount[]> {
  const out: GAccount[] = [];
  let pageToken = "";
  for (let page = 0; page < 5; page++) {
    const q = new URLSearchParams({ pageSize: "20" });
    if (pageToken) q.set("pageToken", pageToken);
    const json = await call<{ accounts?: GAccount[]; nextPageToken?: string }>(ctx, "GET", `${AM}/accounts?${q}`);
    for (const a of json.accounts ?? []) if (isAccountName(a.name)) out.push(a);
    pageToken = json.nextPageToken ?? "";
    if (!pageToken) break;
  }
  return out;
}

export type GTimeOfDay = { hours?: number; minutes?: number };
export type GPeriod = { openDay?: string; openTime?: GTimeOfDay; closeDay?: string; closeTime?: GTimeOfDay };
export type GDate = { year?: number; month?: number; day?: number };
export type GSpecialPeriod = { startDate?: GDate; endDate?: GDate; openTime?: GTimeOfDay; closeTime?: GTimeOfDay; closed?: boolean };
export type GCategory = { name?: string; displayName?: string; serviceTypes?: { serviceTypeId?: string; displayName?: string }[] };
export type GPlaceInfo = { placeName?: string; placeId?: string };
export type GServiceItem = {
  price?: { currencyCode?: string; units?: string; nanos?: number };
  structuredServiceItem?: { serviceTypeId?: string; description?: string };
  freeFormServiceItem?: { category?: string; label?: { displayName?: string; description?: string; languageCode?: string } };
};

export type GLocation = {
  name?: string;
  title?: string;
  storeCode?: string;
  languageCode?: string;
  phoneNumbers?: { primaryPhone?: string; additionalPhones?: string[] };
  categories?: { primaryCategory?: GCategory; additionalCategories?: GCategory[] };
  storefrontAddress?: { regionCode?: string; postalCode?: string; administrativeArea?: string; locality?: string; addressLines?: string[] };
  websiteUri?: string;
  regularHours?: { periods?: GPeriod[] };
  specialHours?: { specialHourPeriods?: GSpecialPeriod[] };
  serviceArea?: { businessType?: string; places?: { placeInfos?: GPlaceInfo[] }; regionCode?: string };
  profile?: { description?: string };
  openInfo?: { status?: string; canReopen?: boolean };
  metadata?: {
    hasGoogleUpdated?: boolean;
    hasPendingEdits?: boolean;
    canDelete?: boolean;
    canOperateLocalPost?: boolean;
    canModifyServiceList?: boolean;
    canHaveFoodMenus?: boolean;
    canOperateHealthData?: boolean;
    canOperateLodgingData?: boolean;
    placeId?: string;
    duplicateLocation?: string;
    mapsUri?: string;
    newReviewUri?: string;
    canHaveBusinessCalls?: boolean;
    hasVoiceOfMerchant?: boolean;
  };
  serviceItems?: GServiceItem[];
};

/** Fields ShootPortal reads (nothing else is requested). */
export const LOCATION_READ_MASK = [
  "name",
  "title",
  "storeCode",
  "languageCode",
  "phoneNumbers",
  "categories",
  "storefrontAddress",
  "websiteUri",
  "regularHours",
  "specialHours",
  "serviceArea",
  "profile",
  "openInfo",
  "metadata",
  "serviceItems",
].join(",");

/** Picker fields only (no hours/services/description for every location). */
export const LOCATION_LIST_MASK = ["name", "title", "storefrontAddress", "websiteUri", "serviceArea", "metadata", "categories.primaryCategory", "phoneNumbers.primaryPhone"].join(",");

export async function listLocations(ctx: ApiCtx, accountName: string, maxPages = 5): Promise<GLocation[]> {
  if (!isAccountName(accountName)) throw new Error("Invalid account.");
  const out: GLocation[] = [];
  let pageToken = "";
  for (let page = 0; page < maxPages; page++) {
    const q = new URLSearchParams({ readMask: LOCATION_LIST_MASK, pageSize: "100" });
    if (pageToken) q.set("pageToken", pageToken);
    const json = await call<{ locations?: GLocation[]; nextPageToken?: string }>(ctx, "GET", `${BI}/${accountName}/locations?${q}`);
    for (const l of json.locations ?? []) if (isLocationName(l.name)) out.push(l);
    pageToken = json.nextPageToken ?? "";
    if (!pageToken) break;
  }
  return out;
}

export async function getLocation(ctx: ApiCtx, locationName: string): Promise<GLocation> {
  if (!isLocationName(locationName)) throw new Error("Invalid location.");
  return call<GLocation>(ctx, "GET", `${BI}/${locationName}?readMask=${encodeURIComponent(LOCATION_READ_MASK)}`);
}

/** Google's suggested/updated values and which fields have pending edits. */
export async function getGoogleUpdated(ctx: ApiCtx, locationName: string): Promise<{ location?: GLocation; diffMask?: string; pendingMask?: string }> {
  if (!isLocationName(locationName)) throw new Error("Invalid location.");
  return call(ctx, "GET", `${BI}/${locationName}:getGoogleUpdated?readMask=${encodeURIComponent(LOCATION_READ_MASK)}`);
}

/** PATCH with an explicit updateMask (only the approved fields). validateOnly → dry run. */
export async function patchLocation(ctx: ApiCtx, locationName: string, body: GLocation, updateMask: string[], validateOnly = false): Promise<GLocation> {
  if (!isLocationName(locationName)) throw new Error("Invalid location.");
  if (!updateMask.length) throw new Error("Nothing to update.");
  const q = new URLSearchParams({ updateMask: updateMask.join(",") });
  if (validateOnly) q.set("validateOnly", "true");
  return call<GLocation>(ctx, "PATCH", `${BI}/${locationName}?${q}`, body);
}

export async function searchCategories(ctx: ApiCtx, args: { query: string; regionCode: string; languageCode?: string }): Promise<GCategory[]> {
  const term = args.query.replace(/["\\]/g, "").trim().slice(0, 60);
  const q = new URLSearchParams({ regionCode: args.regionCode.slice(0, 2).toUpperCase() || "US", languageCode: args.languageCode ?? "en", view: "BASIC", pageSize: "30" });
  if (term) q.set("filter", `displayName="${term}"`);
  const json = await call<{ categories?: GCategory[] }>(ctx, "GET", `${BI}/categories?${q}`);
  return (json.categories ?? []).filter((c) => typeof c.name === "string" && c.name.startsWith("categories/"));
}

// ── Verification ────────────────────────────────────────────────────────────

export type GVoiceOfMerchant = {
  hasVoiceOfMerchant?: boolean;
  hasBusinessAuthority?: boolean;
  waitForVoiceOfMerchant?: Record<string, unknown>;
  verify?: { hasPendingVerification?: boolean };
  resolveOwnershipConflict?: Record<string, unknown>;
  complyWithGuidelines?: { recommendationReason?: string };
};

export async function getVoiceOfMerchantState(ctx: ApiCtx, locationName: string): Promise<GVoiceOfMerchant> {
  if (!isLocationName(locationName)) throw new Error("Invalid location.");
  return call(ctx, "GET", `${VF}/${locationName}/VoiceOfMerchantState`);
}

// ── Reviews (v4) ────────────────────────────────────────────────────────────

export type GStar = "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE" | "STAR_RATING_UNSPECIFIED";
export type GReview = {
  name?: string;
  reviewId?: string;
  reviewer?: { displayName?: string; profilePhotoUrl?: string; isAnonymous?: boolean };
  starRating?: GStar;
  comment?: string;
  createTime?: string;
  updateTime?: string;
  reviewReply?: { comment?: string; updateTime?: string };
};
export type GReviewPage = { reviews?: GReview[]; averageRating?: number; totalReviewCount?: number; nextPageToken?: string };

export async function listReviews(ctx: ApiCtx, parent: string, args: { pageToken?: string; orderBy?: "updateTime desc" | "rating" | "rating desc"; pageSize?: number }): Promise<GReviewPage> {
  const q = new URLSearchParams({ pageSize: String(Math.min(50, Math.max(1, args.pageSize ?? 50))) });
  if (args.orderBy) q.set("orderBy", args.orderBy);
  if (args.pageToken) q.set("pageToken", args.pageToken.slice(0, 500));
  return call(ctx, "GET", `${V4}/${parent}/reviews?${q}`);
}

export async function getReview(ctx: ApiCtx, parent: string, reviewId: string): Promise<GReview> {
  if (!isResourceSegment(reviewId)) throw new Error("Invalid review.");
  return call(ctx, "GET", `${V4}/${parent}/reviews/${reviewId}`);
}

export async function putReviewReply(ctx: ApiCtx, parent: string, reviewId: string, comment: string): Promise<{ comment?: string; updateTime?: string }> {
  if (!isResourceSegment(reviewId)) throw new Error("Invalid review.");
  return call(ctx, "PUT", `${V4}/${parent}/reviews/${reviewId}/reply`, { comment });
}

export async function deleteReviewReply(ctx: ApiCtx, parent: string, reviewId: string): Promise<void> {
  if (!isResourceSegment(reviewId)) throw new Error("Invalid review.");
  await call(ctx, "DELETE", `${V4}/${parent}/reviews/${reviewId}/reply`);
}

// ── Media (v4) ──────────────────────────────────────────────────────────────

export type GMediaItem = {
  name?: string;
  mediaFormat?: "PHOTO" | "VIDEO";
  locationAssociation?: { category?: string; priceListItemId?: string };
  googleUrl?: string;
  thumbnailUrl?: string;
  createTime?: string;
  dimensions?: { widthPixels?: number; heightPixels?: number };
  insights?: { viewCount?: string };
  attribution?: { profileName?: string; profilePhotoUrl?: string; takedownUrl?: string; profileUrl?: string };
  description?: string;
  sourceUrl?: string;
  dataRef?: { resourceName?: string };
};

export async function listMedia(ctx: ApiCtx, parent: string, pageSize = 100): Promise<{ mediaItems?: GMediaItem[]; totalMediaItemCount?: number; nextPageToken?: string }> {
  return call(ctx, "GET", `${V4}/${parent}/media?pageSize=${Math.min(100, pageSize)}`);
}

export async function listCustomerMedia(ctx: ApiCtx, parent: string, pageSize = 50): Promise<{ mediaItems?: GMediaItem[]; totalMediaItemCount?: number }> {
  return call(ctx, "GET", `${V4}/${parent}/media/customers?pageSize=${Math.min(200, pageSize)}`);
}

/** Bytes upload: startUpload → upload bytes → create (no public source URL needed). */
export async function uploadPhoto(ctx: ApiCtx, parent: string, bytes: Uint8Array, contentType: string, category: string, description?: string): Promise<GMediaItem> {
  const ref = await call<{ resourceName?: string }>(ctx, "POST", `${V4}/${parent}/media:startUpload`, {});
  const resourceName = ref.resourceName;
  if (!resourceName || !/^[A-Za-z0-9_\-/.]{1,400}$/.test(resourceName)) throw new GoogleApiError(502, "transient", "Google didn’t return an upload reference.", null, null);
  const transport = ctx.transport ?? fetch;
  let res: Response;
  try {
    res = await transport(`${UPLOAD}/${resourceName}?upload_type=media`, {
      method: "POST",
      headers: { Authorization: `Bearer ${ctx.token}`, "Content-Type": contentType },
      body: bytes as unknown as BodyInit,
      cache: "no-store",
      signal: AbortSignal.timeout(60_000),
    });
  } catch (err) {
    throw new GoogleApiError(0, "transient", err instanceof Error ? err.message : "upload failed", null, null);
  }
  if (!res.ok) {
    const text = redactSecrets(await res.text().catch(() => ""));
    throw new GoogleApiError(res.status, res.status >= 500 ? "transient" : "invalid", text || `Upload failed (${res.status})`, null, null);
  }
  return call<GMediaItem>(ctx, "POST", `${V4}/${parent}/media`, {
    mediaFormat: "PHOTO",
    locationAssociation: { category },
    dataRef: { resourceName },
    ...(description ? { description: description.slice(0, 1000) } : {}),
  });
}

export async function deleteMedia(ctx: ApiCtx, parent: string, mediaKey: string): Promise<void> {
  if (!isResourceSegment(mediaKey)) throw new Error("Invalid media item.");
  await call(ctx, "DELETE", `${V4}/${parent}/media/${mediaKey}`);
}

// ── Local posts (v4) ────────────────────────────────────────────────────────

export type GLocalPost = {
  name?: string;
  languageCode?: string;
  summary?: string;
  callToAction?: { actionType?: string; url?: string };
  createTime?: string;
  updateTime?: string;
  state?: "LOCAL_POST_STATE_UNSPECIFIED" | "REJECTED" | "LIVE" | "PROCESSING";
  topicType?: "STANDARD" | "EVENT" | "OFFER" | "ALERT" | "LOCAL_POST_TOPIC_TYPE_UNSPECIFIED";
  searchUrl?: string;
  media?: { mediaFormat?: string; sourceUrl?: string; googleUrl?: string }[];
};

export async function listPosts(ctx: ApiCtx, parent: string): Promise<{ localPosts?: GLocalPost[]; nextPageToken?: string }> {
  return call(ctx, "GET", `${V4}/${parent}/localPosts?pageSize=20`);
}

export async function createPost(ctx: ApiCtx, parent: string, post: GLocalPost): Promise<GLocalPost> {
  return call(ctx, "POST", `${V4}/${parent}/localPosts`, post);
}

export async function patchPost(ctx: ApiCtx, parent: string, postKey: string, post: GLocalPost, mask: string[]): Promise<GLocalPost> {
  if (!isResourceSegment(postKey)) throw new Error("Invalid post.");
  return call(ctx, "PATCH", `${V4}/${parent}/localPosts/${postKey}?updateMask=${encodeURIComponent(mask.join(","))}`, post);
}

export async function deletePost(ctx: ApiCtx, parent: string, postKey: string): Promise<void> {
  if (!isResourceSegment(postKey)) throw new Error("Invalid post.");
  await call(ctx, "DELETE", `${V4}/${parent}/localPosts/${postKey}`);
}

// ── Performance ─────────────────────────────────────────────────────────────

export const DAILY_METRICS = [
  "BUSINESS_IMPRESSIONS_DESKTOP_MAPS",
  "BUSINESS_IMPRESSIONS_DESKTOP_SEARCH",
  "BUSINESS_IMPRESSIONS_MOBILE_MAPS",
  "BUSINESS_IMPRESSIONS_MOBILE_SEARCH",
  "CALL_CLICKS",
  "WEBSITE_CLICKS",
  "BUSINESS_DIRECTION_REQUESTS",
  "BUSINESS_BOOKINGS",
] as const;
// Not requested: BUSINESS_CONVERSATIONS and BUSINESS_FOOD_ORDERS (deprecated by Google), food-menu metrics.
export type DailyMetric = (typeof DAILY_METRICS)[number];

export type GTimeSeries = {
  multiDailyMetricTimeSeries?: {
    dailyMetricTimeSeries?: { dailyMetric?: string; timeSeries?: { datedValues?: { date?: GDate; value?: string }[] } }[];
  }[];
};

function dateParams(prefix: string, iso: string): [string, string][] {
  const [y, m, d] = iso.split("-").map(Number);
  return [
    [`${prefix}.year`, String(y)],
    [`${prefix}.month`, String(m)],
    [`${prefix}.day`, String(d)],
  ];
}

export async function fetchDailyMetrics(ctx: ApiCtx, locationName: string, metrics: readonly DailyMetric[], start: string, end: string): Promise<GTimeSeries> {
  if (!isLocationName(locationName)) throw new Error("Invalid location.");
  const q = new URLSearchParams([...metrics.map((m) => ["dailyMetrics", m] as [string, string]), ...dateParams("dailyRange.start_date", start), ...dateParams("dailyRange.end_date", end)]);
  return call(ctx, "GET", `${PF}/${locationName}:fetchMultiDailyMetricsTimeSeries?${q}`);
}

export type GKeywordRow = { searchKeyword?: string; insightsValue?: { value?: string; threshold?: string } };

export async function listSearchKeywords(ctx: ApiCtx, locationName: string, startMonth: { year: number; month: number }, endMonth: { year: number; month: number }, maxPages = 2): Promise<GKeywordRow[]> {
  if (!isLocationName(locationName)) throw new Error("Invalid location.");
  const out: GKeywordRow[] = [];
  let pageToken = "";
  for (let i = 0; i < maxPages; i++) {
    const q = new URLSearchParams({
      "monthlyRange.start_month.year": String(startMonth.year),
      "monthlyRange.start_month.month": String(startMonth.month),
      "monthlyRange.end_month.year": String(endMonth.year),
      "monthlyRange.end_month.month": String(endMonth.month),
      pageSize: "100",
    });
    if (pageToken) q.set("pageToken", pageToken);
    const json = await call<{ searchKeywordsCounts?: GKeywordRow[]; nextPageToken?: string }>(ctx, "GET", `${PF}/${locationName}/searchkeywords/impressions/monthly?${q}`);
    out.push(...(json.searchKeywordsCounts ?? []));
    pageToken = json.nextPageToken ?? "";
    if (!pageToken) break;
  }
  return out;
}

// ── Places API (New) — optional, only to look up Place IDs for NEW service areas ──
//
// Google requires a placeId for every service area. "Text Search Essentials (IDs Only)" (field mask
// places.id) is a no-charge SKU, but Google requires a billing-enabled project for any Places call,
// so this runs only when the founder sets GOOGLE_PLACES_API_KEY. Without it, owners can keep or
// remove existing Google service areas, and add new ones on Google directly.

export function placesLookupAvailable(): boolean {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY?.trim());
}

export async function lookupLocalityPlaceId(query: string, regionCode: string, transport: typeof fetch = fetch): Promise<string | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY?.trim();
  if (!key) return null;
  const res = await transport("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": "places.id" },
    body: JSON.stringify({ textQuery: query.slice(0, 120), includedType: "locality", strictTypeFiltering: true, regionCode: regionCode.slice(0, 2).toUpperCase(), pageSize: 1 }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  if (!res || !res.ok) return null;
  const json = (await res.json().catch(() => ({}))) as { places?: { id?: string }[] };
  const id = json.places?.[0]?.id;
  return typeof id === "string" && /^[A-Za-z0-9_-]{10,300}$/.test(id) ? id : null;
}

// ── Place actions (booking links) ───────────────────────────────────────────

export type GPlaceActionLink = { name?: string; providerType?: string; isEditable?: boolean; uri?: string; placeActionType?: string; isPreferred?: boolean; createTime?: string; updateTime?: string };

export async function listPlaceActionLinks(ctx: ApiCtx, locationName: string): Promise<GPlaceActionLink[]> {
  if (!isLocationName(locationName)) throw new Error("Invalid location.");
  const json = await call<{ placeActionLinks?: GPlaceActionLink[] }>(ctx, "GET", `${PA}/${locationName}/placeActionLinks?pageSize=50`);
  return json.placeActionLinks ?? [];
}

export async function createPlaceActionLink(ctx: ApiCtx, locationName: string, uri: string, placeActionType: "APPOINTMENT" | "ONLINE_APPOINTMENT"): Promise<GPlaceActionLink> {
  if (!isLocationName(locationName)) throw new Error("Invalid location.");
  return call(ctx, "POST", `${PA}/${locationName}/placeActionLinks`, { uri, placeActionType });
}

export async function deletePlaceActionLink(ctx: ApiCtx, locationName: string, linkKey: string): Promise<void> {
  if (!isLocationName(locationName) || !isResourceSegment(linkKey)) throw new Error("Invalid link.");
  await call(ctx, "DELETE", `${PA}/${locationName}/placeActionLinks/${linkKey}`);
}
