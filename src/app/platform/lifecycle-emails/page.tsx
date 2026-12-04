import { requireSuperAdminPage } from "@/lib/admin-access";
import { createServiceClient } from "@/lib/supabase/server";
import { loadAllLifecycleTemplates } from "@/lib/platform-lifecycle";
import { consoleTime } from "@/lib/platform-time";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import {
  LifecycleEmailsManager,
  type LifecycleSendView,
  type LifecycleTemplateView,
} from "@/components/platform/lifecycle-emails-manager";

export const dynamic = "force-dynamic";

/**
 * The daily lifecycle cron (/api/cron/platform-lifecycle) runs at "30 14 * * *" UTC per vercel.json.
 * Keep this in step if that schedule changes; it's only used to say "around 8:30 AM".
 */
const LIFECYCLE_CRON_UTC = { hour: 14, minute: 30 };

const RECENT_LIMIT = 500;

export default async function PlatformLifecycleEmailsPage() {
  const profile = await requireSuperAdminPage();
  const supabase = await createServiceClient();

  const [templates, sendLog, recentRows, partnerSendLog, partnerRecent, businesses] = await Promise.all([
    loadAllLifecycleTemplates(),
    supabase.from("platform_email_sends").select("template_key, created_at").eq("is_test", false),
    supabase
      .from("platform_email_sends")
      .select("id, business_id, template_key, event_date, is_test, recipient, subject, resend_message_id, created_at")
      .order("created_at", { ascending: false })
      .limit(RECENT_LIMIT),
    supabase.from("partner_email_sends").select("template_key, created_at").eq("is_test", false),
    supabase
      .from("partner_email_sends")
      .select("id, partner_id, application_id, template_key, is_test, recipient, subject, resend_message_id, created_at")
      .order("created_at", { ascending: false })
      .limit(200),
    supabase.from("businesses").select("id, name").is("deleted_at", null).order("name", { ascending: true }),
  ]);

  // Real (non-test) sends per template: count and most recent.
  const sendCounts: Record<string, number> = {};
  const lastSent: Record<string, string> = {};
  for (const row of [...(sendLog.data ?? []), ...(partnerSendLog.error ? [] : partnerSendLog.data ?? [])]) {
    sendCounts[row.template_key] = (sendCounts[row.template_key] ?? 0) + 1;
    if (!lastSent[row.template_key] || row.created_at > lastSent[row.template_key]) lastSent[row.template_key] = row.created_at;
  }

  const businessIds = [...new Set((recentRows.data ?? []).map((r) => r.business_id as string))];
  const partnerIds = [...new Set((partnerRecent.error ? [] : partnerRecent.data ?? []).map((r) => r.partner_id as string | null).filter((v): v is string => Boolean(v)))];
  const [bizNames, partnerNames] = await Promise.all([
    businessIds.length ? supabase.from("businesses").select("id, name").in("id", businessIds) : Promise.resolve({ data: [] as { id: string; name: string }[] }),
    partnerIds.length
      ? supabase.from("partners").select("id, name, brand_name").in("id", partnerIds)
      : Promise.resolve({ data: [] as { id: string; name: string; brand_name: string | null }[] }),
  ]);
  const bizById = new Map((bizNames.data ?? []).map((b) => [b.id as string, b.name as string]));
  const partnerById = new Map((partnerNames.data ?? []).map((p) => [p.id as string, (p.brand_name as string | null) || (p.name as string)]));

  const initialTemplates: LifecycleTemplateView[] = templates.map((t) => ({
    id: t.id,
    key: t.key,
    name: t.name,
    description: t.description,
    subject: t.subject,
    body: t.body,
    is_active: t.is_active,
    send_offset_days: t.send_offset_days,
    send_count: sendCounts[t.key] ?? 0,
    last_sent_at: lastSent[t.key] ?? null,
    updated_at: t.updated_at,
  }));

  const recent: LifecycleSendView[] = [
    ...(recentRows.data ?? []).map((r) => ({
      id: `b:${r.id}`,
      kind: "business" as const,
      target_id: r.business_id as string,
      target_name: bizById.get(r.business_id as string) ?? "Deleted business",
      template_key: r.template_key as string,
      event_date: (r.event_date as string | null) ?? null,
      is_test: Boolean(r.is_test),
      recipient: r.recipient as string,
      subject: r.subject as string,
      delivered: Boolean(r.resend_message_id),
      created_at: r.created_at as string,
    })),
    ...(partnerRecent.error ? [] : partnerRecent.data ?? []).map((r) => ({
      id: `p:${r.id}`,
      kind: "partner" as const,
      target_id: (r.partner_id as string | null) ?? null,
      target_name: r.partner_id ? partnerById.get(r.partner_id as string) ?? "Partner" : "Applicant",
      template_key: r.template_key as string,
      event_date: null,
      is_test: Boolean(r.is_test),
      recipient: r.recipient as string,
      subject: r.subject as string,
      delivered: Boolean(r.resend_message_id),
      created_at: r.created_at as string,
    })),
  ].sort((a, b) => (a.created_at < b.created_at ? 1 : -1));

  const now = new Date();
  const cronAt = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), LIFECYCLE_CRON_UTC.hour, LIFECYCLE_CRON_UTC.minute));
  const sendTimeLabel = `${consoleTime(cronAt)} CT`;

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Lifecycle emails"
        description="Emails ShootPortal sends to photography businesses about their own account (trial, billing) and to partners. They come from ShootPortal, not the studio. Changes apply from the next send."
      />
      <LifecycleEmailsManager
        initialTemplates={initialTemplates}
        recent={recent}
        businesses={(businesses.data ?? []).map((b) => ({ id: b.id as string, name: b.name as string }))}
        adminEmail={profile.email ?? ""}
        sendTimeLabel={sendTimeLabel}
      />
    </ConsolePage>
  );
}
