/**
 * Partner program lifecycle emails — DB templates from platform_email_templates,
 * sent on approval/decline events (not cron). Idempotent via partner_email_sends.
 */

import { createServiceClient } from "@/lib/supabase/server";
import { getPlatformApexOrigin } from "@/lib/portal-url";
import { sendPlatformEmail } from "@/lib/platform-email";
import { renderEmailTemplate, renderEmailTemplatePair } from "@/lib/email-template-render";
import {
  partnerLandingPublicUrl,
  partnerReferralLink,
} from "@/lib/partner-urls";
import { getPartnerLandingByPartnerId } from "@/lib/partner-landing";

export type PartnerLifecycleTemplateKey =
  | "partner_approved_existing"
  | "partner_approved_invite"
  | "partner_application_declined";

export type PartnerLifecycleVariables = {
  partnerName: string;
  commissionRatePct: string;
  referralLink: string;
  landingPageUrl: string;
  partnerDashboardUrl: string;
  inviteUrl: string;
};

export const PARTNER_LIFECYCLE_VARIABLE_FALLBACKS: PartnerLifecycleVariables = {
  partnerName: "there",
  commissionRatePct: "",
  referralLink: "",
  landingPageUrl: "Not set yet — create one from your partner dashboard",
  partnerDashboardUrl: "",
  inviteUrl: "",
};

/**
 * Lifecycle templates only. Prefer renderEmailTemplatePair at send sites so empty
 * required vars cannot leave the building.
 */
export function renderPartnerLifecycleTemplate(
  template: string,
  variables: Partial<PartnerLifecycleVariables>
): string {
  const resolved: Record<string, string> = { ...PARTNER_LIFECYCLE_VARIABLE_FALLBACKS };
  for (const key of Object.keys(PARTNER_LIFECYCLE_VARIABLE_FALLBACKS) as (keyof PartnerLifecycleVariables)[]) {
    const raw = (variables[key] ?? "").trim();
    if (raw) resolved[key] = raw;
  }
  // inviteUrl is only on the invite template; allow empty for other templates.
  return renderEmailTemplate(template, resolved, { allowEmpty: ["inviteUrl"] });
}

type PartnerEmailTemplateRow = {
  id: string;
  key: string;
  subject: string;
  body: string;
  is_active: boolean;
};

async function loadPartnerTemplate(
  key: PartnerLifecycleTemplateKey
): Promise<PartnerEmailTemplateRow | null> {
  const raw = await createServiceClient();
  const { data } = await raw
    .from("platform_email_templates")
    .select("id, key, subject, body, is_active")
    .eq("key", key)
    .maybeSingle();
  return (data as PartnerEmailTemplateRow | null) ?? null;
}

async function alreadySent(options: {
  partnerId?: string | null;
  applicationId?: string | null;
  templateKey: PartnerLifecycleTemplateKey;
}): Promise<boolean> {
  const raw = await createServiceClient();
  if (options.partnerId) {
    const { data } = await raw
      .from("partner_email_sends")
      .select("id")
      .eq("partner_id", options.partnerId)
      .eq("template_key", options.templateKey)
      .eq("is_test", false)
      .maybeSingle();
    if (data) return true;
  }
  if (options.applicationId) {
    const { data } = await raw
      .from("partner_email_sends")
      .select("id")
      .eq("application_id", options.applicationId)
      .eq("template_key", options.templateKey)
      .eq("is_test", false)
      .maybeSingle();
    if (data) return true;
  }
  return false;
}

async function recordSend(options: {
  partnerId?: string | null;
  applicationId?: string | null;
  templateKey: PartnerLifecycleTemplateKey;
  templateId: string | null;
  recipient: string;
  subject: string;
  messageId?: string;
  isTest?: boolean;
  /** Deliberate re-send: refresh the existing log row (unique per partner + template). */
  repeat?: boolean;
}): Promise<void> {
  const raw = await createServiceClient();
  if (options.repeat && options.partnerId && !options.isTest) {
    const { data: updated } = await raw
      .from("partner_email_sends")
      .update({
        template_id: options.templateId,
        recipient: options.recipient,
        subject: options.subject,
        resend_message_id: options.messageId ?? null,
        created_at: new Date().toISOString(),
      })
      .eq("partner_id", options.partnerId)
      .eq("template_key", options.templateKey)
      .eq("is_test", false)
      .select("id");
    if (updated?.length) return;
  }
  await raw.from("partner_email_sends").insert({
    partner_id: options.partnerId ?? null,
    application_id: options.applicationId ?? null,
    template_key: options.templateKey,
    template_id: options.templateId,
    recipient: options.recipient,
    subject: options.subject,
    resend_message_id: options.messageId ?? null,
    is_test: options.isTest ?? false,
  });
}

async function buildPartnerVariables(options: {
  partnerName: string;
  commissionRatePct: number;
  referralCode: string;
  inviteUrl?: string | null;
  landingSlug?: string | null;
}): Promise<PartnerLifecycleVariables> {
  const apex = getPlatformApexOrigin().replace(/\/$/, "");
  const landing =
    options.landingSlug != null
      ? partnerLandingPublicUrl(options.landingSlug)
      : null;

  return {
    partnerName: options.partnerName,
    commissionRatePct: String(options.commissionRatePct),
    referralLink: partnerReferralLink(options.referralCode),
    landingPageUrl: landing ?? "Not set yet — create one from your partner dashboard",
    partnerDashboardUrl: `${apex}/partner/dashboard`,
    inviteUrl: options.inviteUrl ?? `${apex}/partner/dashboard`,
  };
}

export type SendPartnerLifecycleResult = {
  sent: boolean;
  skipped?: boolean;
  skipReason?: string;
  error?: string | null;
};

