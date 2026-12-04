import type { NextRequest } from "next/server";
import { verifyLifecycleToken } from "@/lib/lifecycle/tokens";
import { runLifecycleAction } from "@/app/api/lifecycle/a/run-action";
import { isAutomatedRequest, redirectToDone } from "@/app/api/lifecycle/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * One-click lifecycle email actions: extend, reopen, reason:*, nps:*, keepPosted, stopEmails,
 * keepAccount. The signed token is the only credential. Always lands on the branded
 * confirmation page (/email-preferences/done).
 */
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("t");
  const payload = verifyLifecycleToken(raw);
  if (!payload) return redirectToDone(request, "invalid");

  // Mail scanners and link previews fetch every link in an email; they must not answer a
  // question or change a trial on the customer's behalf.
  if (isAutomatedRequest(request)) return redirectToDone(request, "open_in_browser");

  try {
    const outcome = await runLifecycleAction(payload);
    return redirectToDone(request, outcome.message, {
      date: outcome.date ?? null,
      token: outcome.message === "unsubscribed" ? raw : null,
    });
  } catch (err) {
    console.error("[lifecycle-actions] action failed", {
      action: payload.a,
      subjectId: payload.s,
      detail: err instanceof Error ? err.message : String(err),
    });
    return redirectToDone(request, "unavailable");
  }
}
