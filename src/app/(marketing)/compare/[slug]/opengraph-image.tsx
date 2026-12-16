import { COMPETITORS, compareHeading, getCompetitor } from "@/lib/compare/competitors";
import { MARKETING_OG_CONTENT_TYPE, MARKETING_OG_SIZE, renderMarketingOg } from "@/lib/marketing-og";

export const alt = "ShootPortal comparison";
export const size = MARKETING_OG_SIZE;
export const contentType = MARKETING_OG_CONTENT_TYPE;

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }));
}

/** "ShootPortal vs {Name}" for each /compare/{slug} page. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCompetitor((await params).slug);
  return renderMarketingOg({
    eyebrow: "Comparison",
    headline: c ? compareHeading(c) : "Compare ShootPortal",
    footer: "Features and pricing, side by side",
  });
}
