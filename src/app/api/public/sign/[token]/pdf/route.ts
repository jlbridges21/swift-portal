import { NextResponse } from "next/server";
import { allowPublicLinkApi, recordPhotoShareMiss } from "@/lib/public-link-rate-limit";
import { requestIp } from "@/lib/public-pay";
import { downloadAssetBytes, loadAsset, resolvePublicSignRequest, signDb } from "@/lib/esign/server";
import { mediaDisplayName } from "@/lib/media-display-name";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET — the PDF behind a signing link: the original while it's waiting for a signature, the
 * signed copy once it's complete (?download=1 saves it as a file).
 */
export async function GET(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const ip = requestIp(request.headers);
  const rate = allowPublicLinkApi(ip, token);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } });
  }
  const resolved = await resolvePublicSignRequest(token);
  if (!resolved || resolved.row.status === "voided") {
    recordPhotoShareMiss(ip);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const db = await signDb(resolved.businessId);
  const assetId =
    resolved.row.status === "completed" && resolved.row.signed_media_asset_id ? resolved.row.signed_media_asset_id : resolved.row.media_asset_id;
  const asset = await loadAsset(db, assetId);
  if (!asset) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    const bytes = await downloadAssetBytes(db, asset);
    const download = new URL(request.url).searchParams.get("download") === "1";
    const name = asset.file_name.replace(/["\\\r\n]/g, "") || `${mediaDisplayName(asset)}.pdf`;
    return new NextResponse(Buffer.from(bytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${name}"`,
        "Cache-Control": "private, no-store",
        "Referrer-Policy": "no-referrer",
      },
    });
  } catch (err) {
    console.error("[esign] public pdf failed", err);
    return NextResponse.json({ error: "The document couldn't be loaded." }, { status: 500 });
  }
}
