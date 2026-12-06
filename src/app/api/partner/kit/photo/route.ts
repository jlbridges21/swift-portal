import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { fetchKitPhoto, resolveKitPhotoOwner } from "@/lib/partner-kit-photos";

/**
 * GET ?id=<media asset id | landing>&w=400|1600[&partner=<id>] — one of the partner's own photos,
 * served same-origin so share graphics drawn on a canvas can still be exported.
 */
export async function GET(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Sign in" }, { status: 401 });
  const url = new URL(request.url);
  const owner = await resolveKitPhotoOwner(profile, url.searchParams.get("partner"));
  const id = url.searchParams.get("id");
  if (!owner || !id) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const edge = url.searchParams.get("w") === "400" ? 400 : 1600;
  const photo = await fetchKitPhoto(owner, id, edge);
  if (!photo) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return new Response(photo.body, { headers: { "Content-Type": photo.type, "Cache-Control": "private, max-age=3600" } });
}
