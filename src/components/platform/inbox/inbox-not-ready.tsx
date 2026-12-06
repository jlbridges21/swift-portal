import { Inbox } from "lucide-react";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";

/** Shown until migration v151 has been applied. */
export function InboxNotReady() {
  return (
    <ConsolePage width="narrow">
      <ConsolePageHeader title="Inbox" description="Messages ShootPortal users send from the ? menu, and your own notes." />
      <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
        <Inbox className="mx-auto h-8 w-8 text-muted" aria-hidden />
        <p className="mt-3 font-semibold text-heading">One setup step left</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">
          Run <code className="rounded bg-subtle px-1.5 py-0.5 text-xs">supabase/migration-v151-support-inbox.sql</code> in the Supabase SQL editor. Until
          then, the ? menu tells people to email support@shootportal.app.
        </p>
      </div>
    </ConsolePage>
  );
}
