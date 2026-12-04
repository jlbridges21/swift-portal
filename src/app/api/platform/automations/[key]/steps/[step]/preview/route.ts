import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence, getStep } from "@/lib/lifecycle/registry";
import { renderStepPreview } from "@/lib/lifecycle/preview";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET ?businessId= — the exact email one step would send (subject, preheader, HTML, text),
 * for a real account or sample data when no id is given. Renders only; sends nothing.
 * Super admins only.
 */
export async function GET(request: Request, { params }: { params: Promise<{ key: string; step: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key, step: stepKey } = await params;
  const seq = getSequence(key);
  const step = seq ? getStep(seq, stepKey) : undefined;
  if (!seq || !step || step.kind !== "email") return NextResponse.json({ error: "Unknown email step." }, { status: 404 });

  const raw = new URL(request.url).searchParams.get("businessId");
  const businessId = raw && UUID.test(raw) ? raw : null;
  try {
    const preview = await renderStepPreview({ sequenceKey: seq.key, stepKey: step.key, businessId });
    if (!preview) return NextResponse.json({ error: "This email can't be previewed." }, { status: 404 });
    return NextResponse.json(preview, { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't render the preview." }, { status: 500 });
  }
}
