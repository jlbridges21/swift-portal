import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence, getStep } from "@/lib/lifecycle/registry";
import { loadSequenceActivity } from "@/lib/lifecycle/console-data";

/** GET ?step=<key> — latest events for a sequence (or one step): sends, clicks, skips with reasons, exits. Read-only; super admins only. */
export async function GET(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key } = await params;
  const seq = getSequence(key);
  if (!seq) return NextResponse.json({ error: "Unknown sequence." }, { status: 404 });
  const step = new URL(request.url).searchParams.get("step");
  if (step && !getStep(seq, step)) return NextResponse.json({ error: "Unknown step." }, { status: 404 });
  const result = await loadSequenceActivity({ sequenceKey: seq.key, stepKey: step, limit: step ? 100 : 200 });
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
