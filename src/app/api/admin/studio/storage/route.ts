import { NextResponse } from "next/server";
import { studioRouteContext } from "@/lib/studio/route-context";
import { loadBusinessStorageUsage } from "@/lib/command-center-server";

/** GET — cloud storage used vs. the plan allowance, shown before any Studio upload. */
export async function GET() {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const usage = await loadBusinessStorageUsage(ctx.businessId);
  return NextResponse.json({ usage });
}
