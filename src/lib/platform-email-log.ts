/**
 * /platform → Sent emails: every email ShootPortal sent as itself, from three send logs
 * (platform_email_sends for trial and billing emails, partner_email_sends for partner emails,
 * lifecycle_step_events kind "sent" for automation emails), and the exact copy of each one for
 * "Preview email".
 */
import { createServiceClient } from "@/lib/supabase/server";
import {
  buildPlatformEmailHtml,
  getPlatformLifecycleFromHeader,
} from "@/lib/platform-email";
import {
  loadPlatformEmailFromResend,
  loadSavedPlatformEmail,
  savePlatformEmailSnapshot,
} from "@/lib/platform-email-snapshots";
import type { LifecycleBusinessRow, PlatformEmailTemplateRow } from "@/lib/platform-lifecycle";
import { SEQUENCES } from "@/lib/lifecycle/sequences";

export type SentEmailSource = "business" | "partner" | "automation";

export type SentEmailRow = {
  /** `${source}:${row id}` — stable key for lists and the preview URL. */
  key: string;
  source: SentEmailSource;
  id: string;
  templateKey: string;
  templateName: string;
  subject: string;
  recipient: string;
  isTest: boolean;
  sentAt: string;
  hasMessageId: boolean;
  businessId: string | null;
  businessName: string | null;
  partnerId: string | null;
  partnerName: string | null;
  /** Automation sends: the sequence and step code ("A1"). */
  sequenceKey?: string | null;
  sequenceName?: string | null;
  stepCode?: string | null;
};

/** Partner payout keys carry a suffix (partner_payout_skipped:2026-08:reason). */
export function baseTemplateKey(key: string): string {
  return key.split(":")[0];
}

const FALLBACK_NAMES: Record<string, string> = {
  partner_payout_sent: "Partner payout sent",
  partner_payout_skipped: "Partner payout on hold",
};

