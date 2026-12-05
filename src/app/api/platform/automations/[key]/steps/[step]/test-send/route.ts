import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence, getStep } from "@/lib/lifecycle/registry";
import { renderStepPreview } from "@/lib/lifecycle/preview";
import { lifecycleSendingAllowed, sendLifecycleEmail } from "@/lib/lifecycle/send";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const lastSend = new Map<string, number>();
const MIN_GAP_MS = 15_000;

/**
 * POST { businessId? } — "Send test to me": renders this step exactly as the preview does
 * (sample data, or the chosen business) and sends it with a "[TEST]" subject to the signed-in
 * super admin's own address. The recipient is never taken from the request. Preview links are
 * plain URLs (no tracking tokens, no unsubscribe header), and nothing is logged on the sequence.
 */
export async function POST(request: Request, { params }: { params: Promise<{ key: string; step: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const to = (auth.profile.email ?? "").trim().toLowerCase();
  if (!to.includes("@")) return NextResponse.json({ error: "Your account has no email address." }, { status: 400 });

  const { key, step: stepKey } = await params;
  const seq = getSequence(key);
  const step = seq ? getStep(seq, stepKey) : undefined;
  if (!seq || !step || step.kind !== "email") return NextResponse.json({ error: "Unknown email step." }, { status: 404 });
  if (!lifecycleSendingAllowed()) {
    return NextResponse.json({ error: "Test sends only work on the live site (sending is off in this environment)." }, { status: 409 });
  }

  const prev = lastSend.get(to) ?? 0;
  if (Date.now() - prev < MIN_GAP_MS) return NextResponse.json({ error: "One test every 15 seconds, please." }, { status: 429 });
  lastSend.set(to, Date.now());

  const body = (await request.json().catch(() => ({}))) as { businessId?: unknown };
  const businessId = typeof body.businessId === "string" && UUID.test(body.businessId) ? body.businessId : null;
  try {
    const preview = await renderStepPreview({ sequenceKey: seq.key, stepKey: step.key, businessId, footerRecipient: to });
    if (!preview) return NextResponse.json({ error: "This email can't be rendered." }, { status: 404 });
    const res = await sendLifecycleEmail({
      to,
      subject: `[TEST] ${preview.subject}`,
      html: preview.html,
      text: preview.text,
      stream: step.stream,
      audience: seq.audience,
      sequenceKey: seq.key,
      stepKey: `test_${step.key}`,
      unsubscribeUrl: null,
      idempotencyKey: null,
      subjectId: null,
    });
    if (!res.sent) return NextResponse.json({ error: res.error ?? res.skipped ?? "Couldn't send." }, { status: 502 });
    return NextResponse.json({ ok: true, to });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't send." }, { status: 500 });
  }
}
