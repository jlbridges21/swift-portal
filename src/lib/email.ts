import { Resend } from "resend";
import { buildPremiumEmailHtml, type EmailSecondaryCta } from "@/lib/email-templates";
import { recordEmailEvent } from "@/lib/email-analytics";
import { saveEmailSnapshot } from "@/lib/email-snapshots";
import { getAppSettings, type AppSettings } from "@/lib/app-settings";
import { deliveredWithUrlForBusiness } from "@/lib/customer-referral-server";
import { getBusinessPortalOriginById } from "@/lib/portal-url";
import {
  formatFromHeader,
  getPlatformFromAddress,
} from "@/lib/email-sender-policy";
import { isLiveBusiness } from "@/lib/business-live";
import { isSafeCssColor } from "@/lib/brand-color";

const resendClients = new Map<string, Resend>();

export interface EmailSendResult {
  sent: boolean;
  skipped?: boolean;
  skipReason?: string;
  error?: string;
  messageId?: string;
  to?: string;
  subject?: string;
  at: string;
}

const lastEmailSendResultByBusiness = new Map<string, EmailSendResult>();

export function getLastEmailSendResult(businessId: string): EmailSendResult | null {
  return lastEmailSendResultByBusiness.get(businessId) ?? null;
}

function recordEmailResult(businessId: string, result: Omit<EmailSendResult, "at">) {
  lastEmailSendResultByBusiness.set(businessId, { ...result, at: new Date().toISOString() });
}

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  const existing = resendClients.get(apiKey);
  if (existing) return existing;
  const client = new Resend(apiKey);
  resendClients.set(apiKey, client);
  return client;
}

export function getResendFromEmail(): string {
  return process.env.RESEND_FROM_EMAIL || `ShootPortal <${getPlatformFromAddress() || "noreply@localhost"}>`;
}

function platformMailbox(): string {
  return getPlatformFromAddress() || "notifications@localhost";
}

/**
 * Resolve the From header for this business.
 * Platform mode always uses the shared mailbox + this business's name.
 * Custom-domain mode uses the stored sender only after verification (enforced on save).
 */
export async function getConfiguredFromEmail(businessId: string): Promise<string> {
  const settings = await getAppSettings(businessId);
  return resolveFromHeader(settings);
}

export function resolveFromHeader(settings: AppSettings): string {
  const businessName = settings.business.businessName.trim() || settings.email.fromName.trim() || "ShootPortal";

  if (
    settings.email.senderMode === "custom_domain" &&
    settings.email.domainVerificationStatus === "verified" &&
    settings.email.senderEmail.trim()
  ) {
    const display = settings.email.fromName.trim() || businessName;
    return formatFromHeader(display, settings.email.senderEmail.trim());
  }

  return formatFromHeader(businessName, platformMailbox());
}

export function resolveReplyTo(settings: AppSettings): string | undefined {
  const reply = settings.email.replyTo.trim() || settings.business.primaryContactEmail.trim();
  return reply || undefined;
}

export async function getEmailConfigStatus(businessId: string) {
  const settings = await getAppSettings(businessId);
  const apiKeyPresent = Boolean(process.env.RESEND_API_KEY);
  return {
    sendingConfigured: apiKeyPresent,
    webhookConfigured: Boolean(process.env.RESEND_WEBHOOK_SECRET),
    senderMode: settings.email.senderMode,
    domainVerificationStatus: settings.email.domainVerificationStatus,
    customDomain: settings.email.customDomain,
    resolvedFrom: resolveFromHeader(settings),
    resolvedReplyTo: resolveReplyTo(settings) ?? null,
    environment: process.env.NODE_ENV || "development",
    appUrl: process.env.NEXT_PUBLIC_APP_URL || null,
  };
}

/** Unsaved branding from the settings form. Omitted fields use the saved business. */
export type EmailPreviewDraft = {
  primaryColor?: string;
  accentColor?: string;
  emailLogoUrl?: string;
  logoUrl?: string;
  businessName?: string;
  portalName?: string;
  footerText?: string;
};

function draftText(value: string | undefined, max: number): string | undefined {
  if (value === undefined) return undefined;
  return value.trim().slice(0, max);
}

