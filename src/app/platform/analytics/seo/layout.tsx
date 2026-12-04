import type { ReactNode } from "react";
import { requireSuperAdminPage } from "@/lib/admin-access";

/** SEO tab: "Search performance" (Search Console report) and "Growth engine". Each page renders the switcher under its header. */
export default async function SeoLayout({ children }: { children: ReactNode }) {
  await requireSuperAdminPage();
  return <>{children}</>;
}
