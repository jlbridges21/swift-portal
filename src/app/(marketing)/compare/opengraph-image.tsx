import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "Compare ShootPortal with Aryeo, HDPhotoHub, HoneyBook and more";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;

export default function Image() {
  return renderMarketingOg({ eyebrow: "Compare", headline: "ShootPortal vs Aryeo, HDPhotoHub, HoneyBook and more" });
}
