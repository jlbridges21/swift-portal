import { NextResponse } from "next/server";
import { canAccessSignProject, signActor } from "@/lib/esign/admin";
import {
  appendEvent,
  completeSignRequest,
  downloadAssetBytes,
  loadAsset,
  requestIpFrom,
  sendSignRequestEmail,
  sha256,
  signDb,
  signUrlFor,
  summarize,
} from "@/lib/esign/server";
import {
  fieldTypeLabel,
  hasClientFields,
  missingRequired,
  parseSignFields,
  parseSignValues,
  type SignRequestRow,
} from "@/lib/esign/shared";
import { mediaDisplayName } from "@/lib/media-display-name";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function loadOwned(id: string) {
  const actor = await signActor();
  if (!actor.ok) return { ok: false as const, response: actor.response };
  const db = await signDb(actor.businessId);
  const { data } = await db.from("document_signature_requests").select("*").eq("id", id).maybeSingle();
  const row = data as SignRequestRow | null;
  if (!row || !(await canAccessSignProject(actor.profile, row.project_id))) {
    return { ok: false as const, response: NextResponse.json({ error: "Not found" }, { status: 404 }) };
  }
  return { ok: true as const, actor, db, row };
}

/** GET — the full request for the editor (fields + the owner's own values). */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const loaded = await loadOwned(id);
  if (!loaded.ok) return loaded.response;
  return NextResponse.json({ request: loaded.row, summary: await summarize(loaded.row) });
}

/**
 * PATCH { action, fields?, owner_values?, client_name?, client_email?, message? }
 *   save    keep the draft
 *   send    owner fields filled → email the client a signing link
 *   finish  no client fields: stamp now and save the signed copy
 *   resend  email the link again
 *   void    cancel a draft or an unsigned request
 */
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const loaded = await loadOwned(id);
  if (!loaded.ok) return loaded.response;
  const { actor, db } = loaded;
  let row = loaded.row;
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const action = typeof body.action === "string" ? body.action : "save";
  const now = new Date().toISOString();
  const ip = requestIpFrom(request.headers);
  const ua = request.headers.get("user-agent")?.slice(0, 300) ?? null;

  if (action === "void") {
    if (row.status === "completed") return NextResponse.json({ error: "A signed document can't be cancelled." }, { status: 400 });
    const { data, error } = await db
      .from("document_signature_requests")
      .update({ status: "voided", updated_at: now, events: appendEvent(row, { action: "voided", actor: "owner", email: actor.profile.email, ip }) })
      .eq("id", row.id)
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ request: data, summary: await summarize(data as SignRequestRow) });
  }

  if (action === "resend") {
    if (row.status !== "sent") return NextResponse.json({ error: "Only a request waiting for a signature can be sent again." }, { status: 400 });
    const asset = await loadAsset(db, row.media_asset_id);
    const result = await sendSignRequestEmail(row, { documentName: asset ? mediaDisplayName(asset) : row.title, resend: true });
    if (!result.sent) return NextResponse.json({ error: result.error }, { status: 502 });
    const { data } = await db
      .from("document_signature_requests")
      .update({ updated_at: now, events: appendEvent(row, { action: "resent", actor: "owner", email: row.client_email, ip }) })
      .eq("id", row.id)
      .select()
      .single();
    return NextResponse.json({ request: data ?? row, summary: await summarize((data ?? row) as SignRequestRow) });
  }

  if (row.status !== "draft") {
    return NextResponse.json({ error: "This document was already sent. Cancel it to make changes." }, { status: 409 });
  }

  // Editable draft: fields, the owner's values, the recipient.
  const asset = await loadAsset(db, row.media_asset_id);
  if (!asset) return NextResponse.json({ error: "The original PDF was deleted." }, { status: 404 });
  const pageCount = typeof body.page_count === "number" ? body.page_count : undefined;
  const parsedFields = body.fields === undefined ? { ok: true as const, fields: row.fields } : parseSignFields(body.fields, pageCount);
  if (!parsedFields.ok) return NextResponse.json({ error: parsedFields.error }, { status: 400 });
  const fields = parsedFields.fields;
  const ownerValues = parseSignValues(body.owner_values ?? row.field_values, fields, "owner");
  const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : undefined);
  const clientName = text(body.client_name, 120) ?? row.client_name ?? "";
  const clientEmail = (text(body.client_email, 200) ?? row.client_email ?? "").toLowerCase();
  const message = text(body.message, 1000) ?? row.message ?? "";

  const patch: Partial<SignRequestRow> = {
    fields,
    field_values: ownerValues,
    client_name: clientName || null,
    client_email: clientEmail || null,
    message: message || null,
    updated_at: now,
  };

  if (action === "send" || action === "finish") {
    if (fields.length === 0) return NextResponse.json({ error: "Add at least one field first." }, { status: 400 });
    const missing = missingRequired(fields, ownerValues, "owner");
    if (missing.length) {
      return NextResponse.json(
        { error: `Fill in your ${fieldTypeLabel(missing[0].type).toLowerCase()} field${missing.length > 1 ? "s" : ""} first.`, field_id: missing[0].id },
        { status: 400 }
      );
    }
    const clientFields = hasClientFields(fields);
    if (action === "send" && !clientFields) return NextResponse.json({ error: "Add a field for your client to fill in." }, { status: 400 });
    if (action === "finish" && clientFields) return NextResponse.json({ error: "This document has client fields. Send it instead." }, { status: 400 });
    if (action === "send" && (!clientName || !EMAIL_RE.test(clientEmail))) {
      return NextResponse.json({ error: "Add the client's name and a valid email." }, { status: 400 });
    }

    let events = row.events;
    const ownerFields = fields.some((f) => f.signer === "owner");
    if (ownerFields) {
      patch.owner_signed_at = now;
      patch.owner_name = row.owner_name || actor.profile.full_name || actor.profile.email || null;
      patch.owner_email = row.owner_email || actor.profile.email || null;
      events = appendEvent({ events }, { action: "owner_signed", actor: "owner", name: patch.owner_name, email: patch.owner_email, ip, user_agent: ua, at: now });
    }
    try {
      patch.source_sha256 = sha256(await downloadAssetBytes(db, asset));
    } catch (err) {
      return NextResponse.json({ error: err instanceof Error ? err.message : "The PDF couldn't be read." }, { status: 500 });
    }

    if (action === "send") {
      patch.status = "sent";
      patch.sent_at = now;
      events = appendEvent({ events }, { action: "sent", actor: "owner", name: clientName, email: clientEmail, ip, at: now });
    }
    patch.events = events;
  }

  const { data, error } = await db.from("document_signature_requests").update(patch).eq("id", row.id).select().single();
  if (error || !data) return NextResponse.json({ error: error?.message ?? "Couldn't save." }, { status: 500 });
  row = data as SignRequestRow;

  if (action === "send") {
    const result = await sendSignRequestEmail(row, { documentName: mediaDisplayName(asset) });
    return NextResponse.json({
      request: row,
      summary: await summarize(row),
      emailSent: result.sent,
      emailError: result.error ?? null,
      signUrl: await signUrlFor(row),
    });
  }

  if (action === "finish") {
    try {
      const done = await completeSignRequest(db, row);
      return NextResponse.json({ request: done.row, summary: await summarize(done.row), signedAsset: done.asset });
    } catch (err) {
      console.error("[esign] finish failed", err);
      return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't finish signing." }, { status: 500 });
    }
  }

  return NextResponse.json({ request: row, summary: await summarize(row) });
}
