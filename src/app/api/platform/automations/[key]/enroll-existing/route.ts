import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence } from "@/lib/lifecycle/registry";
import { getSequenceStates } from "@/lib/lifecycle/store";
import { enrollExisting } from "@/lib/lifecycle/engine";
import { loadEligibility } from "@/lib/lifecycle/console-data";

type Ctx = { params: Promise<{ key: string }> };

/** GET — how many existing subjects match the trigger now and aren't enrolled. Super admins only. */
export async function GET(_request: Request, { params }: Ctx) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key } = await params;
  const seq = getSequence(key);
  if (!seq) return NextResponse.json({ error: "Unknown sequence." }, { status: 404 });
  try {
    const res = await loadEligibility({ keys: [seq.key] });
    const eligible = res.items[0]?.eligible;
    if (eligible == null) return NextResponse.json({ error: "Couldn't count." }, { status: 500 });
    return NextResponse.json({ eligible }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't count." }, { status: 500 });
  }
}

/**
 * POST — enroll those existing subjects now (manual). Only while the sequence is active, so
 * nobody is parked in a paused sequence. Super admins only.
 */
export async function POST(_request: Request, { params }: Ctx) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key } = await params;
  const seq = getSequence(key);
  if (!seq) return NextResponse.json({ error: "Unknown sequence." }, { status: 404 });
  try {
    const states = await getSequenceStates();
    if (states[seq.key]?.status !== "active") {
      return NextResponse.json({ error: "Switch the sequence on before enrolling existing accounts." }, { status: 409 });
    }
    const enrolled = await enrollExisting(seq.key, auth.profile.email || auth.profile.id);
    return NextResponse.json({ ok: true, enrolled });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't enroll." }, { status: 500 });
  }
}
