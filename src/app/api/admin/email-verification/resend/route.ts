import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-auth";
import { sendSignupVerificationEmail } from "@/lib/signup-email-verification";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";

/** "Resend email" on the admin confirm-your-email banner. Owner admins only; throttled per business. */
export async function POST() {
  const auth = await requireAdminApi({ adminOnly: true });
  if (!auth.ok) return auth.response;
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(auth.profile.role);
  // Support viewing an account must not email its owner.
  if (tenant.impersonating) return NextResponse.json({ error: "Not available while viewing as this business." }, { status: 403 });
  const result = await sendSignupVerificationEmail(tenant.businessId);
  if (result.sent) return NextResponse.json({ ok: true });
  const messages: Record<string, { status: number; error: string }> = {
    verified: { status: 200, error: "Your email is already confirmed." },
    no_row: { status: 200, error: "Your email is already confirmed." },
    cooldown: { status: 429, error: "We just sent one. Please wait a minute before asking again." },
    limit: { status: 429, error: "We’ve sent several already. Check your spam folder, or contact support." },
    send_failed: { status: 502, error: "We couldn’t send the email just now. Please try again shortly." },
  };
  const m = messages[result.reason ?? "send_failed"];
  return NextResponse.json({ ok: result.reason === "verified" || result.reason === "no_row", error: m.error }, { status: m.status });
}
