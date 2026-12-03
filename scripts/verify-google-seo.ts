/**
 * SEO & Visibility — offline checks (no database, no real Google calls, no AI).
 * Google responses are MOCKED via injected fetch transports; nothing here proves live behavior.
 * Run: npm run test:google-seo
 */
import assert from "node:assert/strict";
import QRCode from "qrcode";

process.env.PLATFORM_SESSION_SECRET ||= "test-secret-for-verify-google-seo-only";
process.env.GOOGLE_SEARCH_CONSOLE_CLIENT_ID = "test-client-id";
process.env.GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET = "test-client-secret";
process.env.PLATFORM_ROOT_DOMAIN = "shootportal.app";

import {
  extractMetaToken,
  isUrlInWebsite,
  matchProperties,
  normalizeOrigin,
  scopeFilterGroups,
  searchConsoleUiUrl,
  verificationTarget,
} from "../src/lib/google-seo/property";
import { change, combine, bucketSeries, fromGoogle } from "../src/lib/google-seo/metrics";
import { addMonths, resolveRange, earliestAvailable, isIsoDay } from "../src/lib/google-seo/dates";
import { classifyInspection, nextInspectionDays } from "../src/lib/google-seo/inspection-status";
import { csvCell, toCsv } from "../src/lib/google-seo/csv";
import { validateSitemapXml } from "../src/lib/google-seo/sitemap-check";
import { homepageHasToken } from "../src/lib/google-seo/verification-tokens";
import {
  decodeIdTokenClaims,
  decryptSeoToken,
  encryptSeoToken,
  exchangeSeoAuthCode,
  newPkce,
  openOAuthState,
  redactSecrets,
  refreshSeoAccessToken,
  sealOAuthState,
  searchConsoleAuthUrl,
  type FetchLike,
} from "../src/lib/google-seo/oauth";
import { classifyStatus, GoogleApiError, inspectUrl, listSites, searchAnalyticsQuery, getVerificationToken } from "../src/lib/google-seo/google-api";
import { buildQueryBody } from "../src/lib/google-seo/reports";
import { buildRecommendations, buildSetupChecklist, visibleRecommendations, type AdviceInput } from "../src/lib/google-seo/advice";
import { SEARCH_CONSOLE_SCOPES } from "../src/lib/google-seo/config";
import { validateProfileUrl, validateReviewUrl } from "../src/lib/google-business-profile/links";
import {
  descriptionWarnings,
  detectCapabilities,
  generateDescription,
  GBP_DESCRIPTION_MAX,
  suggestCategories,
  suggestGoogleAreas,
  type AreaCandidate,
} from "../src/lib/google-business-profile/recommendations";
import { sanitizeWizard } from "../src/lib/google-business-profile/wizard";
import { indexNowView, requestAllView, requestedView } from "../src/lib/google-seo/indexing-requests";
import type { InspectionRow } from "../src/lib/google-seo/inspection";
import type { DiscoveryStatus } from "../src/lib/website/discovery/store";
import type { GscView, PageView, ReportsPayload } from "../src/lib/google-seo/types";

let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
function check(name: string, fn: () => void | Promise<void>) {
  tests.push([name, fn]);
}

function mockFetch(handler: (url: string, init?: RequestInit) => { status: number; body?: unknown; headers?: Record<string, string> }): FetchLike {
  return async (url, init) => {
    const r = handler(url, init);
    return new Response(r.body === undefined ? "" : JSON.stringify(r.body), { status: r.status, headers: { "content-type": "application/json", ...(r.headers ?? {}) } });
  };
}

// ── Property matching & tenant scope ───────────────────────────────────────
check("normalizeOrigin: https only, no IPs/localhost/ports", () => {
  assert.equal(normalizeOrigin("https://WWW.Example.com/path"), "https://www.example.com");
  assert.equal(normalizeOrigin("http://example.com"), null);
  assert.equal(normalizeOrigin("https://127.0.0.1"), null);
  assert.equal(normalizeOrigin("https://localhost"), null);
  assert.equal(normalizeOrigin("https://example.com:8443"), null);
});

check("matchProperties: exact URL-prefix preferred; www/non-www/http/path variants excluded", () => {
  const sites = [
    { siteUrl: "https://example.com/", permissionLevel: "siteOwner" },
    { siteUrl: "http://www.example.com/", permissionLevel: "siteOwner" },
    { siteUrl: "https://www.example.com/blog/", permissionLevel: "siteOwner" },
    { siteUrl: "sc-domain:example.com", permissionLevel: "siteOwner" },
    { siteUrl: "https://www.example.com/", permissionLevel: "siteFullUser" },
    { siteUrl: "https://other.com/", permissionLevel: "siteOwner" },
  ];
  const m = matchProperties(sites, "https://www.example.com", "shootportal.app");
  assert.deepEqual(m.map((c) => c.siteUrl), ["https://www.example.com/", "sc-domain:example.com"]);
  assert.equal(m[0]!.type, "url_prefix");
  assert.equal(m[1]!.type, "domain");
});

