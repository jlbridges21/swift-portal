import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import {
  composeBrandedEmailHtml,
  sendBrandedEmail,
  type EmailAttachment,
  type EmailPreviewDraft,
} from "@/lib/email";
import { getAppSettings, type AppSettings, type NotificationEventKey } from "@/lib/app-settings";
import { deliveredWithUrlForBusiness } from "@/lib/customer-referral-server";
import { getStatusOrder } from "@/lib/constants";
import type { PremiumEmailContent, PremiumEmailTemplate } from "@/lib/email-templates";
import type { NotificationType } from "@/lib/types";
import { renderWorkflowTemplate, type WorkflowMessageVariables } from "@/lib/workflow-template-render";
import { MESSAGE_TEMPLATE_DEFINITIONS, type MessageTemplateKey } from "@/lib/workflow-settings";
import { holdClientEmail, holdingActor } from "@/lib/held-emails";
import { businessPortalHref, getBusinessPortalOriginById } from "@/lib/portal-url";
import { isClientEmailEventEnabled, resolveClientEmailMapping } from "@/lib/client-email-event-map";
import { isActivationUrl } from "@/lib/portal-activation";
import { clientEmailCtaUrl } from "@/lib/portal-activation-server";
import { withOneClickPortalLinks } from "@/lib/client-access-link";
import { isProjectEmailEnabled, loadProjectEmailOverrides } from "@/lib/project-email-settings";

/** Payment-related emails always send even if the client opted out of marketing-style emails. */
const CRITICAL_CLIENT_EMAIL_TYPES = new Set<NotificationType>([
  "invoice_available",
  "payment_confirmed",
]);

export interface ClientEmailNotificationOptions {
  businessId: string;
  userId: string;
  clientId?: string | null;
  email: string;
  title: string;
  message: string;
  url?: string;
  eventType: NotificationType;
  /** Explicit catalog key — required for correct template selection. */
  eventKey?: NotificationEventKey | null;
  projectId?: string | null;
  projectName?: string;
  projectStatus?: string;
  notificationId?: string | null;
  /** Optional subject override from editable workflow email templates. */
  subject?: string;
  /** Used only when the business has no custom subject for this email. */
  defaultSubject?: string;
  /** Button label for an active portal client (the activation CTA keeps its own label). */
  ctaLabel?: string;
  attachments?: EmailAttachment[];
  /**
   * The business already previewed and confirmed this exact email before acting
   * (proposal Send Estimate), so it goes out now instead of asking again.
   */
  skipHold?: boolean;
  /**
   * `message` was already built from this email's workflow template (with every variable,
   * e.g. the payment amount), so it is used as is instead of rendering the template again.
   */
  bodyFinal?: boolean;
  /** Extra template variables for the custom subject (e.g. payment_amount). */
  templateVars?: Record<string, string>;
}

export interface ClientEmailNotificationResult {
  sent: boolean;
  reason?: string;
  error?: string;
  messageId?: string;
}

async function resolvePortalUrl(businessId: string, path?: string): Promise<string | undefined> {
  if (!path) return undefined;
  return businessPortalHref(businessId, path);
}

