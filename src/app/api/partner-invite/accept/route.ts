import { NextResponse } from "next/server";
import { acceptPartnerInvite } from "@/lib/partner-invite";

/**
 * Public (token-authorized): create the partner's password from an invite link.
 * The browser signs in with the same email + password right after this succeeds.
 */
export async function POST(request: Request) {
  let body: { token?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const token = typeof body.token === "string" ? body.token : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!token) return NextResponse.json({ error: "Missing invite token." }, { status: 400 });

  const result = await acceptPartnerInvite(token, password);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ email: result.email, mode: result.mode });
}
