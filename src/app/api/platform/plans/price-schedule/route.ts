import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { writePlatformAudit } from "@/lib/platform-audit";
import { priceChangeDayLabel } from "@/lib/pricing-schedule";
import { PriceScheduleError, loadPriceSchedule, setPriceChangeDate } from "@/lib/pricing-schedule-store";

/**
 * POST { date: "YYYY-MM-DD" } — move the scheduled price change to 12:00 AM Central on that date.
 * Everything that depends on it follows (pricing-schedule-store.ts). Super admins only.
 */
export async function POST(request: Request) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const body = (await request.json().catch(() => ({}))) as { date?: unknown };
  if (typeof body.date !== "string") return NextResponse.json({ error: "Pick a date." }, { status: 400 });
  try {
    const previous = await loadPriceSchedule();
    const next = await setPriceChangeDate(body.date, auth.profile.email ?? auth.profile.id);
    await writePlatformAudit({
      actorUserId: auth.profile.id,
      actorEmail: auth.profile.email ?? null,
      action: "plan.update",
      targetType: "plan",
      targetId: next.planKey,
      metadata: { priceChangeDate: { from: previous.effectiveAt, to: next.effectiveAt } },
    });
    return NextResponse.json({ ok: true, effectiveAt: next.effectiveAt, label: priceChangeDayLabel(next) });
  } catch (err) {
    const status = err instanceof PriceScheduleError ? 400 : 500;
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't save the date." }, { status });
  }
}
