import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "Free MLS photo resizer";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;

export default function Image() {
  return renderMarketingOg({ eyebrow: "Free tool", headline: "MLS photo resizer", footer: "Free. Photos never leave your device." });
}