/**
 * The HTML sendBrandedEmail hands to Resend. Preview uses this same function
 * so a color or logo change cannot drift from what a client actually receives.
 */
export function composeBrandedEmailHtml(input: {
  settings: AppSettings;
  portalUrl: string;
  title: string;
  body: string;
  projectName?: string;
  secondaryInfo?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  progressStep?: number;
  draft?: EmailPreviewDraft;
  /** "Delivered with ShootPortal" footer link (deliveredWithUrlForBusiness). Omit for none. */
  deliveredWithUrl?: string | null;
  secondaryCta?: EmailSecondaryCta | null;
}): string {
  const { settings, draft } = input;
  const businessName = draftText(draft?.businessName, 200) || settings.business.businessName;
  const portalName = draftText(draft?.portalName, 200) || settings.business.portalName;
  return buildPremiumEmailHtml({
    title: input.title,
    body: input.body,
    projectName: input.projectName,
    secondaryInfo: input.secondaryInfo,
    ctaLabel: input.ctaLabel,
    ctaUrl: input.ctaUrl,
    progressStep: input.progressStep,
    secondaryCta: input.secondaryCta ?? null,
    branding: {
      portalName,
      businessName,
      logoUrl: draft?.logoUrl !== undefined ? draft.logoUrl : settings.business.logoUrl,
      emailLogoUrl:
        draft?.emailLogoUrl !== undefined ? draft.emailLogoUrl : settings.business.emailLogoUrl,
      footerText:
        draft?.footerText !== undefined ? draft.footerText : settings.email.footerText,
      accentColor:
        draft?.accentColor && isSafeCssColor(draft.accentColor)
          ? draft.accentColor
          : settings.business.brandAccentColor,
      primaryColor:
        draft?.primaryColor && isSafeCssColor(draft.primaryColor)
          ? draft.primaryColor
          : settings.business.brandPrimaryColor,
      portalUrl: input.portalUrl,
      deliveredWithUrl: input.deliveredWithUrl ?? null,
    },
  });
}

export interface EmailAttachment {
  filename: string;
  content: Buffer;
  contentType?: string;
}

export interface SendEmailOptions {
  businessId: string;
  to: string;
  subject: string;
  title: string;
  body: string;
  projectName?: string;
  secondaryInfo?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  progressStep?: number;
  /** Quieter outlined link under the main button (e.g. a Google review link). */
  secondaryCta?: EmailSecondaryCta | null;
  emailType?: string;
  /** Files sent with the message (e.g. the proposal PDF). Resend rejects the send if they are invalid. */
  attachments?: EmailAttachment[];
  /** Send this exact HTML (a held email the business previewed) instead of composing it. */
  prebuiltHtml?: string;
  /**
   * Internal mail (admin / staff invites and notifications) sets false: the "Delivered with
   * ShootPortal" footer is only for the business's clients. Default true (setting permitting).
   */
  deliveredWith?: boolean;
  analytics?: {
    projectId?: string | null;
    notificationId?: string | null;
    emailType?: string;
  };
}

function formatResendError(error: unknown): string {
  if (!error) return "Unknown Resend error";
  if (typeof error === "string") return error;
  if (typeof error === "object") {
    const e = error as { message?: string; name?: string; statusCode?: number };
    const parts = [e.name, e.message, e.statusCode ? `(${e.statusCode})` : ""].filter(Boolean);
    if (parts.length) return parts.join(" ");
    return JSON.stringify(error);
  }
  return String(error);
}

function buildResendTags(
  businessId: string,
  analytics?: SendEmailOptions["analytics"]
): { name: string; value: string }[] {
  const tags: { name: string; value: string }[] = [{ name: "business_id", value: businessId }];
  if (analytics?.projectId) tags.push({ name: "project_id", value: analytics.projectId });
  if (analytics?.notificationId) tags.push({ name: "notification_id", value: analytics.notificationId });
  if (analytics?.emailType) tags.push({ name: "email_type", value: analytics.emailType });
  return tags;
}

