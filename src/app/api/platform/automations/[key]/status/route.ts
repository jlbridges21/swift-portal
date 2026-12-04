import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence } from "@/lib/lifecycle/registry";
import { setSequenceStatus } from "@/lib/lifecycle/store";
import type { SequenceStatus } from "@/lib/lifecycle/types";

/**
 * POST { status: "active" | "paused" } — switch a lifecycle sequence on or off.
 * Turning it on only enrolls subjects whose trigger happens from now on; older ones are
 * enrolled separately with "Enroll existing". Super admins only.
 */
export async function POST(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key } = await params;
  const seq = getSequence(key);
  if (!seq) return NextResponse.json({ error: "Unknown sequence." }, { status: 404 });

  const body = (await request.json().catch(() => ({}))) as { status?: string };
  if (body.status !== "active" && body.status !== "paused") {
    return NextResponse.json({ error: "status must be active or paused." }, { status: 400 });
  }
  try {
    await setSequenceStatus(seq.key, body.status as SequenceStatus, auth.profile.email || auth.profile.id);
    return NextResponse.json({ ok: true, status: body.status });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't change the status." }, { status: 500 });
  }
}
