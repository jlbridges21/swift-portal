import { redirect } from "next/navigation";

/** Old route: activity now sits at the bottom of the Profile tab. */
export default async function PlatformPartnerActivityRedirect({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/platform/partners/${encodeURIComponent(id)}/settings#activity`);
}
