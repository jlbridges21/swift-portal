import { z } from "zod";
import { caught, failResponse, gbpRouteAuth, ok } from "@/lib/google-business-profile/route-helpers";
import { findCategories, resolveAreaPlaces } from "@/lib/google-business-profile/content";

/** GET /api/seo/gbp/lookup?q=photographer&region=US — Google's official category list (search). */
export async function GET(request: Request) {
  const auth = await gbpRouteAuth(request);
  if (!auth.ok) return auth.response;
  const sp = new URL(request.url).searchParams;
  const region = (sp.get("region") ?? "US").replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "US";
  try {
    const r = await findCategories(auth.businessId, sp.get("q") ?? "", region);
    return r.ok ? ok({ categories: r.categories }) : failResponse(r);
  } catch (e) {
    return caught(e, "search categories");
  }
}

const Body = z.object({ names: z.array(z.string().min(2).max(120)).min(1).max(20), region: z.string().max(2).optional() });

/** POST /api/seo/gbp/lookup — Google place ids for new service areas (free IDs-only lookup, when configured). */
export async function POST(request: Request) {
  const auth = await gbpRouteAuth(request, { mutating: true });
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return failResponse({ ok: false, code: "invalid", message: "Invalid request." });
  try {
    const r = await resolveAreaPlaces(auth.businessId, parsed.data.names, parsed.data.region ?? "US");
    return r.ok ? ok({ places: r.places }) : failResponse(r);
  } catch (e) {
    return caught(e, "look up areas");
  }
}
