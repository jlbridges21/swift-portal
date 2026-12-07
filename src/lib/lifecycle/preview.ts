/**
 * Exact previews of a sequence email for the console: the code's copy with any saved override,
 * rendered for a real business (or partner) or for the Coastal Light Media sample. Read-only:
 * links are plain destination URLs (no tokens), so clicking around a preview changes nothing.
 */
import { getSequence, getStep } from "@/lib/lifecycle/registry";
import { applyOverride, getStepOverrides } from "@/lib/lifecycle/store";
import {
  attachReportStats,
  buildBusinessContext,
  buildPartnerContext,
  sampleBusinessContext,
  samplePartnerContext,
  type LifecycleContext,
} from "@/lib/lifecycle/context";
import { buildFooterLinks, buildLinkResolver } from "@/lib/lifecycle/links";
import { renderLifecycleEmail } from "@/lib/lifecycle/render";
import { founderAlertContext } from "@/lib/lifecycle/founder-alerts";

export async function renderStepPreview(input: {
  sequenceKey: string;
  stepKey: string;
  /** A business id (or a partner id for the partner sequence). Empty: sample data. */
  businessId?: string | null;
  /**
   * Test sends: real, signed footer links for this address (the super admin's own), so "Email
   * preferences" and "Unsubscribe" in a test email open that person's own preferences.
   */
  footerRecipient?: string | null;
}): Promise<{ subject: string; preheader: string; html: string; text: string; usedSample: boolean } | null> {
  const seq = getSequence(input.sequenceKey);
  if (!seq) return null;
  const step = getStep(seq, input.stepKey);
  if (!step || step.kind !== "email") return null;

  const now = new Date();
  let ctx: LifecycleContext | null = null;
  if (input.businessId) {
    try {
      ctx = seq.audience === "partner" ? await buildPartnerContext(input.businessId, now) : await buildBusinessContext(input.businessId, now);
    } catch {
      ctx = null;
    }
  }
  const usedSample = !ctx;
  if (!ctx) ctx = seq.audience === "partner" ? samplePartnerContext(now) : sampleBusinessContext(now);

  if (seq.founderAlert) ctx = await founderAlertContext(ctx);

  const overrides = await getStepOverrides();
  const content = applyOverride(step.content, overrides[`${seq.key}:${step.key}`]);
  if (content.blocks?.some((b) => b === "report" || b === "yearReview")) await attachReportStats(ctx, now);
  if (!usedSample && /\{\{\s*card(Last4|Expiry)\s*\}\}/.test(`${content.subject}\n${content.headline ?? ""}\n${content.body}`)) {
    await (await import("@/lib/lifecycle/card-on-file")).attachCardOnFile(ctx);
  }

  const link = buildLinkResolver({ ctx, sequenceKey: seq.key, stepKey: step.key, preview: true });
  const footer = input.footerRecipient
    ? buildFooterLinks({ ctx, recipient: input.footerRecipient, stepKey: step.key })
    : buildFooterLinks({ ctx, preview: true });
  const rendered = renderLifecycleEmail({ step, content, ctx, link, footer });
  return { ...rendered, usedSample };
}
