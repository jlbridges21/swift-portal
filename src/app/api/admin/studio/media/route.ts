import { NextResponse } from "next/server";
import { studioRouteContext } from "@/lib/studio/route-context";
import { queryMediaLibrary } from "@/lib/media-library";

const PAGE_LIMIT = 60;

/**
 * GET /api/admin/studio/media — the business's ShootPortal media for the Studio media
 * browser. Query: project=<uuid>|all, type=video|photo|all, q, page, sort.
 * Reuses the Media Library query (staff project scoping included) and signs thumbnails.
 */
export async function GET(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const sp = new URL(request.url).searchParams;
  const project = sp.get("project");
  const type = sp.get("type");
  let projectIds: "all" | string[] = ctx.viewer.visibleProjects;
  if (project && project !== "all") {
    if (!/^[0-9a-f-]{36}$/i.test(project)) return NextResponse.json({ error: "Invalid project." }, { status: 400 });
    if (projectIds !== "all" && !projectIds.includes(project)) return NextResponse.json({ assets: [], total: 0, page: 1, pages: 0 });
    projectIds = [project];
  }
  const types = type === "video" ? ["video"] : type === "photo" ? ["photo"] : ["video", "photo"];
  const page = Math.max(1, Number(sp.get("page") ?? 1) || 1);
  const result = await queryMediaLibrary(ctx.businessId, {
    q: sp.get("q")?.slice(0, 120) || undefined,
    types,
    projectIds,
    page,
    limit: PAGE_LIMIT,
    excludeTrashed: true,
    sort: sp.get("sort") === "oldest" ? "oldest" : "newest",
  });
  const assets = result.assets.filter((a) => a.kind === "video" || a.kind === "photo");
  const thumbPaths = assets
    .map((a) => a.thumbnail_url)
    .filter((p): p is string => typeof p === "string" && p.length > 0 && !/^https?:/i.test(p));
  const signed = new Map<string, string>();
  if (thumbPaths.length) {
    const { data } = await ctx.db.raw.storage.from("project-media").createSignedUrls([...new Set(thumbPaths)], 3600);
    for (const entry of data ?? []) if (entry.path && entry.signedUrl) signed.set(entry.path, entry.signedUrl);
  }
  return NextResponse.json({
    assets: assets.map((a) => ({
      id: a.id,
      kind: a.kind,
      title: a.title,
      fileName: a.file_name,
      mimeType: a.mime_type,
      fileSize: a.file_size,
      width: a.width,
      height: a.height,
      durationSeconds: a.duration_seconds,
      projectId: a.project_id,
      projectName: a.project_name,
      propertyAddress: a.property_address,
      createdAt: a.created_at,
      visibility: a.visibility,
      thumbnailUrl: a.thumbnail_url
        ? /^https?:/i.test(a.thumbnail_url)
          ? a.thumbnail_url
          : signed.get(a.thumbnail_url) ?? null
        : null,
    })),
    total: result.total,
    page,
    pages: Math.ceil(result.total / PAGE_LIMIT),
  });
}
