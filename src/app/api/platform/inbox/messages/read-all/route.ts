import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { markAllSupportMessagesRead } from "@/lib/support-inbox";

/** POST: mark every message read. Super admins only. */
export async function POST() {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  await markAllSupportMessagesRead();
  return NextResponse.json({ ok: true });
}
