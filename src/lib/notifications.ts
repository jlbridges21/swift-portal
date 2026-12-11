import { createServiceClient } from "@/lib/supabase/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { sendBrandedEmail, type EmailAttachment } from "@/lib/email";
import { sendAdminPushNotification } from "@/lib/onesignal-push";
import { sendClientEmailNotification } from "@/lib/client-email-notifications";
import { resolveClientEmailMapping } from "@/lib/client-email-event-map";
import { isProjectEmailEnabled, loadProjectEmailOverrides } from "@/lib/project-email-settings";
import { getAppSettings } from "@/lib/app-settings";
import type { NotificationEventKey } from "@/lib/app-settings";
import { resolveNotificationEventKey } from "@/lib/notification-settings";
import type { NotificationType } from "@/lib/types";
import { getStatusOrder } from "@/lib/constants";
import { ensureClientPortalLink } from "@/lib/client-portal-link";
import { getBusinessPortalOriginById } from "@/lib/portal-url";
import { isLiveBusiness } from "@/lib/business-live";
import { staffShouldReceiveNotification } from "@/lib/staff-access";
import { hasStaffPermission } from "@/lib/staff-permissions";
import {
  isStaffEventOn,
  staffEventForNotificationType,
  type StaffNotificationEventKey,
} from "@/lib/staff-account-shared";

export type { NotificationType };

interface NotifyOptions {
  type: NotificationType;
  title: string;
  body?: string;
  link?: string;
  projectId?: string;
  paymentId?: string;
  notifyAdmins?: boolean;
  notifyClients?: boolean;
  clientId?: string;
  sendEmail?: boolean;
  sendPush?: boolean;
  excludeUserIds?: string[];
  eventKey?: NotificationEventKey;
  businessId?: string;
  /**
   * When set, email and push are sent only if this insert wins.
   * A unique conflict means another request already sent them.
   * In-app rows are still created.
   */
  idempotencyKey?: string;
  /** Client emails only: files attached to the message (e.g. the proposal PDF). */
  attachments?: EmailAttachment[];
  /** Client emails only: subject when the business has no custom subject for this event. */
  emailSubject?: string;
  /** Client emails only: button label for clients with an active portal. */
  emailCtaLabel?: string;
  /** Skip in-app rows (an email-only retry of a message already delivered in-app). */
  skipInApp?: boolean;
  /** Limit delivery to these portal users (retry for the recipients that failed). */
  onlyUserIds?: string[];
  /** Client emails only: the business confirmed this email already, so it isn't held to ask again. */
  skipHold?: boolean;
  /** Client emails only: see ClientEmailNotificationOptions.bodyFinal / templateVars. */
  bodyFinal?: boolean;
  templateVars?: Record<string, string>;
}

/** Per-recipient outcome of a client or admin email, so callers can report it honestly. */
export interface NotifyEmailResult {
  userId: string;
  email: string;
  role: "admin" | "staff" | "client";
  sent: boolean;
  reason?: string;
  error?: string;
  messageId?: string;
}

export interface NotifyResult {
  /** False when nothing was attempted (business not live, idempotent duplicate, ...). */
  delivered: boolean;
  skippedReason?: string;
  recipients: number;
  emails: NotifyEmailResult[];
}

interface NotificationRecipient {
  id: string;
  email: string;
  full_name: string | null;
  role: "admin" | "staff" | "client";
  client_id?: string | null;
  email_notifications_enabled: boolean;
  in_app_notifications_enabled: boolean;
}

type ProfileRow = {
  id: string;
  email: string | null;
  full_name: string | null;
  client_id: string | null;
  email_notifications_enabled?: boolean | null;
  in_app_notifications_enabled?: boolean | null;
};

/** Discover business_id from an explicit arg, else the related project or client row. */
async function resolveNotifyBusinessId(options: NotifyOptions): Promise<string | null> {
  if (options.businessId) return options.businessId;

  const raw = await createServiceClient();
  if (options.projectId) {
    const { data } = await raw
      .from("projects")
      .select("business_id")
      .eq("id", options.projectId)
      .maybeSingle();
    if (data?.business_id) return data.business_id;
  }
  if (options.clientId) {
    const { data } = await raw
      .from("clients")
      .select("business_id")
      .eq("id", options.clientId)
      .maybeSingle();
    if (data?.business_id) return data.business_id;
  }
  return null;
}

