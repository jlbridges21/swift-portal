import { caught, failResponse, gbpRouteAuth, ok } from "@/lib/google-business-profile/route-helpers";
import { getPerformance } from "@/lib/google-business-profile/performance";

/** GET /api/seo/gbp/performance?preset=28d | preset=custom&start=&end= — listing metrics + keywords. */
export async function GET(request: Request) {
  const auth = await gbpRouteAuth(request);
  if (!auth.ok) return auth.response;
  const sp = new URL(request.url).searchParams;
  try {
    const r = await getPerformance(auth.businessId, { preset: sp.get("preset"), start: sp.get("start"), end: sp.get("end"), refresh: sp.get("refresh") === "1" });
    return r.ok ? ok({ performance: r.performance }) : failResponse(r as Parameters<typeof failResponse>[0]);
  } catch (e) {
    return caught(e, "load Business Profile performance");
  }
}
