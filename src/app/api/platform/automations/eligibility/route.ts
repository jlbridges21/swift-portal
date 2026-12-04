import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence } from "@/lib/lifecycle/registry";
import { loadEligibility } from "@/lib/lifecycle/console-data";

/**
 * GET — who could enter each sequence right now (the engine's trigger check, minus anyone
 * already enrolled). One trigger snapshot (cached a minute) for every sequence.
 * `?key=<sequence>` limits it to one; add `&detail=1` for the eligible list and the exclusion
 * counts. Read-only; super admins only.
 */
export async function GET(request: Request) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const url = new URL(request.url);
  const key = url.searchParams.get("key");
  if (key && !getSequence(key)) return NextResponse.json({ error: "Unknown sequence." }, { status: 404 });
  const detail = key && url.searchParams.get("detail") === "1" ? key : undefined;
  const result = await loadEligibility({ keys: key ? [key] : undefined, detailFor: detail });
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
