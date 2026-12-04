import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence, getStep } from "@/lib/lifecycle/registry";
import { saveStepOverride } from "@/lib/lifecycle/store";

const LIMITS = { subject: 200, preheader: 300, body: 20_000 } as const;

/**
 * PUT { subject?, preheader?, body? } — save copy edits for one email step, layered over the
 * code's defaults. null or "" clears that field's override. Super admins only.
 */
export async function PUT(request: Request, { params }: { params: Promise<{ key: string; step: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key, step: stepKey } = await params;
  const seq = getSequence(key);
  const step = seq ? getStep(seq, stepKey) : undefined;
  if (!seq || !step) return NextResponse.json({ error: "Unknown step." }, { status: 404 });
  if (step.kind !== "email") return NextResponse.json({ error: "Only email steps have copy." }, { status: 400 });

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  const clean: { subject: string | null; preheader: string | null; body: string | null } = { subject: null, preheader: null, body: null };
  for (const field of ["subject", "preheader", "body"] as const) {
    const v = body[field];
    if (v == null || v === "") continue;
    if (typeof v !== "string") return NextResponse.json({ error: `${field} must be text.` }, { status: 400 });
    if (v.length > LIMITS[field]) return NextResponse.json({ error: `${field} is too long.` }, { status: 400 });
    clean[field] = field === "body" ? v.replace(/\r\n/g, "\n") : v.trim();
  }
  if (clean.subject && /[\r\n]/.test(clean.subject)) return NextResponse.json({ error: "The subject must be one line." }, { status: 400 });

  try {
    await saveStepOverride({ sequenceKey: seq.key, stepKey: step.key, ...clean, actor: auth.profile.email || auth.profile.id });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't save the copy." }, { status: 500 });
  }
}
