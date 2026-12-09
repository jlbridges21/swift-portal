import { NextResponse } from "next/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getProfile } from "@/lib/auth";
import { canAccessProject } from "@/lib/project-access";
import {
  getClientMessages,
  markClientMessagesRead,
} from "@/lib/client-messaging";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import type { ClientMessage } from "@/lib/types";
import { insertClientMessage, notifyNewClientMessage } from "@/lib/client-message-delivery";
import { UNSEND_WINDOW_SECONDS } from "@/lib/message-unsend";
import { isOwnerAdmin, staffCan } from "@/lib/staff-access";
import { CHOOSE_CLIENT_ERROR, clientIdForProject } from "@/lib/message-client-resolve";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * Legacy project-scoped messages route.
 * Now proxies to per-client `client_messages` so multi-client projects
 * never share a thread. Clients only see their own conversation.
 */
export async function GET(_request: Request, { params }: RouteParams) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: projectId } = await params;
  const hasAccess = await canAccessProject(profile, projectId);
  if (!hasAccess) {
    return NextResponse.json({ error: "Project not found or access denied" }, { status: 404 });
  }

  if (isOwnerAdmin(profile) || staffCan(profile, "area.messages")) {
    return NextResponse.json(
      {
        error: "Use /api/messages?client_id=… for admin messaging",
        redirect: "/admin/messages",
      },
      { status: 410 }
    );
  }

  if (!profile.client_id) {
    return NextResponse.json({ error: "No client profile linked" }, { status: 403 });
  }

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  const messages = await getClientMessages(tenant.businessId, profile.client_id, profile.id);
  return NextResponse.json(messages);
}

export async function POST(request: Request, { params }: RouteParams) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const businessId = tenant.businessId;

  const { id: projectId } = await params;
  const hasAccess = await canAccessProject(profile, projectId);
  if (!hasAccess) {
    return NextResponse.json({ error: "Project not found or access denied" }, { status: 404 });
  }

  const body = await request.json().catch(() => ({}));
  const text = typeof body.body === "string" ? body.body.trim() : "";
  if (!text) {
    return NextResponse.json({ error: "Message body is required" }, { status: 400 });
  }
  if (text.length > 5000) {
    return NextResponse.json({ error: "Message is too long (max 5000 characters)" }, { status: 400 });
  }

  const isAdmin = isOwnerAdmin(profile) || staffCan(profile, "messages.send");
  let clientId: string | null =
    typeof body.client_id === "string" ? body.client_id : null;

  if (isAdmin) {
    if (!clientId) clientId = await clientIdForProject(businessId, projectId);
    if (!clientId) {
      return NextResponse.json({ error: CHOOSE_CLIENT_ERROR }, { status: 400 });
    }
  } else if (profile.role === "staff") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  } else {
    if (!profile.client_id) {
      return NextResponse.json({ error: "No client profile linked" }, { status: 403 });
    }
    clientId = profile.client_id;
  }

  const db = await createTenantServiceClient(businessId);

  const { data: client } = await db
    .from("clients")
    .select("id, name, email, user_id")
    .eq("id", clientId!)
    .maybeSingle();

  if (!client) {
    return NextResponse.json({ error: "Client not found" }, { status: 404 });
  }

  // The email is held for the unsend window (cron sends it); falls back to sending now when the
  // v156 columns aren't there yet.
  const { message, held, error } = await insertClientMessage(db, {
    client_id: clientId!,
    project_id: projectId,
    sender_user_id: profile.id,
    sender_role: isAdmin ? "admin" : "client",
    body: text,
  });

  if (!message) {
    console.error("[messages] insert failed", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }

  await db.from("client_message_reads").upsert(
    { message_id: message.id, user_id: profile.id, read_at: new Date().toISOString() },
    { onConflict: "message_id,user_id" }
  );

  await notifyNewClientMessage({
    businessId,
    message,
    client: { id: client.id, name: client.name, email: client.email },
    held,
  });

  const result: ClientMessage = {
    ...message,
    sender_name: profile.full_name || profile.email,
    is_unread: false,
    unsend: held ? { status: "available", seconds_left: UNSEND_WINDOW_SECONDS } : undefined,
    // Held means v156 is applied, so reactions are on.
    reactions: held ? [] : undefined,
  };

  return NextResponse.json(result);
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: projectId } = await params;
  const hasAccess = await canAccessProject(profile, projectId);
  if (!hasAccess) {
    return NextResponse.json({ error: "Project not found or access denied" }, { status: 404 });
  }

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const businessId = tenant.businessId;

  if (isOwnerAdmin(profile) || staffCan(profile, "area.messages")) {
    const body = await request.json().catch(() => ({}));
    const clientId =
      (typeof body.client_id === "string" ? body.client_id : null) ??
      (await clientIdForProject(businessId, projectId));
    if (!clientId) {
      return NextResponse.json({ error: CHOOSE_CLIENT_ERROR }, { status: 400 });
    }
    const marked = await markClientMessagesRead(businessId, clientId, profile.id);
    return NextResponse.json({ success: true, marked });
  }

  if (!profile.client_id) {
    return NextResponse.json({ error: "No client profile linked" }, { status: 403 });
  }

  const marked = await markClientMessagesRead(businessId, profile.client_id, profile.id);
  return NextResponse.json({ success: true, marked });
}
