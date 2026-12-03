import { NextResponse } from "next/server";
import { z } from "zod";
import { noStore, requireSeoOwner } from "@/lib/google-seo/api-auth";
import { loadConnection, SeoSetupRequiredError } from "@/lib/google-seo/store";
import { inspectNow } from "@/lib/google-seo/inspection";
import { loadPagesForApi } from "@/lib/google-seo/dashboard";
import { loadBusinessProfile } from "@/lib/google-business-profile/store";

const Body = z.object({ url: z.string().url().max(1000) });

const MESSAGES: Record<string, string> = {
  not_eligible: "Only your website’s current public pages can be checked.",
  quota: "You’ve reached today’s limit for index checks. ShootPortal keeps checking pages automatically.",
  reconnect: "Reconnect Google Search Console to check pages.",
  unavailable: "Google didn’t respond. Try again in a few minutes.",
  not_connected: "Connect Google Search Console first.",
};

/**
 * POST /api/seo/inspect { url } — "Check index status" for one of this website's current public
 * pages. Reports Google's last-known status; it does not request indexing.
 */
export async function POST(request: Request) {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid page." }, { status: 400 });
  try {
    const row = await loadConnection(auth.businessId);
    if (!row) return NextResponse.json({ error: MESSAGES.not_connected }, { status: 409 });
    const { inventory } = await loadPagesForApi(auth.businessId, row);
    const r = await inspectNow(auth.businessId, row, parsed.data.url, inventory);
    if (!r.ok) return NextResponse.json({ error: MESSAGES[r.reason] }, { status: r.reason === "quota" ? 429 : r.reason === "not_eligible" ? 400 : 409 });
    const { indexingRequests } = await loadBusinessProfile(auth.businessId);
    const { pages } = await loadPagesForApi(auth.businessId, row, indexingRequests);
    return noStore(NextResponse.json({ reused: r.reused, page: pages.find((p) => p.url === parsed.data.url) ?? null }));
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    return NextResponse.json({ error: "Could not check this page." }, { status: 500 });
  }
}