async function loadProfiles(businessId: string, userIds: string[]): Promise<ProfileRow[]> {
  if (!userIds.length) return [];

  const db = await createTenantServiceClient(businessId);

  const { data, error } = await db.raw
    .from("profiles")
    .select("id, email, full_name, client_id, email_notifications_enabled, in_app_notifications_enabled")
    .eq("business_id", businessId)
    .in("id", userIds);

  if (!error && data) return data as ProfileRow[];

  console.warn("[notifications] profile preference columns unavailable, using base profile fields:", error?.message);
  const { data: fallback, error: fallbackError } = await db.raw
    .from("profiles")
    .select("id, email, full_name, client_id")
    .eq("business_id", businessId)
    .in("id", userIds);

  if (fallbackError) {
    console.error("[notifications] failed to load profiles:", fallbackError.message);
    return [];
  }

  return (fallback ?? []) as ProfileRow[];
}

async function getAdminRecipients(
  businessId: string,
  options: { type: string; projectId?: string }
): Promise<NotificationRecipient[]> {
  const db = await createTenantServiceClient(businessId);
  // profiles is unscoped in the tenant wrapper — filter role AND business_id here.
  // super_admin rows (NULL business_id) are intentionally excluded.
  const { data: admins } = await db.raw
    .from("profiles")
    .select("id, email, full_name, email_notifications_enabled, in_app_notifications_enabled")
    .eq("role", "admin")
    .eq("business_id", businessId);

  const recipients: NotificationRecipient[] = (admins ?? []).map((profile) => ({
    id: profile.id,
    email: profile.email,
    full_name: profile.full_name,
    role: "admin" as const,
    email_notifications_enabled: profile.email_notifications_enabled !== false,
    in_app_notifications_enabled: profile.in_app_notifications_enabled !== false,
  }));

  // Active staff who should receive this notification type.
  const staffColumns =
    "id, email, full_name, staff_permissions, disabled_at, email_notifications_enabled, in_app_notifications_enabled";
  const loadStaff = (columns: string) =>
    db.raw.from("profiles").select(columns).eq("role", "staff").eq("business_id", businessId).is("disabled_at", null);
  // notification_event_prefs is v134; before it exists, everyone keeps every event.
  let staffQuery = await loadStaff(`${staffColumns}, notification_event_prefs`);
  if (staffQuery.error) staffQuery = await loadStaff(staffColumns);
  const staffRows = (staffQuery.data ?? null) as unknown as
    | {
        id: string;
        email: string;
        full_name: string | null;
        staff_permissions: unknown;
        disabled_at: string | null;
        email_notifications_enabled: boolean | null;
        in_app_notifications_enabled: boolean | null;
        notification_event_prefs?: unknown;
      }[]
    | null;
  const staffEvent = staffEventForNotificationType(options.type);

  if (!staffRows?.length) return recipients;

  // Project-scoped: only assigned staff (or view_all).
  let assignedStaffIds: Set<string> | null = null;
  if (options.projectId) {
    const { data: assignments } = await db.raw
      .from("project_staff")
      .select("user_id")
      .eq("business_id", businessId)
      .eq("project_id", options.projectId);
    assignedStaffIds = new Set((assignments ?? []).map((a) => a.user_id as string));
  }

  for (const row of staffRows) {
    if (
      !staffShouldReceiveNotification(
        {
          role: "staff",
          staff_permissions: row.staff_permissions,
          disabled_at: row.disabled_at,
        },
        options.type
      )
    ) {
      continue;
    }

    // The team member's own per-event choice (Settings → Notifications).
    if (staffEvent && !isStaffEventOn(row.notification_event_prefs, staffEvent)) continue;

    if (assignedStaffIds) {
      const viewAll = hasStaffPermission(row.staff_permissions, "projects.view_all");
      if (!viewAll && !assignedStaffIds.has(row.id)) continue;
    }

    recipients.push({
      id: row.id,
      email: row.email,
      full_name: row.full_name,
      role: "staff",
      email_notifications_enabled: row.email_notifications_enabled !== false,
      in_app_notifications_enabled: row.in_app_notifications_enabled !== false,
    });
  }

  return recipients;
}

