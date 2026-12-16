import { createHash } from "node:crypto";
import { buildSignedPdf } from "@/lib/esign/flatten";
import { createServiceClient } from "@/lib/supabase/server";
import { createTenantServiceClient, type TenantServiceClient } from "@/lib/supabase/tenant-service";
import { getAppSettings } from "@/lib/app-settings";
import { getBusinessPortalOriginById } from "@/lib/portal-url";
import { getPublicHostContext, isActivePublicTenant } from "@/lib/host-resolution";
import { buildStoragePath } from "@/lib/media-upload";
import { mediaDisplayName } from "@/lib/media-display-name";
import { sendBrandedEmail } from "@/lib/email";
import { notifyAdmins } from "@/lib/notifications";
import { parseSignLinkToken, signLinkPath, signSignLinkToken, verifySignLinkToken } from "@/lib/esign/link";
import {
  fieldTypeLabel,
  signedFileName,
  type SignEvent,
  type SignRequestRow,
  type SignRequestSummary,
} from "@/lib/esign/shared";
import type { MediaAsset } from "@/lib/types";

export const SIGN_BUCKET = "project-documents";
/** Resend's attachment limit is 40 MB per email; stay well under it and link instead above this. */
const MAX_ATTACHMENT_BYTES = 15 * 1024 * 1024;

export async function signDb(businessId: string): Promise<TenantServiceClient> {
  return createTenantServiceClient(businessId);
}

export function requestIpFrom(headers: Headers): string | null {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || null;
}

export function appendEvent(row: Pick<SignRequestRow, "events">, event: Omit<SignEvent, "at"> & { at?: string }): SignEvent[] {
  const events = Array.isArray(row.events) ? row.events : [];
  return [...events, { at: event.at ?? new Date().toISOString(), ...event }].slice(-200);
}

export async function signUrlFor(row: Pick<SignRequestRow, "id" | "business_id">): Promise<string> {
  const origin = await getBusinessPortalOriginById(row.business_id);
  return `${origin}${signLinkPath(signSignLinkToken(row.id, row.business_id))}`;
}

export async function summarize(row: SignRequestRow): Promise<SignRequestSummary> {
  return {
    id: row.id,
    media_asset_id: row.media_asset_id,
    signed_media_asset_id: row.signed_media_asset_id,
    status: row.status,
    title: row.title,
    client_name: row.client_name,
    client_email: row.client_email,
    client_viewed_at: row.client_viewed_at,
    sent_at: row.sent_at,
    completed_at: row.completed_at,
    created_at: row.created_at,
    signUrl: row.status === "sent" ? await signUrlFor(row).catch(() => null) : null,
  };
}

export async function loadAsset(db: TenantServiceClient, id: string): Promise<MediaAsset | null> {
  const { data } = await db.from("media_assets").select("*").eq("id", id).maybeSingle();
  return (data as MediaAsset | null) ?? null;
}

export function isPdfAsset(asset: Pick<MediaAsset, "mime_type" | "file_name" | "media_type">): boolean {
  return asset.media_type === "document" && (asset.mime_type === "application/pdf" || asset.file_name.toLowerCase().endsWith(".pdf"));
}

export async function downloadAssetBytes(db: TenantServiceClient, asset: MediaAsset): Promise<Uint8Array> {
  const path = (asset as MediaAsset & { storage_path?: string | null }).storage_path || asset.file_path;
  const { data, error } = await db.raw.storage.from(SIGN_BUCKET).download(path);
  if (error || !data) throw new Error(error?.message || "The PDF couldn't be read from storage.");
  return new Uint8Array(await data.arrayBuffer());
}

