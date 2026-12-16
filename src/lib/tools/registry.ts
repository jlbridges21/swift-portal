import type { BlogSlug } from "@/lib/blog/slugs";
import type { SolutionKey } from "@/lib/solutions";
import type { ResourceId } from "@/lib/resources/registry";

/**
 * Free tools (/tools). One entry drives the page metadata, the /tools hub, the sitemap,
 * nav/footer links, and cross-links from articles, solution pages, and resources.
 * Keyword ownership: docs/SEO-KEYWORD-MAP.md (tools own "calculator"/"generator" intent).
 */

export type ToolKey =
  | "drone-pricing"
  | "real-estate-pricing"
  | "quote-builder"
  | "part-107-test"
  | "twilight-time"
  | "mls-resizer"
  | "travel-fee"
  | "upload-time";

export type ToolEntry = {
  key: ToolKey;
  slug: string;
  path: `/tools/${string}`;
  name: string;
  /** <title> without the " | ShootPortal" suffix. */
  seoTitle: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: readonly string[];
  /** One line for cards and menus. */
  summary: string;
  /** Closest commercial page for the next step. */
  solution: SolutionKey;
  articles: readonly BlogSlug[];
  resources: readonly ResourceId[];
};

export const TOOLS: readonly ToolEntry[] = [
  {
    key: "drone-pricing",
    slug: "drone-photography-pricing-calculator",
    path: "/tools/drone-photography-pricing-calculator",
    name: "Drone photography pricing calculator",
    seoTitle: "Drone Photography Pricing Calculator and Rates",
    description:
      "Drone photography jobs typically run $180 to $377 (Thumbtack) and pilots quote $150 to $400 an hour (Drone U). Price your job in 3 steps, get a quote PDF.",
    primaryKeyword: "drone photography pricing calculator",
    secondaryKeywords: ["drone photography prices", "drone photography rates", "how much to charge for drone photography", "drone videography pricing calculator"],
    summary: "Price a drone job in three steps and download a branded quote.",
    solution: "drone-software",
    articles: ["drone-photography-pricing-guide", "how-to-start-drone-photography-business", "best-drone-business-management-software"],
    resources: ["drone-photography-quote", "drone-photography-business-plan"],
  },
  {
    key: "real-estate-pricing",
    slug: "real-estate-photography-pricing-calculator",
    path: "/tools/real-estate-photography-pricing-calculator",
    name: "Real estate photography pricing calculator",
    seoTitle: "Real Estate Photography Pricing Calculator",
    description:
      "Get real estate photography package prices for every home size, add your logo, and download a branded price list for agents. Free, no signup.",
    primaryKeyword: "real estate photography pricing calculator",
    secondaryKeywords: ["real estate photography price list", "how to price real estate photography", "real estate photography package pricing"],
    summary: "Price every home size and download a branded price list.",
    solution: "real-estate-software",
    articles: ["real-estate-photography-pricing-guide", "how-to-start-real-estate-photography-business", "get-paid-before-delivering-real-estate-photos"],
    resources: ["real-estate-photography-pricing-sheet", "real-estate-photography-shot-list"],
  },
  {
    key: "quote-builder",
    slug: "photography-quote-builder",
    path: "/tools/photography-quote-builder",
    name: "Photography quote builder",
    seoTitle: "Free Photography Quote Generator & Builder",
    description:
      "Build a professional photography or drone quote with your logo, services, optional add-ons, deposit, and terms. Download a PDF. Free, no account needed.",
    primaryKeyword: "photography quote generator",
    secondaryKeywords: ["photography quote template", "photography estimate generator", "photography package builder", "real estate photography quote generator", "drone photography estimate template"],
    summary: "Create a polished client quote and download it as a PDF.",
    solution: "business-management",
    articles: ["best-photography-invoicing-software", "photography-workflow-automation", "best-photography-crm-software"],
    resources: ["drone-photography-quote", "photography-invoice", "photography-client-questionnaire"],
  },
  {
    key: "part-107-test",
    slug: "part-107-practice-test",
    path: "/tools/part-107-practice-test",
    name: "Part 107 practice test",
    seoTitle: "Free Part 107 Practice Test With Explanations",
    description:
      "Take a free Part 107 practice test: original questions on regulations, airspace, weather, loading and operations, each with an explanation and FAA source.",
    primaryKeyword: "part 107 practice test",
    secondaryKeywords: ["part 107 practice exam", "part 107 test questions", "faa drone test practice", "remote pilot practice test"],
    summary: "Practice for the FAA knowledge test with explained answers.",
    solution: "drone-software",
    articles: ["part-107-study-guide", "how-to-get-part-107-license", "drone-airspace-classes"],
    resources: ["drone-photography-business-plan"],
  },
  {
    key: "twilight-time",
    slug: "twilight-photo-time-calculator",
    path: "/tools/twilight-photo-time-calculator",
    name: "Twilight photo time calculator",
    seoTitle: "Twilight Photo Time Calculator: Sunset and Blue Hour",
    description:
      "Find sunset, civil twilight and blue hour for any place and date, plus when to arrive and shoot a twilight real estate exterior. Free, no signup needed.",
    primaryKeyword: "twilight photo time calculator",
    secondaryKeywords: ["blue hour calculator", "golden hour calculator", "civil twilight time", "sunset time for photography"],
    summary: "Plan twilight shoots: sunset, civil twilight and blue hour.",
    solution: "booking",
    articles: ["twilight-real-estate-photography", "real-estate-drone-photography-tips", "schedule-back-to-back-real-estate-shoots"],
    resources: ["real-estate-photography-shot-list"],
  },
  {
    key: "mls-resizer",
    slug: "mls-photo-resizer",
    path: "/tools/mls-photo-resizer",
    name: "MLS photo resizer",
    seoTitle: "Free MLS Photo Resizer: Batch Resize in Your Browser",
    description:
      "Resize and compress listing photos for the MLS in your browser: set the long edge and file-size cap, then download. Your photos never leave your device.",
    primaryKeyword: "mls photo resizer",
    secondaryKeywords: ["resize photos for mls", "mls photo size", "compress real estate photos", "batch resize photos"],
    summary: "Batch resize listing photos to MLS limits, privately.",
    solution: "media-delivery",
    articles: ["mls-photo-size-requirements", "how-many-photos-for-real-estate-listing", "fastest-way-to-deliver-real-estate-photos"],
    resources: ["real-estate-photography-shot-list"],
  },
  {
    key: "travel-fee",
    slug: "photography-travel-fee-calculator",
    path: "/tools/photography-travel-fee-calculator",
    name: "Photography travel fee calculator",
    seoTitle: "Photography Travel Fee Calculator: Tiers or Per Mile",
    description:
      "Work out a fair travel fee for photo and drone shoots: free miles, per-mile round trip or distance tiers, and a maximum. Free calculator, no signup needed.",
    primaryKeyword: "photography travel fee calculator",
    secondaryKeywords: ["travel fee calculator", "photographer travel fee", "mileage fee calculator", "drone travel fee"],
    summary: "Turn driving distance into a clear travel fee policy.",
    solution: "booking",
    articles: ["real-estate-photography-pricing-guide", "drone-photography-pricing-guide", "photography-packages"],
    resources: ["real-estate-photography-pricing-sheet"],
  },
  {
    key: "upload-time",
    slug: "video-upload-time-calculator",
    path: "/tools/video-upload-time-calculator",
    name: "Video upload time calculator",
    seoTitle: "Video Upload Time Calculator: File Size and Speed",
    description:
      "See how long a video or photo set takes to upload at your internet speed, and how big a clip is from its bitrate and length. Free calculator for creators.",
    primaryKeyword: "video upload time calculator",
    secondaryKeywords: ["upload time calculator", "how long to upload 4k video", "file transfer time calculator", "video file size calculator"],
    summary: "Estimate upload time and file size before a delivery.",
    solution: "media-delivery",
    articles: ["how-to-send-large-video-files-to-clients", "wetransfer-alternatives-for-photographers", "how-to-share-videos-with-clients"],
    resources: ["photography-project-workflow-checklist"],
  },
];

export function getTool(key: ToolKey): ToolEntry {
  const t = TOOLS.find((x) => x.key === key);
  if (!t) throw new Error(`Unknown tool: ${key}`);
  return t;
}