async function getSingleClientRecipient(
  businessId: string,
  clientId: string
): Promise<NotificationRecipient | null> {
  const db = await createTenantServiceClient(businessId);
  await ensureClientPortalLink(clientId, businessId);

  const { data: client } = await db
    .from("clients")
    .select("id, user_id, email, name")
    .eq("id", clientId)
    .maybeSingle();

  if (!client?.user_id) {
    console.warn("[notifications] client has no portal user:", clientId);
    return null;
  }

  const profiles = await loadProfiles(businessId, [client.user_id]);
  const profile = profiles[0];
  const email = (profile?.email || client.email || "").trim();

  return {
    id: client.user_id,
    email,
    full_name: profile?.full_name ?? client.name ?? null,
    role: "client",
    client_id: client.id,
    email_notifications_enabled: profile?.email_notifications_enabled !== false,
    in_app_notifications_enabled: profile?.in_app_notifications_enabled !== false,
  };
}

async function getProjectClientRecipients(
  businessId: string,
  projectId: string
): Promise<NotificationRecipient[]> {
  const db = await createTenantServiceClient(businessId);

  const { data: project } = await db
    .from("projects")
    .select("client_id")
    .eq("id", projectId)
    .single();

  const clientIds = new Set<string>();
  if (project?.client_id) clientIds.add(project.client_id);

  const { data: junction } = await db
    .from("project_clients")
    .select("client_id")
    .eq("project_id", projectId);

  junction?.forEach((j) => clientIds.add(j.client_id));

  if (!clientIds.size) {
    console.warn("[notifications] no clients linked to project:", projectId);
    return [];
  }

  const { data: clients, error: clientsError } = await db
    .from("clients")
    .select("id, user_id, email, name")
    .in("id", Array.from(clientIds));

  if (clientsError) {
    console.error("[notifications] failed to load clients:", clientsError.message);
    return [];
  }

  const clientByUserId = new Map(
    (clients ?? []).filter((c) => c.user_id).map((c) => [c.user_id as string, c])
  );
  const userIds = Array.from(clientByUserId.keys());
  const profiles = await loadProfiles(businessId, userIds);
  const profileById = new Map(profiles.map((p) => [p.id, p]));

  const recipients: NotificationRecipient[] = [];

  for (const userId of userIds) {
    const profile = profileById.get(userId);
    const client = clientByUserId.get(userId);
    if (!client) continue;

    const email = (profile?.email || client.email || "").trim();
    if (!email) {
      console.warn("[notifications] client has no email:", userId, client.id);
    }

    recipients.push({
      id: userId,
      email,
      full_name: profile?.full_name ?? client.name ?? null,
      role: "client",
      client_id: profile?.client_id ?? client.id,
      email_notifications_enabled: profile?.email_notifications_enabled !== false,
      in_app_notifications_enabled: profile?.in_app_notifications_enabled !== false,
    });
  }

  if (!recipients.length) {
    console.warn("[notifications] no client portal users for project:", projectId);
  }

  return recipients;
}

async function hasDuplicatePaymentNotification(
  businessId: string,
  userId: string,
  paymentId: string
): Promise<boolean> {
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db
    .from("notifications")
    .select("id")
    .eq("user_id", userId)
    .eq("type", "payment_received")
    .eq("payment_id", paymentId)
    .limit(1)
    .maybeSingle();

  if (error) {
    console.warn("[notifications] payment dedup check failed:", error.message);
    return false;
  }

  return !!data;
}

/** Insert-first guard. Duplicate means another request won the race. */
async function claimClientNotification(
  db: Awaited<ReturnType<typeof createTenantServiceClient>>,
  projectId: string,
  idempotencyKey: string
): Promise<"claimed" | "duplicate" | "error"> {
  const { error } = await db.from("client_notification_claims").insert({
    project_id: projectId,
    idempotency_key: idempotencyKey,
  });
  if (!error) return "claimed";
  if (error.code === "23505") return "duplicate";
  console.error("[notifications] idempotency claim failed:", error.message);
  return "error";
}

