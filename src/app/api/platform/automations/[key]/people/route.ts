import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSequence } from "@/lib/lifecycle/registry";
import { loadSequencePeople } from "@/lib/lifecycle/console-data";

/** GET ?status=active|goal|completed|exited — everyone in a sequence, newest first (500 max). Read-only; super admins only. */
export async function GET(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { key } = await params;
  const seq = getSequence(key);
  if (!seq) return NextResponse.json({ error: "Unknown sequence." }, { status: 404 });
  const status = new URL(request.url).searchParams.get("status");
  const result = await loadSequencePeople({ sequenceKey: seq.key, status });
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
