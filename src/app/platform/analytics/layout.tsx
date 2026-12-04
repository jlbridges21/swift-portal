import type { ReactNode } from "react";
import { requireSuperAdminPage } from "@/lib/admin-access";

export const dynamic = "force-dynamic";

/** Each Analytics page renders its own one-line header (title, dates, range control, ⋯ menu). */
export default async function AnalyticsLayout({ children }: { children: ReactNode }) {
  await requireSuperAdminPage();
  return <main className="w-full max-w-[1400px] px-4 py-4 sm:px-6 sm:py-6 lg:px-8">{children}</main>;
}
