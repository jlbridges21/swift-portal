import { NextResponse } from "next/server";
import { confirmSignupEmail } from "@/lib/signup-email-verification";

/** Button POST from /signup/verify-email. Redirects back to that page with the outcome. */
export async function POST(request: Request) {
  let token: unknown = null;
  try {
    const form = await request.formData();
    token = form.get("t");
  } catch {
    token = null;
  }
  const result = await confirmSignupEmail(token);
  const status = result.ok ? "ok" : result.reason;
  if (result.ok && !result.alreadyVerified) {
    console.info("[signup-verify] email confirmed", { businessId: result.businessId });
  }
  return NextResponse.redirect(new URL(`/signup/verify-email?status=${status}`, request.url), 303);
}
