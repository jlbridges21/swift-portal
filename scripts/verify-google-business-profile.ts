/**
 * Google Business Profile integration — offline checks (no database, no real Google calls, no AI).
 * Google responses are MOCKED through injected fetch transports. Nothing here proves live behavior.
 * Run: npm run test:google-business-profile
 */
import assert from "node:assert/strict";

process.env.PLATFORM_SESSION_SECRET ||= "test-secret-for-verify-gbp-only";
process.env.GOOGLE_BUSINESS_PROFILE_CLIENT_ID = "gbp-client-id";
process.env.GOOGLE_BUSINESS_PROFILE_CLIENT_SECRET = "gbp-client-secret";
process.env.GOOGLE_SEARCH_CONSOLE_CLIENT_ID = "gsc-client-id";
process.env.PLATFORM_ROOT_DOMAIN = "shootportal.app";

import { GBP_SCOPES, gbpConfigured, gbpRedirectUri, SCOPE_BUSINESS_MANAGE } from "../src/lib/google-business-profile/config";
import { decryptGbpToken, encryptGbpToken, exchangeGbpCode, gbpAuthUrl, openGbpState, sealGbpState } from "../src/lib/google-business-profile/oauth";
import { decryptSeoToken } from "../src/lib/google-seo/oauth";
import * as api from "../src/lib/google-business-profile/api";
import {
  buildPatch,
  buildSyncRows,
  digest,
  evaluateChecklist,
  fieldDigests,
  gbpRecommendations,
  hoursFromPeriods,
  maskToFields,
  normPhone,
  normUrl,
  periodsFromHours,
  profileView,
  reviewView,
  safeGoogleUrl,
  validateChange,
  verificationView,
  type ShootPortalSide,
} from "../src/lib/google-business-profile/model";
import { projectPostText, replyTemplate, replyWarnings, reviewerFirstName, suggestScenario } from "../src/lib/google-business-profile/templates";
import { resolvePerfRange, seriesFromGoogle, totalsOf } from "../src/lib/google-business-profile/performance";
import { mergeWebsiteSettings, normalizeGoogleReviewsLink } from "../src/lib/website/settings";
import { sameOrigin } from "../src/lib/google-business-profile/route-helpers";
import { customerBusinessName } from "../src/lib/google-business-profile/business-name";
import { simpleGoogleStatus } from "../src/lib/google-seo/inspection-status";
import type { FetchLike } from "../src/lib/google-seo/oauth";

let passed = 0;
async function test(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    console.error(`  ✗ ${name}`);
    throw e;
  }
}

type Call = { url: string; method: string; body: string | null; headers: Record<string, string> };
function mockTransport(handler: (c: Call) => { status?: number; json?: unknown; text?: string; headers?: Record<string, string> }): { transport: FetchLike; calls: Call[] } {
  const calls: Call[] = [];
  const transport: FetchLike = async (input, init) => {
    const headers = Object.fromEntries(Object.entries((init?.headers as Record<string, string>) ?? {}).map(([k, v]) => [k.toLowerCase(), v]));
    const c: Call = { url: String(input), method: init?.method ?? "GET", body: typeof init?.body === "string" ? init.body : init?.body instanceof URLSearchParams ? init.body.toString() : init?.body ? "[binary]" : null, headers };
    calls.push(c);
    const r = handler(c);
    return new Response(r.text ?? (r.json !== undefined ? JSON.stringify(r.json) : ""), { status: r.status ?? 200, headers: r.headers });
  };
  return { transport, calls };
}

const LOC: api.GLocation = {
  name: "locations/123",
  title: "Coastal Light Media",
  phoneNumbers: { primaryPhone: "(941) 555-0100", additionalPhones: ["941-555-0199"] },
  categories: { primaryCategory: { name: "categories/gcid:photographer", displayName: "Photographer" }, additionalCategories: [{ name: "categories/gcid:aerial_photographer", displayName: "Aerial photographer" }] },
  websiteUri: "https://oldsite.example.com/",
  regularHours: { periods: [{ openDay: "MONDAY", openTime: { hours: 9 }, closeDay: "MONDAY", closeTime: { hours: 17 } }] },
  serviceArea: { businessType: "CUSTOMER_LOCATION_ONLY", regionCode: "US", places: { placeInfos: [{ placeName: "Sarasota, FL, USA", placeId: "ChIJsarasota0001" }] } },
  storefrontAddress: { addressLines: ["12 Private Home Rd"], locality: "Sarasota", administrativeArea: "FL", postalCode: "34236", regionCode: "US" },
  profile: { description: "" },
  metadata: { hasVoiceOfMerchant: true, mapsUri: "https://maps.google.com/?cid=123", newReviewUri: "https://search.google.com/local/writereview?placeid=abc", canModifyServiceList: true, hasPendingEdits: false },
  serviceItems: [{ freeFormServiceItem: { category: "categories/gcid:photographer", label: { displayName: "Real Estate Photography" } } }],
};

