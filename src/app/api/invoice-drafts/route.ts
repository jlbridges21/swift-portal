import { NextResponse } from "next/server";
import {
  DRAFTS_UNAVAILABLE,
  canAccessInvoiceProject,
  draftsDb,
  invoiceActor,
  isMissingDraftsTable,
  parseInvoiceFields,
} from "@/lib/invoice-drafts";

/** GET ?project_id — this project's unsent invoice drafts (business only; clients never see them). */
export async function GET(request: Request) {
  const actor = await invoiceActor();
  if (!actor.ok) return actor.response;
  const projectId = new URL(request.url).searchParams.get("project_id");
  if (!(await canAccessInvoiceProject(actor.profile, projectId))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const db = await draftsDb(actor.businessId);
  const { data, error } = await db
    .from("invoice_drafts")
    .select("*")
    .eq("project_id", projectId!)
    .order("updated_at", { ascending: false });
  if (isMissingDraftsTable(error)) return NextResponse.json({ drafts: [], available: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ drafts: data ?? [], available: true });
}

/** POST — save a new invoice draft. Sends nothing and creates nothing the client can see. */
export async function POST(request: Request) {
  const actor = await invoiceActor();
  if (!actor.ok) return actor.response;
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  if (!(await canAccessInvoiceProject(actor.profile, body.project_id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const parsed = parseInvoiceFields(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const db = await draftsDb(actor.businessId);
  const quoteId = typeof body.quote_id === "string" && body.quote_id ? body.quote_id : null;
  if (quoteId) {
    const { data: quote } = await db.from("project_quotes").select("project_id").eq("id", quoteId).maybeSingle();
    if (!quote || quote.project_id !== body.project_id) return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const { data, error } = await db
    .from("invoice_drafts")
    .insert({ project_id: body.project_id, quote_id: quoteId, created_by: actor.profile.id, ...parsed.fields })
    .select()
    .single();
  if (isMissingDraftsTable(error)) return NextResponse.json({ error: DRAFTS_UNAVAILABLE, code: "drafts_unavailable" }, { status: 400 });
  if (error || !data) return NextResponse.json({ error: error?.message ?? "The draft couldn't be saved." }, { status: 500 });
  return NextResponse.json(data);
}
