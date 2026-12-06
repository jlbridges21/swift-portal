import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { countUnreadSupportMessages } from "@/lib/support-inbox";

export const dynamic = "force-dynamic";

/** GET { unread }: unread user messages, for the console's Inbox badge. Super admins only. */
export async function GET() {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ unread: await countUnreadSupportMessages() }, { headers: { "Cache-Control": "private, no-store" } });
}
