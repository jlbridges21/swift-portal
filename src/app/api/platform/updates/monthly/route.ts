import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { loadBroadcastStatus, sendBroadcastNow } from "@/lib/lifecycle/broadcast";
import { lifecycleSendingAllowed } from "@/lib/lifecycle/send";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

/** GET: who the monthly update would go to this month, and what already went. Super admins only. */
export async function GET() {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json(await loadBroadcastStatus());
}

/**
 * POST { confirm: true, expected: number }: send the monthly update to every active user not yet
 * sent this month. `expected` is the count the button showed; if the audience changed, nothing is
 * sent and the new count comes back, so the click always matches what was confirmed.
 */
export async function POST(request: Request) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const body = (await request.json().catch(() => ({}))) as { confirm?: unknown; expected?: unknown };
  if (body.confirm !== true) return NextResponse.json({ error: "Confirm the send." }, { status: 400 });
  if (!lifecycleSendingAllowed()) {
    return NextResponse.json({ error: "Sending only works on the live site (sending is off in this environment)." }, { status: 409 });
  }
  const status = await loadBroadcastStatus();
  if (typeof body.expected === "number" && body.expected !== status.toSend) {
    return NextResponse.json({ error: `The audience changed to ${status.toSend}. Review it and click again.`, status }, { status: 409 });
  }
  if (!status.toSend) return NextResponse.json({ error: "Everyone active has already been sent this month's update.", status }, { status: 409 });
  console.info("[updates/monthly] send", { by: auth.profile.email, cycle: status.cycle, toSend: status.toSend });
  const result = await sendBroadcastNow();
  return NextResponse.json({ ok: true, result, status: await loadBroadcastStatus() });
}
