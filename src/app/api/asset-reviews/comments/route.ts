import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { resolveProjectAccess } from "@/lib/project-access";
import { isOwnerAdmin, staffCan } from "@/lib/staff-access";
import {
  addAssetReviewComment,
  listAssetReviewComments,
  loadReviewableAssets,
} from "@/lib/asset-review-comments";
import { ASSET_REVIEW_COMMENT_MAX, isReviewAssetType, reviewAssetKey } from "@/lib/asset-review-shared";

/**
 * Deliverable review comment threads (v155).
 *
 * GET  ?project_id=   business users with access to the project, and its assigned clients.
 *                     { available, comments } (available=false until v155 is applied).
 * POST { project_id, asset_type, asset_id, body }
 *                     assigned client → a client comment; owner/admin, or staff who can edit
 *                     projects or send messages → a studio reply. Share viewers can't comment.
 *
 * New comments are emailed to the other side in batches by /api/cron/asset-review-comment-notifications.
 */
export async function GET(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  const projectId = new URL(request.url).searchParams.get("project_id");
  if (!projectId) return NextResponse.json({ error: "project_id required" }, { status: 400 });

  const access = await resolveProjectAccess(profile, projectId, { tenantBusinessId: tenant.businessId });
  if (!access.allowed || access.kind === "share") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const result = await listAssetReviewComments({
    businessId: tenant.businessId,
    projectId,
    viewerUserId: profile.id,
  });
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  let body: { project_id?: unknown; asset_type?: unknown; asset_id?: unknown; body?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const projectId = typeof body.project_id === "string" ? body.project_id : null;
  const assetId = typeof body.asset_id === "string" ? body.asset_id : null;
  const text = typeof body.body === "string" ? body.body.trim() : "";
  if (!projectId || !assetId || !isReviewAssetType(body.asset_type)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (!text) return NextResponse.json({ error: "Write a comment first." }, { status: 400 });
  if (text.length > ASSET_REVIEW_COMMENT_MAX) {
    return NextResponse.json(
      { error: `Comments can be up to ${ASSET_REVIEW_COMMENT_MAX.toLocaleString()} characters.` },
      { status: 400 }
    );
  }

  const access = await resolveProjectAccess(profile, projectId, { tenantBusinessId: tenant.businessId });
  let authorRole: "client" | "admin";
  if (access.allowed && access.kind === "assigned_client") {
    authorRole = "client";
  } else if (
    access.allowed &&
    access.kind === "admin" &&
    (isOwnerAdmin(profile) || staffCan(profile, "projects.edit") || staffCan(profile, "messages.send"))
  ) {
    authorRole = "admin";
  } else {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // The item must be one of this project's deliverables that the client can see.
  const db = await createTenantServiceClient(tenant.businessId);
  const reviewable = await loadReviewableAssets(db, projectId);
  const key = reviewAssetKey(body.asset_type, assetId);
  if (!reviewable.some((a) => reviewAssetKey(a.type, a.id) === key)) {
    return NextResponse.json({ error: "That item isn't part of this project's review." }, { status: 404 });
  }

  const result = await addAssetReviewComment({
    businessId: tenant.businessId,
    projectId,
    assetType: body.asset_type,
    assetId,
    authorUserId: profile.id,
    authorRole,
    body: text,
  });
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ comment: result.comment });
}