export async function notifyUsers(options: NotifyOptions): Promise<NotifyResult> {
  const emails: NotifyEmailResult[] = [];
  const businessId = await resolveNotifyBusinessId(options);
  if (!businessId) {
    console.warn("[notifications] skipped — could not resolve businessId", {
      type: options.type,
      projectId: options.projectId,
      clientId: options.clientId,
    });
    return { delivered: false, skippedReason: "no_business", recipients: 0, emails };
  }

  if (!(await isLiveBusiness(businessId))) {
    console.info("[notifications] skipped — business is not live", { businessId, type: options.type });
    return { delivered: false, skippedReason: "business_not_live", recipients: 0, emails };
  }

  const db = await createTenantServiceClient(businessId);
  const appUrl = await getBusinessPortalOriginById(businessId);
  const recipients: NotificationRecipient[] = [];

  const appSettings = await getAppSettings(businessId);
  const eventKey = resolveNotificationEventKey(options);
  const channelSettings = eventKey ? appSettings.notifications[eventKey] : null;

  let projectContext: { project_name: string; status: string } | null = null;
  if (options.projectId) {
    const { data } = await db
      .from("projects")
      .select("project_name, status")
      .eq("id", options.projectId)
      .single();
    if (data) projectContext = data;
  }

  if (options.notifyAdmins) {
    recipients.push(
      ...(await getAdminRecipients(businessId, {
        type: options.type,
        projectId: options.projectId,
      }))
    );
  }

  if (options.clientId) {
    const single = await getSingleClientRecipient(businessId, options.clientId);
    if (single) recipients.push(single);
  } else if (options.notifyClients && options.projectId) {
    recipients.push(...(await getProjectClientRecipients(businessId, options.projectId)));
  }

  const unique = new Map<string, NotificationRecipient>();
  const onlyUserIds = options.onlyUserIds ? new Set(options.onlyUserIds) : null;
  for (const recipient of recipients) {
    if (onlyUserIds && !onlyUserIds.has(recipient.id)) continue;
    if (recipient.id && !unique.has(recipient.id)) unique.set(recipient.id, recipient);
  }

  const link = options.link?.startsWith("http") ? options.link : `${appUrl}${options.link || ""}`;

  const allowInApp = channelSettings?.inApp !== false;
  const allowEmail = channelSettings?.email !== false;
  const allowPush = channelSettings?.push !== false;

  let sendOutbound = true;
  if (options.idempotencyKey && options.projectId) {
    const claim = await claimClientNotification(db, options.projectId, options.idempotencyKey);
    if (claim === "duplicate") {
      sendOutbound = false;
      console.info("[notifications] outbound suppressed by idempotency key", {
        type: options.type,
        projectId: options.projectId,
      });
    }
  }

  for (const user of unique.values()) {
    if (!user.id || user.id.includes("@")) continue;
    if (options.excludeUserIds?.includes(user.id)) continue;

    if (
      options.paymentId &&
      (options.type === "payment_received" || options.type === "payment_confirmed")
    ) {
      const duplicate = await hasDuplicatePaymentNotification(businessId, user.id, options.paymentId);
      if (duplicate) {
        console.info("[notifications] skipped duplicate payment_received", {
          userId: user.id,
          paymentId: options.paymentId,
        });
        continue;
      }
    }

    const shouldCreateInApp =
      !options.skipInApp && allowInApp && user.in_app_notifications_enabled !== false;

    let notificationId: string | null = null;

    if (shouldCreateInApp) {
      const { data: notification } = await db
        .from("notifications")
        .insert({
          user_id: user.id,
          type: options.type,
          title: options.title,
          body: options.body ?? null,
          link: options.link ?? null,
          project_id: options.projectId ?? null,
          payment_id: options.paymentId ?? null,
        })
        .select("id")
        .single();
      notificationId = notification?.id ?? null;
    }

    if (!sendOutbound || options.sendEmail === false || !user.email || !allowEmail) {
      if (sendOutbound && options.sendEmail !== false && !user.email) {
        console.warn("[email] skipped — missing email for user:", user.id, options.type);
        emails.push({ userId: user.id, email: "", role: user.role, sent: false, reason: "no_email" });
      } else if (sendOutbound && options.sendEmail !== false && !allowEmail) {
        emails.push({ userId: user.id, email: user.email, role: user.role, sent: false, reason: "email_turned_off" });
      }
      continue;
    }

    // Honor per-user email preference for admin + staff (clients checked in sendClientEmailNotification).
    if (
      (user.role === "admin" || user.role === "staff") &&
      user.email_notifications_enabled === false
    ) {
      continue;
    }

    if (user.role === "admin" || user.role === "staff") {
      try {
        const adminResult = await sendBrandedEmail({
          businessId,
          deliveredWith: false,
          to: user.email,
          subject: options.title,
          title: options.title,
          body: options.body || "",
          projectName: projectContext?.project_name,
          ctaLabel: options.link ? "View in Portal" : undefined,
          ctaUrl: options.link ? link : undefined,
          progressStep: projectContext ? getStatusOrder(projectContext.status) : undefined,
          emailType: options.type,
          analytics: {
            projectId: options.projectId,
            notificationId,
            emailType: options.type,
          },
        });
        emails.push({
          userId: user.id,
          email: user.email,
          role: user.role,
          sent: adminResult.sent,
          reason: adminResult.sent ? undefined : adminResult.skipReason ?? "send_failed",
          error: adminResult.error,
          messageId: adminResult.messageId,
        });
      } catch (error) {
        console.error("[email] admin notification error:", options.type, error);
      }
      continue;
    }

    try {
      const emailResult = await sendClientEmailNotification({
        businessId,
        userId: user.id,
        clientId: user.client_id,
        email: user.email,
        title: options.title,
        message: options.body || options.title,
        url: options.link,
        eventType: options.type,
        eventKey,
        projectId: options.projectId,
        projectName: projectContext?.project_name,
        projectStatus: projectContext?.status,
        notificationId,
        defaultSubject: options.emailSubject,
        ctaLabel: options.emailCtaLabel,
        attachments: options.attachments,
        skipHold: options.skipHold,
        bodyFinal: options.bodyFinal,
        templateVars: options.templateVars,
      });
      emails.push({
        userId: user.id,
        email: user.email,
        role: user.role,
        sent: emailResult.sent,
        reason: emailResult.reason,
        error: emailResult.error,
        messageId: emailResult.messageId,
      });

      if (!emailResult.sent) {
        console.warn(
          "[email] client notification not sent:",
          options.type,
          "→",
          user.email,
          emailResult.reason,
          emailResult.error ?? ""
        );
      }
    } catch (error) {
      console.error("[email] client notification unexpected error:", options.type, error);
      emails.push({
        userId: user.id,
        email: user.email,
        role: user.role,
        sent: false,
        reason: "error",
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  if (sendOutbound && options.notifyAdmins && allowPush && options.sendPush !== false) {
    try {
      const pushResult = await sendAdminPushNotification({
        businessId,
        title: options.title,
        message: options.body || options.title,
        url: options.link,
        projectId: options.projectId,
        eventType: options.type,
      });

      if (!pushResult.sent) {
        console.warn(
          "[onesignal] admin push skipped:",
          options.type,
          pushResult.reason,
          pushResult.detail ?? ""
        );
      }
    } catch (error) {
      console.error("[onesignal] admin push unexpected error:", options.type, error);
    }
  }

  return {
    delivered: sendOutbound,
    skippedReason: sendOutbound ? undefined : "duplicate",
    recipients: unique.size,
    emails,
  };
}

/** Who a project-client email would reach, and why anyone would be skipped. Sends nothing. */
export interface ProjectClientEmailRecipientPreview {
  userId: string;
  email: string;
  name: string | null;
  /** True when this client would get the email. */
  willEmail: boolean;
  /** Same codes the send reports: no_email, email_turned_off, opted_out, business_not_live. */
  reason?: string;
}

/**
 * The client recipients notifyProjectClients would email for this event, with the same
 * checks it and sendClientEmailNotification apply, so a preview can say who gets it.
 */
export async function previewProjectClientEmailRecipients(options: {
  businessId: string;
  projectId: string;
  type: NotificationType;
  eventKey: NotificationEventKey;
}): Promise<{ recipients: ProjectClientEmailRecipientPreview[]; businessLive: boolean }> {
  const businessLive = await isLiveBusiness(options.businessId);
  const raw = await getProjectClientRecipients(options.businessId, options.projectId);
  const unique = new Map<string, NotificationRecipient>();
  for (const r of raw) if (r.id && !unique.has(r.id)) unique.set(r.id, r);

  const appSettings = await getAppSettings(options.businessId);
  const eventKey = resolveNotificationEventKey({ ...options, title: "" });
  const allowEmail = eventKey ? appSettings.notifications[eventKey]?.email !== false : true;
  const messageKey = resolveClientEmailMapping(options.eventKey).messageKey;
  const { overrides } = await loadProjectEmailOverrides(options.businessId, options.projectId);
  // Same switch sendClientEmailNotification checks: per-project override, else the business setting.
  const templateOn = isProjectEmailEnabled(appSettings.workflow, overrides, messageKey);
  const critical = options.type === "invoice_available" || options.type === "payment_confirmed";

  const recipients: ProjectClientEmailRecipientPreview[] = [];
  for (const user of unique.values()) {
    const base = { userId: user.id, email: user.email, name: user.full_name };
    let reason: string | undefined;
    if (!businessLive) reason = "business_not_live";
    else if (!user.email) reason = "no_email";
    else if (!allowEmail || !templateOn) reason = "email_turned_off";
    else if (!critical && user.email_notifications_enabled === false) reason = "opted_out";
    recipients.push({ ...base, willEmail: !reason, ...(reason ? { reason } : {}) });
  }
  return { recipients, businessLive };
}

export async function notifyAdmins(options: Omit<NotifyOptions, "notifyAdmins" | "notifyClients">) {
  return notifyUsers({ ...options, notifyAdmins: true, notifyClients: false });
}

export async function notifyProjectClients(
  options: Omit<NotifyOptions, "notifyAdmins" | "notifyClients"> & { projectId: string }
) {
  return notifyUsers({ ...options, notifyAdmins: false, notifyClients: true });
}

/** Notify a single client by CRM client_id (not all project clients). */
export async function notifyClient(
  options: Omit<NotifyOptions, "notifyAdmins" | "notifyClients" | "clientId"> & {
    clientId: string;
  }
) {
  return notifyUsers({
    ...options,
    clientId: options.clientId,
    notifyAdmins: false,
    notifyClients: false,
  });
}

/**
 * One team member, directly (added to a project, shoot reminders). Honors their email / in-app
 * switches and their per-event choice. Business-wide notification routing does not apply: these
 * are personal alerts the owner never receives.
 */
export async function notifyTeamMember(options: {
  businessId: string;
  userId: string;
  type: NotificationType;
  title: string;
  body?: string;
  link?: string;
  projectId?: string;
  /** Per-event choice to check when the type alone doesn't say (shoot reminders). */
  event?: StaffNotificationEventKey;
}): Promise<{ inApp: boolean; email: boolean }> {
  const result = { inApp: false, email: false };
  if (!(await isLiveBusiness(options.businessId))) return result;
  const db = await createTenantServiceClient(options.businessId);
  const columns = "id, email, role, disabled_at, email_notifications_enabled, in_app_notifications_enabled";
  const load = (cols: string) =>
    db.raw.from("profiles").select(cols).eq("id", options.userId).eq("business_id", options.businessId).maybeSingle();
  let query = await load(`${columns}, notification_event_prefs`);
  if (query.error) query = await load(columns);
  const person = query.data as unknown as {
    id: string;
    email: string | null;
    role: string;
    disabled_at: string | null;
    email_notifications_enabled: boolean | null;
    in_app_notifications_enabled: boolean | null;
    notification_event_prefs?: unknown;
  } | null;
  if (!person || person.disabled_at || (person.role !== "staff" && person.role !== "admin")) return result;

  const event = options.event ?? staffEventForNotificationType(options.type);
  if (event && !isStaffEventOn(person.notification_event_prefs, event)) return result;

  let notificationId: string | null = null;
  if (person.in_app_notifications_enabled !== false) {
    const { data } = await db
      .from("notifications")
      .insert({
        user_id: person.id,
        type: options.type,
        title: options.title,
        body: options.body ?? null,
        link: options.link ?? null,
        project_id: options.projectId ?? null,
      })
      .select("id")
      .single();
    notificationId = data?.id ?? null;
    result.inApp = Boolean(data);
  }

  if (person.email_notifications_enabled !== false && person.email) {
    try {
      const appUrl = await getBusinessPortalOriginById(options.businessId);
      let projectName: string | undefined;
      if (options.projectId) {
        const { data } = await db.from("projects").select("project_name").eq("id", options.projectId).maybeSingle();
        projectName = (data?.project_name as string | undefined) ?? undefined;
      }
      const sent = await sendBrandedEmail({
        businessId: options.businessId,
        to: person.email,
        subject: options.title,
        title: options.title,
        body: options.body || "",
        projectName,
        ctaLabel: options.link ? "View in Portal" : undefined,
        ctaUrl: options.link ? (options.link.startsWith("http") ? options.link : `${appUrl}${options.link}`) : undefined,
        emailType: options.type,
        analytics: { projectId: options.projectId, notificationId, emailType: options.type },
      });
      result.email = sent.sent;
    } catch (error) {
      console.error("[email] team member notification error:", options.type, error);
    }
  }
  return result;
}
