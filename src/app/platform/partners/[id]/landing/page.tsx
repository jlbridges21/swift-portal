import { redirect } from "next/navigation";

/** Old route: the landing page editor now opens from the Profile tab. */
export default async function PlatformPartnerLandingRedirect({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/platform/partners/${encodeURIComponent(id)}/settings/landing`);
}
