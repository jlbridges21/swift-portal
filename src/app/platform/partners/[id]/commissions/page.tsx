import { redirect } from "next/navigation";

/** Old route: commissions now live on the Money tab. */
export default async function PlatformPartnerCommissionsRedirect({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/platform/partners/${encodeURIComponent(id)}/payouts#commissions`);
}
