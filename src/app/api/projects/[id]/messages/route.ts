import { NextResponse } from "next/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getProfile } from "@/lib/auth";
import { canAccessProject } from "@/lib/project-access";
import {
  getClientMessages,
  markClientMessagesRead,
} from "@/lib/client-messaging";
import { notifyAdmins, notifyClient } from "@/lib/notifications";
import { sendBrandedEmail } from "@/lib/email";
import { getAppSettings } from "@/lib/app-settings";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { ensureClientPortalLink } from "@/lib/client-portal-link";
import { getBusinessPortalOriginById } from "@/lib/portal-url";
import type { ClientMessage } from "@/lib/types";
import { isOwnerAdmin, staffCan } from "@/lib/staff-access";
import { clientEmailCtaUrl } from "@/lib/portal-activation-server";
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
    console.error("[messages] insert failed", error?.message);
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
      projectId,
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
        analytics: { projectId, emailType: "project_message" },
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
      projectId,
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
