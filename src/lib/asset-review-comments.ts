/**
 * Deliverable review: comment threads (migration v155), reviewable-asset lookups and the batched
 * comment emails. Server-only: every read/write goes through the service role after the caller
 * has been authorized by the API route.
 *
 * Until v155 is applied the table does not exist: readers return { available: false } and the
 * review viewer hides the Comment panel; approvals and favorites keep working.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { createTenantServiceClient, type TenantServiceClient } from "@/lib/supabase/tenant-service";
import { getAppSettings } from "@/lib/app-settings";
import { isClientVisibleMedia, isClientVisibleTour } from "@/lib/client-media";
import { mediaSectionsFromProject } from "@/lib/project-media-sections";
import { notifyAdmins, notifyProjectClients } from "@/lib/notifications";
import {
  ASSET_REVIEW_COMMENT_MAX,
  type AssetReviewComment,
  type ReviewAssetType,
} from "@/lib/asset-review-shared";
import type { MediaAsset, Tour } from "@/lib/types";

const TABLE = "asset_review_comments";

type PgLikeError = { code?: string | null; message?: string | null } | null | undefined;

/** v155 not applied: missing relation (42P01) or PostgREST schema-cache miss (PGRST205). */
export function isAssetReviewCommentsTableMissing(error: PgLikeError): boolean {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205") return true;
  return /asset_review_comments/.test(error.message ?? "") && /does not exist|schema cache|could not find/i.test(error.message ?? "");
}

// ---------------------------------------------------------------------------
// Reviewable assets (what the client sees and approves)
// ---------------------------------------------------------------------------

export type ReviewableAsset = { type: ReviewAssetType; id: string; label: string };

function byDisplayOrder(a: { display_order?: number | null; created_at?: string | null }, b: typeof a) {
  const order = (a.display_order ?? 0) - (b.display_order ?? 0);
  if (order !== 0) return order;
  return new Date(a.created_at ?? 0).getTime() - new Date(b.created_at ?? 0).getTime();
}

/**
 * Every deliverable the client reviews on this project, in portal order: client-visible photos,
 * videos, tours and documents in sections that are switched on. Each gets a short label such as
 * "photo 3" for notifications (no file names).
 */
export async function loadReviewableAssets(db: TenantServiceClient, projectId: string): Promise<ReviewableAsset[]> {
  const [{ data: media }, { data: tours }, { data: project }] = await Promise.all([
    db
      .from("media_assets")
      .select("id, media_type, visibility, display_order, created_at")
      .eq("project_id", projectId),
    db.from("tours").select("id, client_visible, display_order, created_at").eq("project_id", projectId),
    db
      .from("projects")
      .select(
        "client_section_photos, client_section_videos, client_section_tours, client_section_models, client_section_documents"
      )
      .eq("id", projectId)
      .maybeSingle(),
  ]);
  const sections = mediaSectionsFromProject(project as Parameters<typeof mediaSectionsFromProject>[0]);
  const visible = ((media ?? []) as Pick<MediaAsset, "id" | "media_type" | "visibility" | "display_order" | "created_at">[])
    .filter((m) => isClientVisibleMedia(m))
    .sort(byDisplayOrder);
  const out: ReviewableAsset[] = [];
  const push = (type: ReviewAssetType, ids: string[]) =>
    ids.forEach((id, i) => out.push({ type, id, label: `${type} ${i + 1}` }));
  if (sections.photos) push("photo", visible.filter((m) => m.media_type === "photo").map((m) => m.id));
  if (sections.videos) push("video", visible.filter((m) => m.media_type === "video").map((m) => m.id));
  if (sections.tours) {
    push(
      "tour",
      ((tours ?? []) as Pick<Tour, "id" | "client_visible" | "display_order" | "created_at">[])
        .filter((t) => isClientVisibleTour(t))
        .sort(byDisplayOrder)
        .map((t) => t.id)
    );
  }
  if (sections.documents) push("document", visible.filter((m) => m.media_type === "document").map((m) => m.id));
  return out;
}

// ---------------------------------------------------------------------------
// Comment threads
// ---------------------------------------------------------------------------

