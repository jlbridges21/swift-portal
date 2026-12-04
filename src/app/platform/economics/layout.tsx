import type { ReactNode } from "react";
import { requireSuperAdminPage } from "@/lib/admin-access";

export const dynamic = "force-dynamic";

/** Each Costs & margin tab renders its own ConsolePage and header; this layout only guards access. */
export default async function EconomicsLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireSuperAdminPage();
  return <>{children}</>;
}
