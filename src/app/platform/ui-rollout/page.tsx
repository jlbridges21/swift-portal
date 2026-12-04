import { requireSuperAdminPage } from "@/lib/admin-access";
import { loadRolloutAnalytics, loadRolloutConfig } from "@/lib/ui-rollout-server";
import { PlatformUiRollout } from "@/components/platform/platform-ui-rollout";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";

export const dynamic = "force-dynamic";

export default async function PlatformUiRolloutPage() {
  await requireSuperAdminPage();
  const [config, analytics] = await Promise.all([loadRolloutConfig(), loadRolloutAnalytics()]);

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Interface rollout"
        description="Choose which business interface customers use: Classic or New. Customers can switch from their account menu when Classic is available."
      />
      <PlatformUiRollout initialConfig={config} analytics={analytics} nowIso={new Date().toISOString()} />
    </ConsolePage>
  );
}