type CommentRow = {
  id: string;
  project_id: string;
  asset_type: ReviewAssetType;
  asset_id: string;
  author_user_id: string | null;
  author_role: "client" | "admin";
  body: string;
  created_at: string;
};

const COMMENT_COLUMNS = "id, project_id, asset_type, asset_id, author_user_id, author_role, body, created_at";

async function authorNames(db: TenantServiceClient, rows: CommentRow[]): Promise<Map<string, string>> {
  const ids = [...new Set(rows.map((r) => r.author_user_id).filter(Boolean) as string[])];
  const names = new Map<string, string>();
  if (!ids.length) return names;
  const { data } = await db.raw.from("profiles").select("id, full_name, email").in("id", ids);
  for (const p of (data ?? []) as { id: string; full_name: string | null; email: string | null }[]) {
    const name = p.full_name?.trim() || p.email?.split("@")[0] || "";
    if (name) names.set(p.id, name);
  }
  return names;
}

function toComment(row: CommentRow, names: Map<string, string>, businessName: string, viewerUserId: string): AssetReviewComment {
  const fallback = row.author_role === "admin" ? businessName : "Client";
  return {
    id: row.id,
    project_id: row.project_id,
    asset_type: row.asset_type,
    asset_id: row.asset_id,
    author_role: row.author_role,
    author_name: (row.author_user_id && names.get(row.author_user_id)) || fallback,
    body: row.body,
    created_at: row.created_at,
    mine: Boolean(row.author_user_id && row.author_user_id === viewerUserId),
  };
}

export async function listAssetReviewComments(params: {
  businessId: string;
  projectId: string;
  viewerUserId: string;
}): Promise<{ available: boolean; comments: AssetReviewComment[] }> {
  const db = await createTenantServiceClient(params.businessId);
  const { data, error } = await db
    .from(TABLE)
    .select(COMMENT_COLUMNS)
    .eq("project_id", params.projectId)
    .is("deleted_at", null)
    .order("created_at", { ascending: true })
    .limit(2000);
  if (error) {
    const missing = isAssetReviewCommentsTableMissing(error);
    if (!missing) console.warn("[asset-review-comments] list failed", error.message);
    return { available: !missing, comments: [] };
  }
  const rows = (data ?? []) as CommentRow[];
  const [names, settings] = await Promise.all([
    authorNames(db, rows),
    getAppSettings(params.businessId),
  ]);
  const businessName = settings.business.businessName || "Your photographer";
  return { available: true, comments: rows.map((r) => toComment(r, names, businessName, params.viewerUserId)) };
}

export async function addAssetReviewComment(params: {
  businessId: string;
  projectId: string;
  assetType: ReviewAssetType;
  assetId: string;
  authorUserId: string;
  authorRole: "client" | "admin";
  body: string;
}): Promise<{ ok: true; comment: AssetReviewComment } | { ok: false; status: number; error: string }> {
  const body = params.body.trim().slice(0, ASSET_REVIEW_COMMENT_MAX);
  if (!body) return { ok: false, status: 400, error: "Write a comment first." };
  const db = await createTenantServiceClient(params.businessId);
  const { data, error } = await db
    .from(TABLE)
    .insert({
      project_id: params.projectId,
      asset_type: params.assetType,
      asset_id: params.assetId,
      author_user_id: params.authorUserId,
      author_role: params.authorRole,
      body,
    })
    .select(COMMENT_COLUMNS)
    .single();
  if (error || !data) {
    if (isAssetReviewCommentsTableMissing(error)) {
      return { ok: false, status: 503, error: "Comments aren't available yet." };
    }
    console.error("[asset-review-comments] insert failed", error?.message);
    return { ok: false, status: 500, error: "Couldn't save your comment. Please try again." };
  }
  const row = data as CommentRow;
  const [names, settings] = await Promise.all([
    authorNames(db, [row]),
    getAppSettings(params.businessId),
  ]);
  return {
    ok: true,
    comment: toComment(row, names, settings.business.businessName || "Your photographer", params.authorUserId),
  };
}

// ---------------------------------------------------------------------------
// Batched comment emails (cron)
// ---------------------------------------------------------------------------

