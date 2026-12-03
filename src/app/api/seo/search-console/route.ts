import { NextResponse, after } from "next/server";
import { z } from "zod";
import { noStore, requireSeoOwner } from "@/lib/google-seo/api-auth";
import { MANUAL_REFRESH_COOLDOWN_MIN } from "@/lib/google-seo/config";
import { disconnectSearchConsole, listCandidateProperties, runPropertySetup, submitWebsiteSitemap, verifyWebsite } from "@/lib/google-seo/connection";
import { loadConnection, SeoSetupRequiredError, updateConnection } from "@/lib/google-seo/store";
import { syncReports } from "@/lib/google-seo/reports";
import { reasonText } from "@/lib/google-seo/advice";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { extractMetaToken } from "@/lib/google-seo/property";

/** Status for polling (no tokens, no Google data). */
export async function GET() {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  try {
    const row = await loadConnection(auth.businessId);
    let token: string | null = null;
    if (row?.site_origin && (row.status === "verification_failed" || row.status === "verification_pending")) {
      // The (public, non-secret) META token, for manual verification instructions.
      const db = await createTenantServiceClient(auth.businessId);
      const { data } = await db.from("google_site_verifications").select("token").eq("origin", row.site_origin).order("created_at", { ascending: false }).limit(1).maybeSingle();
      token = extractMetaToken((data as { token?: string } | null)?.token ?? null);
    }
    return noStore(
      NextResponse.json({
        status: row?.status ?? "disconnected",
        statusReason: row?.status_reason ?? null,
        verification: { status: row?.verification_status ?? "none", error: row?.verification_error ?? null, token },
        sitemapStatus: row?.sitemap_status ?? "none",
        lastSyncAt: row?.last_sync_at ?? null,
        syncing: Boolean(row?.sync_lock_until && Date.parse(row.sync_lock_until) > Date.now()),
      })
    );
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    return NextResponse.json({ error: "Could not load status." }, { status: 500 });
  }
}

const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("setup") }),
  z.object({ action: z.literal("list_properties") }),
  z.object({ action: z.literal("select_property"), siteUrl: z.string().min(3).max(300) }),
  z.object({ action: z.literal("verify") }),
  z.object({ action: z.literal("sitemap") }),
  z.object({ action: z.literal("refresh") }),
  z.object({ action: z.literal("disconnect") }),
]);

export async function POST(request: Request) {
  const auth = await requireSeoOwner();
  if (!auth.ok) return auth.response;
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const businessId = auth.businessId;
  const body = parsed.data;
  try {
    const row = await loadConnection(businessId);
    if (body.action === "disconnect") {
      const r = await disconnectSearchConsole(businessId);
      return noStore(NextResponse.json({ ok: true, revoked: r.revoked }));
    }
    if (!row || !row.refresh_token_ciphertext || row.status === "disconnected") {
      return NextResponse.json({ error: "Connect Google Search Console first." }, { status: 409 });
    }
    if (row.status === "needs_reconnect") return NextResponse.json({ error: "Reconnect your Google account first.", reconnect: true }, { status: 409 });

    switch (body.action) {
      case "list_properties": {
        const r = await listCandidateProperties(businessId);
        // Only properties that cover this business's website are ever returned.
        return noStore(NextResponse.json({ origin: r.origin, properties: r.candidates.map((c) => ({ siteUrl: c.siteUrl, type: c.type, permissionLevel: c.permissionLevel, readable: c.readable, writable: c.writable, label: c.label })) }));
      }
      case "setup":
      case "select_property": {
        const r = await runPropertySetup(businessId, body.action === "select_property" ? { siteUrl: body.siteUrl } : {});
        if (r.status === "connected" || r.status === "limited") {
          after(async () => {
            const fresh = await loadConnection(businessId);
            if (fresh) await syncReports(businessId, fresh).catch(() => {});
          });
        }
        return noStore(NextResponse.json({ status: r.status, reason: r.reason ?? null, message: reasonText(r.reason) || null }));
      }
      case "verify": {
        const r = await verifyWebsite(businessId);
        if (r.status === "connected" || r.status === "limited") {
          after(async () => {
            const fresh = await loadConnection(businessId);
            if (fresh) await syncReports(businessId, fresh).catch(() => {});
          });
        }
        return noStore(NextResponse.json({ status: r.status, reason: r.reason ?? null, message: reasonText(r.reason) || null }));
      }
      case "sitemap": {
        const r = await submitWebsiteSitemap(businessId, { force: true });
        return noStore(NextResponse.json({ sitemapStatus: r.status, reason: r.reason ?? null }));
      }
      case "refresh": {
        if (row.status !== "connected" && row.status !== "limited") return NextResponse.json({ error: "Finish setup first." }, { status: 409 });
        if (row.manual_refresh_at && Date.parse(row.manual_refresh_at) > Date.now() - MANUAL_REFRESH_COOLDOWN_MIN * 60_000) {
          return NextResponse.json({ error: `You can refresh again in a few minutes.`, retryAt: new Date(Date.parse(row.manual_refresh_at) + MANUAL_REFRESH_COOLDOWN_MIN * 60_000).toISOString() }, { status: 429 });
        }
        if (row.sync_lock_until && Date.parse(row.sync_lock_until) > Date.now()) return noStore(NextResponse.json({ ok: true, alreadyRunning: true }));
        await updateConnection(businessId, { manual_refresh_at: new Date().toISOString(), last_sync_at: null });
        const r = await syncReports(businessId, { ...row, last_sync_at: null });
        return noStore(NextResponse.json({ ok: r.ok, reason: r.reason ?? null }));
      }
    }
  } catch (e) {
    if (e instanceof SeoSetupRequiredError) return NextResponse.json({ error: e.message }, { status: 503 });
    console.error("[seo/search-console] action failed", { action: body.action, error: e instanceof Error ? e.message.slice(0, 160) : "error" });
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