async function sendPartnerLifecycleEmail(options: {
  templateKey: PartnerLifecycleTemplateKey;
  to: string;
  variables: Partial<PartnerLifecycleVariables>;
  ctaLabel: string;
  ctaUrl: string;
  partnerId?: string | null;
  applicationId?: string | null;
  isTest?: boolean;
  /** Admin clicked Send / Resend invite — bypass the once-per-partner guard. */
  allowRepeat?: boolean;
}): Promise<SendPartnerLifecycleResult> {
  if (!options.isTest && !options.allowRepeat) {
    const dup = await alreadySent({
      partnerId: options.partnerId,
      applicationId: options.applicationId,
      templateKey: options.templateKey,
    });
    if (dup) {
      return { sent: false, skipped: true, skipReason: "already_sent" };
    }
  }

  const template = await loadPartnerTemplate(options.templateKey);
  if (!template) {
    return { sent: false, error: `Template ${options.templateKey} not found.` };
  }
  if (!template.is_active && !options.isTest) {
    return { sent: false, skipped: true, skipReason: "template_inactive" };
  }

  const merged: Record<string, string> = { ...PARTNER_LIFECYCLE_VARIABLE_FALLBACKS };
  for (const key of Object.keys(PARTNER_LIFECYCLE_VARIABLE_FALLBACKS) as (keyof PartnerLifecycleVariables)[]) {
    const raw = (options.variables[key] ?? "").trim();
    if (raw) merged[key] = raw;
  }

  const rendered = renderEmailTemplatePair(template.subject, template.body, merged, {
    allowEmpty: options.templateKey === "partner_application_declined" ? ["commissionRatePct", "referralLink", "landingPageUrl", "partnerDashboardUrl", "inviteUrl"] : ["inviteUrl"],
    context: options.templateKey,
  });
  if (!rendered.ok) {
    return { sent: false, error: rendered.error, skipReason: "unresolved_template_variables" };
  }
  const { subject, body } = rendered;

  const emailResult = await sendPlatformEmail({
    to: options.to,
    subject,
    title: subject,
    body,
    ctaLabel: options.ctaLabel,
    ctaUrl: options.ctaUrl,
    isTest: options.isTest,
    // Invite emails carry an account-setup token: never stored.
    keepCopy: options.templateKey !== "partner_approved_invite",
  });

  if (emailResult.sent && !options.isTest) {
    try {
      await recordSend({
        partnerId: options.partnerId,
        applicationId: options.applicationId,
        templateKey: options.templateKey,
        templateId: template.id,
        recipient: options.to,
        subject,
        messageId: emailResult.messageId,
        repeat: options.allowRepeat,
      });
    } catch (err) {
      console.error("[partner-lifecycle-email] idempotency record failed", err);
    }
  }

  return {
    sent: emailResult.sent,
    error: emailResult.sent ? null : emailResult.error || emailResult.skipReason || null,
  };
}

/** Approved partner with an existing ShootPortal profile — no invite link. */
export async function sendPartnerApprovedExistingEmail(options: {
  partnerId: string;
  email: string;
  partnerName: string;
  commissionRatePct: number;
  referralCode: string;
  /** Explicit resend from the platform console. */
  allowRepeat?: boolean;
}): Promise<SendPartnerLifecycleResult> {
  const landing = await getPartnerLandingByPartnerId(options.partnerId);
  const landingSlug =
    landing?.is_active && landing.slug ? landing.slug : null;
  const variables = await buildPartnerVariables({
    partnerName: options.partnerName,
    commissionRatePct: options.commissionRatePct,
    referralCode: options.referralCode,
    landingSlug,
  });

  return sendPartnerLifecycleEmail({
    templateKey: "partner_approved_existing",
    to: options.email,
    variables,
    ctaLabel: "Open partner dashboard",
    ctaUrl: variables.partnerDashboardUrl,
    partnerId: options.partnerId,
    allowRepeat: options.allowRepeat,
  });
}

/** Approved partner invite — new auth user must accept invite. */
export async function sendPartnerApprovedInviteEmail(options: {
  partnerId: string;
  email: string;
  partnerName: string;
  commissionRatePct: number;
  referralCode: string;
  inviteUrl: string;
  /** Explicit resend from the platform console. */
  allowRepeat?: boolean;
}): Promise<SendPartnerLifecycleResult> {
  const landing = await getPartnerLandingByPartnerId(options.partnerId);
  const landingSlug =
    landing?.is_active && landing.slug ? landing.slug : null;
  const variables = await buildPartnerVariables({
    partnerName: options.partnerName,
    commissionRatePct: options.commissionRatePct,
    referralCode: options.referralCode,
    inviteUrl: options.inviteUrl,
    landingSlug,
  });

  return sendPartnerLifecycleEmail({
    templateKey: "partner_approved_invite",
    to: options.email,
    variables,
    ctaLabel: "Accept invite",
    ctaUrl: options.inviteUrl,
    partnerId: options.partnerId,
    allowRepeat: options.allowRepeat,
  });
}

/** Declined partner application. */
export async function sendPartnerApplicationDeclinedEmail(options: {
  applicationId: string;
  email: string;
  partnerName: string;
}): Promise<SendPartnerLifecycleResult> {
  const apex = getPlatformApexOrigin().replace(/\/$/, "");
  const variables: PartnerLifecycleVariables = {
    partnerName: options.partnerName,
    commissionRatePct: "",
    referralLink: "",
    landingPageUrl: "",
    partnerDashboardUrl: `${apex}/partner`,
    inviteUrl: "",
  };

  return sendPartnerLifecycleEmail({
    templateKey: "partner_application_declined",
    to: options.email,
    variables,
    ctaLabel: "Partner program",
    ctaUrl: `${apex}/partner`,
    applicationId: options.applicationId,
  });
}