const SP: ShootPortalSide = {
  name: "Coastal Light Media",
  phone: "+1 941 555 0100",
  website: "https://www.coastallight.com",
  description: "Coastal Light Media provides real estate photography and drone photography throughout Sarasota.",
  descriptionIsDraft: false,
  primaryCategory: "Photographer",
  secondaryCategories: ["Aerial photographer"],
  areaNames: ["Sarasota, FL", "Venice, FL"],
  services: [
    { name: "Real Estate Photography", description: "HDR photos", priceLabel: "$199" },
    { name: "Drone Video", description: "Aerial video", priceLabel: null },
  ],
};

async function main() {
  console.log("Google Business Profile — offline checks (Google responses mocked)\n");

  console.log("OAuth + configuration");
  await test("only business.manage (+ openid/email) is requested", () => {
    assert.deepEqual([...GBP_SCOPES], [SCOPE_BUSINESS_MANAGE, "openid", "email"]);
    assert.equal(SCOPE_BUSINESS_MANAGE, "https://www.googleapis.com/auth/business.manage");
  });
  await test("auth URL: dedicated client, PKCE S256, offline, independent grant, central redirect", () => {
    const url = new URL(gbpAuthUrl({ state: "s", challenge: "c" }));
    assert.equal(url.searchParams.get("client_id"), "gbp-client-id");
    assert.equal(url.searchParams.get("redirect_uri"), "https://shootportal.app/api/integrations/google-business-profile/callback");
    assert.equal(url.searchParams.get("code_challenge_method"), "S256");
    assert.equal(url.searchParams.get("access_type"), "offline");
    assert.equal(url.searchParams.get("include_granted_scopes"), "false");
    assert.equal(url.searchParams.get("scope"), "https://www.googleapis.com/auth/business.manage openid email");
    assert.equal(gbpRedirectUri(), "https://shootportal.app/api/integrations/google-business-profile/callback");
  });
  await test("feature gate: production requires GOOGLE_BUSINESS_PROFILE_ENABLED=1 (or a beta business id)", () => {
    const env = process.env as Record<string, string | undefined>;
    const prev = env.NODE_ENV;
    env.NODE_ENV = "production";
    delete env.GOOGLE_BUSINESS_PROFILE_ENABLED;
    assert.equal(gbpConfigured(), false);
    env.GOOGLE_BUSINESS_PROFILE_BETA_BUSINESS_IDS = "11111111-2222-3333-4444-555555555555";
    assert.equal(gbpConfigured("11111111-2222-3333-4444-555555555555"), true);
    assert.equal(gbpConfigured("99999999-2222-3333-4444-555555555555"), false);
    delete env.GOOGLE_BUSINESS_PROFILE_BETA_BUSINESS_IDS;
    env.GOOGLE_BUSINESS_PROFILE_ENABLED = "1";
    assert.equal(gbpConfigured(), true);
    env.NODE_ENV = prev;
    delete env.GOOGLE_BUSINESS_PROFILE_ENABLED;
  });
  await test("state is sealed, expires, and tampering is rejected", () => {
    const { state } = sealGbpState({ businessId: "b1", userId: "u1", returnOrigin: "https://x.shootportal.app", verifier: "v" });
    assert.equal(openGbpState(state)?.businessId, "b1");
    assert.equal(openGbpState(state, Date.now() + 11 * 60_000), null);
    assert.equal(openGbpState(state.slice(0, -2) + "xx"), null);
    assert.equal(openGbpState("garbage"), null);
  });
  await test("tokens use their own key purpose (not interchangeable with Search Console)", () => {
    const c = encryptGbpToken("ya29.secret");
    assert.equal(decryptGbpToken(c), "ya29.secret");
    assert.throws(() => decryptSeoToken(c));
  });
  await test("code exchange sends the PKCE verifier to Google's token endpoint", async () => {
    const { transport, calls } = mockTransport(() => ({ json: { access_token: "ya29.a", refresh_token: "1//r", expires_in: 3600, scope: `${SCOPE_BUSINESS_MANAGE} openid` } }));
    const t = await exchangeGbpCode("code1", "verifier1", transport);
    assert.equal(t.refreshToken, "1//r");
    assert.ok(calls[0]!.body?.includes("code_verifier=verifier1"));
    assert.ok(calls[0]!.body?.includes("client_id=gbp-client-id"));
  });

  console.log("\nAPI client (mocked)");
  await test("accounts.list paginates and drops malformed ids", async () => {
    let n = 0;
    const { transport, calls } = mockTransport(() => (n++ === 0 ? { json: { accounts: [{ name: "accounts/1" }, { name: "accounts/../x" }], nextPageToken: "p2" } } : { json: { accounts: [{ name: "accounts/2" }] } }));
    const out = await api.listAccounts({ token: "t", transport });
    assert.deepEqual(out.map((a) => a.name), ["accounts/1", "accounts/2"]);
    assert.ok(calls[1]!.url.includes("pageToken=p2"));
    assert.equal(calls[0]!.headers.authorization, "Bearer t");
  });
  await test("locations.list always sends a readMask (picker fields only)", async () => {
    const { transport, calls } = mockTransport(() => ({ json: { locations: [{ name: "locations/9", title: "A" }] } }));
    await api.listLocations({ token: "t", transport }, "accounts/1");
    const u = new URL(calls[0]!.url);
    assert.equal(u.pathname, "/v1/accounts/1/locations");
    assert.ok(u.searchParams.get("readMask")?.includes("title"));
    assert.ok(!u.searchParams.get("readMask")?.includes("regularHours"));
  });
  await test("manipulated ids never reach a URL", async () => {
    const { transport, calls } = mockTransport(() => ({ json: {} }));
    await assert.rejects(() => api.getLocation({ token: "t", transport }, "locations/1/../../accounts/2"));
    await assert.rejects(() => api.listLocations({ token: "t", transport }, "accounts/1?x=1"));
    assert.throws(() => api.v4Parent("accounts/1", "locations/abc"));
    await assert.rejects(() => api.putReviewReply({ token: "t", transport }, "accounts/1/locations/2", "../reviews/9", "hi"));
    assert.equal(calls.length, 0);
  });
  await test("PATCH sends only the approved updateMask", async () => {
    const { transport, calls } = mockTransport(() => ({ json: { name: "locations/123" } }));
    const { body, mask } = buildPatch(LOC, [{ field: "website", value: "https://www.coastallight.com/" }, { field: "phone", value: "9415550111" }]);
    await api.patchLocation({ token: "t", transport }, "locations/123", body, mask);
    const u = new URL(calls[0]!.url);
    assert.equal(calls[0]!.method, "PATCH");
    assert.equal(u.searchParams.get("updateMask"), "websiteUri,phoneNumbers");
    const sent = JSON.parse(calls[0]!.body!);
    assert.deepEqual(Object.keys(sent).sort(), ["phoneNumbers", "websiteUri"]);
    // Additional phones the owner didn't touch are preserved.
    assert.deepEqual(sent.phoneNumbers.additionalPhones, ["941-555-0199"]);
  });
  await test("reviews: list params, reply PUT, delete reply", async () => {
    const { transport, calls } = mockTransport((c) => (c.method === "GET" ? { json: { reviews: [], averageRating: 4.8, totalReviewCount: 12 } } : { json: {} }));
    const parent = api.v4Parent("accounts/1", "locations/2");
    await api.listReviews({ token: "t", transport }, parent, { orderBy: "updateTime desc", pageToken: "x" });
    await api.putReviewReply({ token: "t", transport }, parent, "rev_1", "Thank you!");
    await api.deleteReviewReply({ token: "t", transport }, parent, "rev_1");
    assert.ok(calls[0]!.url.startsWith("https://mybusiness.googleapis.com/v4/accounts/1/locations/2/reviews?"));
    assert.ok(calls[0]!.url.includes("pageSize=50"));
    assert.equal(calls[1]!.method, "PUT");
    assert.ok(calls[1]!.url.endsWith("/reviews/rev_1/reply"));
    assert.deepEqual(JSON.parse(calls[1]!.body!), { comment: "Thank you!" });
    assert.equal(calls[2]!.method, "DELETE");
  });
  await test("photo upload = startUpload → bytes → create with dataRef (no source URL)", async () => {
    const { transport, calls } = mockTransport((c) =>
      c.url.endsWith("media:startUpload") ? { json: { resourceName: "AF1Qip_ref" } } : c.url.includes("/upload/") ? { json: {} } : { json: { name: "accounts/1/locations/2/media/m1" } }
    );
    const item = await api.uploadPhoto({ token: "t", transport }, "accounts/1/locations/2", new Uint8Array(20_000), "image/jpeg", "ADDITIONAL");
    assert.equal(item.name, "accounts/1/locations/2/media/m1");
    assert.equal(calls.length, 3);
    assert.ok(calls[1]!.url.startsWith("https://mybusiness.googleapis.com/upload/v1/media/AF1Qip_ref?upload_type=media"));
    const created = JSON.parse(calls[2]!.body!);
    assert.deepEqual(created.dataRef, { resourceName: "AF1Qip_ref" });
    assert.equal(created.sourceUrl, undefined);
  });
  await test("performance: current metric names, snake_case date params, no deprecated metrics", async () => {
    const { transport, calls } = mockTransport(() => ({ json: {} }));
    await api.fetchDailyMetrics({ token: "t", transport }, "locations/2", api.DAILY_METRICS, "2026-11-01", "2026-11-28");
    const u = new URL(calls[0]!.url);
    assert.equal(u.pathname, "/v1/locations/2:fetchMultiDailyMetricsTimeSeries");
    assert.equal(u.searchParams.get("dailyRange.start_date.month"), "11");
    assert.ok(!u.searchParams.getAll("dailyMetrics").includes("BUSINESS_CONVERSATIONS"));
    assert.ok(u.searchParams.getAll("dailyMetrics").includes("WEBSITE_CLICKS"));
  });
  await test("error states: unapproved project (0 quota), disabled API, revoked token", () => {
    assert.equal(api.gbpErrorState(new api.GoogleApiError(429, "quota", "Quota exceeded for quota metric 'Requests' and limit 'Requests per minute' of service ... : 0", null, "RATE_LIMIT_EXCEEDED")), "api_not_approved");
    assert.equal(api.gbpErrorState(new api.GoogleApiError(429, "quota", "Too many requests", 10, null)), "quota");
    assert.equal(api.gbpErrorState(new api.GoogleApiError(403, "permission", "My Business API has not been used in project 123 before or it is disabled", null, "SERVICE_DISABLED")), "api_disabled");
    assert.equal(api.gbpErrorState(new api.GoogleApiError(401, "auth", "invalid", null, null)), "auth");
    assert.equal(api.isRetryable(new api.GoogleApiError(400, "invalid", "bad", null, null)), false);
  });
  await test("unapproved project: Google's 429 with quota_limit_value \"0\" metadata → api_not_approved (not retried)", async () => {
    const { transport, calls } = mockTransport(() => ({
      status: 429,
      json: {
        error: {
          code: 429,
          message: "Quota exceeded for quota metric 'Requests' and limit 'Requests per minute' of service 'mybusinessaccountmanagement.googleapis.com' for consumer 'project_number:123'.",
          status: "RESOURCE_EXHAUSTED",
          details: [{ "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason: "RATE_LIMIT_EXCEEDED", metadata: { quota_limit_value: "0", quota_metric: "mybusinessaccountmanagement.googleapis.com/default_requests" } }],
        },
      },
    }));
    const err = await api.withReadRetry(() => api.listAccounts({ token: "t", transport })).catch((e) => e);
    assert.equal(api.gbpErrorState(err), "api_not_approved");
    assert.equal(calls.length, 1);
    // A real rate limit (non-zero quota) stays a retryable quota error.
    const real = new api.GoogleApiError(429, "quota", "Quota exceeded", null, "RATE_LIMIT_EXCEEDED quota_limit_value=300");
    assert.equal(api.gbpErrorState(real), "quota");
  });
  await test("reads retry transient errors with backoff; permanent errors are not retried", async () => {
    let n = 0;
    const v = await api.withReadRetry(async () => {
      if (n++ < 1) throw new api.GoogleApiError(503, "transient", "x", null, null);
      return 7;
    });
    assert.equal(v, 7);
    let m = 0;
    await assert.rejects(() =>
      api.withReadRetry(async () => {
        m++;
        throw new api.GoogleApiError(403, "permission", "no", null, null);
      })
    );
    assert.equal(m, 1);
  });

  console.log("\nProfile model");
  const view = profileView(LOC, { fetchedAt: "2026-12-03T00:00:00Z", googleUpdated: { pendingMask: "profile.description", diffMask: "title" } });
  await test("view: service-area business never exposes the street address", () => {
    assert.equal(view.businessType, "service_area");
    assert.equal(view.address, null);
    assert.deepEqual(view.pendingFields, ["description"]);
    assert.deepEqual(view.googleUpdatedFields, ["title"]);
    assert.equal(view.hours[0]!.open, "09:00");
  });
  await test("sync rows: website recommends updating Google; phones match across formats", () => {
    const rows = buildSyncRows(SP, view);
    const web = rows.find((r) => r.field === "website")!;
    assert.equal(web.match, false);
    assert.equal(web.recommendation.direction, "to_google");
    assert.deepEqual(web.directions, ["to_google"]);
    assert.equal(rows.find((r) => r.field === "phone")!.match, true);
    assert.equal(rows.find((r) => r.field === "description")!.recommendation.direction, "to_google");
    assert.equal(rows.find((r) => r.field === "description")!.pending, true);
    const areas = rows.find((r) => r.field === "serviceAreas")!;
    assert.equal(areas.match, false); // Venice isn't on Google
    const svc = rows.find((r) => r.field === "services")!;
    assert.equal(svc.match, false); // Drone Video missing
  });
  await test("stale approvals are detectable: digests change when Google's value changes", () => {
    const a = fieldDigests(LOC);
    const b = fieldDigests({ ...LOC, websiteUri: "https://changed.example.com" });
    assert.notEqual(a.website, b.website);
    assert.equal(a.title, b.title);
    assert.equal(digest({ x: 1 }), digest({ x: 1 }));
  });
  await test("change validation: description limits, category ids, area limits, hours", () => {
    assert.ok(validateChange({ field: "description", value: "x".repeat(751) }));
    assert.ok(validateChange({ field: "description", value: "Visit www.example.com" }));
    assert.equal(validateChange({ field: "description", value: "Great photos." }), null);
    assert.ok(validateChange({ field: "categories", primary: { id: "Photographer", name: "Photographer" }, additional: [] }));
    assert.equal(validateChange({ field: "categories", primary: { id: "categories/gcid:photographer", name: "Photographer" }, additional: [] }), null);
    assert.ok(validateChange({ field: "serviceAreas", places: Array.from({ length: 21 }, (_, i) => ({ placeId: `ChIJplace${i}xxxxx`, name: `C${i}` })) }));
    assert.ok(validateChange({ field: "hours", hours: [{ day: "MONDAY", open: "17:00", close: "09:00" }] }));
    assert.ok(validateChange({ field: "phone", value: "555" }));
  });
  await test("service areas keep business type + region; services merge without duplicates", () => {
    const { body, mask } = buildPatch(LOC, [
      { field: "serviceAreas", places: [{ placeId: "ChIJsarasota0001", name: "Sarasota, FL" }] },
      { field: "services", add: [{ name: "Real Estate Photography", description: "" }, { name: "Drone Video", description: "Aerial" }] },
    ]);
    assert.deepEqual(mask, ["serviceArea", "serviceItems"]);
    assert.equal(body.serviceArea!.businessType, "CUSTOMER_LOCATION_ONLY");
    assert.equal(body.serviceArea!.regionCode, "US");
    assert.equal(body.serviceItems!.length, 2);
    assert.equal(body.serviceItems![1]!.freeFormServiceItem!.category, "categories/gcid:photographer");
  });
  await test("hours round-trip; 24:00 close allowed", () => {
    const p = periodsFromHours([{ day: "FRIDAY", open: "08:30", close: "24:00" }]);
    assert.ok(p.ok);
    assert.equal(hoursFromPeriods(p.ok ? p.periods : [])[0]!.close, "24:00");
  });
  await test("mask parsing maps Google field paths", () => {
    assert.deepEqual(maskToFields("phoneNumbers.primaryPhone,regularHours,categories.primaryCategory"), ["phone", "hours", "categories"]);
  });
  await test("normalizers", () => {
    assert.equal(normPhone("+1 (941) 555-0100"), "9415550100");
    assert.equal(normUrl("https://www.Example.com/"), normUrl("example.com"));
    assert.equal(safeGoogleUrl("https://evil.example.com/x"), null);
    assert.ok(safeGoogleUrl("https://maps.google.com/?cid=1"));
  });
  await test("verification states map honestly (unknown stays unknown)", () => {
    assert.equal(verificationView({ verify: { hasPendingVerification: true } }, undefined).state, "pending");
    assert.equal(verificationView({ complyWithGuidelines: {} }, undefined).state, "suspended");
    assert.equal(verificationView(null, { hasVoiceOfMerchant: undefined }).state, "unknown");
    assert.equal(verificationView({ hasVoiceOfMerchant: true }, undefined).state, "verified");
  });
  await test("checklist: only real data marks items complete; missing media stays manual", () => {
    const items = evaluateChecklist({ profile: view, sp: SP, media: null, manual: { logo: true } });
    const by = Object.fromEntries(items.map((i) => [i.key, i]));
    assert.equal(by.name!.status, "complete");
    assert.equal(by.website!.status, "differs");
    assert.equal(by.description!.status, "missing");
    assert.equal(by.logo!.automatic, false);
    assert.equal(by.logo!.status, "complete"); // owner's tick kept
    assert.equal(by.photos!.status, "unknown");
    assert.equal(by.verified!.status, "complete");
    const none = evaluateChecklist({ profile: null, sp: SP, media: null, manual: {} });
    assert.ok(none.every((i) => !i.automatic && i.status === "unknown"));
  });
  await test("recommendations come from real data only", () => {
    const recs = gbpRecommendations({ profile: view, sync: buildSyncRows(SP, view), unansweredReviews: 2, photoSuggestion: { projectTitle: "Bay House", place: "Sarasota, FL", count: 4 }, businessPhotoCount: null });
    const ids = recs.map((r) => r.id);
    assert.ok(ids.includes("gbp-website"));
    assert.ok(ids.includes("gbp-description"));
    assert.ok(ids.includes("gbp-reviews"));
    assert.ok(ids.includes("gbp-photo-suggestion"));
    assert.ok(!ids.includes("gbp-photos")); // unknown photo count → no claim
  });
  await test("reviews: anonymous reviewers and unsafe photo URLs are handled", () => {
    const r = reviewView({ reviewId: "r1", reviewer: { displayName: "Jane Doe", isAnonymous: true, profilePhotoUrl: "https://lh3.googleusercontent.com/a" }, starRating: "FOUR", comment: "Nice" })!;
    assert.equal(r.reviewer, "A Google user");
    assert.equal(r.reviewerPhoto, null);
    assert.equal(r.stars, 4);
    assert.equal(reviewView({ reviewId: "../x" }), null);
  });

  console.log("\nTemplates (deterministic, no AI)");
  await test("reply templates never invent project details", () => {
    const t = replyTemplate("negative", { firstName: "Jamie", businessName: "Coastal Light Media" });
    assert.ok(t.includes("Jamie"));
    assert.ok(!/\d/.test(t));
    assert.equal(reviewerFirstName("A Google User", false), "");
    assert.equal(suggestScenario(5, ""), "short_positive");
    assert.equal(suggestScenario(1, "bad"), "negative");
    assert.ok(replyWarnings("Thanks for your payment of $500 at 12 Oak Street").length >= 2);
  });
  await test("project post uses only public portfolio facts", () => {
    const t = projectPostText({ businessName: "Coastal Light Media", projectTitle: "Bay House", projectDescription: "Twilight exteriors.", category: "Real estate photography", place: "Sarasota, FL" });
    assert.ok(t.includes("Bay House") && t.includes("Sarasota, FL") && t.length <= 1500);
  });

  console.log("\nPerformance");
  await test("series sums Search/Maps impressions; missing values count as zero; no fabricated days", () => {
    const ts: api.GTimeSeries = {
      multiDailyMetricTimeSeries: [
        {
          dailyMetricTimeSeries: [
            { dailyMetric: "BUSINESS_IMPRESSIONS_MOBILE_MAPS", timeSeries: { datedValues: [{ date: { year: 2026, month: 11, day: 1 }, value: "5" }, { date: { year: 2026, month: 11, day: 2 } }] } },
            { dailyMetric: "BUSINESS_IMPRESSIONS_DESKTOP_SEARCH", timeSeries: { datedValues: [{ date: { year: 2026, month: 11, day: 1 }, value: "3" }] } },
            { dailyMetric: "WEBSITE_CLICKS", timeSeries: { datedValues: [{ date: { year: 2026, month: 11, day: 2 }, value: "2" }, { date: { year: 2026, month: 12, day: 9 }, value: "99" }] } },
          ],
        },
      ],
    };
    const { series, desktop, mobile } = seriesFromGoogle(ts, "2026-11-01", "2026-11-02");
    assert.equal(series.length, 2);
    const t = totalsOf(series);
    assert.equal(t.impressions, 8);
    assert.equal(t.mapsImpressions, 5);
    assert.equal(t.websiteClicks, 2); // out-of-range day ignored
    assert.equal(desktop, 3);
    assert.equal(mobile, 5);
  });
  await test("date ranges stay inside Google's history and never end in the future", () => {
    const r = resolvePerfRange({ preset: "custom", start: "2020-01-01", end: "2099-01-01" }, "2026-11-30");
    assert.ok(!("error" in r));
    if (!("error" in r)) {
      assert.equal(r.end, "2026-11-30");
      assert.ok(r.start >= "2025-05-30");
    }
    const p = resolvePerfRange({ preset: "28d" }, "2026-11-30");
    assert.ok(!("error" in p) && p.previous !== null);
    assert.ok("error" in resolvePerfRange({ preset: "custom", start: "2026-11-10", end: "2026-11-01" }, "2026-11-30"));
  });

  console.log("\nWebsite testimonials (policy-compliant fallback)");
  await test("Google reviews link accepts Google URLs only and defaults off", () => {
    assert.deepEqual(normalizeGoogleReviewsLink({ enabled: true, url: "https://evil.example.com/reviews" }), { enabled: false, url: "" });
    assert.equal(normalizeGoogleReviewsLink({ enabled: true, url: "https://maps.app.goo.gl/AbC123" }).enabled, true);
    assert.equal(mergeWebsiteSettings(null).testimonials.googleReviews.enabled, false);
    const merged = mergeWebsiteSettings({ testimonials: { enabled: true, items: [], googleReviews: { enabled: true, url: "https://maps.app.goo.gl/AbC123" } } } as never);
    assert.equal(merged.testimonials.googleReviews.url, "https://maps.app.goo.gl/AbC123");
  });

  console.log("\nRedesign fixes");
  await test("business name: the platform brand is never suggested as the customer's Google name", () => {
    assert.equal(customerBusinessName({ settingsName: "ShootPortal", portalName: "ShootPortal", tenantName: "Swift Aerial Media" }), "Swift Aerial Media");
    assert.equal(customerBusinessName({ settingsName: "Coastal Light Media", tenantName: "Coastal Light LLC" }), "Coastal Light Media");
    assert.equal(customerBusinessName({ settingsName: "", portalName: "Shoot Portal", tenantName: "" }), "");
  });
  await test("Pages status: new pages are 'awaiting', real problems need attention, unchecked isn't 'not indexed'", () => {
    assert.equal(simpleGoogleStatus("indexed"), "indexed");
    assert.equal(simpleGoogleStatus("discovered_not_indexed"), "awaiting");
    assert.equal(simpleGoogleStatus("unknown_to_google"), "awaiting");
    assert.equal(simpleGoogleStatus("noindex"), "attention");
    assert.equal(simpleGoogleStatus("fetch_error"), "attention");
    assert.equal(simpleGoogleStatus("not_inspected"), "not_checked");
    assert.equal(simpleGoogleStatus("unavailable"), "unavailable");
  });

  console.log("\nRequest guard");
  await test("cross-site mutating requests are refused", () => {
    const req = (origin: string | null) => new Request("https://acme.shootportal.app/api/seo/gbp", { method: "POST", headers: { host: "acme.shootportal.app", ...(origin ? { origin } : {}) } });
    assert.equal(sameOrigin(req("https://acme.shootportal.app")), true);
    assert.equal(sameOrigin(req("https://evil.example.com")), false);
    assert.equal(sameOrigin(req(null)), true);
  });

  console.log(`\n${passed} checks passed (all Google responses mocked — live Google behavior is NOT verified here).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
