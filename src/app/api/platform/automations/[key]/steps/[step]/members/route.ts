import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence, getStep } from "@/lib/lifecycle/registry";
import { END_NODE, GOAL_NODE, TRIGGER_NODE, loadStepMembers } from "@/lib/lifecycle/console-data";

/**
 * GET — who is on one step of a sequence right now (or, with ?finished=1, who finished there),
 * plus the step's latest sends. `__trigger` lists the latest entries, `__goal` those who
 * reached the goal and `__end` those who finished the whole sequence. Read-only; super admins only.
 */
export async function GET(request: Request, { params }: { params: Promise<{ key: string; step: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key, step: stepKey } = await params;
  const seq = getSequence(key);
  if (!seq) return NextResponse.json({ error: "Unknown sequence." }, { status: 404 });
  if (stepKey !== TRIGGER_NODE && stepKey !== GOAL_NODE && stepKey !== END_NODE && !getStep(seq, stepKey)) {
    return NextResponse.json({ error: "Unknown step." }, { status: 404 });
  }
  const finished = new URL(request.url).searchParams.get("finished") === "1";
  const result = await loadStepMembers({ sequenceKey: seq.key, stepKey, finishedHere: finished, limit: 200 });
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
