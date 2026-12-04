import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "Free real estate photography pricing calculator";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;

export default function Image() {
  return renderMarketingOg({ eyebrow: "Free tool", headline: "Real estate photography pricing calculator", footer: "Free. No signup needed." });
}