/** Portal URL for active clients; activation link (same destination) for clients without a portal login. */
async function resolveClientCtaUrl(options: ClientEmailNotificationOptions): Promise<string | undefined> {
  if (!options.url) return undefined;
  if (/^https?:\/\//.test(options.url)) return options.url;
  return clientEmailCtaUrl({
    businessId: options.businessId,
    clientId: options.clientId,
    path: options.url,
    projectId: options.projectId,
  });
}

export function getClientEmailPresentation(
  eventType: NotificationType,
  title: string,
  message: string,
  url?: string,
  projectStatus?: string,
  brand?: { businessName: string; portalName: string },
  subjectOverride?: string,
  eventKey?: NotificationEventKey | null
): PremiumEmailContent {
  const businessName = brand?.businessName ?? "our team";
  const portalName = brand?.portalName ?? "the portal";
  const ctaUrl = url;
  const progressStep =
    projectStatus !== undefined ? getStatusOrder(projectStatus) : undefined;

  const mapping = resolveClientEmailMapping(eventKey);
  const template: PremiumEmailTemplate = mapping.premiumTemplate;

  const presets: Record<PremiumEmailTemplate, Omit<PremiumEmailContent, "template" | "ctaUrl">> = {
    proposal_ready: {
      subject: `Your ${businessName} proposal is ready`,
      title: title || "Your proposal is ready",
      body:
        message ||
        `Your proposal is ready to review inside ${portalName}. You can review the details, approve the proposal, or request changes.`,
      ctaLabel: "Review Proposal",
      secondaryInfo: "Most clients review and approve within a few minutes.",
      progressStep: progressStep ?? 1,
    },
    proposal_updated: {
      subject: "Your proposal has been updated",
      title: title || "Proposal updated",
      body:
        message ||
        `${businessName} updated your proposal. Review the latest details and let us know if you have any questions.`,
      ctaLabel: "Review Proposal",
      secondaryInfo: "Changes are highlighted in your portal.",
      progressStep: progressStep ?? 1,
    },
    shoot_proposed: {
      subject: "Your shoot time is ready to review",
      title: title || "Review your shoot time",
      body:
        message ||
        `${businessName} proposed a shoot time for your project. Review the date and confirm or suggest another time inside ${portalName}.`,
      ctaLabel: "Review Schedule",
      secondaryInfo: "Confirming your shoot time helps us plan your production day.",
      progressStep: progressStep ?? 2,
    },
    shoot_confirmed: {
      subject: "Your shoot is confirmed",
      title: "Shoot confirmed",
      body:
        message ||
        `Your shoot is confirmed. We'll see you on site — check ${portalName} for the latest schedule details.`,
      ctaLabel: "View Schedule",
      secondaryInfo: "We'll notify you when your media is in production.",
      progressStep: progressStep ?? 3,
    },
    deliverables_ready: {
      subject: "Your deliverables are ready to review",
      title: "Deliverables ready for review",
      body:
        message ||
        `New media has been added to your project. Review your deliverables and share feedback inside ${portalName}.`,
      ctaLabel: "Review Deliverables",
      secondaryInfo: "You can approve assets or request revisions directly in your portal.",
      progressStep: progressStep ?? 5,
    },
    revision_response: {
      subject: title,
      title,
      body: message,
      ctaLabel: `Open ${portalName}`,
      progressStep: progressStep ?? 5,
    },
    payment_requested: {
      subject: "Your payment link is ready",
      title: "Complete your payment",
      body:
        message ||
        `Your final payment is ready inside ${portalName}. Complete payment to unlock your final downloads.`,
      ctaLabel: `Pay in ${portalName}`,
      secondaryInfo: "Secure payment powered by Stripe.",
      progressStep: progressStep ?? 6,
    },
    payment_received: {
      subject: "Payment received — thank you",
      title: "Payment received",
      body:
        message ||
        `Payment confirmed. Your final deliverables are now available to download in ${portalName}.`,
      ctaLabel: "Download Deliverables",
      secondaryInfo: `Thank you for choosing ${businessName}.`,
      progressStep: progressStep ?? 7,
    },
    project_complete: {
      subject: "Your project is complete",
      title: title || "Project complete",
      body:
        message ||
        `Your project is complete. All deliverables are available in ${portalName} whenever you need them.`,
      ctaLabel: "Open Portal",
      secondaryInfo: `Thank you for trusting ${businessName} with your project.`,
      progressStep: progressStep ?? 7,
    },
    general: {
      subject: title,
      title,
      body: message,
      ctaLabel: ctaUrl ? "Open Portal" : "Review in Portal",
      progressStep,
    },
  };

  if (eventKey === "client_added_to_project" || eventType === "client_added_to_project") {
    const url = ctaUrl ?? "";
    const isInviteCta =
      Boolean(url) && url.includes("/auth/confirm") && url.includes("token_hash=");
    return {
      template: "general",
      subject: subjectOverride?.trim() || title,
      title,
      body: message,
      ctaLabel: isInviteCta ? "Accept invite & open project" : "Open project",
      ctaUrl,
      progressStep,
    };
  }

  if (eventKey === "preliminary_estimate_created") {
    return {
      template: "general",
      subject:
        subjectOverride?.trim() ||
        `You have a new project in ${portalName}`,
      title: title || `You have a new project in ${portalName}`,
      body:
        message ||
        `Your automatically generated preliminary estimate is ready to review in ${portalName}.`,
      ctaLabel: "View estimate",
      ctaUrl,
      progressStep: progressStep ?? 1,
    };
  }

  const preset = presets[template];
  const subject = subjectOverride?.trim() || preset.subject;
  return { template, ...preset, subject, ctaUrl };
}

export async function getClientNotificationPreferences(userId: string, businessId: string) {
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db.raw
    .from("profiles")
    .select("email_notifications_enabled, in_app_notifications_enabled, role, email")
    .eq("id", userId)
    .eq("business_id", businessId)
    .single();

  if (error) {
    console.warn("[email] preference lookup failed, defaulting to enabled:", userId, error.message);
    return {
      email_notifications_enabled: true,
      in_app_notifications_enabled: true,
      email: null as string | null,
    };
  }

  if (!data || data.role !== "client") {
    return {
      email_notifications_enabled: true,
      in_app_notifications_enabled: true,
      email: data?.email ?? null,
    };
  }

  return {
    email_notifications_enabled: data.email_notifications_enabled !== false,
    in_app_notifications_enabled: data.in_app_notifications_enabled !== false,
    email: data.email ?? null,
  };
}

/**
 * Subject, body, and presentation for a client email. sendClientEmailNotification
 * and the settings preview both use this so a custom workflow template cannot
 * appear in one and not the other.
 */
export function assembleClientEmailPresentation(
  appSettings: AppSettings,
  options: {
    eventType: NotificationType;
    eventKey?: NotificationEventKey | null;
    title: string;
    message: string;
    url?: string;
    projectName?: string;
    projectStatus?: string;
    subject?: string;
    defaultSubject?: string;
    ctaLabel?: string;
    resolvedUrl?: string;
    brandNames: { businessName: string; portalName: string };
    bodyFinal?: boolean;
    templateVars?: Record<string, string>;
  }
): PremiumEmailContent {
  const mapping = resolveClientEmailMapping(options.eventKey);
  const brandNames = options.brandNames;
  const merge = {
    client_name: "",
    project_name: options.projectName ?? "",
    property_address: "",
    portal_link: options.resolvedUrl ?? options.url ?? "",
    portal_name: brandNames.portalName,
    business_name: brandNames.businessName,
    ...options.templateVars,
  };

  let subjectOverride = options.subject?.trim() || undefined;
  if (!subjectOverride && mapping.messageKey) {
    const customSubject = appSettings.workflow.messages[mapping.messageKey]?.subject?.trim();
    if (customSubject) {
      subjectOverride = renderWorkflowTemplate(customSubject, merge, {
        workflowKey: mapping.messageKey,
      });
    }
  }
  if (!subjectOverride && options.defaultSubject?.trim()) {
    subjectOverride = options.defaultSubject.trim();
  }

  let body = options.message;
  let title = options.title;
  if (mapping.messageKey && !options.bodyFinal) {
    const customBody = appSettings.workflow.messages[mapping.messageKey]?.body?.trim();
    if (customBody) {
      body = renderWorkflowTemplate(customBody, merge, { workflowKey: mapping.messageKey });
    }
  }

  const presentation = getClientEmailPresentation(
    options.eventType,
    title,
    body,
    options.resolvedUrl,
    options.projectStatus,
    brandNames,
    subjectOverride,
    options.eventKey
  );
  return withActivationCta(
    options.ctaLabel?.trim() ? { ...presentation, ctaLabel: options.ctaLabel.trim() } : presentation
  );
}

/**
 * Clients without an active portal get a one-step activation link as the CTA
 * (see clientEmailCtaUrl). Label it so they know a password is optional.
 */
export function withActivationCta(presentation: PremiumEmailContent): PremiumEmailContent {
  if (!isActivationUrl(presentation.ctaUrl)) return presentation;
  return {
    ...presentation,
    ctaLabel: "Create Account & View My Project",
    secondaryInfo:
      "Creating a portal account is optional — it lets you track progress, approve proposals, and download media. The secure link expires in 7 days.",
  };
}

const PREVIEW_PROJECT_NAME = "Sample project";

/**
 * Render the deliverables email a client would receive, with optional unsaved
 * branding. Does not send mail or record an email event.
 */
export async function renderDeliverablesEmailPreviewHtml(
  businessId: string,
  draft?: EmailPreviewDraft
): Promise<string> {
  const appSettings = await getAppSettings(businessId);
  const businessName = draft?.businessName?.trim() || appSettings.business.businessName;
  const portalName = draft?.portalName?.trim() || appSettings.business.portalName;
  const path = "/dashboard";
  const presentation = assembleClientEmailPresentation(appSettings, {
    eventType: "deliverables_uploaded",
    eventKey: "deliverables_ready",
    title: `New media — ${PREVIEW_PROJECT_NAME}`,
    message: "Photos have been added to your project.",
    url: path,
    projectName: PREVIEW_PROJECT_NAME,
    projectStatus: "ready_for_review",
    resolvedUrl: await resolvePortalUrl(businessId, path),
    brandNames: { businessName, portalName },
  });
  return composeBrandedEmailHtml({
    settings: appSettings,
    portalUrl: await getBusinessPortalOriginById(businessId),
    deliveredWithUrl: await deliveredWithUrlForBusiness(businessId, appSettings),
    title: presentation.title,
    body: presentation.body,
    projectName: PREVIEW_PROJECT_NAME,
    secondaryInfo: presentation.secondaryInfo,
    ctaLabel: presentation.ctaUrl ? presentation.ctaLabel : undefined,
    ctaUrl: presentation.ctaUrl,
    progressStep: presentation.progressStep,
    draft: { ...draft, businessName, portalName },
  });
}

/** How each editable automated email is actually sent (event, title, project stage). */
const AUTOMATED_EMAIL_SAMPLES: Record<
  MessageTemplateKey,
  {
    eventType: NotificationType;
    eventKey: NotificationEventKey;
    title: (projectName: string) => string;
    projectStatus: string;
  }
> = {
  new_request_confirmation: {
    eventType: "proposal_submitted",
    eventKey: "new_project_request",
    title: () => "We received your project request",
    projectStatus: "new_request",
  },
  preliminary_estimate_ready: {
    eventType: "status_changed",
    eventKey: "preliminary_estimate_created",
    title: () => "Your preliminary estimate is ready",
    projectStatus: "new_request",
  },
  proposal_ready: {
    eventType: "quote_sent",
    eventKey: "official_proposal_sent",
    title: (name) => `Estimate ready — ${name}`,
    projectStatus: "quote_sent",
  },
  scheduling_request: {
    eventType: "shoot_proposed",
    eventKey: "shoot_time_proposed",
    title: () => "Scheduling Your Shoot",
    projectStatus: "proposal_approved",
  },
  shoot_time_declined: {
    eventType: "schedule_change_requested",
    eventKey: "shoot_time_declined",
    title: () => "Shoot time declined",
    projectStatus: "proposal_approved",
  },
  shoot_confirmed: {
    eventType: "shoot_proposed",
    eventKey: "shoot_time_confirmed",
    title: (name) => `Shoot confirmed — ${name}`,
    projectStatus: "scheduled",
  },
  deliverables_ready: {
    eventType: "deliverables_uploaded",
    eventKey: "deliverables_ready",
    title: (name) => `New media — ${name}`,
    projectStatus: "ready_for_review",
  },
  payment_request: {
    eventType: "invoice_available",
    eventKey: "payment_link_sent",
    title: (name) => `Invoice ready — ${name}`,
    projectStatus: "awaiting_payment",
  },
  payment_received: {
    eventType: "payment_confirmed",
    eventKey: "project_delivered",
    title: () => "Payment receipt",
    projectStatus: "delivered",
  },
  project_completed: {
    eventType: "status_changed",
    eventKey: "project_delivered",
    title: () => "Project complete",
    projectStatus: "delivered",
  },
};

/** A one-click link the way clients see it in emails (short code). */
function sampleClientLink(origin: string): string {
  return `${origin.replace(/\/$/, "")}/auth/client/k7Pq2xZm9A`;
}

/**
 * The exact email an automated template sends, rendered through the same presentation
 * and HTML builder as sendClientEmailNotification, with sample client details and the
 * caller's unsaved subject/body/branding. Does not send or record anything.
 */
export async function renderAutomatedEmailPreview(
  businessId: string,
  key: MessageTemplateKey,
  input: { subject?: string; body?: string; draft?: EmailPreviewDraft; vars: WorkflowMessageVariables }
): Promise<{
  subject: string;
  html: string;
  /** What sendBrandedEmail needs to send this same email (Settings → "Send me a test"). */
  content: { title: string; body: string; projectName: string; secondaryInfo?: string; ctaLabel?: string; ctaUrl?: string; progressStep?: number };
}> {
  const appSettings = await getAppSettings(businessId);
  const sample = AUTOMATED_EMAIL_SAMPLES[key];
  const businessName = input.draft?.businessName?.trim() || appSettings.business.businessName;
  const portalName = input.draft?.portalName?.trim() || appSettings.business.portalName;
  const origin = await getBusinessPortalOriginById(businessId);
  const link = sampleClientLink(origin);
  const vars: WorkflowMessageVariables = {
    ...input.vars,
    portal_link: link,
    portal_name: portalName || input.vars.portal_name,
    business_name: businessName || input.vars.business_name,
  };
  const projectName = vars.project_name;
  const subject = input.subject?.trim() ? renderWorkflowTemplate(input.subject, vars, { workflowKey: key }) : "";
  const body = input.body?.trim() ? renderWorkflowTemplate(input.body, vars, { workflowKey: key }) : "";

  const presentation = withActivationCta(
    getClientEmailPresentation(
      sample.eventType,
      sample.title(projectName),
      body,
      link,
      sample.projectStatus,
      { businessName, portalName },
      subject || undefined,
      sample.eventKey
    )
  );
  const content = {
    title: presentation.title,
    body: presentation.body,
    projectName,
    secondaryInfo: presentation.secondaryInfo,
    ctaLabel: presentation.ctaUrl ? presentation.ctaLabel : undefined,
    ctaUrl: presentation.ctaUrl,
    progressStep: presentation.progressStep,
  };
  const html = composeBrandedEmailHtml({
    settings: appSettings,
    portalUrl: origin,
    deliveredWithUrl: await deliveredWithUrlForBusiness(businessId, appSettings),
    ...content,
    draft: { ...input.draft, businessName, portalName },
  });
  return { subject: presentation.subject, html, content };
}

/**
 * The email sendClientEmailNotification would send for this event, rendered through the
 * same presentation and HTML builder. The only difference is where the button points: the real
 * email carries each client's own one-click sign-in link to the project, the preview the
 * project's portal address (same text, label and look). Does not send, hold or record anything, and issues no links.
 */
export async function renderClientEmailPreview(
  options: Omit<ClientEmailNotificationOptions, "userId" | "email" | "attachments" | "skipHold" | "notificationId">
): Promise<{ subject: string; html: string }> {
  const appSettings = await getAppSettings(options.businessId);
  const portalOrigin = await getBusinessPortalOriginById(options.businessId);
  // The project's portal address: what the sent email shows as link text (the real button and
  // links point at each client's one-click sign-in link to that same page).
  const sampleUrl = options.url
    ? /^https?:\/\//.test(options.url)
      ? options.url
      : await resolvePortalUrl(options.businessId, options.url)
    : undefined;
  const presentation = assembleClientEmailPresentation(appSettings, {
    eventType: options.eventType,
    eventKey: options.eventKey,
    title: options.title,
    message: options.message,
    url: options.url,
    projectName: options.projectName,
    projectStatus: options.projectStatus,
    subject: options.subject,
    defaultSubject: options.defaultSubject,
    ctaLabel: options.ctaLabel,
    bodyFinal: options.bodyFinal,
    templateVars: options.templateVars,
    resolvedUrl: sampleUrl,
    brandNames: {
      businessName: appSettings.business.businessName,
      portalName: appSettings.business.portalName,
    },
  });
  const html = composeBrandedEmailHtml({
    settings: appSettings,
    portalUrl: portalOrigin,
    deliveredWithUrl: await deliveredWithUrlForBusiness(options.businessId, appSettings),
    title: presentation.title,
    body: withOneClickPortalLinks(presentation.body, portalOrigin, presentation.ctaUrl),
    projectName: options.projectName,
    secondaryInfo: presentation.secondaryInfo
      ? withOneClickPortalLinks(presentation.secondaryInfo, portalOrigin, presentation.ctaUrl)
      : presentation.secondaryInfo,
    ctaLabel: presentation.ctaUrl ? presentation.ctaLabel : undefined,
    ctaUrl: presentation.ctaUrl,
    progressStep: presentation.progressStep,
  });
  return { subject: presentation.subject, html };
}

/**
 * Send a branded client email via Resend. Never throws.
 */
export async function sendClientEmailNotification(
  options: ClientEmailNotificationOptions
): Promise<ClientEmailNotificationResult> {
  const recipientEmail = options.email?.trim();
  if (!recipientEmail) {
    console.warn("[email] skipped — no recipient email:", options.eventType, options.userId);
    return { sent: false, reason: "no_email" };
  }

  const appSettings = await getAppSettings(options.businessId);
  const messageKey = resolveClientEmailMapping(options.eventKey).messageKey;
  if (options.projectId) {
    // A per-project switch (project page → Automated Emails) wins over the business setting.
    const { overrides } = await loadProjectEmailOverrides(options.businessId, options.projectId);
    if (!isProjectEmailEnabled(appSettings.workflow, overrides, messageKey)) {
      console.info("[email] skipped — turned off for this project or business:", options.eventKey, options.projectId);
      return { sent: false, reason: "email_turned_off" };
    }
  } else if (!isClientEmailEventEnabled(appSettings.workflow, options.eventKey)) {
    console.info("[email] skipped — turned off in Automated Emails:", options.eventKey, options.userId);
    return { sent: false, reason: "email_turned_off" };
  }

  const isCritical = CRITICAL_CLIENT_EMAIL_TYPES.has(options.eventType);

  if (!isCritical) {
    const prefs = await getClientNotificationPreferences(options.userId, options.businessId);
    if (!prefs.email_notifications_enabled) {
      console.info("[email] skipped — client opted out:", options.eventType, options.userId);
      return { sent: false, reason: "opted_out" };
    }
  }

  const presentation = assembleClientEmailPresentation(appSettings, {
    eventType: options.eventType,
    eventKey: options.eventKey,
    title: options.title,
    message: options.message,
    url: options.url,
    projectName: options.projectName,
    projectStatus: options.projectStatus,
    subject: options.subject,
    defaultSubject: options.defaultSubject,
    ctaLabel: options.ctaLabel,
    bodyFinal: options.bodyFinal,
    templateVars: options.templateVars,
    resolvedUrl: await resolveClientCtaUrl(options),
    brandNames: {
      businessName: appSettings.business.businessName,
      portalName: appSettings.business.portalName,
    },
  });

  // Plain portal links in the text (templates' {{portal_link}}) become this email's one-click link.
  const portalOrigin = await getBusinessPortalOriginById(options.businessId);
  const sendOptions = {
    to: recipientEmail,
    subject: presentation.subject,
    title: presentation.title,
    body: withOneClickPortalLinks(presentation.body, portalOrigin, presentation.ctaUrl),
    projectName: options.projectName,
    secondaryInfo: presentation.secondaryInfo
      ? withOneClickPortalLinks(presentation.secondaryInfo, portalOrigin, presentation.ctaUrl)
      : presentation.secondaryInfo,
    ctaLabel: presentation.ctaUrl ? presentation.ctaLabel : undefined,
    ctaUrl: presentation.ctaUrl,
    progressStep: presentation.progressStep,
    emailType: options.eventType,
    attachments: options.attachments,
    analytics: {
      projectId: options.projectId,
      notificationId: options.notificationId,
      emailType: options.eventType,
    },
  };

  // The business's own action triggered this: hold it so they can preview and confirm.
  const actor = options.skipHold ? null : await holdingActor(options.businessId);
  if (actor) {
    const html = composeBrandedEmailHtml({
      settings: appSettings,
      portalUrl: portalOrigin,
      deliveredWithUrl: await deliveredWithUrlForBusiness(options.businessId, appSettings),
      title: sendOptions.title,
      body: sendOptions.body,
      projectName: sendOptions.projectName,
      secondaryInfo: sendOptions.secondaryInfo,
      ctaLabel: sendOptions.ctaLabel,
      ctaUrl: sendOptions.ctaUrl,
      progressStep: sendOptions.progressStep,
    });
    const label = messageKey
      ? MESSAGE_TEMPLATE_DEFINITIONS.find((t) => t.key === messageKey)?.label ?? null
      : null;
    const heldId = await holdClientEmail({
      businessId: options.businessId,
      createdBy: actor.profileId,
      projectId: options.projectId,
      label,
      html,
      send: sendOptions,
    });
    if (heldId) {
      console.info("[email] held for confirmation:", options.eventKey ?? options.eventType, "→", recipientEmail);
      return { sent: false, reason: "held_for_confirmation" };
    }
  }

  try {
    const result = await sendBrandedEmail({ businessId: options.businessId, ...sendOptions });

    if (result.sent) {
      console.info(
        "[email] client notification sent:",
        options.eventKey ?? options.eventType,
        "→",
        recipientEmail
      );
      return { sent: true, messageId: result.messageId };
    }

    if (result.skipped) {
      return { sent: false, reason: result.skipReason ?? "skipped", error: result.error };
    }

    return { sent: false, reason: "send_failed", error: result.error };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[email] client notification error:", options.eventType, message);
    return { sent: false, reason: "error", error: message };
  }
}
