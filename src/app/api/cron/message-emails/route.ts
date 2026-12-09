import { NextResponse } from "next/server";
import { assertCronAuthorized, cronDryRunRequested } from "@/lib/cron-auth";
import { flushHeldMessageEmails } from "@/lib/client-message-delivery";

/**
 * Sends chat notification emails once their unsend window has passed.
 * GET /api/cron/message-emails
 * GET /api/cron/message-emails?dryRun=1   (counts what it would send or skip; writes nothing)
 *
 * Runs every minute (vercel.json). Almost every run finds nothing: one indexed query over the
 * partial index idx_client_messages_email_due. Each due row is claimed with a conditional update
 * before sending, so overlapping runs can't double-send and an unsend always wins or loses cleanly.
 */
export async function GET(request: Request) {
  const denied = assertCronAuthorized(request);
  if (denied) return denied;

  const dryRun = cronDryRunRequested(request);
  try {
    const result = await flushHeldMessageEmails({ dryRun });
    return NextResponse.json({ ok: true, dryRun, ...result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}
