import { renderClientAccess } from "../render-client-access";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ code: string }>; searchParams: Promise<{ error?: string }> };

/** Short one-click client link from an email: /auth/client/k7Pq2xZm9A. */
export default async function ShortClientAccessPage({ params, searchParams }: PageProps) {
  const [{ code }, { error }] = await Promise.all([params, searchParams]);
  return renderClientAccess({ shortCode: code, error });
}