export function sha256(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

// ---------------------------------------------------------------------------
// Public link resolution
// ---------------------------------------------------------------------------

export type ResolvedSignRequest = { row: SignRequestRow; businessId: string; businessName: string };

/**
 * Resolve a signing link for the current host. Null (→ 404) for a malformed token, a signature
 * that doesn't match the request's business, a link opened on another business's domain, a
 * draft, or an inactive business — so a link never crosses tenants.
 */
export async function resolvePublicSignRequest(token: string): Promise<ResolvedSignRequest | null> {
  const parsed = parseSignLinkToken(token);
  if (!parsed) return null;
  const host = await getPublicHostContext();
  if (!isActivePublicTenant(host)) return null;
  const db = await createServiceClient();
  const { data } = await db
    .from("document_signature_requests")
    .select("*")
    .eq("id", parsed.requestId)
    .eq("business_id", host.businessId)
    .maybeSingle();
  const row = data as SignRequestRow | null;
  if (!row || row.business_id !== host.businessId || row.status === "draft") return null;
  if (!verifySignLinkToken(token, row.business_id)) return null;
  const { data: business } = await db
    .from("businesses")
    .select("id, name, status")
    .eq("id", row.business_id)
    .is("deleted_at", null)
    .maybeSingle();
  if (!business || business.status !== "active") return null;
  const settings = await getAppSettings(row.business_id);
  return { row, businessId: row.business_id, businessName: settings.business.businessName || business.name };
}

// ---------------------------------------------------------------------------
// Completion
// ---------------------------------------------------------------------------

/**
 * Stamp, save the signed copy beside the original, mark the request complete, then email
 * both parties and notify the business. The row passed in already has every value and the
 * signers' timestamps.
 */
export async function completeSignRequest(
  db: TenantServiceClient,
  row: SignRequestRow
): Promise<{ row: SignRequestRow; asset: MediaAsset }> {
  const source = await loadAsset(db, row.media_asset_id);
  if (!source) throw new Error("The original PDF was deleted.");
  const settings = await getAppSettings(row.business_id);
  const timeZone = settings.workflow?.businessDefaults?.timezone || "America/New_York";
  const businessName = settings.business.businessName || "ShootPortal";
  const documentName = mediaDisplayName(source);
  const sourceBytes = await downloadAssetBytes(db, source);

  const completedAt = new Date().toISOString();
  const withCompletion: SignRequestRow = {
    ...row,
    source_sha256: row.source_sha256 ?? sha256(sourceBytes),
    completed_at: completedAt,
    events: appendEvent(row, { action: "completed", actor: "system", at: completedAt }),
  };
  const signed = await buildSignedPdf(sourceBytes, withCompletion, { businessName, documentName, timeZone });

  const fileName = signedFileName(source.file_name);
  const path = buildStoragePath({ businessId: row.business_id, projectId: row.project_id, fileName });
  const { error: upErr } = await db.raw.storage.from(SIGN_BUCKET).upload(path, signed, { contentType: "application/pdf", upsert: false });
  if (upErr) throw new Error(`The signed PDF couldn't be saved: ${upErr.message}`);

  const { data: asset, error: insErr } = await db
    .from("media_assets")
    .insert({
      project_id: row.project_id,
      file_name: fileName,
      file_path: path,
      storage_path: path,
      file_size: signed.byteLength,
      mime_type: "application/pdf",
      media_type: "document",
      media_source: "upload",
      display_order: source.display_order ?? 0,
      title: `${documentName} (signed)`,
      ...(source.visibility ? { visibility: source.visibility } : {}),
    })
    .select()
    .single();
  if (insErr || !asset) {
    await db.raw.storage.from(SIGN_BUCKET).remove([path]);
    throw new Error(insErr?.message || "The signed PDF couldn't be saved.");
  }

  const { data: updated, error: updErr } = await db
    .from("document_signature_requests")
    .update({
      status: "completed",
      signed_media_asset_id: asset.id,
      signed_sha256: sha256(signed),
      source_sha256: withCompletion.source_sha256,
      completed_at: completedAt,
      events: withCompletion.events,
      updated_at: completedAt,
    })
    .eq("id", row.id)
    .select()
    .single();
  if (updErr || !updated) throw new Error(updErr?.message || "The request couldn't be updated.");

  await sendCompletionEmails(updated as SignRequestRow, { signed, documentName, businessName }).catch((err) =>
    console.error("[esign] completion emails failed", err instanceof Error ? err.message : err)
  );
  return { row: updated as SignRequestRow, asset: asset as MediaAsset };
}

async function sendCompletionEmails(
  row: SignRequestRow,
  info: { signed: Uint8Array; documentName: string; businessName: string }
): Promise<void> {
  const attach = info.signed.byteLength <= MAX_ATTACHMENT_BYTES;
  const attachments = attach
    ? [{ filename: signedFileName(info.documentName.endsWith(".pdf") ? info.documentName : `${info.documentName}.pdf`), content: Buffer.from(info.signed), contentType: "application/pdf" }]
    : undefined;
  const hasClient = row.fields.some((f) => f.signer === "client");

  if (hasClient && row.client_email) {
    const signUrl = await signUrlFor(row);
    await sendBrandedEmail({
      businessId: row.business_id,
      to: row.client_email,
      subject: `Signed: ${info.documentName}`,
      title: "Your signed copy",
      body: attach
        ? `Thanks${row.client_name ? `, ${row.client_name.split(" ")[0]}` : ""}! ${info.businessName} has your signature on "${info.documentName}". Your signed copy is attached.`
        : `Thanks${row.client_name ? `, ${row.client_name.split(" ")[0]}` : ""}! ${info.businessName} has your signature on "${info.documentName}". You can download your signed copy below.`,
      ctaLabel: "View signed document",
      ctaUrl: signUrl,
      attachments,
      emailType: "document_signed",
      analytics: { projectId: row.project_id, emailType: "document_signed" },
    });
  }

  await notifyAdmins({
    businessId: row.business_id,
    projectId: row.project_id,
    type: "document_signed",
    title: hasClient ? `${row.client_name || "Your client"} signed ${info.documentName}` : `${info.documentName} is signed`,
    body: "The signed copy, with its signature certificate, is in the project's Files.",
    link: `/admin/projects/${row.project_id}?tab=media&media=files`,
    sendEmail: true,
  });
}

export async function sendSignRequestEmail(
  row: SignRequestRow,
  opts: { documentName: string; resend?: boolean }
): Promise<{ sent: boolean; error?: string }> {
  if (!row.client_email) return { sent: false, error: "Add the client's email first." };
  const settings = await getAppSettings(row.business_id);
  const businessName = settings.business.businessName || "Your photographer";
  const url = await signUrlFor(row);
  const first = row.client_name?.trim().split(/\s+/)[0];
  const note = row.message?.trim();
  const result = await sendBrandedEmail({
    businessId: row.business_id,
    to: row.client_email,
    subject: `${opts.resend ? "Reminder: " : ""}Please sign ${opts.documentName}`,
    title: "Document ready to sign",
    body: `${first ? `Hi ${first}, ` : ""}${businessName} sent you "${opts.documentName}" to sign. It takes about a minute, and no account is needed.${note ? `\n\n${note}` : ""}`,
    ctaLabel: "Review and sign",
    ctaUrl: url,
    emailType: "signature_request",
    analytics: { projectId: row.project_id, emailType: "signature_request" },
  });
  return { sent: Boolean(result.sent), error: result.sent ? undefined : result.error ?? "The email couldn't be sent." };
}

export { fieldTypeLabel };