function humanKey(key: string): string {
  const s = key.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export async function loadSentEmails(options: {
  limit?: number;
  businessId?: string;
  partnerId?: string;
} = {}): Promise<{ rows: SentEmailRow[]; truncated: boolean }> {
  const limit = Math.min(Math.max(options.limit ?? 500, 1), 2000);
  const supabase = await createServiceClient();
  const wantBusiness = !options.partnerId;
  const wantPartner = !options.businessId;

  let bizQuery = supabase
    .from("platform_email_sends")
    .select("id, business_id, template_key, is_test, recipient, subject, resend_message_id, created_at")
    .order("created_at", { ascending: false })
    .limit(limit + 1);
  if (options.businessId) bizQuery = bizQuery.eq("business_id", options.businessId);

  let partnerQuery = supabase
    .from("partner_email_sends")
    .select("id, partner_id, application_id, template_key, is_test, recipient, subject, resend_message_id, created_at")
    .order("created_at", { ascending: false })
    .limit(limit + 1);
  if (options.partnerId) partnerQuery = partnerQuery.eq("partner_id", options.partnerId);

  // Automation sends (v150). A missing table just means none yet.
  let autoQuery = supabase
    .from("lifecycle_step_events")
    .select("id, sequence_key, step_key, subject_id, recipient, subject_line, resend_email_id, created_at")
    .eq("kind", "sent")
    .order("created_at", { ascending: false })
    .limit(limit + 1);
  if (options.businessId) autoQuery = autoQuery.eq("subject_id", options.businessId);
  if (options.partnerId) autoQuery = autoQuery.eq("subject_id", options.partnerId);

  const [biz, partner, templates, auto] = await Promise.all([
    wantBusiness ? bizQuery : Promise.resolve({ data: [], error: null }),
    wantPartner ? partnerQuery : Promise.resolve({ data: [], error: null }),
    supabase.from("platform_email_templates").select("key, name"),
    autoQuery,
  ]);

  type BizSend = { id: string; business_id: string; template_key: string; is_test: boolean; recipient: string; subject: string; resend_message_id: string | null; created_at: string };
  type PartnerSend = { id: string; partner_id: string | null; application_id: string | null; template_key: string; is_test: boolean; recipient: string; subject: string; resend_message_id: string | null; created_at: string };
  const bizRows = ((biz.error ? [] : biz.data) ?? []) as BizSend[];
  const partnerRows = ((partner.error ? [] : partner.data) ?? []) as PartnerSend[];
  type AutoSend = { id: number | string; sequence_key: string; step_key: string; subject_id: string; recipient: string | null; subject_line: string | null; resend_email_id: string | null; created_at: string };
  const autoRows = ((auto.error ? [] : auto.data) ?? []) as AutoSend[];

  const names = new Map<string, string>(((templates.data ?? []) as { key: string; name: string | null }[]).map((t) => [t.key, t.name || humanKey(t.key)]));
  const templateName = (key: string) => {
    const base = baseTemplateKey(key);
    return names.get(key) ?? names.get(base) ?? FALLBACK_NAMES[base] ?? humanKey(base);
  };

  const autoSubjectIds = autoRows.map((r) => r.subject_id);
  const businessIds = [...new Set([...bizRows.map((r) => r.business_id), ...autoSubjectIds])];
  const partnerIds = [...new Set([...partnerRows.map((r) => r.partner_id).filter((v): v is string => Boolean(v)), ...autoSubjectIds])];
  const applicationIds = [...new Set(partnerRows.filter((r) => !r.partner_id && r.application_id).map((r) => r.application_id as string))];
  const [bizNames, partnerNames, applicationNames] = await Promise.all([
    businessIds.length ? supabase.from("businesses").select("id, name").in("id", businessIds) : Promise.resolve({ data: [] }),
    partnerIds.length ? supabase.from("partners").select("id, name, brand_name").in("id", partnerIds) : Promise.resolve({ data: [] }),
    applicationIds.length ? supabase.from("partner_applications").select("id, name, brand_name").in("id", applicationIds) : Promise.resolve({ data: [] }),
  ]);
  const bizById = new Map(((bizNames.data ?? []) as { id: string; name: string }[]).map((b) => [b.id, b.name]));
  const partnerById = new Map(
    ((partnerNames.data ?? []) as { id: string; name: string; brand_name: string | null }[]).map((p) => [p.id, p.brand_name || p.name])
  );
  const applicationById = new Map(
    ((applicationNames.data ?? []) as { id: string; name: string | null; brand_name: string | null }[]).map((a) => [a.id, a.brand_name || a.name || "Applicant"])
  );

  const rows: SentEmailRow[] = [
    ...bizRows.map((r) => ({
      key: `business:${r.id}`,
      source: "business" as const,
      id: r.id,
      templateKey: r.template_key,
      templateName: templateName(r.template_key),
      subject: r.subject,
      recipient: r.recipient,
      isTest: r.is_test,
      sentAt: r.created_at,
      hasMessageId: Boolean(r.resend_message_id),
      businessId: r.business_id,
      businessName: bizById.get(r.business_id) ?? "Deleted business",
      partnerId: null,
      partnerName: null,
    })),
    ...partnerRows.map((r) => ({
      key: `partner:${r.id}`,
      source: "partner" as const,
      id: r.id,
      templateKey: r.template_key,
      templateName: templateName(r.template_key),
      subject: r.subject,
      recipient: r.recipient,
      isTest: r.is_test,
      sentAt: r.created_at,
      hasMessageId: Boolean(r.resend_message_id),
      businessId: null,
      businessName: null,
      partnerId: r.partner_id,
      partnerName: r.partner_id ? partnerById.get(r.partner_id) ?? "Partner" : r.application_id ? applicationById.get(r.application_id) ?? "Applicant" : "Partner",
    })),
    ...autoRows.map((r) => {
      const seq = SEQUENCES.find((s) => s.key === r.sequence_key);
      const step = seq?.steps.find((s) => s.key === r.step_key);
      const code = step?.kind === "email" ? step.code : null;
      const stepLabel = step?.kind === "email" ? step.label : humanKey(r.step_key);
      const isBusiness = bizById.has(r.subject_id);
      const isPartner = !isBusiness && partnerById.has(r.subject_id);
      return {
        key: `automation:${r.id}`,
        source: "automation" as const,
        id: String(r.id),
        templateKey: `${r.sequence_key}:${r.step_key}`,
        templateName: `${code ? `${code} ` : ""}${stepLabel}`,
        subject: r.subject_line ?? "",
        recipient: r.recipient ?? "",
        isTest: false,
        sentAt: r.created_at,
        hasMessageId: Boolean(r.resend_email_id),
        businessId: isBusiness ? r.subject_id : null,
        businessName: isBusiness ? bizById.get(r.subject_id) ?? null : null,
        partnerId: isPartner ? r.subject_id : null,
        partnerName: isPartner ? partnerById.get(r.subject_id) ?? null : null,
        sequenceKey: r.sequence_key,
        sequenceName: seq ? `${seq.letter} · ${seq.name}` : humanKey(r.sequence_key),
        stepCode: code,
      };
    }),
  ].sort((a, b) => (a.sentAt < b.sentAt ? 1 : a.sentAt > b.sentAt ? -1 : 0));

  return {
    rows: rows.slice(0, limit),
    truncated: rows.length > limit || bizRows.length > limit || partnerRows.length > limit || autoRows.length > limit,
  };
}

export type SentEmailPreview =
  | {
      ok: true;
      subject: string;
      html: string;
      from: string | null;
      to: string | null;
      sentAt: string | null;
      /** saved: our exact copy. resend: Resend's exact copy. rebuilt: today's template with the send's details. */
      origin: "saved" | "resend" | "rebuilt";
      lastEvent: string | null;
    }
  | { ok: false; status: number; error: string };

const LIFECYCLE_BUSINESS_FIELDS =
  "id, name, slug, status, deleted_at, plan, subscription_status, trial_ends_at, comped_until, comped_reason, subscription_current_period_end, subscription_cancel_at_period_end, billing_email, lifecycle_emails_suppressed";

/** The exact email behind one send-log row. Super-admin callers only. */
export async function loadSentEmailPreview(source: SentEmailSource, id: string): Promise<SentEmailPreview> {
  if (source === "automation") return loadAutomationEmailPreview(id);
  const supabase = await createServiceClient();
  const table = source === "business" ? "platform_email_sends" : "partner_email_sends";
  const { data: row } = await supabase
    .from(table)
    .select(source === "business" ? "id, business_id, template_key, event_date, is_test, recipient, subject, resend_message_id, created_at" : "id, template_key, is_test, recipient, subject, resend_message_id, created_at")
    .eq("id", id)
    .maybeSingle();
  const send = row as
    | { id: string; business_id?: string; event_date?: string | null; template_key: string; is_test: boolean; recipient: string; subject: string; resend_message_id: string | null; created_at: string }
    | null;
  if (!send) return { ok: false, status: 404, error: "This email isn't in the send log." };

  const messageId = send.resend_message_id?.trim() || null;
  if (messageId) {
    const [saved, resend] = await Promise.all([loadSavedPlatformEmail(messageId), loadPlatformEmailFromResend(messageId)]);
    const lastEvent = resend.delivery?.lastEvent ?? null;
    if (saved) return { ok: true, ...saved, origin: "saved", lastEvent };
    if (resend.copy) {
      // Keep it past Resend's retention. Never for emails carrying a login token.
      if (baseTemplateKey(send.template_key) !== "partner_approved_invite") {
        await savePlatformEmailSnapshot({
          resendEmailId: messageId,
          recipient: resend.copy.to ?? send.recipient,
          from: resend.copy.from ?? getPlatformLifecycleFromHeader(),
          subject: resend.copy.subject,
          html: resend.copy.html,
          emailType: send.is_test ? "platform_lifecycle_test" : "platform_lifecycle",
          sentAt: resend.copy.sentAt ?? send.created_at,
        });
      }
      return { ok: true, ...resend.copy, origin: "resend", lastEvent };
    }
  }

  // Older trial and billing emails: rebuild from the template with the business's details as of the send date.
  if (source === "business" && send.business_id) {
    const rebuilt = await rebuildLifecycleEmail({ ...send, business_id: send.business_id });
    if (rebuilt) return rebuilt;
  }

  return {
    ok: false,
    status: 404,
    error: "No copy of this email was kept. Emails sent from now on are saved and can always be previewed.",
  };
}

/** The exact copy of an automation send, by its resend_email_id in platform_email_snapshots. */
async function loadAutomationEmailPreview(id: string): Promise<SentEmailPreview> {
  if (!/^\d+$/.test(id)) return { ok: false, status: 404, error: "This email isn't in the send log." };
  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from("lifecycle_step_events")
    .select("id, recipient, subject_line, resend_email_id, created_at")
    .eq("id", Number(id))
    .eq("kind", "sent")
    .maybeSingle();
  const send = (error ? null : data) as { recipient: string | null; subject_line: string | null; resend_email_id: string | null; created_at: string } | null;
  if (!send) return { ok: false, status: 404, error: "This email isn't in the send log." };
  const messageId = send.resend_email_id?.trim() || null;
  if (messageId) {
    const [saved, resend] = await Promise.all([loadSavedPlatformEmail(messageId), loadPlatformEmailFromResend(messageId)]);
    const lastEvent = resend.delivery?.lastEvent ?? null;
    if (saved) return { ok: true, ...saved, origin: "saved", lastEvent };
    if (resend.copy) return { ok: true, ...resend.copy, origin: "resend", lastEvent };
  }
  return { ok: false, status: 404, error: "No copy of this email was kept." };
}

async function rebuildLifecycleEmail(send: {
  business_id: string;
  event_date?: string | null;
  template_key: string;
  is_test: boolean;
  recipient: string;
  subject: string;
  created_at: string;
}): Promise<SentEmailPreview | null> {
  try {
    const supabase = await createServiceClient();
    const [{ data: template }, { data: business }] = await Promise.all([
      supabase.from("platform_email_templates").select("*").eq("key", send.template_key).maybeSingle(),
      supabase.from("businesses").select(LIFECYCLE_BUSINESS_FIELDS).eq("id", send.business_id).maybeSingle(),
    ]);
    if (!template || !business) return null;
    const { resolveLifecycleRecipients, buildLifecycleVariables, renderLifecyclePreview, templateEventFamily } = await import("@/lib/platform-lifecycle");
    const asOfSend = (b: LifecycleBusinessRow, key: string, eventDate: string | null): LifecycleBusinessRow => {
      // The log keeps the event's date (trial end, period end) as it was on the send day. Put the
      // business back in that state so dates and "days left" match what was sent.
      const family = templateEventFamily(key);
      if (!eventDate || eventDate.startsWith("1970") || family === "unknown") return b;
      const at = (current: string | null) =>
        current && current.slice(0, 10) === eventDate ? current : `${eventDate}${current ? current.slice(10) : "T00:00:00.000Z"}`;
      if (family === "trial_ending" || family === "trial_ended") {
        return { ...b, trial_ends_at: at(b.trial_ends_at), subscription_status: family === "trial_ending" ? "trialing" : "trial_expired", comped_until: null, comped_reason: null };
      }
      return {
        ...b,
        subscription_current_period_end: at(b.subscription_current_period_end),
        subscription_status: family === "payment_failed" ? "past_due" : "canceled",
        comped_until: null,
        comped_reason: null,
      };
    };
    const biz = asOfSend(business as LifecycleBusinessRow, send.template_key, send.event_date ?? null);
    const tpl = template as PlatformEmailTemplateRow;
    const { ownerName } = await resolveLifecycleRecipients(biz);
    const variables = await buildLifecycleVariables(biz, ownerName, new Date(send.created_at));
    // The logged subject keeps the day count exactly as sent ("ends in 8 days"); prefer it.
    const sentDays = send.subject.match(/\b(\d+) days?\b/)?.[1];
    if (sentDays && variables.daysRemaining) variables.daysRemaining = sentDays;
    const rendered = renderLifecyclePreview(tpl, variables);
    const html = buildPlatformEmailHtml({
      title: tpl.name || "ShootPortal notice",
      body: rendered.body,
      ctaLabel: "Open billing",
      ctaUrl: variables.billingUrl,
      isTest: send.is_test,
    });
    return {
      ok: true,
      subject: send.subject,
      html,
      from: getPlatformLifecycleFromHeader(),
      to: send.recipient,
      sentAt: send.created_at,
      origin: "rebuilt",
      lastEvent: null,
    };
  } catch {
    return null;
  }
}
