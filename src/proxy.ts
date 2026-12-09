import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Run session refresh on app routes and APIs, excluding static assets and webhooks.
     * Video and font files are static (marketing media, PDF/OG fonts); each video range request
     * would otherwise run a full session check. .txt/.json stay matched (IndexNow key files).
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|api/stripe/webhook/billing|api/stripe/webhook/connect|api/stripe/webhook|api/resend/webhook|api/webhooks/video|lightcraft/|geo/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|js|css|woff2?|mp4|webm|mov|ttf|otf)$).*)",
  ],
};
