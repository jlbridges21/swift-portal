import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "Free twilight photo time calculator: sunset, civil twilight and blue hour";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;

export default function Image() {
  return renderMarketingOg({ eyebrow: "Free tool", headline: "Twilight photo time calculator", footer: "Sunset, civil twilight and blue hour. Free." });
}