check("matchProperties: platform-wide Domain property is never offered to a tenant", () => {
  const m = matchProperties([{ siteUrl: "sc-domain:shootportal.app", permissionLevel: "siteOwner" }, { siteUrl: "https://acme.shootportal.app/", permissionLevel: "siteOwner" }], "https://acme.shootportal.app", "shootportal.app");
  assert.deepEqual(m.map((c) => c.siteUrl), ["https://acme.shootportal.app/"]);
});

check("matchProperties: unverified users are not readable", () => {
  const m = matchProperties([{ siteUrl: "https://example.com/", permissionLevel: "siteUnverifiedUser" }], "https://example.com", "shootportal.app");
  assert.equal(m[0]!.readable, false);
  assert.equal(m[0]!.writable, false);
});

check("scopeFilterGroups: Domain properties are filtered to the exact origin; URL-prefix untouched", () => {
  assert.deepEqual(scopeFilterGroups({ siteUrl: "https://www.example.com/", type: "url_prefix" }, "https://www.example.com"), []);
  const g = scopeFilterGroups({ siteUrl: "sc-domain:example.com", type: "domain" }, "https://www.example.com") as { filters: { expression: string; operator: string }[] }[];
  assert.equal(g[0]!.filters[0]!.operator, "includingRegex");
  const re = new RegExp(g[0]!.filters[0]!.expression);
  assert.ok(re.test("https://www.example.com/"));
  assert.ok(re.test("https://www.example.com/service-areas/tampa-fl"));
  assert.ok(!re.test("https://blog.example.com/"));
  assert.ok(!re.test("https://www.example.com.evil.net/"));
  assert.ok(!re.test("https://wwwxexample.com/"));
});

check("buildQueryBody: domain properties always carry the scope filter, page filters add to it", () => {
  const b = buildQueryBody("page_queries:x" as never, { start: "2026-01-01", end: "2026-01-28", days: 28, label: "" }, { siteUrl: "sc-domain:example.com", type: "domain", origin: "https://example.com" }, "https://example.com/faq") as {
    dimensionFilterGroups: { filters: { dimension: string; operator: string }[] }[];
    type: string;
    dataState: string;
  };
  assert.equal(b.type, "web");
  assert.equal(b.dataState, "final");
  assert.equal(b.dimensionFilterGroups.length, 2);
  assert.equal(b.dimensionFilterGroups[1]!.filters[0]!.operator, "equals");
});

check("verificationTarget: own custom domain + own subdomain ok; shared/other hosts refused", () => {
  const ok1 = verificationTarget({ origin: "https://www.acmephoto.com", businessSlug: "acme", platformRoot: "shootportal.app" });
  assert.ok(ok1.ok && ok1.kind === "custom_domain" && ok1.identifier === "https://www.acmephoto.com/");
  const ok2 = verificationTarget({ origin: "https://acme.shootportal.app", businessSlug: "acme", platformRoot: "shootportal.app" });
  assert.ok(ok2.ok && ok2.kind === "platform_subdomain");
  assert.deepEqual(verificationTarget({ origin: "https://www.shootportal.app", businessSlug: "acme", platformRoot: "shootportal.app" }), { ok: false, reason: "shared_platform_host" });
  assert.deepEqual(verificationTarget({ origin: "https://shootportal.app", businessSlug: "acme", platformRoot: "shootportal.app" }), { ok: false, reason: "shared_platform_host" });
  assert.deepEqual(verificationTarget({ origin: "https://other.shootportal.app", businessSlug: "acme", platformRoot: "shootportal.app" }), { ok: false, reason: "not_this_business" });
  assert.deepEqual(verificationTarget({ origin: "https://x.acme.shootportal.app", businessSlug: "acme", platformRoot: "shootportal.app" }), { ok: false, reason: "not_this_business" });
  assert.deepEqual(verificationTarget({ origin: "http://acmephoto.com", businessSlug: "acme", platformRoot: "shootportal.app" }), { ok: false, reason: "invalid_origin" });
});

check("isUrlInWebsite: only same-origin https URLs (arbitrary/external URLs refused)", () => {
  assert.ok(isUrlInWebsite("https://www.example.com/faq", "https://www.example.com"));
  assert.ok(!isUrlInWebsite("https://evil.com/faq", "https://www.example.com"));
  assert.ok(!isUrlInWebsite("http://www.example.com/faq", "https://www.example.com"));
  assert.ok(!isUrlInWebsite("https://user:pw@www.example.com/", "https://www.example.com"));
});

check("extractMetaToken: accepts full tag or bare value; rejects injection", () => {
  assert.equal(extractMetaToken('<meta name="google-site-verification" content="abcDEF123_-xyz456" />'), "abcDEF123_-xyz456");
  assert.equal(extractMetaToken("abcDEF123_-xyz456"), "abcDEF123_-xyz456");
  assert.equal(extractMetaToken('"><script>alert(1)</script>'), null);
  assert.equal(extractMetaToken('<meta content="a b c d e f g h i j k" />'), null);
  assert.equal(extractMetaToken("short"), null);
});

