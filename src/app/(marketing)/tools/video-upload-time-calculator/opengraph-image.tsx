import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "Free video upload time calculator: file size and upload speed";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;

export default function Image() {
  return renderMarketingOg({ eyebrow: "Free tool", headline: "Video upload time calculator", footer: "File size and upload time. Free." });
}
