import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { createServiceClient } from "@/lib/supabase/server";
import { loadSentEmails } from "@/lib/platform-email-log";
import { ConsolePage, ConsolePageHeader, ConsoleSection } from "@/components/platform/console/page-header";
import { SentEmailsActivity } from "@/components/platform/emails/sent-emails-activity";
import { requestNow } from "@/components/platform/businesses/request-time";

export const dynamic = "force-dynamic";

const DAY = 86_400_000;

export default async function PlatformSentEmailsPage() {
  await requireSuperAdminPage();
  const supabase = await createServiceClient();
  const [{ rows, truncated }, snapshots] = await Promise.all([
    loadSentEmails({ limit: 1000 }),
    supabase.from("platform_email_snapshots").select("id", { head: true, count: "exact" }),
  ]);
  const copiesReady = !snapshots.error;

  const now = requestNow();
  const real = rows.filter((r) => !r.isTest);
  const since = (days: number) => real.filter((r) => now - new Date(r.sentAt).getTime() <= days * DAY).length;
  const stats = [
    { label: "Last 7 days", value: since(7) },
    { label: "Last 30 days", value: since(30) },
    { label: "To businesses", value: real.filter((r) => r.source === "business" || (r.source === "automation" && r.businessId)).length },
    { label: "Automation", value: real.filter((r) => r.source === "automation").length },
    { label: "To partners", value: real.filter((r) => r.source === "partner" || (r.source === "automation" && !r.businessId && r.partnerId)).length },
  ];

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Sent emails"
        description="Every automated email ShootPortal sent to businesses and partners, including automation sequence emails. Open any one to see it exactly as it arrived in their inbox."
        actions={
          <>
            <Link href="/platform/automations" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Automations <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link href="/platform/lifecycle-emails" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Legacy email templates <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </>
        }
      />

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">{s.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-heading">{s.value.toLocaleString("en-US")}</dd>
          </div>
        ))}
      </dl>

      {!copiesReady ? (
        <p className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          Saved copies aren&apos;t switched on yet (database update v149). Until then, previews use the email provider&apos;s copy, which it keeps for about 30 days.
        </p>
      ) : null}

      <ConsoleSection
        title="Recent activity"
        description={`${truncated ? "Showing the latest 1,000 emails. " : ""}Partner invite emails hold an account setup link, so no copy is kept and they can be previewed for about 30 days.`}
      >
        <SentEmailsActivity rows={rows} />
      </ConsoleSection>
    </ConsolePage>
  );
}
