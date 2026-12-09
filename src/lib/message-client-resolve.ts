import { createTenantServiceClient } from "@/lib/supabase/tenant-service";

/** Shown when a studio user sends without a client and none can be inferred. */
export const CHOOSE_CLIENT_ERROR = "Choose a client to message.";

/**
 * Studio users sometimes post from a project chat that only knows the project.
 * Resolve the project's primary client (scoped to this business by the tenant
 * client) instead of failing with "client_id required".
 */
export async function clientIdForProject(
  businessId: string,
  projectId: string | null | undefined
): Promise<string | null> {
  if (!projectId) return null;
  const db = await createTenantServiceClient(businessId);
  const { data } = await db
    .from("projects")
    .select("client_id")
    .eq("id", projectId)
    .maybeSingle();
  const id = (data as { client_id?: string | null } | null)?.client_id;
  return typeof id === "string" && id ? id : null;
}
