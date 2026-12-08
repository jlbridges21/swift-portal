import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getDeploymentOrigin } from "@/lib/portal-url";
import { STUDIO_SIGNED_OUT_COOKIE } from "@/lib/studio/signout-marker";

export async function POST(request: Request) {
  const supabase = await createClient();
  await supabase.auth.signOut();

  const origin = request.headers.get("origin") || getDeploymentOrigin();
  const response = NextResponse.redirect(new URL("/", origin), { status: 303 });
  // Tells the next page to remove Studio's offline copies (see StudioSignOutCleanup).
  response.cookies.set(STUDIO_SIGNED_OUT_COOKIE, "1", { path: "/", maxAge: 600, sameSite: "lax" });
  return response;
}
