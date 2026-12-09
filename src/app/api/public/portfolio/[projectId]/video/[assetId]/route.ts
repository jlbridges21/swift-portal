import { NextResponse } from "next/server";
import { getPublicHostContext, isActivePublicTenant } from "@/lib/host-resolution";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { isUuid } from "@/lib/marketing/model";
import { redirectTo, signVideo } from "@/lib/marketing/media";
import { loadPublicPortfolioEntry } from "@/lib/website/portfolio-server";
import { requestedStreamFormat, scheduleIngestForPlayback, streamRedirect } from "@/lib/video-stream/server";

export const dynamic = "force-dynamic";

/**
 * Business Website portfolio video playback: only approved videos of published, still-Delivered projects.
 * `?f=hls|mp4` → the 1080p streaming copy (VIDEO_STREAMING_ENABLED, 404 until ready); no `f` → the original.
 */
export async function GET(request: Request, { params }: { params: Promise<{ projectId: string; assetId: string }> }) {
  const { projectId, assetId } = await params;
  const notFound = () => NextResponse.json({ error: "Not found." }, { status: 404 });
  if (!isUuid(projectId) || !isUuid(assetId)) return notFound();
  const host = await getPublicHostContext();
  if (!isActivePublicTenant(host)) return notFound();
  const resolved = await loadPublicPortfolioEntry(host.businessId, projectId);
  const row = resolved?.rows.find((r) => r.id === assetId && r.media_type === "video");
  if (!resolved || !row) return notFound();
  const db = await createTenantServiceClient(host.businessId);
  const format = requestedStreamFormat(request);
  if (format) return streamRedirect(db, row.id, format);
  // Published = public: send it to the provider on first play if it never was (no-op when off).
  scheduleIngestForPlayback(db, { ...row, project_id: projectId }, { publicSurface: true });
  const signed = await signVideo(db, row);
  return signed ? redirectTo(signed, "private") : notFound();
}
