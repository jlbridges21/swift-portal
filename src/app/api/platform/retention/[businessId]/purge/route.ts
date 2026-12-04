import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { loadRetentionBusinesses } from "@/lib/retention/policy";
import { purgeBusinessData } from "@/lib/retention/purge";

export const maxDuration = 300;

/**
 * POST { confirm: string, override?: boolean } — purge one business's client data, projects and
 * media now. Super admins only.
 *
 * - Normal: the business must be eligible and due with every notice gate met; confirm = its slug.
 * - Override: skips the policy / due / notice gates; confirm = "PURGE <slug>".
 * Either way a deleted, protected or exempt business, or one with access, is refused.
 */
export async function POST(request: Request, { params }: { params: Promise<{ businessId: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { businessId } = await params;
  const body = (await request.json().catch(() => ({}))) as { confirm?: unknown; override?: unknown };
  const override = body.override === true;
  const business = (await loadRetentionBusinesses(businessId))[0];
  if (!business?.slug) return NextResponse.json({ error: "Business not found." }, { status: 404 });
  const expected = override ? `PURGE ${business.slug}` : business.slug;
  if (typeof body.confirm !== "string" || body.confirm.trim() !== expected) {
    return NextResponse.json({ error: `Type ${expected} to confirm.` }, { status: 400 });
  }
  const res = await purgeBusinessData(businessId, { id: auth.profile.id, email: auth.profile.email ?? null }, { override });
  if (res.refused) return NextResponse.json({ error: res.refused }, { status: 409 });
  return NextResponse.json({ ok: res.ok, summary: res.summary }, { status: res.ok ? 200 : 207 });
}