check("homepageHasToken finds the rendered tag", () => {
  assert.ok(homepageHasToken('<head><meta name="google-site-verification" content="abcDEF123_-xyz456"/></head>', "abcDEF123_-xyz456"));
  assert.ok(!homepageHasToken('<meta name="description" content="abcDEF123_-xyz456"/>', "abcDEF123_-xyz456"));
});

check("searchConsoleUiUrl: Google's inspection link when known, else the property (never a hand-built inspect URL)", () => {
  const google = "https://search.google.com/search-console/inspect?resource_id=sc-domain:example.com&id=AbC123xyz&utm_medium=link";
  assert.equal(searchConsoleUiUrl("sc-domain:example.com", "https://example.com/a", google), google);
  const u = new URL(searchConsoleUiUrl("sc-domain:example.com", "https://example.com/a?b=1"));
  assert.equal(u.pathname, "/search-console");
  assert.equal(u.searchParams.get("resource_id"), "sc-domain:example.com");
  assert.equal(u.searchParams.get("id"), null);
});

// ── OAuth ──────────────────────────────────────────────────────────────────
check("OAuth state: sealed round trip, tamper and expiry rejected", () => {
  const { state, nonce } = sealOAuthState({ businessId: "b1", userId: "u1", returnOrigin: "https://acme.shootportal.app", verifier: "v".repeat(60) });
  const open = openOAuthState(state);
  assert.ok(open && open.businessId === "b1" && open.nonce === nonce && open.verifier.length === 60);
  assert.ok(!state.includes("b1"), "state must not expose its contents");
  const parts = state.split(".");
  parts[3] = parts[3]!.slice(0, -2) + (parts[3]!.endsWith("A") ? "BB" : "AA");
  assert.equal(openOAuthState(parts.join(".")), null);
  const expired = sealOAuthState({ businessId: "b1", userId: "u1", returnOrigin: "x", verifier: "v", exp: Date.now() - 1 });
  assert.equal(openOAuthState(expired.state), null);
  assert.equal(openOAuthState(""), null);
});

check("PKCE challenge is S256 of verifier; auth URL has minimal scopes + offline + PKCE", () => {
  const { verifier, challenge } = newPkce();
  assert.ok(verifier.length >= 43 && challenge.length === 43);
  const u = new URL(searchConsoleAuthUrl({ state: "s", challenge }));
  assert.equal(u.searchParams.get("code_challenge_method"), "S256");
  assert.equal(u.searchParams.get("access_type"), "offline");
  assert.equal(u.searchParams.get("include_granted_scopes"), "false");
  const scopes = u.searchParams.get("scope")!.split(" ");
  assert.deepEqual(scopes, [...SEARCH_CONSOLE_SCOPES]);
  assert.ok(!scopes.some((s) => /calendar|drive|gmail|business\.manage/.test(s)));
  assert.equal(u.searchParams.get("redirect_uri"), "https://shootportal.app/api/integrations/google-search-console/callback");
});

check("token encryption round trip; ciphertext never contains plaintext", () => {
  const c = encryptSeoToken("ya29.secret-token");
  assert.ok(!c.includes("ya29"));
  assert.equal(decryptSeoToken(c), "ya29.secret-token");
});

check("redactSecrets strips tokens/secrets from messages", () => {
  const out = redactSecrets("failed Bearer ya29.abc refresh_token=1//xyz client_secret=shh");
  assert.ok(!/ya29\.abc|1\/\/xyz|shh/.test(out), out);
});

check("id_token claims decode (sub/email)", () => {
  const payload = Buffer.from(JSON.stringify({ sub: "123", email: "owner@example.com", email_verified: true })).toString("base64url");
  assert.deepEqual(decodeIdTokenClaims(`x.${payload}.y`), { sub: "123", email: "owner@example.com" });
  assert.deepEqual(decodeIdTokenClaims(undefined), { sub: null, email: null });
});

check("code exchange sends PKCE verifier; refresh without refresh_token keeps null (caller keeps stored)", async () => {
  let sentBody = "";
  const t = mockFetch((_u, init) => {
    sentBody = String(init?.body ?? "");
    return { status: 200, body: { access_token: "ya29.a", expires_in: 3600, scope: SEARCH_CONSOLE_SCOPES.join(" ") } };
  });
  const r = await exchangeSeoAuthCode("code123", "verifierXYZ", t);
  assert.ok(sentBody.includes("code_verifier=verifierXYZ"));
  assert.equal(r.refreshToken, null);
  assert.ok(r.scopes.includes("https://www.googleapis.com/auth/webmasters"));
  const rr = await refreshSeoAccessToken("1//r", mockFetch(() => ({ status: 200, body: { access_token: "ya29.b", expires_in: 3600 } })));
  assert.equal(rr.refreshToken, null);
});

