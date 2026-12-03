/**
 * Reviews, photos, posts, categories, service-area place ids and booking links (server only).
 * Same rules as service.ts: server-resolved location, explicit approval + audit for every write,
 * Google content cached ≤ 30 days for display inside ShootPortal only.
 */
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getAppSettings } from "@/lib/app-settings";
import { signMediaImage } from "@/lib/marketing/media";
import { loadPublicPortfolioEntry, loadSitePortfolio } from "@/lib/website/portfolio-server";
import { loadWebsiteScope } from "@/lib/google-seo/site-scope";
import type { FetchLike } from "@/lib/google-seo/oauth";
import { GBP_CACHE_TTL_MIN, GBP_DOCUMENTED_LIMITS } from "@/lib/google-business-profile/config";
import { beginChange, deleteGbpCache, finishChange, loadGbpConnection, readGbpCache, takeGbpBudget, writeGbpCache } from "@/lib/google-business-profile/connection-store";
import * as api from "@/lib/google-business-profile/api";
import { mediaView, postView, replyByteLength, reviewView } from "@/lib/google-business-profile/model";
import { apiCtx, fail, gbpCtx, googleFail, type GbpFail } from "@/lib/google-business-profile/service";
import type { MediaView, PhotoCandidate, PostableProject, PostView, ReviewView, ReviewsView, SuggestedPhotoUpdate } from "@/lib/google-business-profile/types";

// ── Reviews ─────────────────────────────────────────────────────────────────

const REVIEWS_KEY = "reviews";
const MAX_REVIEW_PAGES = 10; // 500 reviews; filters/search run over what's loaded

export async function getReviews(businessId: string, opts: { refresh?: boolean; transport?: FetchLike } = {}): Promise<{ ok: true; reviews: ReviewsView } | GbpFail> {
  if (!opts.refresh) {
    const c0 = await loadGbpConnection(businessId);
    if (c0?.location_name) {
      const hit = await readGbpCache<ReviewsView>(businessId, c0.location_name, REVIEWS_KEY);
      if (hit) return { ok: true, reviews: hit.payload };
    }
  }
  const c = await gbpCtx(businessId, "read", { transport: opts.transport, cost: 1 });
  if (!c.ok) return c;
  const ctx = apiCtx(c.ctx);
  try {
    const reviews: ReviewView[] = [];
    let avg: number | null = null;
    let total: number | null = null;
    let token = "";
    let truncated = false;
    for (let i = 0; i < MAX_REVIEW_PAGES; i++) {
      if (i > 0 && !(await takeGbpBudget(businessId, "read", c.ctx.locationName))) {
        truncated = true;
        break;
      }
      const page = await api.withReadRetry(() => api.listReviews(ctx, c.ctx.parent, { pageToken: token || undefined, orderBy: "updateTime desc" }));
      if (i === 0) {
        avg = typeof page.averageRating === "number" ? page.averageRating : null;
        total = typeof page.totalReviewCount === "number" ? page.totalReviewCount : null;
      }
      for (const r of page.reviews ?? []) {
        const v = reviewView(r);
        if (v) reviews.push(v);
      }
      token = page.nextPageToken ?? "";
      if (!token) break;
      if (i === MAX_REVIEW_PAGES - 1) truncated = true;
    }
    const view: ReviewsView = { fetchedAt: new Date().toISOString(), averageRating: avg, totalReviewCount: total, reviews, truncated };
    await writeGbpCache(businessId, c.ctx.locationName, REVIEWS_KEY, view, GBP_CACHE_TTL_MIN.reviews);
    return { ok: true, reviews: view };
  } catch (err) {
    return googleFail(businessId, err);
  }
}

