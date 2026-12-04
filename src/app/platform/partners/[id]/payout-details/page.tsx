import { redirect } from "next/navigation";

/** Old route: payout account details now live on the Profile tab. */
export default async function PlatformPartnerPayoutDetailsRedirect({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/platform/partners/${encodeURIComponent(id)}/settings#payout-account`);
}
