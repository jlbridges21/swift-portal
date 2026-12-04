import { redirect } from "next/navigation";
import { requireSuperAdminPage } from "@/lib/admin-access";

export const dynamic = "force-dynamic";

/** The Conversions cards now sit above the Signups list. Old links keep their query string. */
export default async function ConversionsAnalyticsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireSuperAdminPage();
  const sp = await searchParams;
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (Array.isArray(v)) v.forEach((x) => q.append(k, x));
    else if (v != null) q.set(k, v);
  }
  const qs = q.toString();
  redirect(`/platform/analytics/accounts${qs ? `?${qs}` : ""}`);
}
