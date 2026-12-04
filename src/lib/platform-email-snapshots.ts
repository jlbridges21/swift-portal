/**
 * Exact copies of emails ShootPortal sends as itself (sendPlatformEmail), for
 * /platform → Sent emails. Table: platform_email_snapshots (migration v149).
 *
 * Reads fall back to Resend's own copy (kept about 30 days), which is then saved
 * here so it outlives Resend's retention. Every write is best-effort: a missing
 * table or failed insert never affects sending.
 */
import { Resend } from "resend";
import { createServiceClient } from "@/lib/supabase/server";

export interface PlatformEmailCopy {
  subject: string;
  html: string;
  from: string | null;
  to: string | null;
  sentAt: string | null;
}

function missingTable(error: { code?: string; message?: string } | null): boolean {
  return Boolean(error && (error.code === "42P01" || error.code === "PGRST205" || /platform_email_snapshots/.test(error.message ?? "")));
}

export async function savePlatformEmailSnapshot(input: {
  resendEmailId?: string | null;
  recipient: string;
  from: string;
  subject: string;
  html: string;
  emailType?: string | null;
  sentAt?: string | null;
}): Promise<void> {
  try {
    const db = await createServiceClient();
    const row = {
      resend_email_id: input.resendEmailId ?? null,
      recipient: input.recipient,
      from_header: input.from,
      subject: input.subject,
      html: input.html,
      email_type: input.emailType ?? null,
      ...(input.sentAt ? { created_at: input.sentAt } : {}),
    };
    const { error } = input.resendEmailId
      ? await db.from("platform_email_snapshots").upsert(row, { onConflict: "resend_email_id", ignoreDuplicates: true })
      : await db.from("platform_email_snapshots").insert(row);
    if (error && !missingTable(error)) console.warn("[platform-email-snapshots] save failed:", error.message);
  } catch (err) {
    console.warn("[platform-email-snapshots] save failed:", err instanceof Error ? err.message : err);
  }
}

export async function loadSavedPlatformEmail(resendEmailId: string): Promise<PlatformEmailCopy | null> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("platform_email_snapshots")
      .select("subject, html, from_header, recipient, created_at")
      .eq("resend_email_id", resendEmailId)
      .limit(1)
      .maybeSingle();
    if (error || !data?.html) return null;
    return { subject: data.subject, html: data.html, from: data.from_header, to: data.recipient, sentAt: data.created_at };
  } catch {
    return null;
  }
}

export type ResendDelivery = { lastEvent: string | null };

/**
 * Resend's copy of a platform email (only mail tagged email_identity=platform).
 * Also returns Resend's latest delivery event (delivered, opened, bounced…).
 */
export async function loadPlatformEmailFromResend(
  resendEmailId: string
): Promise<{ copy: PlatformEmailCopy | null; delivery: ResendDelivery | null }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { copy: null, delivery: null };
  try {
    const { data, error } = await new Resend(apiKey).emails.get(resendEmailId);
    if (error || !data) return { copy: null, delivery: null };
    const identity = data.tags?.find((t) => t.name === "email_identity")?.value;
    if (identity !== "platform") return { copy: null, delivery: null };
    const delivery = { lastEvent: (data as { last_event?: string | null }).last_event ?? null };
    if (!data.html) return { copy: null, delivery };
    return {
      copy: {
        subject: data.subject,
        html: data.html,
        from: data.from ?? null,
        to: data.to?.join(", ") ?? null,
        sentAt: data.created_at ?? null,
      },
      delivery,
    };
  } catch {
    return { copy: null, delivery: null };
  }
}
