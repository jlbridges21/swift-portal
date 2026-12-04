import { after, type NextRequest } from "next/server";
import { verifyLifecycleToken } from "@/lib/lifecycle/tokens";
import { recordClickedEvent } from "@/lib/lifecycle/actions-db";
import { isAutomatedRequest, platformHomeUrl, redirectTo, safeDestination } from "@/app/api/lifecycle/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Tracked link in a lifecycle email: records a `clicked` step event (best-effort, after the
 * response) and 302s to token.v. Only ever redirects to ShootPortal's own site; anything else
 * (or a bad token) goes to the home page. Never an open redirect.
 */
export async function GET(request: NextRequest) {
  const payload = verifyLifecycleToken(request.nextUrl.searchParams.get("t"));
  if (!payload || payload.a !== "click") return redirectTo(platformHomeUrl());

  const destination = safeDestination(payload.v);
  if (!destination) {
    console.warn("[lifecycle-click] refused destination", { subjectId: payload.s, step: payload.k ?? null });
    return redirectTo(platformHomeUrl());
  }

  if (!isAutomatedRequest(request)) {
    after(() =>
      recordClickedEvent({
        enrollmentId: payload.n,
        stepKey: payload.k,
        subjectId: payload.s,
        recipient: payload.e,
        detail: { url: destination.slice(0, 500) },
      })
    );
  }
  return redirectTo(destination, 302);
}