/** A burst is sent once nobody on that side has commented for this long. */
export const COMMENT_EMAIL_QUIET_MS = 3 * 60_000;
/** ...but never held longer than this after the first unsent comment. */
export const COMMENT_EMAIL_MAX_WAIT_MS = 15 * 60_000;

type PendingRow = {
  id: string;
  business_id: string;
  project_id: string;
  author_role: "client" | "admin";
  author_user_id: string | null;
  created_at: string;
};

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function projectLabel(project: { property_address?: string | null; project_name?: string | null } | null): string {
  const address = project?.property_address?.trim();
  if (address) {
    const comma = address.indexOf(",");
    return comma > 0 ? address.slice(0, comma).trim() : address;
  }
  return project?.project_name?.trim() || "your project";
}

/**
 * Sends one email (plus one in-app notification) per project and side for comments that have
 * been quiet for COMMENT_EMAIL_QUIET_MS. Rows are claimed with a conditional update on
 * email_notified_at IS NULL, so overlapping cron runs never send the same comment twice.
 */
export async function flushAssetReviewCommentEmails(options: { dryRun?: boolean; now?: Date } = {}): Promise<{
  available: boolean;
  groups: number;
  sent: number;
  comments: number;
  errors: number;
}> {
  const raw = await createServiceClient();
  const now = options.now ?? new Date();
  const { data, error } = await raw
    .from(TABLE)
    .select("id, business_id, project_id, author_role, author_user_id, created_at")
    .is("email_notified_at", null)
    .is("deleted_at", null)
    .order("created_at", { ascending: true })
    .limit(1000);
  if (error) {
    if (isAssetReviewCommentsTableMissing(error)) return { available: false, groups: 0, sent: 0, comments: 0, errors: 0 };
    throw new Error(error.message);
  }

  const groups = new Map<string, PendingRow[]>();
  for (const row of (data ?? []) as PendingRow[]) {
    const key = `${row.business_id}:${row.project_id}:${row.author_role}`;
    const list = groups.get(key) ?? [];
    list.push(row);
    groups.set(key, list);
  }

  let sent = 0;
  let comments = 0;
  let errors = 0;
  let due = 0;
  for (const rows of groups.values()) {
    const newest = Date.parse(rows[rows.length - 1].created_at);
    const oldest = Date.parse(rows[0].created_at);
    const quiet = now.getTime() - newest >= COMMENT_EMAIL_QUIET_MS;
    const waitedTooLong = now.getTime() - oldest >= COMMENT_EMAIL_MAX_WAIT_MS;
    if (!quiet && !waitedTooLong) continue;
    due++;
    if (options.dryRun) {
      comments += rows.length;
      continue;
    }
    try {
      const result = await sendCommentGroup(rows, now);
      if (result > 0) {
        sent++;
        comments += result;
      }
    } catch (err) {
      errors++;
      console.error("[asset-review-comments] email batch failed", rows[0].project_id, err);
    }
  }
  return { available: true, groups: due, sent, comments, errors };
}

type ClaimedComment = {
  id: string;
  author_user_id: string | null;
  asset_type: ReviewAssetType;
  asset_id: string;
  body: string;
  created_at: string;
};

/** Longest single comment quoted in an email; the rest is in the portal. */
const EMAIL_QUOTE_MAX = 600;
/** Comments quoted in one email before "…and N more". */
const EMAIL_QUOTE_LIMIT = 10;

/**
 * Plain-text quote block for the business's comment email, oldest first, e.g.
 *   Photo 3 (DJI_0042.jpg):
 *   "Can you brighten the sky on this one?"
 * Labels match the client's gallery order; the file name helps the business find it.
 */