check("revoked grant surfaces invalid_grant code (→ needs reconnect, no retries)", async () => {
  await assert.rejects(refreshSeoAccessToken("1//r", mockFetch(() => ({ status: 400, body: { error: "invalid_grant" } }))), (e: Error & { code?: string }) => e.code === "invalid_grant");
});

// ── Google API client (mocked) ───────────────────────────────────────────────
check("error classification: 401 auth, 429/403-rate quota, 403 permission, 5xx transient", () => {
  assert.equal(classifyStatus(401, null), "auth");
  assert.equal(classifyStatus(429, null), "quota");
  assert.equal(classifyStatus(403, "rateLimitExceeded"), "quota");
  assert.equal(classifyStatus(403, "forbidden"), "permission");
  assert.equal(classifyStatus(403, "insufficientPermissions"), "auth");
  assert.equal(classifyStatus(503, null), "transient");
  assert.equal(classifyStatus(400, null), "invalid");
});

check("API wrappers: sites list, analytics rows, inspection, Retry-After", async () => {
  const t = mockFetch((u) => {
    if (u.endsWith("/sites")) return { status: 200, body: { siteEntry: [{ siteUrl: "https://a.com/", permissionLevel: "siteOwner" }, { bad: true }] } };
    if (u.includes("searchAnalytics")) return { status: 200, body: { rows: [{ keys: ["q"], clicks: 1, impressions: 10, ctr: 0.1, position: 3 }] } };
    if (u.includes("urlInspection")) return { status: 200, body: { inspectionResult: { indexStatusResult: { verdict: "PASS", coverageState: "Submitted and indexed" } } } };
    if (u.includes("/token")) return { status: 429, body: { error: { message: "slow down" } }, headers: { "retry-after": "120" } };
    return { status: 404, body: {} };
  });
  assert.deepEqual(await listSites({ token: "t", transport: t }), [{ siteUrl: "https://a.com/", permissionLevel: "siteOwner" }]);
  assert.equal((await searchAnalyticsQuery({ token: "t", transport: t }, "https://a.com/", {})).length, 1);
  assert.equal((await inspectUrl({ token: "t", transport: t }, "https://a.com/", "https://a.com/")).indexStatusResult?.verdict, "PASS");
  await assert.rejects(getVerificationToken({ token: "t", transport: t }, "https://a.com/"), (e: GoogleApiError) => e.kind === "quota" && e.retryAfterSec === 120);
});

// ── Metrics math ────────────────────────────────────────────────────────────
check("combine: CTR = clicks/impressions; position impression-weighted; zero → null", () => {
  const m = combine([
    { clicks: 10, impressions: 100, ctr: 0.1, position: 2 },
    { clicks: 0, impressions: 900, ctr: 0, position: 12 },
  ]);
  assert.equal(m.ctr, 10 / 1000);
  assert.equal(m.position, (2 * 100 + 12 * 900) / 1000);
  assert.deepEqual(combine([]), { clicks: 0, impressions: 0, ctr: null, position: null });
  assert.equal(fromGoogle({ clicks: 0, impressions: 0, ctr: 0, position: 0 }).position, null);
});

check("change: zero baseline has no % (no Infinity); small samples are flat; position lower = better", () => {
  const zero = change("clicks", { clicks: 5, impressions: 50, ctr: 0.1, position: 4 }, { clicks: 0, impressions: 10, ctr: 0, position: 9 });
  assert.equal(zero.pct, null);
  assert.equal(change("clicks", { clicks: 2, impressions: 10, ctr: 0.2, position: 4 }, { clicks: 1, impressions: 10, ctr: 0.1, position: 4 }).direction, "flat");
  const pos = change("position", { clicks: 50, impressions: 500, ctr: 0.1, position: 3 }, { clicks: 50, impressions: 500, ctr: 0.1, position: 6 });
  assert.equal(pos.direction, "better");
  assert.equal(change("clicks", null, null).direction, "none");
});

check("bucketSeries: weekly buckets for long ranges, totals preserved, missing days are zero impressions", () => {
  const pts = [{ date: "2026-01-01", clicks: 1, impressions: 10, ctr: 0.1, position: 5 }];
  const daily = bucketSeries(pts, { start: "2026-01-01", end: "2026-01-07" });
  assert.equal(daily.length, 7);
  assert.equal(daily[1]!.impressions, 0);
  assert.equal(daily[1]!.position, null);
  const weekly = bucketSeries(pts, { start: "2026-01-01", end: "2026-06-30" });
  assert.ok(weekly.length < 30);
  assert.equal(weekly.reduce((s, p) => s + p.clicks, 0), 1);
});

