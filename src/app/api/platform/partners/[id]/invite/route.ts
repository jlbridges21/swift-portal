import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { sendPartnerInvite } from "@/lib/partner-invite";

type RouteParams = { params: Promise<{ id: string }> };

/** Resend the partner invite (fresh 30-day link; the previous link stops working). */
export async function POST(_request: Request, { params }: RouteParams) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;

  try {
    const result = await sendPartnerInvite(id, { id: auth.profile.id, email: auth.profile.email });
    if (!result.sent) {
      return NextResponse.json(
        { ...result, error: result.error || "The invite email could not be sent." },
        { status: 502 }
      );
    }
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to send invite" },
      { status: 400 }
    );
  }
}
