import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { PhotoShareBrand } from "@/app/photo/[token]/brand";
import { SignDocument } from "@/components/esign/sign-document";
import { allowPublicLinkPageView, isPhotoShareLookupBlocked, recordPhotoShareMiss } from "@/lib/public-link-rate-limit";
import { requestIp } from "@/lib/public-pay";
import { getPublicHostContext, isActivePublicTenant } from "@/lib/host-resolution";
import { appendEvent, loadAsset, resolvePublicSignRequest, signDb } from "@/lib/esign/server";
import { formatSignDate, type SignValues } from "@/lib/esign/shared";
import { getAppSettings } from "@/lib/app-settings";
import { mediaDisplayName } from "@/lib/media-display-name";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign document",
  robots: { index: false, follow: false },
  // The token is the credential: never send it to third parties in a Referer header.
  referrer: "no-referrer",
};

export const viewport: Viewport = { themeColor: "#F1F5F9", colorScheme: "light", viewportFit: "cover" };

/** Login-free signing page for links emailed to clients. */
export default async function SignPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const h = await headers();
  const ip = requestIp(h);
  const blocked = isPhotoShareLookupBlocked(ip);
  const rate = blocked.blocked ? { allowed: false } : allowPublicLinkPageView(ip, token);
  if (!rate.allowed) {
    const host = await getPublicHostContext();
    if (!isActivePublicTenant(host)) notFound();
    return (
      <PhotoShareBrand businessId={host.businessId}>
        <div className="flex min-h-dvh items-center justify-center p-6 text-center text-muted">Too many requests. Please wait a minute and try again.</div>
      </PhotoShareBrand>
    );
  }

  const resolved = await resolvePublicSignRequest(token);
  if (!resolved) {
    recordPhotoShareMiss(ip);
    notFound();
  }
  const { row, businessId, businessName } = resolved;
  const db = await signDb(businessId);

  // First open by the client goes on the certificate.
  if (row.status === "sent" && !row.client_viewed_at) {
    const now = new Date().toISOString();
    await db
      .from("document_signature_requests")
      .update({
        client_viewed_at: now,
        events: appendEvent(row, {
          action: "viewed",
          actor: "client",
          email: row.client_email,
          ip: ip === "unknown" ? null : ip,
          user_agent: h.get("user-agent")?.slice(0, 300) ?? null,
          at: now,
        }),
      })
      .eq("id", row.id)
      .is("client_viewed_at", null);
  }

  const asset = await loadAsset(db, row.media_asset_id);
  const settings = await getAppSettings(businessId);
  const timeZone = settings.workflow?.businessDefaults?.timezone || "America/New_York";
  const ownerValues: SignValues = {};
  for (const f of row.fields) if (f.signer === "owner" && row.field_values[f.id] !== undefined) ownerValues[f.id] = row.field_values[f.id];
  const recentlySigned = row.client_signed_at && row.status === "sent";

  return (
    <PhotoShareBrand businessId={businessId}>
      <SignDocument
        token={token}
        status={row.status === "completed" ? "completed" : row.status === "voided" ? "voided" : recentlySigned ? "processing" : "sent"}
        documentName={asset ? mediaDisplayName(asset) : row.title}
        businessName={businessName}
        clientName={row.client_name ?? ""}
        fields={row.fields}
        ownerValues={ownerValues}
        ownerDate={row.owner_signed_at ? formatSignDate(new Date(row.owner_signed_at), timeZone) : null}
      />
    </PhotoShareBrand>
  );
}