// ── Dates ───────────────────────────────────────────────────────────────────
check("ranges end at Google's latest day; previous period equal length; 16-month floor", () => {
  const r = resolveRange({ preset: "28d" }, "2026-11-29");
  assert.ok(!("error" in r));
  if ("error" in r) return;
  assert.equal(r.current.end, "2026-11-29");
  assert.equal(r.current.days, 28);
  assert.equal(r.previous!.end, "2026-11-01");
  assert.equal(r.previous!.days, 28);
  const r12 = resolveRange({ preset: "12m" }, "2026-11-29");
  if ("error" in r12) throw new Error("12m failed");
  assert.equal(r12.current.start, "2025-11-30");
  assert.equal(r12.previous, null, "a 12-month previous period exceeds 16 months of history");
  const custom = resolveRange({ preset: "custom", start: "2026-11-20", end: "2026-12-31" }, "2026-11-29");
  if ("error" in custom) throw new Error("custom failed");
  assert.equal(custom.current.end, "2026-11-29", "never shows unavailable future days");
  assert.ok("error" in resolveRange({ preset: "custom", start: "2026-11-20", end: "2026-11-01" }, "2026-11-29"));
  assert.equal(addMonths("2026-03-31", -1), "2026-02-28");
  assert.equal(earliestAvailable("2026-11-29"), "2025-07-30");
  assert.ok(!isIsoDay("2026-02-30"));
});

// ── URL inspection mapping ──────────────────────────────────────────────────
check("inspection: distinct Google states stay distinct", () => {
  assert.equal(classifyInspection({ verdict: "PASS", coverage_state: "Submitted and indexed" }).key, "indexed");
  assert.equal(classifyInspection({ verdict: "NEUTRAL", coverage_state: "Discovered - currently not indexed" }).key, "discovered_not_indexed");
  assert.equal(classifyInspection({ verdict: "NEUTRAL", coverage_state: "Crawled - currently not indexed" }).key, "crawled_not_indexed");
  assert.equal(classifyInspection({ verdict: "NEUTRAL", coverage_state: "URL is unknown to Google" }).key, "unknown_to_google");
  assert.equal(classifyInspection({ verdict: "FAIL", robots_txt_state: "DISALLOWED" }).key, "blocked_robots");
  assert.equal(classifyInspection({ verdict: "FAIL", indexing_state: "BLOCKED_BY_META_TAG" }).key, "noindex");
  assert.equal(classifyInspection({ verdict: "FAIL", page_fetch_state: "NOT_FOUND" }).key, "fetch_error");
  assert.equal(classifyInspection({ verdict: "NEUTRAL", coverage_state: "Alternate page with proper canonical tag", google_canonical: "https://a.com/x", user_canonical: "https://a.com/y" }).key, "alternate_canonical");
  assert.equal(classifyInspection({}).key, "unavailable");
  assert.ok(nextInspectionDays("indexed") > nextInspectionDays("noindex"));
});

// ── CSV ─────────────────────────────────────────────────────────────────────
check("CSV: formula injection neutralized, quotes escaped, numbers kept", () => {
  assert.equal(csvCell("=HYPERLINK(\"x\")"), `"'=HYPERLINK(""x"")"`);
  assert.equal(csvCell("+1"), `"'+1"`);
  assert.equal(csvCell("@cmd"), `"'@cmd"`);
  assert.equal(csvCell("-2+3"), `"'-2+3"`);
  assert.equal(csvCell(-5), `"-5"`);
  assert.equal(csvCell("drone photos"), `"drone photos"`);
  const csv = toCsv(["a"], [["=1"]], ["note"]);
  assert.ok(csv.startsWith("﻿"));
});

// ── Sitemap validation ──────────────────────────────────────────────────────
check("sitemap validation: wrong host, private paths, empty, valid", () => {
  const good = `<?xml version="1.0"?><urlset><url><loc>https://a.com/</loc></url><url><loc>https://a.com/faq</loc></url></urlset>`;
  assert.deepEqual(validateSitemapXml(good, "https://a.com"), { ok: true, urlCount: 2 });
  assert.equal((validateSitemapXml(good.replace("https://a.com/faq", "https://b.com/faq"), "https://a.com") as { problem: string }).problem, "wrong_host");
  assert.equal((validateSitemapXml(good.replace("/faq", "/admin/x"), "https://a.com") as { problem: string }).problem, "private_paths");
  assert.equal((validateSitemapXml("<urlset></urlset>", "https://a.com") as { problem: string }).problem, "empty");
  assert.equal((validateSitemapXml("<html></html>", "https://a.com") as { problem: string }).problem, "not_xml");
});

