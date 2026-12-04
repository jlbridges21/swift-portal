import { requireSuperAdminPage } from "@/lib/admin-access";
import { parseWindow } from "@/lib/lifecycle/console-data";
import { AutomationsOverviewView } from "@/app/platform/automations/overview-view";

export const dynamic = "force-dynamic";

export default async function AutomationsPage({ searchParams }: { searchParams: Promise<{ range?: string | string[] }> }) {
  await requireSuperAdminPage();
  const { range } = await searchParams;
  return <AutomationsOverviewView windowDays={parseWindow(range)} />;
}
