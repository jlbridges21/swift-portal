import { renderClientAccess } from "./render-client-access";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ token?: string; error?: string }> };

export default async function ClientAccessPage({ searchParams }: PageProps) {
  const { token, error } = await searchParams;
  return renderClientAccess({ token, error });
}
