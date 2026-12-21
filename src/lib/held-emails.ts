/**
 * Automated client emails held for the business to confirm (migration v143).
 *
 * When a business owner or team member's own action in the portal triggers an automated
 * client email (status change, shoot proposed, invoice created…), the admin UI marks its
 * requests with HOLD_EMAILS_HEADER. sendClientEmailNotification then stores the fully
 * rendered email here instead of sending it, and the admin UI shows a preview with
 * "Send email to client" / "Don't send". Sending uses the exact HTML that was previewed.
 *
 * Emails triggered without a business user (client actions, Stripe webhooks, cron) send
 * right away, as before. If the table is missing, everything sends right away.
 */
import { headers } from "next/headers";
import { getProfile } from "@/lib/auth";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { sendBrandedEmail, type EmailAttachment, type SendEmailOptions } from "@/lib/email";

export const HOLD_EMAILS_HEADER = "x-sp-confirm-emails";

/**
 * How long an unanswered email keeps asking (e.g. the page was reloaded mid-question). Closing the
 * window answers "Don't send", so this only covers interrupted asks.
 */
const HOLD_WINDOW_MS = 60 * 60 * 1000;

/**
 * Emails held within this many ms of each other for one project come from the same change
 * (one per client contact). An older unanswered ask for the project is replaced by a newer change.
 */
const SAME_CHANGE_MS = 15_000;

type StoredAttachment = { filename: string; contentBase64: string; contentType?: string };
type StoredPayload = Omit<SendEmailOptions, "businessId" | "attachments" | "prebuiltHtml"> & {
  attachments?: StoredAttachment[];
};

export interface HeldEmail {
  id: string;
  projectId: string | null;
  label: string | null;
  to: string;
  subject: string;
  html: string;
  createdAt: string;
}

/** The business user whose request should hold emails for confirmation, or null to send now. */
export async function holdingActor(businessId: string): Promise<{ profileId: string } | null> {
  try {
    const h = await headers();
    if (h.get(HOLD_EMAILS_HEADER) !== "1") return null;
    const profile = await getProfile();
    if (!profile) return null;
    const isBusinessUser =
      profile.role === "super_admin" ||
      ((profile.role === "admin" || profile.role === "staff") && profile.business_id === businessId);
    return isBusinessUser ? { profileId: profile.id } : null;
  } catch {
    // Outside a request (cron, webhook, background work): send normally.
    return null;
  }
}

function isMissingTable(error: { message?: string; code?: string } | null | undefined): boolean {
  return Boolean(error && (error.code === "42P01" || error.code === "PGRST205" || /held_client_emails/.test(error.message ?? "")));
}

/** Store a rendered email for confirmation. null = couldn't hold (caller sends it now). */
export async function holdClientEmail(input: {
  businessId: string;
  createdBy: string;
  projectId?: string | null;
  label?: string | null;
  html: string;
  send: Omit<SendEmailOptions, "businessId" | "prebuiltHtml">;
}): Promise<string | null> {
  try {
    const { attachments, ...rest } = input.send;
    const payload: StoredPayload = {
      ...rest,
      attachments: attachments?.map((a: EmailAttachment) => ({
        filename: a.filename,
        contentBase64: a.content.toString("base64"),
        contentType: a.contentType,
      })),
    };
    const db = await createTenantServiceClient(input.businessId);
    // One ask per stage change. Every change asks again (moving back into a stage asks again),
    // and a newer change replaces an older unanswered ask for the same project.
    if (input.projectId) {
      const sameChangeSince = new Date(Date.now() - SAME_CHANGE_MS).toISOString();
      // The same change triggering the same email twice (a retried save): keep the one ask.
      const { data: dup } = await db
        .from("held_client_emails")
        .select("id")
        .eq("project_id", input.projectId)
        .eq("recipient", input.send.to)
        .eq("subject", input.send.subject)
        .eq("status", "held")
        .gte("created_at", sameChangeSince)
        .limit(1)
        .maybeSingle();
      if (dup) return (dup as { id: string }).id;
      // Unanswered asks for this project from an earlier change (another stage's email, or this
      // one from before) are out of date now: drop them (not sent).
      const decided = { status: "discarded", decided_at: new Date().toISOString() };
      await db.from("held_client_emails").update(decided).eq("project_id", input.projectId).eq("status", "held").neq("subject", input.send.subject);
      await db.from("held_client_emails").update(decided).eq("project_id", input.projectId).eq("status", "held").lt("created_at", sameChangeSince);
    }
    const { data, error } = await db
      .from("held_client_emails")
      .insert({
        project_id: input.projectId ?? null,
        created_by: input.createdBy,
        email_label: input.label ?? null,
        recipient: input.send.to,
        subject: input.send.subject,
        html: input.html,
        payload,
      })
      .select("id")
      .single();
    if (error) {
      if (!isMissingTable(error)) console.warn("[held-emails] hold failed, sending now:", error.message);
      return null;
    }
    return (data as { id: string }).id;
  } catch (err) {
    console.warn("[held-emails] hold failed, sending now:", err instanceof Error ? err.message : err);
    return null;
  }
}

