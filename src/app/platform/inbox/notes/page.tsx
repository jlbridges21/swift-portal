import { requestNow } from "@/components/platform/businesses/request-time";
import { requireSuperAdminPage } from "@/lib/admin-access";
import { ConsolePage } from "@/components/platform/console/page-header";
import { InboxNotes } from "@/components/platform/inbox/inbox-notes";
import { InboxNotReady } from "@/components/platform/inbox/inbox-not-ready";
import { loadInbox } from "@/lib/support-inbox";

export const dynamic = "force-dynamic";

/** Inbox → Notes: your own notes, plus messages you saved as notes. */
export default async function PlatformNotesPage({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  await requireSuperAdminPage();
  const [sp, inbox] = await Promise.all([searchParams, loadInbox()]);
  if (!inbox.ready) return <InboxNotReady />;
  return (
    <ConsolePage width="narrow" className="max-w-4xl">
      <InboxNotes initialNotes={inbox.notes} startComposing={sp.new === "1"} now={requestNow()} />
    </ConsolePage>
  );
}
