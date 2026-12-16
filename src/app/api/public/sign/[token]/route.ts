import { NextResponse } from "next/server";
import { allowPublicLinkApi, recordPhotoShareMiss } from "@/lib/public-link-rate-limit";
import { requestIp } from "@/lib/public-pay";
import { appendEvent, completeSignRequest, resolvePublicSignRequest, signDb } from "@/lib/esign/server";
import { fieldTypeLabel, missingRequired, parseSignValues, type SignRequestRow } from "@/lib/esign/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const NO_STORE = { "Cache-Control": "private, no-store" };

/** POST { values, signer_name, consent: true } — the client signs. Stamps and saves the signed copy. */
export async function POST(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const ip = requestIp(request.headers);
  const rate = allowPublicLinkApi(ip, token);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429, headers: { ...NO_STORE, "Retry-After": String(rate.retryAfterSec) } });
  }
  const resolved = await resolvePublicSignRequest(token);
  if (!resolved) {
    recordPhotoShareMiss(ip);
    return NextResponse.json({ error: "Not found" }, { status: 404, headers: NO_STORE });
  }
  let row = resolved.row;
  if (row.status === "completed") return NextResponse.json({ ok: true, status: "completed" }, { headers: NO_STORE });
  if (row.status !== "sent") {
    return NextResponse.json({ error: "This document is no longer available to sign." }, { status: 410, headers: NO_STORE });
  }

  const db = await signDb(resolved.businessId);

  // A signature that was recorded but never finished (stamping failed): finish it now. A very
  // recent one is still being finished by the request that recorded it.
  if (row.client_signed_at && Date.now() - new Date(row.client_signed_at).getTime() < 90_000) {
    return NextResponse.json({ ok: true, status: "processing" }, { headers: NO_STORE });
  }
  if (!row.client_signed_at) {
    const body = (await request.json().catch(() => ({}))) as { values?: unknown; signer_name?: unknown; consent?: unknown };
    if (body.consent !== true) {
      return NextResponse.json({ error: "Please agree to sign electronically." }, { status: 400, headers: NO_STORE });
    }
    const signerName = typeof body.signer_name === "string" ? body.signer_name.trim().slice(0, 120) : "";
    if (!signerName) return NextResponse.json({ error: "Please enter your full name." }, { status: 400, headers: NO_STORE });
    const clientValues = parseSignValues(body.values, row.fields, "client");
    const missing = missingRequired(row.fields, clientValues, "client");
    if (missing.length) {
      return NextResponse.json(
        { error: `Please complete the ${fieldTypeLabel(missing[0].type).toLowerCase()} field.`, field_id: missing[0].id },
        { status: 400, headers: NO_STORE }
      );
    }
    const now = new Date().toISOString();
    const ua = request.headers.get("user-agent")?.slice(0, 300) ?? null;
    // Claim: only one submission wins.
    const { data, error } = await db
      .from("document_signature_requests")
      .update({
        field_values: { ...row.field_values, ...clientValues },
        client_name: signerName,
        client_signed_at: now,
        updated_at: now,
        events: appendEvent(row, { action: "client_signed", actor: "client", name: signerName, email: row.client_email, ip, user_agent: ua, at: now }),
      })
      .eq("id", row.id)
      .eq("status", "sent")
      .is("client_signed_at", null)
      .select()
      .maybeSingle();
    if (error) return NextResponse.json({ error: "Your signature couldn't be saved. Please try again." }, { status: 500, headers: NO_STORE });
    if (!data) return NextResponse.json({ ok: true, status: "completed" }, { headers: NO_STORE });
    row = data as SignRequestRow;
  }

  try {
    await completeSignRequest(db, row);
    return NextResponse.json({ ok: true, status: "completed" }, { headers: NO_STORE });
  } catch (err) {
    console.error("[esign] client completion failed", err);
    return NextResponse.json(
      { error: "Your signature was saved, but the signed copy couldn't be made yet. Please try again in a minute." },
      { status: 500, headers: NO_STORE }
    );
  }
}
