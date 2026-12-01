import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { isSafeBrandAssetUrl } from "@/lib/brand-color";
import { renderAutomatedEmailPreview } from "@/lib/client-email-notifications";
import type { EmailPreviewDraft } from "@/lib/email";
import { isOwnerAdmin } from "@/lib/staff-access";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { MESSAGE_TEMPLATE_DEFINITIONS } from "@/lib/workflow-settings";
import {
  AUTOMATED_EMAIL_BODY_MAX,
  AUTOMATED_EMAIL_SAMPLE_VARS,
  AUTOMATED_EMAIL_SUBJECT_MAX,
} from "@/components/admin/settings-tabs/automated-emails-meta";

function readString(value: unknown, max: number): string | undefined {
  if (typeof value !== "string") return undefined;
  return value.slice(0, max);
}

function readLogo(value: unknown): string | undefined {
  const raw = readString(value, 2000);
  if (raw === undefined) return undefined;
  return isSafeBrandAssetUrl(raw) ? raw : undefined;
}

/**
 * Settings → Automated Emails preview: the exact subject + HTML a client receives for
 * one template, with the caller's unsaved copy and branding. Never sends or records.
 */
export async function POST(request: Request) {
  const profile = await getProfile();
  if (!profile || !isOwnerAdmin(profile)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  let input: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }
    input = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const tpl = MESSAGE_TEMPLATE_DEFINITIONS.find((t) => t.key === input.key);
  if (!tpl) return NextResponse.json({ error: "Unknown email template." }, { status: 400 });

  const draft: EmailPreviewDraft = {
    primaryColor: readString(input.primaryColor, 64),
    accentColor: readString(input.accentColor, 64),
    emailLogoUrl: readLogo(input.emailLogoUrl),
    logoUrl: readLogo(input.logoUrl),
    businessName: readString(input.businessName, 200),
    portalName: readString(input.portalName, 200),
    footerText: readString(input.footerText, 4000),
  };

  const result = await renderAutomatedEmailPreview(tenant.businessId, tpl.key, {
    subject: readString(input.subject, AUTOMATED_EMAIL_SUBJECT_MAX),
    body: readString(input.body, AUTOMATED_EMAIL_BODY_MAX),
    draft,
    vars: AUTOMATED_EMAIL_SAMPLE_VARS,
  });
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
