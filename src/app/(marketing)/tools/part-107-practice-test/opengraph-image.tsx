import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "Free Part 107 practice test with explained answers";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;

export default function Image() {
  return renderMarketingOg({ eyebrow: "Free tool", headline: "Part 107 practice test", footer: "60 questions, explained answers. No signup." });
}