// ── Business Profile ────────────────────────────────────────────────────────
check("profile/review link validation: only Google hosts, https, no lookalikes", () => {
  assert.ok(validateProfileUrl("https://maps.app.goo.gl/abc123").ok);
  assert.ok(validateProfileUrl("https://www.google.com/maps/place/Acme+Media/@27,-82,15z").ok);
  assert.ok(validateProfileUrl("maps.app.goo.gl/abc123").ok, "scheme is added");
  assert.ok(!validateProfileUrl("https://maps.app.goo.gl.evil.com/abc").ok);
  assert.ok(!validateProfileUrl("javascript:alert(1)").ok);
  assert.ok(!validateProfileUrl("https://www.google.com/").ok);
  assert.ok(!validateProfileUrl("https://bit.ly/x").ok);
  assert.ok(validateReviewUrl("https://g.page/r/CabcDEF123/review").ok);
  assert.ok(validateReviewUrl("https://search.google.com/local/writereview?placeid=ChIJabc").ok);
  assert.ok(!validateReviewUrl("https://g.page/r/abc").ok);
  assert.ok(!validateReviewUrl("https://example.com/review").ok);
  assert.ok(!validateReviewUrl("http://g.page/r/abc/review").ok);
});

const svc = (name: string, description = "") => ({ name, description, includes: [] });

check("categories: drone-only, real estate photo, video-only, multi-service", () => {
  const drone = suggestCategories(detectCapabilities([svc("Aerial Drone Package", "FAA Part 107 drone flights")]));
  assert.equal(drone.primary?.name, "Aerial photographer");
  assert.equal(drone.secondary.length, 0);
  const re = suggestCategories(detectCapabilities([svc("HDR Listing Photos", "Real estate photography"), svc("Drone Aerials"), svc("Listing Video")]));
  assert.equal(re.primary?.name, "Photographer");
  assert.deepEqual(re.secondary.map((c) => c.name), ["Aerial photographer", "Video production service"]);
  const vid = suggestCategories(detectCapabilities([svc("Brand film", "Cinematic video for businesses")]));
  assert.equal(vid.primary?.name, "Video production service");
  assert.ok(vid.secondary.length <= 4);
  assert.equal(suggestCategories(new Set()).primary, null);
});

