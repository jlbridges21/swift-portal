/**
 * Exact copies of sent client emails, for "Preview email" in Project activity.
 *
 * sendBrandedEmail saves the subject + HTML it hands to Resend (email_snapshots,
 * migration v141). Older emails, or any sent before the migration, fall back to
 * Resend's own copy of the message, which Resend keeps for a limited time.
 */
import { Resend } from "resend";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";

export interface EmailSnapshot {
  subject: string;
  html: string;
  from: string | null;
  to: string | null;
  sentAt: string | null;
}

export async function saveEmailSnapshot(input: {
  businessId: string;
  resendEmailId?: string | null;
  projectId?: string | null;
  recipient: string;
  from: string;
  subject: string;
  html: string;
}): Promise<void> {
  try {
    const db = await createTenantServiceClient(input.businessId);
    const { error } = await db.from("email_snapshots").insert({
      resend_email_id: input.resendEmailId ?? null,
      project_id: input.projectId ?? null,
      recipient: input.recipient,
      from_header: input.from,
      subject: input.subject,
      html: input.html,
    });
    if (error && error.code !== "42P01" && !/email_snapshots/.test(error.message)) {
      console.warn("[email-snapshots] save failed:", error.message);
    }
  } catch (err) {
    console.warn("[email-snapshots] save failed:", err instanceof Error ? err.message : err);
  }
}

async function loadFromResend(businessId: string, resendEmailId: string): Promise<EmailSnapshot | null> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  try {
    const { data, error } = await new Resend(apiKey).emails.get(resendEmailId);
    if (error || !data?.html) return null;
    // Only this business's own mail (every send is tagged with business_id).
    const tagged = data.tags?.find((t) => t.name === "business_id")?.value;
    if (tagged !== businessId) return null;
    return {
      subject: data.subject,
      html: data.html,
      from: data.from ?? null,
      to: data.to?.join(", ") ?? null,
      sentAt: data.created_at ?? null,
    };
  } catch {
    return null;
  }
}

export async function getEmailSnapshot(
  businessId: string,
  resendEmailId: string,
  projectId?: string | null
): Promise<EmailSnapshot | null> {
  try {
    const db = await createTenantServiceClient(businessId);
    let query = db
      .from("email_snapshots")
      .select("subject, html, from_header, recipient, created_at")
      .eq("resend_email_id", resendEmailId);
    if (projectId) query = query.eq("project_id", projectId);
    const { data } = await query.order("created_at", { ascending: false }).limit(1).maybeSingle();
    const row = data as
      | { subject: string; html: string; from_header: string | null; recipient: string | null; created_at: string }
      | null;
    if (row?.html) {
      return {
        subject: row.subject,
        html: row.html,
        from: row.from_header,
        to: row.recipient,
        sentAt: row.created_at,
      };
    }
  } catch {
    /* table missing (v141 not applied): try Resend */
  }
  return loadFromResend(businessId, resendEmailId);
}
