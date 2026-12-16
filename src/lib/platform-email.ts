/**
 * ShootPortal → photography-business email (identity B).
 *
 * Do NOT route these through sendBrandedEmail. That path brands as the tenant
 * studio (name, logo, colors, reply-to) for business→client mail. Lifecycle
 * notices must arrive as ShootPortal / noreply@shootportal.app.
 */

import { Resend } from "resend";
import { LOGO_URL } from "@/lib/brand";
import { renderPlatformNoticeHtml, renderPlatformNoticeText, type PlatformNoticeQuote } from "@/lib/lifecycle/render";
import { SITE, getSiteUrl } from "@/lib/site-metadata";
import {
  formatFromHeader,
  getPlatformFromAddress,
} from "@/lib/email-sender-policy";
import { renderEmailTemplate } from "@/lib/email-template-render";
import { savePlatformEmailSnapshot } from "@/lib/platform-email-snapshots";

export type PlatformEmailSendResult = {
  sent: boolean;
  skipped?: boolean;
  skipReason?: string;
  error?: string;
  messageId?: string;
  to: string;
  subject: string;
  from: string;
  at: string;
};

export type PlatformLifecycleVariables = {
  businessName: string;
  daysRemaining: string;
  trialEndDate: string;
  planName: string;
  planPrice: string;
  billingUrl: string;
  ownerName: string;
  /**
   * "Subscribe before November 20 and save up to $25 on your first subscription." while this account
   * can claim Subscribe & Save; empty otherwise (expired window, referred, already paying).
   */
  subscribeSaveOffer: string;
};

export const PLATFORM_LIFECYCLE_VARIABLE_FALLBACKS: PlatformLifecycleVariables = {
  businessName: "your studio",
  daysRemaining: "a few",
  trialEndDate: "your trial end date",
  planName: "your plan",
  planPrice: "the price on Billing",
  billingUrl: "https://shootportal.app/billing",
  ownerName: "there",
  subscribeSaveOffer: "",
};

const resendClients = new Map<string, Resend>();

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  const existing = resendClients.get(apiKey);
  if (existing) return existing;
  const client = new Resend(apiKey);
  resendClients.set(apiKey, client);
  return client;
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

/** Absolute URL for ShootPortal logo in HTML email. */
export function platformEmailLogoUrl(): string {
  const path = LOGO_URL.startsWith("/") ? LOGO_URL : `/${LOGO_URL}`;
  return `${getSiteUrl()}${path}`;
}

export function getPlatformLifecycleFromHeader(): string {
  const address = getPlatformFromAddress() || "noreply@shootportal.app";
  return formatFromHeader(SITE.name || "ShootPortal", address);
}

export function getPlatformLifecycleReplyTo(): string | undefined {
  const reply = process.env.PLATFORM_REPLY_TO?.trim() || process.env.PLATFORM_SUPPORT_EMAIL?.trim();
  return reply || undefined;
}

/**
 * Same {{variable}} interpolation as other platform mail — unknown keys fail closed
 * via renderEmailTemplate (no silent empty holes).
 */
export function renderPlatformLifecycleTemplate(
  template: string,
  variables: Partial<PlatformLifecycleVariables>
): string {
  const resolved: Record<string, string> = { ...PLATFORM_LIFECYCLE_VARIABLE_FALLBACKS };
  for (const key of Object.keys(PLATFORM_LIFECYCLE_VARIABLE_FALLBACKS) as (keyof PlatformLifecycleVariables)[]) {
    const raw = (variables[key] ?? "").trim();
    if (raw) resolved[key] = raw;
  }

  return renderEmailTemplate(template, resolved, {
    // Some templates omit these; others require them — allow empty only when unused.
    // If a template references an empty one, renderEmailTemplate still throws.
    // subscribeSaveOffer is intentionally empty whenever the offer isn't available.
    allowEmpty: ["subscribeSaveOffer"],
  });
}

