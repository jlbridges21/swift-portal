import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { resolvePartnerAccess } from "@/lib/partner-dashboard";
import { getPartnerById, type PartnerRow } from "@/lib/partners";
import { loadPartnerKitContext, samplePartnerKitContext } from "@/lib/partner-kit";
import { KIT_CARD_FORMATS, type KitCardFormat } from "@/lib/partner-kit-content";
import { renderPartnerKitCard } from "@/lib/partner-kit-card";

export const runtime = "nodejs";

/**
 * GET ?design=delivery|found|allinone&format=square|story|landscape[&partner=<id>][&download=1]
 * A branded share graphic personalized with the partner's name, discount and a QR code to their
 * link. Partners get their own; super admins can pass ?partner= to preview anyone's.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Sign in" }, { status: 401 });

  let partner: PartnerRow | null = null;
  const asId = url.searchParams.get("partner");
  const sample = url.searchParams.get("sample") === "1" && profile.role === "super_admin";
  if (asId && profile.role === "super_admin") partner = await getPartnerById(asId);
  else if (!sample) {
    const access = await resolvePartnerAccess(profile.id);
    if (access.kind === "active") partner = access.partner;
  }
  if (!partner && !sample) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const formatKey = (url.searchParams.get("format") ?? "square") as KitCardFormat;
  const designId = url.searchParams.get("design");
  const ctx = partner ? await loadPartnerKitContext(partner) : await samplePartnerKitContext();
  const image = await renderPartnerKitCard(ctx, designId, KIT_CARD_FORMATS[formatKey] ? formatKey : "square");

  const headers = new Headers(image.headers);
  headers.set("Cache-Control", "private, no-store");
  if (url.searchParams.get("download")) headers.set("Content-Disposition", `attachment; filename="shootportal-${designId ?? "card"}-${formatKey}.png"`);
  return new Response(image.body, { status: 200, headers });
}
