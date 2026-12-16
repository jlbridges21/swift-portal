import { NextResponse } from "next/server";
import { canAccessSignProject, signActor } from "@/lib/esign/admin";
import { appendEvent, isPdfAsset, loadAsset, signDb, summarize } from "@/lib/esign/server";
import { SIGNATURES_UNAVAILABLE, isMissingSignaturesTable, type SignRequestRow } from "@/lib/esign/shared";
import { mediaDisplayName } from "@/lib/media-display-name";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET ?project_id — this project's signing requests (no field values), newest first. */
export async function GET(request: Request) {
  const actor = await signActor();
  if (!actor.ok) return actor.response;
  const projectId = new URL(request.url).searchParams.get("project_id");
  if (!(await canAccessSignProject(actor.profile, projectId))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const db = await signDb(actor.businessId);
  const { data, error } = await db
    .from("document_signature_requests")
    .select("*")
    .eq("project_id", projectId!)
    .neq("status", "voided")
    .order("created_at", { ascending: false });
  if (isMissingSignaturesTable(error)) return NextResponse.json({ requests: [], available: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const requests = await Promise.all(((data ?? []) as SignRequestRow[]).map(summarize));
  return NextResponse.json({ requests, available: true });
}

/**
 * POST { media_asset_id } — open the editor for a PDF: returns its draft, creating one when
 * there's none. A PDF already out for signature returns that request instead.
 */
export async function POST(request: Request) {
  const actor = await signActor();
  if (!actor.ok) return actor.response;
  const body = (await request.json().catch(() => ({}))) as { media_asset_id?: unknown };
  const assetId = typeof body.media_asset_id === "string" ? body.media_asset_id : "";
  const db = await signDb(actor.businessId);
  const asset = assetId ? await loadAsset(db, assetId) : null;
  if (!asset?.project_id || !(await canAccessSignProject(actor.profile, asset.project_id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (!isPdfAsset(asset)) return NextResponse.json({ error: "Only PDFs can be signed." }, { status: 400 });

  const { data: existing, error: findErr } = await db
    .from("document_signature_requests")
    .select("*")
    .eq("media_asset_id", asset.id)
    .in("status", ["draft", "sent"])
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (isMissingSignaturesTable(findErr)) {
    return NextResponse.json({ error: SIGNATURES_UNAVAILABLE, code: "signatures_unavailable" }, { status: 400 });
  }
  if (findErr) return NextResponse.json({ error: findErr.message }, { status: 500 });
  if (existing) return NextResponse.json({ request: existing });

  const { data: project } = await db
    .from("projects")
    .select("id, clients:client_id(full_name, name, email)")
    .eq("id", asset.project_id)
    .maybeSingle();
  const client = (project as { clients?: { full_name?: string | null; name?: string | null; email?: string | null } | null } | null)
    ?.clients;

  const now = new Date().toISOString();
  const ownerName = actor.profile.full_name?.trim() || null;
  const { data, error } = await db
    .from("document_signature_requests")
    .insert({
      project_id: asset.project_id,
      media_asset_id: asset.id,
      title: mediaDisplayName(asset),
      status: "draft",
      fields: [],
      field_values: {},
      owner_name: ownerName,
      owner_email: actor.profile.email ?? null,
      client_name: client?.full_name?.trim() || client?.name?.trim() || null,
      client_email: client?.email?.trim() || null,
      created_by: actor.profile.id,
      events: appendEvent({ events: [] }, { action: "created", actor: "owner", name: ownerName, email: actor.profile.email ?? null, at: now }),
    })
    .select()
    .single();
  if (isMissingSignaturesTable(error)) {
    return NextResponse.json({ error: SIGNATURES_UNAVAILABLE, code: "signatures_unavailable" }, { status: 400 });
  }
  if (error || !data) return NextResponse.json({ error: error?.message ?? "Couldn't start the request." }, { status: 500 });
  return NextResponse.json({ request: data });
}
