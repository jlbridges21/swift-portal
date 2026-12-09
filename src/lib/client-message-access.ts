import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { createTenantServiceClient, type TenantServiceClient } from "@/lib/supabase/tenant-service";
import { canAccessClient, isOwnerAdmin, staffCan } from "@/lib/staff-access";
import { isMissingSchemaError } from "@/lib/message-unsend";
import { CLIENT_MESSAGE_SELECT, type SentClientMessage } from "@/lib/client-message-delivery";
import type { Profile } from "@/lib/types";

export type LoadedClientMessage = SentClientMessage & {
  unsent_at?: string | null;
  email_scheduled_at?: string | null;
  email_sent_at?: string | null;
};

/**
 * One chat message, for the per-message routes (unsend, reactions). Same rule as reading the
 * thread in GET /api/messages: owner, or staff with Messages access to that client; a client
 * only in their own thread. Unsent messages are not found.
 */
export async function loadMessageForViewer(
  messageId: string
): Promise<
  | { ok: true; profile: Profile; businessId: string; db: TenantServiceClient; message: LoadedClientMessage; unsendColumns: boolean }
  | { ok: false; response: NextResponse }
> {
  const profile = await getProfile();
  if (!profile) return { ok: false, response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  const tenant = await getTenantContext();
  if (!tenant) return { ok: false, response: missingTenantResponse(profile.role) };
  const businessId = tenant.businessId;
  const db = await createTenantServiceClient(businessId);

  const load = (columns: string) => db.from("client_messages").select(columns).eq("id", messageId).maybeSingle();
  let unsendColumns = true;
  let result = await load(`${CLIENT_MESSAGE_SELECT}, unsent_at, email_scheduled_at, email_sent_at`);
  if (result.error && isMissingSchemaError(result.error)) {
    unsendColumns = false;
    result = await load(CLIENT_MESSAGE_SELECT);
  }
  const message = result.data as unknown as LoadedClientMessage | null;
  const notFound = { ok: false as const, response: NextResponse.json({ error: "Message not found" }, { status: 404 }) };
  if (!message || message.unsent_at) return notFound;

  if (isOwnerAdmin(profile) || staffCan(profile, "area.messages")) {
    if (!(await canAccessClient(businessId, profile, message.client_id))) return notFound;
  } else if (profile.role === "staff") {
    return { ok: false, response: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  } else if (!profile.client_id || profile.client_id !== message.client_id) {
    return notFound;
  }

  return { ok: true, profile, businessId, db, message, unsendColumns };
}
