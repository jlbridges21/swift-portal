import { NextResponse } from "next/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getProfile } from "@/lib/auth";
import { requireAdminApi } from "@/lib/api-auth";
import {
  buildClientCrmTimeline,
  countClientUnreadMessages,
  getClientMessages,
  listAdminConversations,
  markClientMessagesRead,
} from "@/lib/client-messaging";
import { notifyAdmins, notifyClient } from "@/lib/notifications";
import { sendBrandedEmail } from "@/lib/email";
import { getAppSettings } from "@/lib/app-settings";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { ensureClientPortalLink } from "@/lib/client-portal-link";
import { getBusinessPortalOriginById } from "@/lib/portal-url";
import type { ClientMessage } from "@/lib/types";
import { isOwnerAdmin, staffCan, canAccessClient, visibleClientIdsFor } from "@/lib/staff-access";
import { clientEmailCtaUrl } from "@/lib/portal-activation-server";
import { CHOOSE_CLIENT_ERROR, clientIdForProject } from "@/lib/message-client-resolve";

/** Admin inbox list, or client gets their own thread via ?mine=1 */
export async function GET(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const businessId = tenant.businessId;

  const { searchParams } = new URL(request.url);
  const clientId = searchParams.get("client_id");
  const timeline = searchParams.get("timeline") === "1";
  const unreadOnly = searchParams.get("unread_count") === "1";

  if (isOwnerAdmin(profile) || staffCan(profile, "area.messages")) {
    const clientScope = isOwnerAdmin(profile)
      ? ("all" as const)
      : await visibleClientIdsFor(businessId, profile);

    if (unreadOnly) {
      const list = await listAdminConversations(businessId, profile.id, {
        clientIds: clientScope,
      });
      const count = list.reduce((s, c) => s + c.unread_count, 0);
      return NextResponse.json({ count });
    }

    if (clientId) {
      if (!(await canAccessClient(businessId, profile, clientId))) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      if (timeline) {
        const items = await buildClientCrmTimeline(businessId, clientId, profile.id);
        return NextResponse.json(items);
      }
      if (searchParams.get("stub") === "1") {
        const { getOrCreateConversationStub } = await import("@/lib/client-messaging");
        const stub = await getOrCreateConversationStub(businessId, clientId);
        if (!stub) return NextResponse.json({ error: "Not found" }, { status: 404 });
        return NextResponse.json(stub);
      }
      const messages = await getClientMessages(businessId, clientId, profile.id);
      return NextResponse.json(messages);
    }

    const conversations = await listAdminConversations(businessId, profile.id, {
      clientIds: clientScope,
    });
    return NextResponse.json(conversations);
  }

  // Client: only their own conversation
  if (!profile.client_id) {
    return NextResponse.json({ error: "No client profile linked" }, { status: 403 });
  }

  if (unreadOnly) {
    const count = await countClientUnreadMessages(businessId, profile.client_id, profile.id);
    return NextResponse.json({ count });
  }

  const messages = await getClientMessages(businessId, profile.client_id, profile.id);
  return NextResponse.json(messages);
}