export type SendPlatformEmailOptions = {
  to: string;
  subject: string;
  title: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
  secondaryInfo?: string;
  /** Quoted message shown first, in small print (e.g. what the user wrote). */
  quote?: PlatformNoticeQuote;
  /** Small label right above the body, e.g. "ShootPortal reply:". */
  bodyLabel?: string;
  /** Prefixed in subject when true (test-send from /platform). */
  isTest?: boolean;
  /**
   * Save an exact copy for /platform → Sent emails (default true). Pass false for
   * anything carrying a login token, such as sign-in links.
   */
  keepCopy?: boolean;
  /** Overrides the default platform Reply-To (e.g. the user who wrote in, on support alerts). */
  replyTo?: string;
};

/**
 * The exact HTML sendPlatformEmail hands to Resend. Also used to rebuild old emails for preview.
 * Renders through the lifecycle "designed" template (slim header, white card, grey footer); see
 * src/lib/lifecycle/render.ts.
 */
export function buildPlatformEmailHtml(options: Omit<SendPlatformEmailOptions, "to" | "subject" | "keepCopy" | "replyTo">): string {
  const body = options.isTest
    ? `[TEST MESSAGE: not a real lifecycle send]\n\n${options.body}`
    : options.body;

  return renderPlatformNoticeHtml({
    title: options.isTest ? `[TEST] ${options.title}` : options.title,
    body,
    secondaryInfo: options.secondaryInfo,
    quote: options.quote,
    bodyLabel: options.bodyLabel,
    ctaLabel: options.ctaLabel,
    ctaUrl: options.ctaUrl,
  });
}

/** Plain-text part sent alongside buildPlatformEmailHtml. */
export function buildPlatformEmailText(options: Omit<SendPlatformEmailOptions, "to" | "subject" | "keepCopy" | "replyTo">): string {
  return renderPlatformNoticeText({
    title: options.isTest ? `[TEST] ${options.title}` : options.title,
    body: options.isTest ? `[TEST MESSAGE: not a real lifecycle send]\n\n${options.body}` : options.body,
    secondaryInfo: options.secondaryInfo,
    quote: options.quote,
    bodyLabel: options.bodyLabel,
    ctaLabel: options.ctaLabel,
    ctaUrl: options.ctaUrl,
  });
}

/**
 * Platform-identity send only. Never loads tenant app_settings branding.
 */
export async function sendPlatformEmail(
  options: SendPlatformEmailOptions
): Promise<PlatformEmailSendResult> {
  const from = getPlatformLifecycleFromHeader();
  const subject = options.isTest ? `[TEST] ${options.subject}` : options.subject;
  const base = {
    to: options.to,
    subject,
    from,
    sent: false,
  };

  const client = getResend();
  if (!client) {
    const msg = "RESEND_API_KEY is not set — platform email skipped";
    console.warn("[platform-email]", msg, subject, "→", options.to);
    return {
      ...base,
      skipped: true,
      skipReason: "missing_api_key",
      error: msg,
      at: new Date().toISOString(),
    };
  }

  const html = buildPlatformEmailHtml(options);

  const replyTo = options.replyTo?.trim() || getPlatformLifecycleReplyTo();

  try {
    const { data, error } = await client.emails.send({
      from,
      to: options.to,
      subject,
      html,
      text: buildPlatformEmailText(options),
      replyTo,
      tags: [
        { name: "email_identity", value: "platform" },
        { name: "email_type", value: options.isTest ? "platform_lifecycle_test" : "platform_lifecycle" },
      ],
    });

    if (error) {
      const errorMessage = formatResendError(error);
      console.error("[platform-email] Resend API error:", subject, "→", options.to, errorMessage);
      return { ...base, error: errorMessage, at: new Date().toISOString() };
    }

    console.info("[platform-email] sent:", subject, "→", options.to, "from:", from, data?.id ?? "");
    if (options.keepCopy !== false) {
      await savePlatformEmailSnapshot({
        resendEmailId: data?.id ?? null,
        recipient: options.to,
        from,
        subject,
        html,
        emailType: options.isTest ? "platform_lifecycle_test" : "platform_lifecycle",
      });
    }
    return {
      ...base,
      sent: true,
      messageId: data?.id,
      at: new Date().toISOString(),
    };
  } catch (err) {
    const errorMessage = formatResendError(err);
    console.error("[platform-email] send failed:", subject, "→", options.to, errorMessage);
    return { ...base, error: errorMessage, at: new Date().toISOString() };
  }
}
