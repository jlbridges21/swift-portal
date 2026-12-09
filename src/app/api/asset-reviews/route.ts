import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getProfile } from "@/lib/auth";
import { logProjectActivity } from "@/lib/activity";
import { idempotencyKey } from "@/lib/idempotency";
import { setProjectStatus } from "@/lib/status-automation";
import { notifyAdmins } from "@/lib/notifications";
import { getAppSettings } from "@/lib/app-settings";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { isOwnerAdmin, staffCan } from "@/lib/staff-access";
import { portalLink, resolveProjectMessageTemplate } from "@/lib/workflow";
import { canAccessProject, resolveProjectAccess } from "@/lib/project-access";
import type { TenantServiceClient } from "@/lib/supabase/tenant-service";
import { normalizeStatus } from "@/lib/constants";
import { loadReviewableAssets } from "@/lib/asset-review-comments";
import {
  REVIEW_LOCKED_MESSAGE,
  isDeliverableReviewLocked,
  isReviewAssetType,
  isReviewStage,
  reviewAssetKey,
  type ReviewAssetType,
} from "@/lib/asset-review-shared";

export async function GET(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const projectId = new URL(request.url).searchParams.get("project_id");
  if (!projectId) return NextResponse.json({ error: "project_id required" }, { status: 400 });

  if (!(await canAccessProject(profile, projectId))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const supabase = await createClient();
  let query = supabase
    .from("asset_reviews")
    .select("*")
    .eq("project_id", projectId);
  if (profile.business_id) {
    query = query.eq("business_id", profile.business_id);
  }
  const { data, error } = await query;

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

/** Every client-visible deliverable approved (hidden items and switched-off sections don't count). */
async function checkAllApproved(db: TenantServiceClient, projectId: string) {
  const [assets, { data: reviews }] = await Promise.all([
    loadReviewableAssets(db, projectId),
    db.from("asset_reviews").select("asset_type, asset_id, status").eq("project_id", projectId),
  ]);
  if (assets.length === 0) return false;
  const reviewMap = new Map((reviews ?? []).map((r) => [reviewAssetKey(r.asset_type as string, r.asset_id as string), r.status]));
  return assets.every((a) => reviewMap.get(reviewAssetKey(a.type, a.id)) === "approved");
}

type ReviewProjectRow = {
  status: string;
  deliverables_approved_at: string | null;
  property_address: string | null;
  project_name: string | null;
};

/**
 * The client took an approval back (or asked for changes) after everything had been approved:
 * the project goes back to review and the "all approved" stamp is cleared, so approving again
 * moves it forward again. Callers check the paid lock first.
 */
async function reopenReview(db: TenantServiceClient, projectId: string, project: ReviewProjectRow, userId: string, reason: string) {
  if (normalizeStatus(project.status) === "awaiting_payment") {
    await setProjectStatus({
      projectId,
      status: "ready_for_review",
      userId,
      activityType: "deliverables_reopened",
      activityDescription: reason,
      skipIfSame: true,
      // Workflow automations never move backward on their own; this is the client's explicit choice.
      manualOverride: true,
    });
  }
  if (project.deliverables_approved_at) {
    await db
      .from("projects")
      .update({ deliverables_approved_at: null, deliverables_approved_by: null })
      .eq("id", projectId);
  }
}

function shortPlace(project: ReviewProjectRow) {
  const address = project.property_address?.trim();
  if (address) {
    const comma = address.indexOf(",");
    return comma > 0 ? address.slice(0, comma).trim() : address;
  }
  return project.project_name?.trim() || "a project";
}

/**
 * Client approvals.
 *
 * Body (one item):  { project_id, asset_type, asset_id, status: "approved" | "rejected" | "pending", feedback? }
 * Body (several):   { project_id, items: [{ asset_type, asset_id }], status: "approved" }  ("Approve all remaining")
 *
 * "pending" un-approves (the row is deleted, so the item reads as not reviewed everywhere).
 * Un-approving or asking for changes after everything was approved returns the project to review,
 * but only while it is unpaid: once paid or delivered, approvals are locked.
 */
export async function POST(request: Request) {
  const profile = await getProfile();
  if (!profile || !profile.client_id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const projectId = typeof body.project_id === "string" ? body.project_id : null;
  const status = body.status;
  const feedback = typeof body.feedback === "string" && body.feedback.trim() ? body.feedback.trim().slice(0, 4000) : null;

  if (status !== "approved" && status !== "rejected" && status !== "pending") {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  let items: { asset_type: ReviewAssetType; asset_id: string }[] = [];
  if (Array.isArray(body.items)) {
    if (status !== "approved") {
      return NextResponse.json({ error: "Only approvals can be sent in bulk" }, { status: 400 });
    }
    for (const raw of body.items.slice(0, 1000)) {
      const it = raw as { asset_type?: unknown; asset_id?: unknown };
      if (!isReviewAssetType(it?.asset_type) || typeof it.asset_id !== "string") {
        return NextResponse.json({ error: "Invalid items" }, { status: 400 });
      }
      items.push({ asset_type: it.asset_type, asset_id: it.asset_id });
    }
  } else if (isReviewAssetType(body.asset_type) && typeof body.asset_id === "string") {
    items = [{ asset_type: body.asset_type, asset_id: body.asset_id }];
  }

  if (!projectId || items.length === 0) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Only the project's own clients approve: not share viewers, not the business.
  const access = await resolveProjectAccess(profile, projectId, { tenantBusinessId: tenant.businessId });
  if (!access.allowed || access.kind !== "assigned_client") {
    return NextResponse.json({ error: "Project not found or access denied" }, { status: 404 });
  }

  const db = await createTenantServiceClient(tenant.businessId);

  const [{ data: projectData }, { data: payments }, reviewable] = await Promise.all([
    db
      .from("projects")
      .select("status, deliverables_approved_at, property_address, project_name")
      .eq("id", projectId)
      .maybeSingle(),
    db.from("payments").select("status, paid_at, processing_started_at, updated_at").eq("project_id", projectId),
    loadReviewableAssets(db, projectId),
  ]);
  const project = projectData as ReviewProjectRow | null;
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

  const allowed = new Map(reviewable.map((a) => [reviewAssetKey(a.type, a.id), a]));
  items = items.filter((it) => allowed.has(reviewAssetKey(it.asset_type, it.asset_id)));
  if (items.length === 0) {
    return NextResponse.json({ error: "That item isn't part of this project's review." }, { status: 404 });
  }

  const locked = isDeliverableReviewLocked({
    status: project.status,
    deliverablesApprovedAt: project.deliverables_approved_at,
    payments: (payments ?? []) as { status: string; paid_at: string | null }[],
  });
  if (locked && status !== "approved") {
    return NextResponse.json({ error: REVIEW_LOCKED_MESSAGE, locked: true }, { status: 409 });
  }
  if (!isReviewStage(project.status) && !locked) {
    return NextResponse.json({ error: "This project isn't in review right now." }, { status: 409 });
  }

  const firstName = (profile.full_name?.trim() || profile.email?.split("@")[0] || "Your client").split(/\s+/)[0];
  const place = shortPlace(project);

  if (status === "pending") {
    const item = items[0];
    const { data: existing } = await db
      .from("asset_reviews")
      .select("status")
      .eq("project_id", projectId)
      .eq("asset_type", item.asset_type)
      .eq("asset_id", item.asset_id)
      .maybeSingle();
    const { error } = await db
      .from("asset_reviews")
      .delete()
      .eq("project_id", projectId)
      .eq("asset_type", item.asset_type)
      .eq("asset_id", item.asset_id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    if (existing?.status === "approved") {
      const label = allowed.get(reviewAssetKey(item.asset_type, item.asset_id))?.label ?? item.asset_type;
      await reopenReview(db, projectId, project, profile.id, `Client un-approved ${label}`);
      await logProjectActivity("asset_unapproved", `Deliverable un-approved (${label})`, {
        businessId: tenant.businessId,
        projectId,
        userId: profile.id,
        metadata: { asset_type: item.asset_type, asset_id: item.asset_id, status: "pending" },
      });
      await notifyAdmins({
        businessId: tenant.businessId,
        type: "revision_requested",
        eventKey: "revision_requested",
        title: `${firstName} un-approved ${place}, ${label}`,
        body: "It's back to waiting for their approval.",
        link: `/admin/projects/${projectId}?review=comments`,
        projectId,
        sendEmail: false,
        sendPush: false,
      });
    }
    return NextResponse.json({
      id: null,
      project_id: projectId,
      asset_type: item.asset_type,
      asset_id: item.asset_id,
      status: "pending",
      feedback: null,
    });
  }

  const reviewedAt = new Date().toISOString();
  const rows = items.map((it) => ({
    project_id: projectId,
    asset_type: it.asset_type,
    asset_id: it.asset_id,
    status,
    // Feedback is only written when sent, so approving never wipes an earlier note.
    ...(feedback && items.length === 1 ? { feedback } : {}),
    reviewed_by: profile.id,
    reviewed_at: reviewedAt,
  }));
  const { data: saved, error } = await db
    .from("asset_reviews")
    .upsert(rows, { onConflict: "project_id,asset_type,asset_id" })
    .select();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const actionLabel = status === "approved" ? "approved" : "flagged for changes";
  await logProjectActivity(
    "asset_reviewed",
    items.length > 1 ? `${items.length} deliverables ${actionLabel}` : `Deliverable ${actionLabel}`,
    {
      businessId: tenant.businessId,
      projectId,
      userId: profile.id,
      idempotencyKey:
        items.length > 1
          ? idempotencyKey("asset_review_bulk", projectId, status, reviewedAt)
          : idempotencyKey("asset_review", projectId, items[0].asset_type, items[0].asset_id, status),
      metadata: items.length > 1 ? { count: items.length, status } : { ...items[0], status },
    }
  );

  if (status === "rejected") {
    const label = allowed.get(reviewAssetKey(items[0].asset_type, items[0].asset_id))?.label ?? items[0].asset_type;
    await reopenReview(db, projectId, project, profile.id, "Deliverable feedback submitted, returned to review");

    await notifyAdmins({
      businessId: tenant.businessId,
      type: "revision_requested",
      eventKey: "revision_requested",
      title: `${firstName} asked for changes on ${place}, ${label}`,
      body: feedback || "Open the project to see their comments.",
      link: `/admin/projects/${projectId}?review=comments`,
      projectId,
    });
  } else if (!locked) {
    const allApproved = await checkAllApproved(db, projectId);
    if (allApproved && !project.deliverables_approved_at) {
      // Claim the "all approved" moment first, so two quick approvals can't both advance the project.
      const { data: claimed } = await db
        .from("projects")
        .update({ deliverables_approved_at: reviewedAt, deliverables_approved_by: profile.id })
        .eq("id", projectId)
        .is("deliverables_approved_at", null)
        .select("id")
        .maybeSingle();
      if (claimed) {
        await setProjectStatus({
          projectId,
          status: "awaiting_payment",
          userId: profile.id,
          activityType: "deliverables_approved",
          activityDescription: "All deliverables approved",
          notifyAdmin: true,
          notifyClient: true,
          clientTitle: "Final Payment",
          clientBody: "Thank you! Complete your final payment to unlock all downloads.",
          link: `/dashboard/projects/${projectId}#payments`,
          // Per approval round: un-approving and approving again must advance the project again.
          idempotencyKey: idempotencyKey("project", projectId, "deliverables_approved", reviewedAt),
        });
      }
    }
  }

  const list = (saved ?? []) as Record<string, unknown>[];
  return NextResponse.json(items.length > 1 || Array.isArray(body.items) ? { reviews: list } : list[0] ?? null);
}

export async function PATCH(request: Request) {
  const profile = await getProfile();
  if (!profile || !(isOwnerAdmin(profile) || staffCan(profile, "projects.edit"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { project_id, action } = body;

  if (!project_id || action !== "send_for_review") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  const db = await createTenantServiceClient(tenant.businessId);
  const appSettings = await getAppSettings(tenant.businessId);
  const { data: project } = await db
    .from("projects")
    .select("status")
    .eq("id", project_id)
    .single();

  if (project?.status === "ready_for_review") {
    return NextResponse.json({ success: true, alreadySent: true });
  }

  await setProjectStatus({
    projectId: project_id,
    status: "ready_for_review",
    userId: profile.id,
    activityType: "sent_for_review",
    activityDescription: "Deliverables sent for client review",
    notifyClient: appSettings.workflow.deliverables.notifyClientWhenReady,
    clientTitle: "Review Your Deliverables",
    clientBody: await resolveProjectMessageTemplate(
      appSettings.workflow,
      "deliverables_ready",
      project_id,
      { portal_link: await portalLink(`/dashboard/projects/${project_id}#deliverables`, tenant.businessId) },
      "Preview your photos, videos, and tours. Approve each item when you're satisfied."
    ),
    link: `/dashboard/projects/${project_id}#deliverables`,
    idempotencyKey: idempotencyKey("project", project_id, "send_for_review"),
    manualOverride: true,
    clientEventKey: "deliverables_ready",
  });

  await db
    .from("projects")
    .update({ deliverables_approved_at: null, deliverables_approved_by: null })
    .eq("id", project_id);

  return NextResponse.json({ success: true });
}