async function patchCachedReview(businessId: string, locationName: string, updated: ReviewView): Promise<void> {
  const hit = await readGbpCache<ReviewsView>(businessId, locationName, REVIEWS_KEY, { allowStale: true });
  if (!hit) return;
  const next = { ...hit.payload, reviews: hit.payload.reviews.map((r) => (r.id === updated.id ? updated : r)) };
  await writeGbpCache(businessId, locationName, REVIEWS_KEY, next, GBP_CACHE_TTL_MIN.reviews);
}

export async function replyToReview(
  businessId: string,
  userId: string,
  input: { reviewId: string; comment: string; consentText: string; idempotencyKey: string; transport?: FetchLike }
): Promise<{ ok: true; review: ReviewView | null } | GbpFail> {
  const text = input.comment.replace(/\r\n/g, "\n").trim();
  if (!text) return fail("invalid", "Write a reply first.");
  if (replyByteLength(text) > GBP_DOCUMENTED_LIMITS.reviewReplyMaxBytes) return fail("invalid", "That reply is too long for Google (about 4,000 characters max).");
  if (!api.isResourceSegment(input.reviewId)) return fail("not_found");
  const c = await gbpCtx(businessId, "write", { transport: input.transport });
  if (!c.ok) return c;
  const logged = await beginChange(businessId, {
    actorId: userId,
    locationName: c.ctx.locationName,
    action: "review_reply",
    target: input.reviewId,
    submitted: { reply: text.slice(0, 4100) },
    consentText: input.consentText,
    idempotencyKey: input.idempotencyKey,
  });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");
  const ctx = apiCtx(c.ctx);
  try {
    await api.putReviewReply(ctx, c.ctx.parent, input.reviewId, text);
    await finishChange(businessId, logged.id, "succeeded");
  } catch (err) {
    const f = await googleFail(businessId, err);
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
  // Re-fetch the one review so the owner sees Google's stored reply.
  let review: ReviewView | null = null;
  if (await takeGbpBudget(businessId, "read", c.ctx.locationName)) {
    try {
      review = reviewView(await api.getReview(ctx, c.ctx.parent, input.reviewId));
      if (review) await patchCachedReview(businessId, c.ctx.locationName, review);
    } catch {
      review = null;
    }
  }
  return { ok: true, review };
}

export async function deleteReviewReply(businessId: string, userId: string, input: { reviewId: string; consentText: string; idempotencyKey: string; transport?: FetchLike }): Promise<{ ok: true; review: ReviewView | null } | GbpFail> {
  if (!api.isResourceSegment(input.reviewId)) return fail("not_found");
  const c = await gbpCtx(businessId, "write", { transport: input.transport });
  if (!c.ok) return c;
  const logged = await beginChange(businessId, { actorId: userId, locationName: c.ctx.locationName, action: "review_reply_delete", target: input.reviewId, consentText: input.consentText, idempotencyKey: input.idempotencyKey });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");
  const ctx = apiCtx(c.ctx);
  try {
    await api.deleteReviewReply(ctx, c.ctx.parent, input.reviewId);
    await finishChange(businessId, logged.id, "succeeded");
  } catch (err) {
    const f = await googleFail(businessId, err);
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
  let review: ReviewView | null = null;
  try {
    review = reviewView(await api.getReview(ctx, c.ctx.parent, input.reviewId));
    if (review) await patchCachedReview(businessId, c.ctx.locationName, review);
  } catch {
    review = null;
  }
  return { ok: true, review };
}

// ── Media ───────────────────────────────────────────────────────────────────

const MEDIA_KEY = "media";

export async function getMedia(businessId: string, opts: { refresh?: boolean; transport?: FetchLike } = {}): Promise<{ ok: true; media: MediaView } | GbpFail> {
  if (!opts.refresh) {
    const row = await loadGbpConnection(businessId);
    if (row?.location_name) {
      const hit = await readGbpCache<MediaView>(businessId, row.location_name, MEDIA_KEY);
      if (hit) return { ok: true, media: hit.payload };
    }
  }
  const c = await gbpCtx(businessId, "read", { transport: opts.transport, cost: 2 });
  if (!c.ok) return c;
  const ctx = apiCtx(c.ctx);
  try {
    const [biz, cust] = await Promise.all([api.withReadRetry(() => api.listMedia(ctx, c.ctx.parent)), api.listCustomerMedia(ctx, c.ctx.parent).catch(() => ({ mediaItems: [], totalMediaItemCount: undefined }))]);
    const view: MediaView = {
      fetchedAt: new Date().toISOString(),
      business: (biz.mediaItems ?? []).map((m) => mediaView(m, false)).filter((m): m is NonNullable<typeof m> => Boolean(m)),
      customer: (cust.mediaItems ?? []).map((m) => mediaView(m, true)).filter((m): m is NonNullable<typeof m> => Boolean(m)),
      businessTotal: typeof biz.totalMediaItemCount === "number" ? biz.totalMediaItemCount : null,
      customerTotal: typeof cust.totalMediaItemCount === "number" ? cust.totalMediaItemCount : null,
    };
    await writeGbpCache(businessId, c.ctx.locationName, MEDIA_KEY, view, GBP_CACHE_TTL_MIN.media);
    return { ok: true, media: view };
  } catch (err) {
    return googleFail(businessId, err);
  }
}

type PublicationRow = { media_id: string; project_id: string | null; status: "pending" | "uploading" | "published" | "failed"; google_media_name: string | null; attempts: number; last_error: string | null; lock_until: string | null; created_at: string };

async function publications(businessId: string, locationName: string): Promise<Map<string, PublicationRow>> {
  const db = await createTenantServiceClient(businessId);
  const { data } = await db.from("gbp_media_publications").select("media_id, project_id, status, google_media_name, attempts, last_error, lock_until, created_at").eq("location_name", locationName);
  return new Map(((data ?? []) as PublicationRow[]).map((r) => [r.media_id, r]));
}

/**
 * Photos ShootPortal may offer for Google: ONLY photos the business already approved for its
 * public portfolio (published Delivered projects, approved + still client-visible media).
 * Delivered projects that aren't in the portfolio are never offered.
 */
export async function loadPublishables(businessId: string, locationName: string | null): Promise<{ candidates: PhotoCandidate[]; projects: PostableProject[] }> {
  const portfolio = await loadSitePortfolio(businessId, "admin");
  const pubs = locationName ? await publications(businessId, locationName) : new Map<string, PublicationRow>();
  const out: PhotoCandidate[] = [];
  for (const p of portfolio) {
    for (const ph of p.photos) {
      const pub = pubs.get(ph.id);
      const small = ph.width != null && ph.height != null && Math.min(ph.width, ph.height) < GBP_DOCUMENTED_LIMITS.photoMinPx;
      out.push({
        mediaId: ph.id,
        projectId: p.projectId,
        projectTitle: p.title,
        place: p.place ? `${p.place.city}, ${p.place.stateAbbr}` : null,
        publishedAt: p.publishedAt,
        thumbUrl: ph.thumbUrl,
        width: ph.width,
        height: ph.height,
        publishedToGoogle: pub ? (pub.status === "pending" ? "uploading" : pub.status) : null,
        problem: small ? "Too small for Google (at least 250 px)." : null,
      });
    }
  }
  const projects: PostableProject[] = portfolio
    .map((p) => ({
      projectId: p.projectId,
      title: p.title,
      category: p.category,
      description: p.description,
      place: p.place ? `${p.place.city}, ${p.place.stateAbbr}` : null,
      publishedAt: p.publishedAt,
      photoIds: p.photos.map((x) => x.id),
    }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return { candidates: out.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)), projects };
}

export async function photoCandidates(businessId: string, locationName: string | null): Promise<PhotoCandidate[]> {
  return (await loadPublishables(businessId, locationName)).candidates;
}

/** The newest portfolio project with photos not yet on Google (for the suggestion card). */
export function suggestPhotoUpdate(cands: PhotoCandidate[]): SuggestedPhotoUpdate | null {
  const byProject = new Map<string, PhotoCandidate[]>();
  for (const c of cands) if (!c.publishedToGoogle && !c.problem) byProject.set(c.projectId, [...(byProject.get(c.projectId) ?? []), c]);
  const newest = [...byProject.values()].sort((a, b) => b[0]!.publishedAt.localeCompare(a[0]!.publishedAt))[0];
  if (!newest) return null;
  return { projectId: newest[0]!.projectId, projectTitle: newest[0]!.projectTitle, place: newest[0]!.place, count: newest.length, mediaIds: newest.slice(0, 10).map((c) => c.mediaId) };
}

const PHOTO_CATEGORIES = new Set(["ADDITIONAL", "COVER", "AT_WORK", "EXTERIOR", "INTERIOR", "TEAMS", "PROFILE"]);

/** Server-side fetch of a signed Supabase image URL (our own storage host only — no SSRF). */
async function fetchOwnImage(url: string): Promise<{ ok: true; bytes: Uint8Array; contentType: string } | { ok: false; error: string }> {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return { ok: false, error: "Image unavailable." };
  }
  const storageHost = (() => {
    try {
      return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").hostname;
    } catch {
      return "";
    }
  })();
  if (u.protocol !== "https:" || !storageHost || u.hostname !== storageHost) return { ok: false, error: "Image unavailable." };
  const res = await fetch(u.toString(), { headers: { Accept: "image/jpeg,image/png;q=0.9" }, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(30_000) }).catch(() => null);
  if (!res || !res.ok) return { ok: false, error: "Couldn’t read the photo from ShootPortal storage." };
  const contentType = (res.headers.get("content-type") ?? "").split(";")[0]!.trim().toLowerCase();
  if (contentType !== "image/jpeg" && contentType !== "image/png") return { ok: false, error: "Google accepts JPG or PNG photos only." };
  const buf = new Uint8Array(await res.arrayBuffer());
  if (buf.byteLength < GBP_DOCUMENTED_LIMITS.photoMinBytes) return { ok: false, error: "This photo is too small for Google (10 KB minimum)." };
  if (buf.byteLength > GBP_DOCUMENTED_LIMITS.photoMaxBytes) return { ok: false, error: "This photo is larger than Google’s 5 MB limit." };
  return { ok: true, bytes: buf, contentType };
}

/**
 * Publish ONE approved portfolio photo (the browser calls this once per selected photo so each
 * shows its own progress). Re-checks portfolio eligibility, skips photos already published to this
 * location, uploads an optimized 1600 px JPEG/PNG (not the original) by bytes — no public or signed
 * URL is handed to Google.
 */
export async function publishPortfolioPhoto(
  businessId: string,
  userId: string,
  input: { mediaId: string; projectId: string; category: string; consentText: string; batchKey: string; retry?: boolean; transport?: FetchLike }
): Promise<{ ok: true; status: "published" | "already_published"; media: { key: string } | null } | GbpFail> {
  if (!/^[0-9a-f-]{36}$/i.test(input.mediaId) || !/^[0-9a-f-]{36}$/i.test(input.projectId)) return fail("not_eligible");
  const category = PHOTO_CATEGORIES.has(input.category) ? input.category : "ADDITIONAL";
  const entry = await loadPublicPortfolioEntry(businessId, input.projectId);
  const row = entry?.rows.find((r) => r.id === input.mediaId && r.media_type === "photo");
  if (!entry || !row) return fail("not_eligible", "Only photos published in your portfolio can be shared to Google.");

  const c = await gbpCtx(businessId, "write", { transport: input.transport, cost: 1 });
  if (!c.ok) return c;
  const db = await createTenantServiceClient(businessId);
  const existing = (await publications(businessId, c.ctx.locationName)).get(input.mediaId);
  if (existing?.status === "published" && category !== "COVER" && category !== "PROFILE") return { ok: true, status: "already_published", media: null };
  if (existing && (existing.status === "uploading" || existing.status === "pending") && existing.lock_until && Date.parse(existing.lock_until) > Date.now()) return fail("duplicate", "This photo is already uploading.");

  const logged = await beginChange(businessId, {
    actorId: userId,
    locationName: c.ctx.locationName,
    action: "media_upload",
    target: input.mediaId,
    fields: [category],
    submitted: { projectId: input.projectId, mediaId: input.mediaId, category },
    consentText: input.consentText,
    idempotencyKey: `${input.batchKey}-${input.mediaId.replace(/-/g, "").slice(0, 20)}`.slice(0, 80),
  });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");

  await db.from("gbp_media_publications").upsert(
    {
      location_name: c.ctx.locationName,
      media_id: input.mediaId,
      project_id: input.projectId,
      status: "uploading",
      category,
      attempts: (existing?.attempts ?? 0) + 1,
      last_error: null,
      lock_until: new Date(Date.now() + 120_000).toISOString(),
      created_by: userId,
    },
    { onConflict: "business_id,location_name,media_id" }
  );

  const done = async (status: "published" | "failed", patch: Record<string, unknown>) => {
    await db.from("gbp_media_publications").update({ status, lock_until: null, ...patch }).eq("location_name", c.ctx.locationName).eq("media_id", input.mediaId);
  };

  const signed = await signMediaImage(db, row, "medium");
  const img = signed ? await fetchOwnImage(signed) : { ok: false as const, error: "Couldn’t prepare this photo." };
  if (!img.ok) {
    await done("failed", { last_error: img.error });
    await finishChange(businessId, logged.id, "failed", img.error);
    return fail("invalid", img.error);
  }
  try {
    const item = await api.uploadPhoto(apiCtx(c.ctx), c.ctx.parent, img.bytes, img.contentType, category);
    const key = item.name?.split("/").pop() ?? null;
    await done("published", { google_media_name: key, last_error: null });
    await finishChange(businessId, logged.id, "succeeded");
    await deleteGbpCache(businessId, MEDIA_KEY);
    return { ok: true, status: "published", media: key ? { key } : null };
  } catch (err) {
    const f = await googleFail(businessId, err);
    await done("failed", { last_error: f.message.slice(0, 300) });
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
}

/** Upload the ShootPortal logo as the profile photo (logo lives in our own storage). */
export async function publishLogo(businessId: string, userId: string, input: { consentText: string; idempotencyKey: string; transport?: FetchLike }): Promise<{ ok: true } | GbpFail> {
  const settings = await getAppSettings(businessId);
  const logo = settings.business.logoUrl;
  if (!logo || /shootportal/i.test(logo)) return fail("not_eligible", "Add your logo in ShootPortal business settings first.");
  const img = await fetchOwnImage(logo);
  if (!img.ok) return fail("invalid", img.error === "Image unavailable." ? "Your logo must be uploaded to ShootPortal (not linked from another site)." : img.error);
  const c = await gbpCtx(businessId, "write", { transport: input.transport });
  if (!c.ok) return c;
  const logged = await beginChange(businessId, { actorId: userId, locationName: c.ctx.locationName, action: "media_upload", target: "logo", fields: ["PROFILE"], consentText: input.consentText, idempotencyKey: input.idempotencyKey });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");
  try {
    await api.uploadPhoto(apiCtx(c.ctx), c.ctx.parent, img.bytes, img.contentType, "PROFILE");
    await finishChange(businessId, logged.id, "succeeded");
    await deleteGbpCache(businessId, MEDIA_KEY);
    return { ok: true };
  } catch (err) {
    const f = await googleFail(businessId, err);
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
}

/** Delete a BUSINESS-uploaded photo (customer photos are never deletable from ShootPortal). */
export async function deleteBusinessPhoto(businessId: string, userId: string, input: { key: string; consentText: string; idempotencyKey: string; transport?: FetchLike }): Promise<{ ok: true } | GbpFail> {
  if (!api.isResourceSegment(input.key)) return fail("not_found");
  const media = await getMedia(businessId, { transport: input.transport });
  if (!media.ok) return media;
  if (!media.media.business.some((m) => m.key === input.key)) return fail("not_found", "Only photos uploaded by your business can be removed here.");
  const c = await gbpCtx(businessId, "write", { transport: input.transport });
  if (!c.ok) return c;
  const logged = await beginChange(businessId, { actorId: userId, locationName: c.ctx.locationName, action: "media_delete", target: input.key, consentText: input.consentText, idempotencyKey: input.idempotencyKey });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");
  try {
    await api.deleteMedia(apiCtx(c.ctx), c.ctx.parent, input.key);
    await finishChange(businessId, logged.id, "succeeded");
    const db = await createTenantServiceClient(businessId);
    await db.from("gbp_media_publications").delete().eq("location_name", c.ctx.locationName).eq("google_media_name", input.key);
    await deleteGbpCache(businessId, MEDIA_KEY);
    return { ok: true };
  } catch (err) {
    const f = await googleFail(businessId, err);
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
}

// ── Posts ───────────────────────────────────────────────────────────────────

const POSTS_KEY = "posts";

export async function getPosts(businessId: string, opts: { refresh?: boolean; transport?: FetchLike } = {}): Promise<{ ok: true; posts: PostView[]; fetchedAt: string } | GbpFail> {
  if (!opts.refresh) {
    const row = await loadGbpConnection(businessId);
    if (row?.location_name) {
      const hit = await readGbpCache<PostView[]>(businessId, row.location_name, POSTS_KEY);
      if (hit) return { ok: true, posts: hit.payload, fetchedAt: hit.fetchedAt };
    }
  }
  const c = await gbpCtx(businessId, "read", { transport: opts.transport });
  if (!c.ok) return c;
  try {
    const json = await api.withReadRetry(() => api.listPosts(apiCtx(c.ctx), c.ctx.parent));
    const posts = (json.localPosts ?? []).map(postView).filter((p): p is PostView => Boolean(p));
    const { fetchedAt } = await writeGbpCache(businessId, c.ctx.locationName, POSTS_KEY, posts, GBP_CACHE_TTL_MIN.posts);
    return { ok: true, posts, fetchedAt };
  } catch (err) {
    return googleFail(businessId, err);
  }
}

export type NewPost = { summary: string; cta: "LEARN_MORE" | "BOOK" | "CALL" | "NONE"; ctaTarget: "website" | "project" | "booking" | null; projectId: string | null; mediaId: string | null };

/** Resolve CTA + photo URLs server-side from the business's own published website (never from input). */
async function resolvePostLinks(businessId: string, p: NewPost): Promise<{ ok: true; url: string | null; photoUrl: string | null } | GbpFail> {
  const scope = await loadWebsiteScope(businessId);
  const origin = scope.published ? scope.origin : null;
  let url: string | null = null;
  let entry: Awaited<ReturnType<typeof loadPublicPortfolioEntry>> = null;
  if (p.projectId) {
    if (!/^[0-9a-f-]{36}$/i.test(p.projectId)) return fail("not_eligible");
    entry = await loadPublicPortfolioEntry(businessId, p.projectId);
    if (!entry) return fail("not_eligible", "That project isn’t published in your portfolio.");
  }
  if (p.cta === "LEARN_MORE" || p.cta === "BOOK") {
    if (!origin) return fail("invalid", "Publish your Business Website to add a button link.");
    if (p.ctaTarget === "project" && entry) url = `${origin}/portfolio/${entry.entry.slug}`;
    else if (p.ctaTarget === "booking" || p.cta === "BOOK") url = `${origin}/request`;
    else url = `${origin}/`;
  }
  let photoUrl: string | null = null;
  if (p.mediaId) {
    if (!entry || !origin) return fail("not_eligible", "Post photos must come from a published portfolio project on your live website.");
    if (!entry.rows.some((r) => r.id === p.mediaId && r.media_type === "photo")) return fail("not_eligible");
    // Google fetches post photos from a public URL; this one is already public on the business's site.
    photoUrl = `${origin}/api/public/portfolio/${entry.entry.projectId}/img/${p.mediaId}?s=large`;
  }
  return { ok: true, url, photoUrl };
}

export async function createPost(businessId: string, userId: string, input: NewPost & { consentText: string; idempotencyKey: string; transport?: FetchLike }): Promise<{ ok: true; post: PostView | null } | GbpFail> {
  const summary = input.summary.replace(/\r\n/g, "\n").trim();
  if (!summary) return fail("invalid", "Write the post text first.");
  if (summary.length > GBP_DOCUMENTED_LIMITS.postSummaryMaxChars) return fail("invalid", "Google posts can be up to 1,500 characters.");
  if (/%\s*off|coupon|promo code/i.test(summary)) return fail("invalid", "Offers need Google’s Offer post type, which ShootPortal doesn’t create — remove the discount wording.");
  const links = await resolvePostLinks(businessId, input);
  if (!links.ok) return links;
  const c = await gbpCtx(businessId, "write", { transport: input.transport });
  if (!c.ok) return c;
  const logged = await beginChange(businessId, {
    actorId: userId,
    locationName: c.ctx.locationName,
    action: "post_create",
    submitted: { summary: summary.slice(0, 1500), cta: input.cta, url: links.url, projectId: input.projectId, mediaId: input.mediaId },
    consentText: input.consentText,
    idempotencyKey: input.idempotencyKey,
  });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");
  try {
    const post = await api.createPost(apiCtx(c.ctx), c.ctx.parent, {
      languageCode: "en",
      summary,
      topicType: "STANDARD",
      ...(input.cta !== "NONE" ? { callToAction: { actionType: input.cta, ...(input.cta !== "CALL" && links.url ? { url: links.url } : {}) } } : {}),
      ...(links.photoUrl ? { media: [{ mediaFormat: "PHOTO", sourceUrl: links.photoUrl }] } : {}),
    });
    await finishChange(businessId, logged.id, post.state === "REJECTED" ? "failed" : "succeeded", post.state === "REJECTED" ? "Google rejected the post." : null);
    await deleteGbpCache(businessId, POSTS_KEY);
    return { ok: true, post: postView(post) };
  } catch (err) {
    const f = await googleFail(businessId, err);
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
}

export async function removePost(businessId: string, userId: string, input: { key: string; consentText: string; idempotencyKey: string; transport?: FetchLike }): Promise<{ ok: true } | GbpFail> {
  if (!api.isResourceSegment(input.key)) return fail("not_found");
  const c = await gbpCtx(businessId, "write", { transport: input.transport });
  if (!c.ok) return c;
  const logged = await beginChange(businessId, { actorId: userId, locationName: c.ctx.locationName, action: "post_delete", target: input.key, consentText: input.consentText, idempotencyKey: input.idempotencyKey });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");
  try {
    await api.deletePost(apiCtx(c.ctx), c.ctx.parent, input.key);
    await finishChange(businessId, logged.id, "succeeded");
    await deleteGbpCache(businessId, POSTS_KEY);
    return { ok: true };
  } catch (err) {
    const f = await googleFail(businessId, err);
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
}

// ── Categories + service-area place ids ─────────────────────────────────────

export async function findCategories(businessId: string, query: string, regionCode: string, transport?: FetchLike): Promise<{ ok: true; categories: { id: string; name: string }[] } | GbpFail> {
  const q = query.trim().toLowerCase().slice(0, 60);
  if (q.length < 2) return { ok: true, categories: [] };
  const row = await loadGbpConnection(businessId);
  const key = `cat:${regionCode}:${q.replace(/[^a-z0-9 ]/g, "")}`.slice(0, 190);
  if (row?.location_name) {
    const hit = await readGbpCache<{ id: string; name: string }[]>(businessId, row.location_name, key);
    if (hit) return { ok: true, categories: hit.payload };
  }
  const c = await gbpCtx(businessId, "read", { transport });
  if (!c.ok) return c;
  try {
    const cats = await api.withReadRetry(() => api.searchCategories(apiCtx(c.ctx), { query: q, regionCode }));
    const out = cats.map((x) => ({ id: x.name!, name: x.displayName || x.name! })).slice(0, 30);
    await writeGbpCache(businessId, c.ctx.locationName, key, out, GBP_CACHE_TTL_MIN.categories);
    return { ok: true, categories: out };
  } catch (err) {
    return googleFail(businessId, err);
  }
}

export async function resolveAreaPlaces(businessId: string, names: string[], regionCode: string): Promise<{ ok: true; places: { name: string; placeId: string | null }[] } | GbpFail> {
  if (!api.placesLookupAvailable()) return fail("not_configured", "Adding new service areas from ShootPortal isn’t available yet — add them on Google.");
  const list = names.map((n) => n.trim()).filter(Boolean).slice(0, 20);
  if (!(await takeGbpBudget(businessId, "read", null, list.length))) return fail("budget");
  const places = await Promise.all(list.map(async (name) => ({ name, placeId: await api.lookupLocalityPlaceId(name, regionCode).catch(() => null) })));
  return { ok: true, places };
}

// ── Booking link (Place Actions) ────────────────────────────────────────────

export async function addBookingLink(businessId: string, userId: string, input: { consentText: string; idempotencyKey: string; transport?: FetchLike }): Promise<{ ok: true; uri: string } | GbpFail> {
  const scope = await loadWebsiteScope(businessId);
  if (!scope.published || !scope.origin) return fail("invalid", "Publish your Business Website first.");
  const uri = `${scope.origin}/request`;
  const c = await gbpCtx(businessId, "write", { transport: input.transport });
  if (!c.ok) return c;
  const logged = await beginChange(businessId, { actorId: userId, locationName: c.ctx.locationName, action: "place_action_create", target: "APPOINTMENT", submitted: { uri }, consentText: input.consentText, idempotencyKey: input.idempotencyKey });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");
  try {
    await api.createPlaceActionLink(apiCtx(c.ctx), c.ctx.locationName, uri, "APPOINTMENT");
    await finishChange(businessId, logged.id, "succeeded");
    await deleteGbpCache(businessId, "profile");
    return { ok: true, uri };
  } catch (err) {
    const f = await googleFail(businessId, err);
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
}

export async function removeBookingLink(businessId: string, userId: string, input: { key: string; consentText: string; idempotencyKey: string; transport?: FetchLike }): Promise<{ ok: true } | GbpFail> {
  if (!api.isResourceSegment(input.key)) return fail("not_found");
  const c = await gbpCtx(businessId, "write", { transport: input.transport });
  if (!c.ok) return c;
  const logged = await beginChange(businessId, { actorId: userId, locationName: c.ctx.locationName, action: "place_action_delete", target: input.key, consentText: input.consentText, idempotencyKey: input.idempotencyKey });
  if (!logged.ok) return logged.reason === "duplicate" ? fail("duplicate") : fail("transient");
  try {
    await api.deletePlaceActionLink(apiCtx(c.ctx), c.ctx.locationName, input.key);
    await finishChange(businessId, logged.id, "succeeded");
    await deleteGbpCache(businessId, "profile");
    return { ok: true };
  } catch (err) {
    const f = await googleFail(businessId, err);
    await finishChange(businessId, logged.id, "failed", f.message);
    return f;
  }
}
