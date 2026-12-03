import { headers } from "next/headers";
import { normalizeHostname } from "@/lib/host-resolution";
import { isIndexNowKey } from "@/lib/website/discovery/indexnow";
import { lookupIndexNowKey } from "@/lib/website/discovery/store";

export const dynamic = "force-dynamic";

/**
 * IndexNow key file: https://{host}/{key}.txt (rewritten here by next.config.js). Returns the key
 * only on the hostname it was issued for, so one website's key never verifies another host.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const h = await headers();
  const hostname = normalizeHostname(h.get("x-forwarded-host") || h.get("host"));
  if (!isIndexNowKey(key) || !hostname) return new Response("Not found", { status: 404 });
  const found = await lookupIndexNowKey(hostname, key);
  if (!found) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  return new Response(key, { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600", "X-Robots-Tag": "noindex" } });
}