async function quoteCommentsForEmail(
  db: TenantServiceClient,
  projectId: string,
  comments: ClaimedComment[]
): Promise<string> {
  const sorted = [...comments].sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
  const assetIds = [...new Set(sorted.map((c) => c.asset_id))];
  const [assets, { data: media }, { data: tours }] = await Promise.all([
    loadReviewableAssets(db, projectId),
    db.from("media_assets").select("id, file_name, title").in("id", assetIds),
    db.from("tours").select("id, tour_name").in("id", assetIds),
  ]);
  const labels = new Map(assets.map((a) => [a.id, a.label]));
  const fileNames = new Map<string, string>();
  for (const m of (media ?? []) as { id: string; file_name: string | null; title: string | null }[]) {
    const name = m.title?.trim() || m.file_name?.trim();
    if (name) fileNames.set(m.id, name);
  }
  for (const t of (tours ?? []) as { id: string; tour_name: string | null }[]) {
    if (t.tour_name?.trim()) fileNames.set(t.id, t.tour_name.trim());
  }

  const blocks = sorted.slice(0, EMAIL_QUOTE_LIMIT).map((c) => {
    const label = labels.get(c.asset_id) ?? c.asset_type;
    const file = fileNames.get(c.asset_id);
    const heading = `${label.charAt(0).toUpperCase()}${label.slice(1)}${file ? ` (${file})` : ""}:`;
    const text = c.body.trim();
    const quote = text.length > EMAIL_QUOTE_MAX ? `${text.slice(0, EMAIL_QUOTE_MAX - 1).trimEnd()}…` : text;
    return `${heading}\n"${quote}"`;
  });
  const more = sorted.length - EMAIL_QUOTE_LIMIT;
  if (more > 0) blocks.push(`…and ${plural(more, "more comment")}.`);
  return blocks.join("\n\n");
}

async function sendCommentGroup(rows: PendingRow[], now: Date): Promise<number> {
  const { business_id: businessId, project_id: projectId, author_role: side } = rows[0];
  const db = await createTenantServiceClient(businessId);

  // Claim: only rows still un-notified are ours; a parallel run gets none of them.
  const { data: claimed, error } = await db
    .from(TABLE)
    .update({ email_notified_at: now.toISOString() })
    .in(
      "id",
      rows.map((r) => r.id)
    )
    .is("email_notified_at", null)
    .select("id, author_user_id, asset_type, asset_id, body, created_at");
  if (error) throw new Error(error.message);
  const mine = (claimed ?? []) as ClaimedComment[];
  if (!mine.length) return 0;

  const [{ data: project }, settings] = await Promise.all([
    db.from("projects").select("id, project_name, property_address").eq("id", projectId).maybeSingle(),
    getAppSettings(businessId),
  ]);
  const where = projectLabel(project as { property_address?: string | null; project_name?: string | null } | null);
  const count = mine.length;
  const authorIds = [...new Set(mine.map((r) => r.author_user_id).filter(Boolean) as string[])];

  if (side === "client") {
    let who = "Your client";
    if (authorIds.length === 1) {
      const { data: p } = await db.raw.from("profiles").select("full_name, email").eq("id", authorIds[0]).maybeSingle();
      const name = (p as { full_name?: string | null; email?: string | null } | null)?.full_name?.trim();
      if (name) who = name.split(/\s+/)[0];
    }
    const title = `${who} left ${plural(count, "comment")} on ${where}`;
    // The business sees what was said and on which file, so a quick "looks great" needs no click.
    const quoted = await quoteCommentsForEmail(db, projectId, mine).catch(() => "");
    const cta =
      count === 1
        ? "Open the project to reply."
        : "Open the project to reply. Each photo or video has its own thread.";
    await notifyAdmins({
      businessId,
      projectId,
      type: "project_message",
      eventKey: "project_message",
      title,
      body: quoted
        ? `${quoted}\n\n${cta}`
        : count === 1
          ? "Open the project to read it and reply."
          : "Open the project to read them and reply. Each photo or video has its own thread.",
      link: `/admin/projects/${projectId}?review=comments`,
      sendEmail: true,
      sendPush: true,
      excludeUserIds: authorIds,
    });
    return count;
  }

  const studio = settings.business.adminDisplayName?.trim() || settings.business.businessName || "Your photographer";
  const title = `${studio} replied with ${plural(count, "comment")} on ${where}`;
  await notifyProjectClients({
    businessId,
    projectId,
    type: "project_message",
    eventKey: "project_message",
    title,
    body: "Open your gallery to read the replies on your photos and videos.",
    // Relative portal path: client emails turn it into a one-click sign-in link (clientEmailCtaUrl).
    link: `/dashboard/projects/${projectId}?review=comments`,
    sendEmail: true,
    emailSubject: title,
    emailCtaLabel: "View comments",
    excludeUserIds: authorIds,
  });
  return count;
}
