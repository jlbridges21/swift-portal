import { requestNow } from "@/components/platform/businesses/request-time";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { ConsolePage } from "@/components/platform/console/page-header";
import { InboxMessages } from "@/components/platform/inbox/inbox-messages";
import { InboxNotReady } from "@/components/platform/inbox/inbox-not-ready";
import { loadInbox } from "@/lib/support-inbox";

export const dynamic = "force-dynamic";

/** Inbox → Messages: what ShootPortal users sent from the ? menu (ideas, problems, questions). */
export default async function PlatformInboxPage({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  await requireSuperAdminPage();
  const [{ m }, inbox] = await Promise.all([searchParams, loadInbox()]);
  if (!inbox.ready) return <InboxNotReady />;
  return (
    <ConsolePage className="max-w-[1400px]">
      <InboxMessages initialMessages={inbox.messages} initialArchived={inbox.archived} initialSelectedId={m ?? null} now={requestNow()} attachmentBytes={inbox.attachmentBytes} />
    </ConsolePage>
  );
}
