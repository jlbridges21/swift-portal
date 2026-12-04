import { requireSuperAdminPage } from "@/lib/admin-access";
import { PlatformW9Template } from "@/components/platform/platform-w9-template";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { listW9Templates } from "@/lib/w9-template";

export const dynamic = "force-dynamic";

export default async function PlatformW9Page() {
  await requireSuperAdminPage();
  const templates = await listW9Templates();

  return (
    <ConsolePage width="narrow">
      <ConsolePageHeader
        title="W-9 form"
        description="The blank IRS Form W-9 that partners fill in before their first payout. Upload a new revision when the IRS publishes one."
      />
      <PlatformW9Template templates={templates} />
    </ConsolePage>
  );
}