export async function sendBrandedEmail(options: SendEmailOptions): Promise<EmailSendResult> {
  const base = {
    to: options.to,
    subject: options.subject,
    sent: false,
  };

  const businessId = options.businessId;
  if (!(await isLiveBusiness(businessId))) {
    const result = {
      ...base,
      skipped: true,
      skipReason: "business_not_live",
      error: "Business is suspended or deleted — email skipped",
    };
    recordEmailResult(businessId, result);
    return { ...result, at: new Date().toISOString() };
  }

  const client = getResend();
  if (!client) {
    const msg = "RESEND_API_KEY is not set — email sending skipped";
    console.warn("[email]", msg, options.subject, "→", options.to);
    const result = { ...base, skipped: true, skipReason: "missing_api_key", error: msg };
    recordEmailResult(businessId, result);
    return { ...result, at: new Date().toISOString() };
  }

  const appSettings = await getAppSettings(businessId);
  const portalUrl = await getBusinessPortalOriginById(businessId);
  const html = options.prebuiltHtml ?? composeBrandedEmailHtml({
    settings: appSettings,
    portalUrl,
    deliveredWithUrl:
      options.deliveredWith === false ? null : await deliveredWithUrlForBusiness(businessId, appSettings),
    title: options.title,
    body: options.body,
    projectName: options.projectName,
    secondaryInfo: options.secondaryInfo,
    ctaLabel: options.ctaLabel,
    ctaUrl: options.ctaUrl,
    progressStep: options.progressStep,
    secondaryCta: options.secondaryCta ?? null,
  });

  const from = await getConfiguredFromEmail(businessId);
  const replyTo = resolveReplyTo(appSettings);
  const tags = buildResendTags(businessId, options.analytics);
  const emailType = options.analytics?.emailType ?? options.emailType ?? "general";

  try {
    const { data, error } = await client.emails.send({
      from,
      to: options.to,
      subject: options.subject,
      html,
      replyTo,
      tags: tags.length ? tags : undefined,
      ...(options.attachments?.length
        ? {
            attachments: options.attachments.map((file) => ({
              filename: file.filename,
              content: file.content,
              ...(file.contentType ? { contentType: file.contentType } : {}),
            })),
          }
        : {}),
    });

    if (error) {
      const errorMessage = formatResendError(error);
      console.error("[email] Resend API error:", options.subject, "→", options.to, errorMessage, error);
      const result = { ...base, error: errorMessage };
      recordEmailResult(businessId, result);
      return { ...result, at: new Date().toISOString() };
    }

    console.info("[email] sent:", options.subject, "→", options.to, data?.id ?? "");

    // Exact copy for "Preview email" in Project activity (before the activity row exists).
    await saveEmailSnapshot({
      businessId,
      resendEmailId: data?.id,
      projectId: options.analytics?.projectId,
      recipient: options.to,
      from,
      subject: options.subject,
      html,
    });

    void recordEmailEvent({
      businessId,
      resendEmailId: data?.id,
      projectId: options.analytics?.projectId,
      notificationId: options.analytics?.notificationId,
      recipient: options.to,
      emailType,
      eventType: "sent",
      metadata: { subject: options.subject, ctaLabel: options.ctaLabel },
      ctaLabel: options.ctaLabel,
    });

    const result = { ...base, sent: true, messageId: data?.id };
    recordEmailResult(businessId, result);
    return { ...result, at: new Date().toISOString() };
  } catch (err) {
    const errorMessage = formatResendError(err);
    console.error("[email] send failed:", options.subject, "→", options.to, errorMessage, err);
    const result = { ...base, error: errorMessage };
    recordEmailResult(businessId, result);
    return { ...result, at: new Date().toISOString() };
  }
}

export async function sendTestEmail(to: string, businessId: string): Promise<EmailSendResult> {
  const appUrl = await getBusinessPortalOriginById(businessId);
  const settings = await getAppSettings(businessId);
  const portalName = settings.business.portalName;
  return sendBrandedEmail({
    businessId,
    to,
    subject: `${portalName} Test Email`,
    title: "Email notifications are working",
    body: `Email notifications are working for ${portalName}. Your clients will receive polished, branded updates for proposals, scheduling, deliverables, and payments.`,
    secondaryInfo: `This is a test message from your ${portalName} admin dashboard.`,
    ctaLabel: `Open ${portalName}`,
    ctaUrl: appUrl,
    progressStep: 0,
    emailType: "test",
    analytics: { emailType: "test" },
  });
}
