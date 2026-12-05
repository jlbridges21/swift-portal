import Link from "next/link";
import { ArrowRight, Pencil } from "lucide-react";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { ConsolePage, ConsolePageHeader, ConsoleSection } from "@/components/platform/console/page-header";
import { EmailHtmlFrame } from "@/components/admin/email-html-frame";
import { MonthlyUpdateSend } from "@/components/platform/updates/monthly-update-send";
import { renderStepPreview } from "@/lib/lifecycle/preview";
import { BROADCAST_SEQUENCE, BROADCAST_STEP, loadBroadcastStatus } from "@/lib/lifecycle/broadcast";

export const dynamic = "force-dynamic";

/**
 * Growth → Monthly update: preview this month's what's-new email and send it to every active
 * ShootPortal user with one click (src/lib/lifecycle/broadcast.ts).
 */
export default async function PlatformMonthlyUpdatePage() {
  await requireSuperAdminPage();
  const [status, preview] = await Promise.all([
    loadBroadcastStatus(),
    renderStepPreview({ sequenceKey: BROADCAST_SEQUENCE, stepKey: BROADCAST_STEP, businessId: null }),
  ]);
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${status.cycle}-15T12:00:00Z`));

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Monthly update"
        description="The what's-new email for every active ShootPortal user: paying customers and trials that haven't ended. Preview it, send yourself a test, then send it to everyone with one click. Unsubscribes and email preferences are respected, and each business gets it once a month."
        actions={
          <>
            <Link
              href={`/platform/automations/${BROADCAST_SEQUENCE}?step=${BROADCAST_STEP}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit this email
            </Link>
            <Link href="/platform/emails" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Sent emails <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </>
        }
      />

      <MonthlyUpdateSend initial={status} monthLabel={monthLabel} />

      <ConsoleSection
        title="Preview"
        description={`Shown with the sample business (Coastal Light Media). Each person sees their own name, links and prices.${
          preview ? ` Subject: “${preview.subject}”. Preview line: “${preview.preheader}”` : ""
        }`}
      >
        {preview ? <EmailHtmlFrame html={preview.html} title={preview.subject} /> : <p className="text-sm text-muted">This email can&apos;t be previewed.</p>}
      </ConsoleSection>
    </ConsolePage>
  );
}