export async function POST(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const businessId = tenant.businessId;

  const body = await request.json().catch(() => ({}));
  const text = typeof body.body === "string" ? body.body.trim() : "";
  const projectId = typeof body.project_id === "string" ? body.project_id : null;

  if (!text) {
    return NextResponse.json({ error: "Message body is required" }, { status: 400 });
  }
  if (text.length > 5000) {
    return NextResponse.json({ error: "Message is too long" }, { status: 400 });
  }

  const isAdmin = isOwnerAdmin(profile) || staffCan(profile, "messages.send");
  let clientId = typeof body.client_id === "string" ? body.client_id : null;

  if (isAdmin) {
    if (!clientId) clientId = await clientIdForProject(businessId, projectId);
    if (!clientId) {
      return NextResponse.json({ error: CHOOSE_CLIENT_ERROR }, { status: 400 });
    }
    if (!(await canAccessClient(businessId, profile, clientId))) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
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

  if (projectId) {
    // Optional: ensure project is related to this client
    const { data: access } = await db
      .from("project_clients")
      .select("id")
      .eq("project_id", projectId)
      .eq("client_id", clientId!)
      .maybeSingle();
    const { data: primary } = await db
      .from("projects")
      .select("id")
      .eq("id", projectId)
      .eq("client_id", clientId!)
      .maybeSingle();
    if (!access && !primary && !isAdmin) {
      return NextResponse.json({ error: "Project access denied" }, { status: 403 });
    }
  }

  const { data: message, error } = await db
    .from("client_messages")
    .insert({
      client_id: clientId,
      project_id: projectId,
      sender_user_id: profile.id,
      sender_role: isAdmin ? "admin" : "client",
      body: text,
    })
    .select("id, client_id, project_id, sender_user_id, sender_role, body, created_at")
    .single();

  if (error || !message) {
    console.error("[client-messages] insert failed", error?.message);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }

  await db.from("client_message_reads").upsert(
    { message_id: message.id, user_id: profile.id, read_at: new Date().toISOString() },
    { onConflict: "message_id,user_id" }
  );

  const preview = text.length > 160 ? `${text.slice(0, 157)}…` : text;
  const appUrl = await getBusinessPortalOriginById(businessId);

  if (isAdmin) {
    await ensureClientPortalLink(clientId!, businessId);

    await notifyClient({
      businessId,
      clientId: clientId!,
      type: "project_message",
      eventKey: "project_message",
      title: "You have a new message",
      body: preview,
      link: `/dashboard/messages`,
      projectId: projectId ?? undefined,
      sendEmail: false,
    });

    if (client.email) {
      const appSettings = await getAppSettings(businessId);
      void sendBrandedEmail({
        businessId,
        to: client.email,
        subject: `You have a new message from ${appSettings.business.businessName}`,
        title: "You have a new message",
        body: `${appSettings.business.adminDisplayName || appSettings.business.businessName} sent you a message:\n\n"${text}"`,
        ctaLabel: "Open Conversation",
        // One-click link: signs the client in and opens Messages (no login page).
        ctaUrl: await clientEmailCtaUrl({ businessId, clientId: clientId!, path: "/dashboard/messages", projectId: projectId ?? null }),
        emailType: "project_message",
        analytics: { projectId: projectId ?? undefined, emailType: "project_message" },
      });
    }
  } else {
    await notifyAdmins({
      businessId,
      type: "project_message",
      eventKey: "project_message",
      title: `Message from ${client.name}`,
      body: preview,
      link: `/admin/messages?client=${clientId}`,
      projectId: projectId ?? undefined,
    });
  }

  const result: ClientMessage = {
    ...message,
    sender_role: message.sender_role as "admin" | "client",
    sender_name: profile.full_name || profile.email,
    is_unread: false,
  };

  return NextResponse.json(result);
}

export async function PATCH(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const businessId = tenant.businessId;

  const body = await request.json().catch(() => ({}));
  let clientId = typeof body.client_id === "string" ? body.client_id : null;

  if (profile.role === "client") {
    clientId = profile.client_id;
  } else {
    const auth = await requireAdminApi({ area: 'messages' });
    if (!auth.ok) return auth.response;
    if (!clientId) {
      const projectId = typeof body.project_id === "string" ? body.project_id : null;
      clientId = await clientIdForProject(businessId, projectId);
    }
    if (!clientId) {
      return NextResponse.json({ error: CHOOSE_CLIENT_ERROR }, { status: 400 });
    }
    if (!(await canAccessClient(businessId, auth.profile, clientId))) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
  }

  if (!clientId) {
    return NextResponse.json({ error: "No client" }, { status: 400 });
  }

  const marked = await markClientMessagesRead(businessId, clientId, profile.id);
  return NextResponse.json({ success: true, marked });
}
