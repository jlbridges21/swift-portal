import { NextResponse } from "next/server";
import {
  canAccessInvoiceProject as allowed,
  draftsDb,
  invoiceActor,
  isMissingDraftsTable,
  parseInvoiceFields,
  DRAFTS_UNAVAILABLE,
} from "@/lib/invoice-drafts";

interface RouteParams {
  params: Promise<{ id: string }>;
}

async function loadDraft(businessId: string, id: string) {
  const db = await draftsDb(businessId);
  const { data, error } = await db.from("invoice_drafts").select("*").eq("id", id).maybeSingle();
  return { db, draft: data as { id: string; project_id: string } | null, error };
}

/** PATCH — save edits to an invoice draft. Sends nothing. */
export async function PATCH(request: Request, { params }: RouteParams) {
  const actor = await invoiceActor();
  if (!actor.ok) return actor.response;
  const { id } = await params;
  const { db, draft, error: loadError } = await loadDraft(actor.businessId, id);
  if (isMissingDraftsTable(loadError)) return NextResponse.json({ error: DRAFTS_UNAVAILABLE }, { status: 400 });
  if (!draft || !(await allowed(actor.profile, draft.project_id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const parsed = parseInvoiceFields(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const { data, error } = await db
    .from("invoice_drafts")
    .update({ ...parsed.fields, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error || !data) return NextResponse.json({ error: error?.message ?? "The draft couldn't be saved." }, { status: 500 });
  return NextResponse.json(data);
}

/** DELETE — discard an invoice draft. Nothing was ever sent, so nothing else changes. */
export async function DELETE(_request: Request, { params }: RouteParams) {
  const actor = await invoiceActor();
  if (!actor.ok) return actor.response;
  const { id } = await params;
  const { db, draft } = await loadDraft(actor.businessId, id);
  if (!draft || !(await allowed(actor.profile, draft.project_id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  await db.from("invoice_drafts").delete().eq("id", id);
  return NextResponse.json({ ok: true });
}