export async function listHeldEmails(businessId: string, profileId: string): Promise<HeldEmail[]> {
  try {
    const db = await createTenantServiceClient(businessId);
    const { data, error } = await db
      .from("held_client_emails")
      .select("id, project_id, email_label, recipient, subject, html, created_at")
      .eq("created_by", profileId)
      .eq("status", "held")
      .gte("created_at", new Date(Date.now() - HOLD_WINDOW_MS).toISOString())
      .order("created_at", { ascending: true })
      .limit(20);
    if (error) return [];
    return ((data ?? []) as {
      id: string;
      project_id: string | null;
      email_label: string | null;
      recipient: string;
      subject: string;
      html: string;
      created_at: string;
    }[]).map((r) => ({
      id: r.id,
      projectId: r.project_id,
      label: r.email_label,
      to: r.recipient,
      subject: r.subject,
      html: r.html,
      createdAt: r.created_at,
    }));
  } catch {
    return [];
  }
}

/** A client on a held email's project, for the confirm window's recipient picker. */
export interface HeldEmailProjectClient {
  name: string;
  email: string | null;
}

/**
 * Display names for held-email recipients and every client on each project, so the confirm
 * window can list "who gets this" by name and show project clients who won't get it.
 * Best effort: on any error the window falls back to bare addresses.
 */
export async function describeHeldEmailRecipients(
  businessId: string,
  emails: HeldEmail[]
): Promise<{
  names: Record<string, string>;
  projectClients: Record<string, HeldEmailProjectClient[]>;
}> {
  const names: Record<string, string> = {};
  const projectClients: Record<string, HeldEmailProjectClient[]> = {};
  if (!emails.length) return { names, projectClients };
  try {
    const db = await createTenantServiceClient(businessId);
    const projectIds = [...new Set(emails.map((e) => e.projectId).filter((id): id is string => Boolean(id)))];
    const clientIdsByProject = new Map<string, Set<string>>(projectIds.map((id) => [id, new Set<string>()]));
    if (projectIds.length) {
      const [{ data: projects }, { data: junction }] = await Promise.all([
        db.from("projects").select("id, client_id").in("id", projectIds),
        db.from("project_clients").select("project_id, client_id").in("project_id", projectIds),
      ]);
      for (const p of (projects ?? []) as { id: string; client_id: string | null }[]) {
        if (p.client_id) clientIdsByProject.get(p.id)?.add(p.client_id);
      }
      for (const j of (junction ?? []) as { project_id: string; client_id: string }[]) {
        clientIdsByProject.get(j.project_id)?.add(j.client_id);
      }
    }
    const clientIds = [...new Set([...clientIdsByProject.values()].flatMap((set) => [...set]))];
    const recipients = [...new Set(emails.map((e) => e.to))];
    const [{ data: byId }, { data: byEmail }] = await Promise.all([
      clientIds.length
        ? db.from("clients").select("id, name, full_name, email, deleted_at").in("id", clientIds)
        : Promise.resolve({ data: [] }),
      db.from("clients").select("id, name, full_name, email, deleted_at").in("email", recipients),
    ]);
    type Row = { id: string; name: string | null; full_name: string | null; email: string | null; deleted_at: string | null };
    const rows = new Map<string, Row>();
    for (const r of [...((byId ?? []) as Row[]), ...((byEmail ?? []) as Row[])]) rows.set(r.id, r);
    const display = (r: Row) => (r.full_name || r.name || r.email || "Client").trim();
    for (const r of rows.values()) {
      const key = r.email?.trim().toLowerCase();
      if (key && !r.deleted_at && !names[key]) names[key] = display(r);
    }
    for (const [projectId, ids] of clientIdsByProject) {
      projectClients[projectId] = [...ids]
        .map((id) => rows.get(id))
        .filter((r): r is Row => Boolean(r && !r.deleted_at))
        .map((r) => ({ name: display(r), email: r.email?.trim() || null }));
    }
  } catch {
    /* names are a nicety */
  }
  return { names, projectClients };
}

export type HeldEmailDecision = { ok: true; sent: boolean } | { ok: false; status: number; error: string };

/** Send (exactly as previewed) or discard a held email. Only its creator decides; each decides once. */
export async function decideHeldEmail(
  businessId: string,
  profileId: string,
  id: string,
  action: "send" | "discard"
): Promise<HeldEmailDecision> {
  const db = await createTenantServiceClient(businessId);
  // Claim it first so a double click can't send twice.
  const { data, error } = await db
    .from("held_client_emails")
    .update({ status: action === "send" ? "sent" : "discarded", decided_at: new Date().toISOString() })
    .eq("id", id)
    .eq("created_by", profileId)
    .eq("status", "held")
    .select("html, payload")
    .maybeSingle();
  if (error) return { ok: false, status: 500, error: "Couldn't update that email." };
  if (!data) return { ok: false, status: 404, error: "That email was already handled." };
  if (action === "discard") return { ok: true, sent: false };

  const row = data as { html: string; payload: StoredPayload };
  const { attachments, ...rest } = row.payload;
  const result = await sendBrandedEmail({
    ...rest,
    businessId,
    prebuiltHtml: row.html,
    attachments: attachments?.map((a) => ({
      filename: a.filename,
      content: Buffer.from(a.contentBase64, "base64"),
      contentType: a.contentType,
    })),
  });
  if (!result.sent) {
    await db.from("held_client_emails").update({ status: "failed" }).eq("id", id);
    return { ok: false, status: 502, error: result.error || "The email couldn't be sent." };
  }
  return { ok: true, sent: true };
}
