import { requireSuperAdminPage } from "@/lib/admin-access";
import { parseWindow } from "@/lib/lifecycle/console-data";
import { SequenceView } from "@/app/platform/automations/[key]/sequence-view";

export const dynamic = "force-dynamic";

type SearchParams = { range?: string | string[]; tab?: string | string[]; step?: string | string[] };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

export default async function AutomationSequencePage({ params, searchParams }: { params: Promise<{ key: string }>; searchParams: Promise<SearchParams> }) {
  await requireSuperAdminPage();
  const [{ key }, sp] = await Promise.all([params, searchParams]);
  return <SequenceView sequenceKey={key} windowDays={parseWindow(sp.range)} tab={one(sp.tab)} step={one(sp.step)} />;
}
