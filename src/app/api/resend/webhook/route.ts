import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createServiceClient } from "@/lib/supabase/server";
import { mapResendWebhookType, recordEmailEvent } from "@/lib/email-analytics";
import { getClientEmailPresentation } from "@/lib/client-email-notifications";
import type { NotificationType } from "@/lib/types";
import { findSentEventByResendId, markUnsubscribed, recordStepEvent } from "@/lib/lifecycle/store";

interface ResendWebhookPayload {
  type: string;
  created_at?: string;
  data?: {
    email_id?: string;
    created_at?: string;
    to?: string[];
    subject?: string;
    tags?: Record<string, string> | { name: string; value: string }[];
    click?: { link?: string };
    bounce?: { message?: string };
  };
}

function normalizeResendTags(tags: unknown): Record<string, string> {
  if (!tags) return {};
  if (Array.isArray(tags)) {
    const out: Record<string, string> = {};
    for (const tag of tags) {
      if (!tag || typeof tag !== "object") continue;
      const name = "name" in tag ? String((tag as { name?: unknown }).name ?? "") : "";
      const value = "value" in tag ? String((tag as { value?: unknown }).value ?? "") : "";
      if (name) out[name] = value;
    }
    return out;
  }
  if (typeof tags === "object") {
    const out: Record<string, string> = {};
    for (const [key, value] of Object.entries(tags as Record<string, unknown>)) {
      if (value != null) out[key] = String(value);
    }
    return out;
  }
  return {};
}

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const webhookSecret = process.env.RESEND_WEBHOOK_SECRET;

    let payload: ResendWebhookPayload;

    if (webhookSecret) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      try {
        payload = resend.webhooks.verify({
          payload: rawBody,
          webhookSecret,
          headers: {
            id: request.headers.get("svix-id") ?? request.headers.get("webhook-id") ?? "",
            timestamp:
              request.headers.get("svix-timestamp") ?? request.headers.get("webhook-timestamp") ?? "",
            signature:
              request.headers.get("svix-signature") ?? request.headers.get("webhook-signature") ?? "",
          },
        }) as ResendWebhookPayload;
      } catch (verifyError) {
        console.error("[resend-webhook] signature verification failed:", verifyError);
        return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
      }
    } else {
      console.warn("[resend-webhook] RESEND_WEBHOOK_SECRET not set — accepting unsigned payload");
      payload = JSON.parse(rawBody) as ResendWebhookPayload;
    }

    const eventType = mapResendWebhookType(payload.type);
    if (!eventType) {
      return NextResponse.json({ received: true, ignored: payload.type });
    }

    const data = payload.data;
    const tags = normalizeResendTags(data?.tags);
    const taggedBusinessId = tags.business_id?.trim() || null;
    // Attribution: every send tags business_id. Lifecycle events are dropped
    // unless that tag is present and, when project_id is also tagged, it matches
    // projects.business_id.
    const projectId = tags.project_id ?? null;
    const notificationId = tags.notification_id ?? null;
    const emailType = tags.email_type ?? "general";
    const recipient = data?.to?.[0] ?? "unknown";
    const occurredAt = payload.created_at ?? data?.created_at ?? new Date().toISOString();

    let ctaLabel: string | undefined;
    if (emailType && emailType !== "general") {
      try {
        const presentation = getClientEmailPresentation(
          emailType as NotificationType,
          data?.subject ?? "",
          "",
          undefined
        );
        ctaLabel = presentation.ctaLabel;
      } catch {
        ctaLabel = "portal link";
      }
    }

    if (eventType === "sent") {
      return NextResponse.json({ received: true, skipped: "sent_recorded_on_dispatch" });
    }

    // Lifecycle automation mail (ShootPortal → business / partner) carries no business_id tag.
    // Bounces and complaints are logged on the step (kind "failed"); a complaint also unsubscribes
    // the address from marketing. Clicks are recorded by /api/lifecycle/c, so Resend's own click
    // events are ignored here to avoid counting them twice. Best-effort: missing v150 is fine.
    if (tags.email_identity === "platform" && tags.email_type === "lifecycle") {
      if ((eventType === "bounced" || eventType === "complained") && data?.email_id) {
        const sent = await findSentEventByResendId(data.email_id);
        if (sent) {
          await recordStepEvent({
            enrollmentId: sent.enrollmentId,
            sequenceKey: sent.sequenceKey,
            stepKey: sent.stepKey,
            subjectId: sent.subjectId,
            kind: "failed",
            detail: { reason: eventType, bounceMessage: data?.bounce?.message ?? null, at: occurredAt },
            resendEmailId: data.email_id,
            recipient: sent.recipient ?? recipient,
          });
        }
        if (eventType === "complained") await markUnsubscribed(sent?.recipient ?? recipient);
      }
      return NextResponse.json({ received: true, lifecycle: eventType });
    }

    if (!taggedBusinessId) {
      console.warn("[resend-webhook] missing business_id tag — writing nothing", {
        emailId: data?.email_id,
        type: payload.type,
      });
      return NextResponse.json({ received: true, skipped: "missing_business_id" });
    }

    if (projectId) {
      const supabase = await createServiceClient();
      const { data: project } = await supabase
        .from("projects")
        .select("business_id")
        .eq("id", projectId)
        .maybeSingle();

      if (!project?.business_id) {
        console.warn("[resend-webhook] project not found — writing nothing", {
          projectId,
          taggedBusinessId,
          emailId: data?.email_id,
        });
        return NextResponse.json({ received: true, skipped: "unknown_project" });
      }

      if (project.business_id !== taggedBusinessId) {
        console.warn("[resend-webhook] business_id tag does not match project — writing nothing", {
          projectId,
          taggedBusinessId,
          projectBusinessId: project.business_id,
          emailId: data?.email_id,
        });
        return NextResponse.json({ received: true, skipped: "business_mismatch" });
      }
    }

    await recordEmailEvent({
      businessId: taggedBusinessId,
      resendEmailId: data?.email_id,
      projectId,
      notificationId,
      recipient,
      emailType,
      eventType,
      occurredAt,
      metadata: {
        subject: data?.subject,
        clickLink: data?.click?.link,
        bounceMessage: data?.bounce?.message,
        ctaLabel: eventType === "clicked" ? ctaLabel : undefined,
        webhookType: payload.type,
      },
      ctaLabel: eventType === "clicked" ? ctaLabel : undefined,
    });

    return NextResponse.json({ received: true, eventType });
  } catch (error) {
    console.error("[resend-webhook] handler error:", error);
    return NextResponse.json({ received: true, error: "processed_with_errors" });
  }
}
