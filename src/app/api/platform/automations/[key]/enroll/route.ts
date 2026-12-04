import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence } from "@/lib/lifecycle/registry";
import { getSequenceStates } from "@/lib/lifecycle/store";
import { enrollSubject } from "@/lib/lifecycle/engine";
import { findEligibleSubject } from "@/lib/lifecycle/console-data";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * POST { subjectId } — enroll one eligible account now (manual). Only while the sequence is
 * active, and only an account that matches the trigger today and hasn't entered this cycle.
 * Super admins only.
 */
export async function POST(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key } = await params;
  const seq = getSequence(key);
  if (!seq) return NextResponse.json({ error: "Unknown sequence." }, { status: 404 });
  const body = (await request.json().catch(() => ({}))) as { subjectId?: unknown };
  const subjectId = typeof body.subjectId === "string" && UUID.test(body.subjectId) ? body.subjectId : null;
  if (!subjectId) return NextResponse.json({ error: "subjectId is required." }, { status: 400 });
  try {
    const states = await getSequenceStates();
    if (states[seq.key]?.status !== "active") {
      return NextResponse.json({ error: "Switch the sequence on before enrolling anyone." }, { status: 409 });
    }
    const match = await findEligibleSubject(seq.key, subjectId);
    if (!match) return NextResponse.json({ error: "That account doesn't match the trigger right now, or it already entered." }, { status: 409 });
    const id = await enrollSubject({ sequenceKey: seq.key, subjectType: seq.audience, subjectId, cycleKey: match.cycleKey, manual: true });
    if (!id) return NextResponse.json({ error: "Already enrolled." }, { status: 409 });
    return NextResponse.json({ ok: true, enrollmentId: id });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't enroll." }, { status: 500 });
  }
}
