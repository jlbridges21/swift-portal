import { NextResponse } from "next/server";
import { studioRouteContext } from "@/lib/studio/route-context";
import { getMusicTrack } from "@/lib/studio/catalog/music";

/** GET — one track's file location (used to re-download music on another computer). */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  const track = getMusicTrack(id);
  if (!track) return NextResponse.json({ error: "Track not found." }, { status: 404 });
  return NextResponse.json({ url: track.url, fileName: `${track.title}.mp3`, fileSize: track.fileBytes });
}
