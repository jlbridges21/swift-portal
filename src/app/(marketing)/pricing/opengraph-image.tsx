import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "ShootPortal pricing: one plan with every feature";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;
export const revalidate = 300;

/** Price comes from the live plan catalog; without it the card drops the number. */
export default async function Image() {
  const ctx = await loadBlogRenderContext();
  return renderMarketingOg({
    eyebrow: "Pricing",
    headline: ctx.studioMonthly ? `${ctx.studioMonthly} a month. Every feature.` : "One plan. Every feature.",
    footer: ctx.trialDays > 0 ? `${ctx.trialDays}-day free trial. No credit card required.` : "No credit card required.",
  });
}
