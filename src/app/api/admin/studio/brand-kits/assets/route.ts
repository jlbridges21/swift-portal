import { NextResponse } from "next/server";
import { studioRouteContext } from "@/lib/studio/route-context";
import { detectBrandImage } from "@/lib/studio/brand-kits";
import { STUDIO_DOCUMENTS_BUCKET } from "@/lib/studio/shared";

const MAX_BYTES = 5 * 1024 * 1024;

/**
 * POST — upload a brand image (logo, brokerage logo, headshot). PNG/JPEG/WebP only,
 * detected from the file's bytes; SVG/HTML refused. Stored privately under
 * {business}/brand/ and referenced from a kit; returns the path + a short-lived URL.
 */
export async function POST(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BYTES) return NextResponse.json({ error: "Images must be under 5 MB." }, { status: 413 });
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_BYTES) return NextResponse.json({ error: "Images must be under 5 MB." }, { status: 413 });
  const kind = detectBrandImage(bytes);
  if (!kind) return NextResponse.json({ error: "Use a PNG, JPEG or WebP image (SVG is not accepted)." }, { status: 415 });
  const path = ctx.businessId + "/brand/" + crypto.randomUUID() + "." + kind.ext;
  const { error } = await ctx.db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).upload(path, bytes, { contentType: kind.type, upsert: false });
  if (error) return NextResponse.json({ error: "Could not store the image." }, { status: 500 });
  const { data } = await ctx.db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).createSignedUrl(path, 3600);
  return NextResponse.json({ path, url: data?.signedUrl ?? null }, { status: 201 });
}
