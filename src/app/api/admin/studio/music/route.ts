import { NextResponse } from "next/server";
import { studioRouteContext } from "@/lib/studio/route-context";
import { MUSIC_TRACKS } from "@/lib/studio/catalog/music";

/** GET — the built-in (CC0) music library. Files are served from /studio-music/. */
export async function GET() {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  return NextResponse.json({
    tracks: MUSIC_TRACKS.map(({ originalSha256: _o, ...t }) => t),
  });
}
