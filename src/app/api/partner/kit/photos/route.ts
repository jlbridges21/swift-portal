import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { listKitPhotos, resolveKitPhotoOwner } from "@/lib/partner-kit-photos";

/** GET [?partner=<id> for super admins] — photos the partner can use behind share graphics. */
export async function GET(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Sign in" }, { status: 401 });
  const owner = await resolveKitPhotoOwner(profile, new URL(request.url).searchParams.get("partner"));
  if (!owner) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const photos = await listKitPhotos(owner);
  return NextResponse.json({ photos, hasLibrary: Boolean(owner.businessId) }, { headers: { "Cache-Control": "private, no-store" } });
}
