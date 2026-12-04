import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "ShootPortal features: website, booking, delivery and payments";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;

export default function Image() {
  return renderMarketingOg({ eyebrow: "Every feature", headline: "Website, booking, delivery and payments in one plan" });
}
