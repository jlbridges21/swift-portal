import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";

/**
 * Dev-only: serves synthetic Studio test footage from .studio-fixtures/
 * (scripts/studio/make-fixtures.sh). 404 in production.
 */
const TYPES: Record<string, string> = { mp4: "video/mp4", mov: "video/quicktime", jpg: "image/jpeg", png: "image/png", mp3: "audio/mpeg" };

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const { name } = await params;
  if (!/^[A-Za-z0-9_.-]+$/.test(name)) return new Response("Not found", { status: 404 });
  const path = join(process.cwd(), ".studio-fixtures", name);
  try {
    const info = await stat(path);
    const body = await readFile(path);
    const ext = name.split(".").pop()?.toLowerCase() ?? "";
    return new Response(new Uint8Array(body), {
      headers: { "Content-Type": TYPES[ext] ?? "application/octet-stream", "Content-Length": String(info.size), "Cache-Control": "no-store" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
