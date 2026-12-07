/**
 * Sends one lifecycle email through Resend and keeps an exact copy for /platform → Sent emails.
 *
 * Outside production (VERCEL_ENV !== "production") nothing is sent unless LIFECYCLE_ALLOW_SEND=1,
 * so previews, local runs and preview deployments can never email real customers.
 */
import { Resend } from "resend";
import { formatFromHeader, getPlatformEmailDomain, getPlatformFromAddress } from "@/lib/email-sender-policy";
import { savePlatformEmailSnapshot } from "@/lib/platform-email-snapshots";
import type { EmailStream, LifecycleAudience } from "@/lib/lifecycle/types";

export type LifecycleSendResult =
  | { sent: true; resendEmailId: string | null; from: string }
  | { sent: false; skipped?: string; error?: string; from: string };

const resendClients = new Map<string, Resend>();

function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  const existing = resendClients.get(apiKey);
  if (existing) return existing;
  const client = new Resend(apiKey);
  resendClients.set(apiKey, client);
  return client;
}

function formatError(error: unknown): string {
  if (!error) return "Unknown Resend error";
  if (typeof error === "string") return error;
  if (typeof error === "object") {
    const e = error as { message?: string; name?: string; statusCode?: number };
    const parts = [e.name, e.message, e.statusCode ? `(${e.statusCode})` : ""].filter(Boolean);
    if (parts.length) return parts.join(" ");
  }
  return String(error);
}

/** Sending is allowed only in production, or anywhere with LIFECYCLE_ALLOW_SEND=1. */
export function lifecycleSendingAllowed(): boolean {
  return process.env.VERCEL_ENV === "production" || process.env.LIFECYCLE_ALLOW_SEND === "1";
}

export function lifecycleFromHeader(stream: EmailStream, audience: LifecycleAudience, founderAlert?: boolean): string {
  const domain = getPlatformEmailDomain() || "shootportal.app";
  if (founderAlert) return formatFromHeader("ShootPortal Alerts", getPlatformFromAddress() || `noreply@${domain}`);
  if (stream === "billing" && audience === "business") return formatFromHeader("ShootPortal Billing", `billing@${domain}`);
  return formatFromHeader("Jackson at ShootPortal", `jackson@${domain}`);
}

/** Resend tag values allow ASCII letters, numbers, underscores and dashes only. */
function tagValue(v: string): string {
  return v.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 256) || "none";
}

export async function sendLifecycleEmail(input: {
  to: string;
  subject: string;
  html: string;
  text: string;
  stream: EmailStream;
  audience: LifecycleAudience;
  sequenceKey: string;
  stepKey: string;
  /** One-click unsubscribe URL (marketing only); becomes List-Unsubscribe. */
  unsubscribeUrl?: string | null;
  /** Resend idempotency key, so a retried send within 24 h can't go out twice. */
  idempotencyKey?: string | null;
  subjectId?: string | null;
  /** An internal alert to the founder (sequences O1, O2): sent as "ShootPortal Alerts". */
  founderAlert?: boolean;
}): Promise<LifecycleSendResult> {
  const from = lifecycleFromHeader(input.stream, input.audience, input.founderAlert);
  if (!lifecycleSendingAllowed()) {
    return { sent: false, skipped: "sending_disabled_outside_production", from };
  }
  const client = getResend();
  if (!client) return { sent: false, skipped: "missing_api_key", from };

  const headers: Record<string, string> = {};
  if (input.stream === "marketing" && input.unsubscribeUrl) {
    const mailto = `mailto:jackson@${getPlatformEmailDomain() || "shootportal.app"}?subject=unsubscribe`;
    headers["List-Unsubscribe"] = `<${input.unsubscribeUrl}>, <${mailto}>`;
    headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click";
  }

  const replyTo = process.env.PLATFORM_REPLY_TO?.trim() || undefined;
  const tags = [
    { name: "email_identity", value: "platform" },
    { name: "email_type", value: "lifecycle" },
    { name: "sequence", value: tagValue(input.sequenceKey) },
    { name: "step", value: tagValue(input.stepKey) },
  ];
  if (input.subjectId) tags.push({ name: input.audience === "partner" ? "partner_id" : "subject_id", value: tagValue(input.subjectId) });

  try {
    const { data, error } = await client.emails.send(
      {
        from,
        to: input.to,
        subject: input.subject,
        html: input.html,
        text: input.text,
        replyTo,
        headers: Object.keys(headers).length ? headers : undefined,
        tags,
      },
      input.idempotencyKey ? { idempotencyKey: input.idempotencyKey.slice(0, 256) } : undefined
    );
    if (error) {
      const message = formatError(error);
      console.error("[lifecycle-send] Resend error:", input.sequenceKey, input.stepKey, "→", input.to, message);
      return { sent: false, error: message, from };
    }
    const id = data?.id ?? null;
    console.info("[lifecycle-send] sent:", input.sequenceKey, input.stepKey, "→", input.to, id ?? "");
    await savePlatformEmailSnapshot({
      resendEmailId: id,
      recipient: input.to,
      from,
      subject: input.subject,
      html: input.html,
      emailType: "lifecycle",
    });
    return { sent: true, resendEmailId: id, from };
  } catch (err) {
    const message = formatError(err);
    console.error("[lifecycle-send] send failed:", input.sequenceKey, input.stepKey, "→", input.to, message);
    return { sent: false, error: message, from };
  }
}