check("description: ≤750 chars, no links/claims, service-aware, uses real cities", () => {
  const caps = detectCapabilities([svc("Real estate photography"), svc("Drone photography"), svc("Listing video")]);
  const d = generateDescription({ businessName: "Farrier Media & Marketing", caps, cities: [{ city: "Sarasota", stateAbbr: "FL", stateName: "Florida" }, { city: "Bradenton", stateAbbr: "FL", stateName: "Florida" }], region: "" });
  assert.ok(d.length <= GBP_DESCRIPTION_MAX && d.length > 100, d);
  assert.ok(d.includes("Farrier Media & Marketing") && d.includes("Sarasota") && d.includes("drone photography"));
  assert.ok(!/https?:|www\.|award|#1|best|certified|years/i.test(d), d);
  assert.deepEqual(descriptionWarnings(d), []);
  const droneOnly = generateDescription({ businessName: "Sky Co", caps: detectCapabilities([svc("Drone aerials")]), cities: [], region: "Tampa, FL" });
  assert.ok(droneOnly.includes("drone photography") && !droneOnly.includes("real estate photography"), droneOnly);
  const blurb = generateDescription({ businessName: "X", caps, cities: [], region: "", ownBlurb: "Visit www.x.com for 20% off!" });
  assert.ok(!blurb.includes("www.x.com"));
  const empty = generateDescription({ businessName: "", caps: new Set(), cities: [], region: "" });
  assert.ok(empty.length > 20 && empty.length <= 750);
  assert.ok(descriptionWarnings("x".repeat(800)).length > 0);
  assert.ok(descriptionWarnings("See https://x.com").some((w) => /links/.test(w)));
});

check("service areas: max 20, local projects first, then distance", () => {
  const cities: AreaCandidate[] = Array.from({ length: 30 }, (_, i) => ({ slug: `c${i}`, city: `City ${i}`, stateAbbr: "FL", lat: 27 + i * 0.1, lng: -82, localProjects: i === 25 ? 5 : 0, createdAt: `2026-01-${String((i % 28) + 1).padStart(2, "0")}` }));
  const s = suggestGoogleAreas(cities, { lat: 27, lng: -82 });
  assert.equal(s.picked.length, 20);
  assert.equal(s.overflow, 10);
  assert.equal(s.picked[0]!.slug, "c25");
  assert.equal(s.picked[1]!.slug, "c0");
  assert.equal(suggestGoogleAreas([], null).picked.length, 0);
});

check("wizard sanitize: unknown keys/oversize dropped", () => {
  const w = sanitizeWizard({ step: 99, completed: ["eligibility", "bogus"], businessType: "online", primaryCategory: "x".repeat(500), checklist: { phone: true, hacked: true }, areaSlugs: ["ok-slug", "../bad"], description: 5 });
  assert.equal(w.step, 0);
  assert.deepEqual(w.completed, ["eligibility"]);
  assert.equal(w.businessType, null);
  assert.equal(w.primaryCategory.length, 80);
  assert.deepEqual(w.checklist, { phone: true });
  assert.deepEqual(w.areaSlugs, ["ok-slug"]);
  assert.equal(w.description, null);
});

check("QR code encodes exactly the saved review URL (local library, no redirect)", () => {
  const url = "https://g.page/r/CabcDEF123/review";
  const qr = QRCode.create(url, { errorCorrectionLevel: "M" }) as unknown as { segments: { data: Uint8Array | string }[] };
  const decoded = qr.segments.map((sg) => (typeof sg.data === "string" ? sg.data : Buffer.from(sg.data).toString("utf8"))).join("");
  assert.equal(decoded, url);
});

// ── Checklist + recommendations ─────────────────────────────────────────────
function gsc(partial: Partial<GscView> = {}): GscView {
  return {
    configured: true,
    status: "disconnected",
    statusReason: null,
    email: null,
    hasVerifyScope: false,
    property: null,
    siteOrigin: null,
    verification: { status: "none", error: null, verifiedAt: null, token: null },
    sitemap: { url: null, status: "none", error: null, submittedAt: null, info: null },
    sync: { lastSyncAt: null, latestDataDate: null, lastError: null, refreshAvailableAt: null, syncing: false },
    searchConsoleUrl: "https://search.google.com/search-console",
    sharedClient: false,
    ...partial,
  };
}
const inspection = (key: PageView["inspection"]["key"], tone: PageView["inspection"]["tone"] = "muted"): PageView["inspection"] => ({ key, label: key, tone, explanation: "x", inspectedAt: null, lastCrawlTime: null, googleCanonical: null, userCanonical: null, coverageState: null, nextDueAt: null });
const cityPage = (slug: string, local: number, ins = inspection("not_inspected")): PageView => ({
  url: `https://a.com/service-areas/${slug}`,
  path: `/service-areas/${slug}`,
  type: "city",
  name: slug,
  inSitemap: true,
  editHref: "/admin/sites/business#settings-website-service-areas",
  inspection: ins,
  city: { slug, city: slug, stateAbbr: "FL", localProjects: local, indexable: true, hasHero: false, hasLocalInfo: false, isNew: false },
});
function advice(partial: Partial<AdviceInput> = {}): AdviceInput {
  return {
    website: { origin: "https://a.com", published: true, customDomainConnected: true, verificationSupported: true, verificationBlockedReason: null },
    gsc: gsc(),
    gbp: { profileUrl: null, reviewUrl: null, checklist: {}, setupConfirmed: false },
    serviceAreasEnabled: true,
    cityCount: 2,
    publicProjects: 3,
    pages: [cityPage("sarasota", 8), cityPage("bradenton", 0)],
    reports: null,
    ...partial,
  };
}

check("setup checklist: factual, distinguishes system/saved/user; domain optional", () => {
  const items = buildSetupChecklist(advice());
  assert.equal(items.length, 12);
  assert.equal(items.find((i) => i.key === "gsc")!.done, false);
  assert.equal(items.find((i) => i.key === "domain")!.optional, true);
  assert.equal(items.find((i) => i.key === "gbp_linked")!.source, "saved");
  assert.equal(items.find((i) => i.key === "gbp_checklist")!.source, "user");
  assert.equal(items.find((i) => i.key === "local_projects")!.done, false);
  const connected = buildSetupChecklist(advice({ gsc: gsc({ status: "connected", verification: { status: "verified", error: null, verifiedAt: null, token: null }, sitemap: { url: "x", status: "submitted", error: null, submittedAt: null, info: null } }) }));
  assert.ok(connected.find((i) => i.key === "verified")!.done && connected.find((i) => i.key === "sitemap_submitted")!.done);
});

check("recommendations: real local facts; critical never dismissible; dismissal hides only optional", () => {
  const recs = buildRecommendations(advice({ gsc: gsc({ status: "needs_reconnect" }), pages: [cityPage("sarasota", 8), cityPage("bradenton", 0, inspection("noindex", "issue"))] }));
  const local = recs.find((r) => r.id.startsWith("local:empty"));
  assert.ok(local && local.title.includes("sarasota has 8"), local?.title);
  const crit = recs.filter((r) => r.severity === "critical");
  assert.ok(crit.some((r) => r.id === "gsc:reconnect") && crit.some((r) => r.id.startsWith("idx:noindex")));
  assert.ok(crit.every((r) => !r.dismissible));
  assert.equal(recs[0]!.severity, "critical");
  const dismissedAll = Object.fromEntries(recs.map((r) => [r.id, "2026-12-01"]));
  assert.ok(visibleRecommendations(recs, dismissedAll).every((r) => r.severity === "critical" || !r.dismissible));
  assert.equal(new Set(recs.map((r) => r.id)).size, recs.length, "deduplicated");
});

check("performance recommendations need real volume (no reaction to tiny samples)", () => {
  const range = { current: { start: "2026-11-01", end: "2026-11-28", days: 28, label: "" }, previous: { start: "2026-10-04", end: "2026-10-31", days: 28, label: "" }, preset: "28d" as const };
  const mk = (impressions: number, clicks: number, prevImpr: number): ReportsPayload => ({
    range,
    latestDataDate: "2026-11-28",
    earliestDate: "2025-07-29",
    propertyUrl: "https://a.com/",
    siteOrigin: "https://a.com",
    scopedByFilter: false,
    summary: { state: "ok", current: null, previous: null, fetchedAt: null },
    chart: { state: "ok", points: [], bucket: "day" },
    queries: { state: "ok", rows: [], truncated: false },
    pages: { state: "ok", rows: [{ url: "https://a.com/", name: "Homepage", type: "home", live: true, cur: { clicks, impressions, ctr: impressions ? clicks / impressions : null, position: 8 }, prev: { clicks: 0, impressions: prevImpr, ctr: null, position: 8 } }], truncated: false },
    devices: { state: "ok", rows: [] },
    cities: { state: "ok", rows: [] },
    stale: false,
    errorReason: null,
  });
  const small = buildRecommendations(advice({ gsc: gsc({ status: "connected" }), reports: mk(40, 0, 40) }));
  assert.ok(!small.some((r) => r.category === "performance"));
  const big = buildRecommendations(advice({ gsc: gsc({ status: "connected" }), reports: mk(500, 2, 1200) }));
  assert.ok(big.some((r) => r.id.startsWith("perf:lowctr")));
  assert.ok(big.some((r) => r.id.startsWith("perf:decline")));
});

check("no Search Console → no fabricated performance or indexing claims", () => {
  const recs = buildRecommendations(advice());
  assert.ok(!recs.some((r) => r.category === "performance" || r.category === "indexing"));
  assert.ok(recs.some((r) => r.id === "gsc:connect"));
  const unconfigured = buildRecommendations(advice({ gsc: gsc({ configured: false, status: "unavailable" }) }));
  assert.ok(!unconfigured.some((r) => r.id === "gsc:connect"), "no broken Connect prompt when unavailable");
});

check("indexing requests: marked pages show until Google reports them indexed (or 60 days)", () => {
  const now = Date.parse("2026-12-10T12:00:00Z");
  const at = "2026-12-03T12:00:00.000Z";
  const row = (verdict: string, coverage: string, inspectedAt: string) => ({ verdict, coverage_state: coverage, inspected_at: inspectedAt }) as unknown as InspectionRow;
  assert.equal(requestedView(undefined, undefined, now), null);
  assert.equal(requestedView(at, undefined, now), at, "not inspected yet → still requested");
  assert.equal(requestedView(at, row("NEUTRAL", "Discovered - currently not indexed", "2026-12-06T00:00:00Z"), now), at, "still not indexed → keep");
  assert.equal(requestedView(at, row("PASS", "Submitted and indexed", "2026-12-06T00:00:00Z"), now), null, "indexed after the request → done");
  assert.equal(requestedView(at, row("PASS", "Submitted and indexed", "2026-12-01T00:00:00Z"), now), at, "an older indexed result doesn't clear a newer request");
  assert.equal(requestedView("2026-09-01T00:00:00Z", undefined, now), null, "older than 60 days → hidden");
});

check("request all: once per 24 hours", () => {
  const now = Date.parse("2026-12-03T12:00:00Z");
  assert.deepEqual(requestAllView(null, now), { lastAt: null, nextAt: null });
  assert.equal(requestAllView("2026-12-03T02:00:00.000Z", now).nextAt, "2026-12-04T02:00:00.000Z");
  assert.equal(requestAllView("2026-12-02T11:00:00.000Z", now).nextAt, null);
});

check("IndexNow status maps discovery state honestly", () => {
  const base: DiscoveryStatus = { available: true, canonicalOrigin: "https://www.example.com", keyConfigured: true, lastSweptAt: null, lastSubmittedAt: null, lastStatus: null, nextAttemptAt: null, pendingCount: 0, dirty: false, urlCount: 0 };
  assert.equal(indexNowView({ ...base, available: false }, true).state, "unavailable");
  assert.equal(indexNowView(base, false).state, "not_live");
  assert.equal(indexNowView(base, true).state, "starting", "never sent yet");
  assert.equal(indexNowView({ ...base, lastSubmittedAt: "2026-12-03T00:00:00Z", lastStatus: "ok", urlCount: 46 }, true).state, "active");
  assert.equal(indexNowView({ ...base, lastSubmittedAt: "2026-12-03T00:00:00Z", lastStatus: "ok", pendingCount: 46 }, true).state, "queued");
  assert.equal(indexNowView({ ...base, lastStatus: "rate_limited" }, true).state, "retrying");
  assert.equal(indexNowView({ ...base, lastStatus: "key_error" }, true).state, "problem");
});

(async () => {
  for (const [name, fn] of tests) {
    try {
      await fn();
      passed++;
    } catch (err) {
      console.error(`✗ ${name}`);
      throw err;
    }
  }
  console.log(`✓ google-seo: ${passed} checks passed (mocked Google responses; no live API calls)`);
})().catch(() => process.exit(1));
