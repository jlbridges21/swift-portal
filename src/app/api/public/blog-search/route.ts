import { NextResponse } from "next/server";
import { isPlatformHost } from "@/lib/llms-txt";
import { searchBlogWithCorrection } from "@/lib/blog/search";

export const dynamic = "force-dynamic";

/**
 * Full-text search for the /blog page: GET ?q=remote id → published articles ranked by title,
 * topic keywords, section headings and body text, each with a snippet of where it matched.
 */
export async function GET(request: Request) {
  if (!(await isPlatformHost())) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const q = (new URL(request.url).searchParams.get("q") ?? "").trim();
  const { hits, correctedTo } = q.length >= 2 ? searchBlogWithCorrection(q) : { hits: [], correctedTo: null };
  return NextResponse.json(
    { q, hits, correctedTo },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=600, stale-while-revalidate=3600" } }
  );
}
