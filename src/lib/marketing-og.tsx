import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_ICONS } from "@/lib/site-metadata";

/**
 * Social previews for marketing pages that aren't Solutions pages (/pricing, /compare, /tools,
 * /resources, ...). Same look as src/lib/solutions-og.tsx: brand mark, eyebrow pill, headline.
 * Keep every headline true to src/lib/product-facts.ts.
 */

export const MARKETING_OG_SIZE = { width: 1200, height: 630 };
export const MARKETING_OG_CONTENT_TYPE = "image/png";

const DEFAULT_FOOTER = "Request → Estimate → Schedule → Shoot → Review → Pay → Deliver";

export async function renderMarketingOg({
  eyebrow,
  headline,
  footer = DEFAULT_FOOTER,
}: {
  eyebrow: string;
  headline: string;
  footer?: string;
}) {
  const [logo, interBold] = await Promise.all([
    readFile(join(process.cwd(), "public", SITE_ICONS.logoWhite.replace(/^\//, ""))),
    readFile(join(process.cwd(), "public", "fonts", "Inter-Bold.ttf")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(ellipse 70% 80% at 90% 0%, rgba(99,102,241,0.6), transparent 60%), radial-gradient(ellipse 60% 60% at 0% 100%, rgba(168,85,247,0.4), transparent 60%), #0B1124",
          fontFamily: "Inter",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders <img> into the PNG; next/image does not apply */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={222} height={74} alt="" />
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.25)",
              background: "rgba(255,255,255,0.08)",
              fontSize: 24,
              color: "#E0E7FF",
            }}
          >
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: headline.length > 60 ? 56 : 64, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1000 }}>
          {headline}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#A5B4FC" }}>{footer}</div>
      </div>
    ),
    { ...MARKETING_OG_SIZE, fonts: [{ name: "Inter", data: interBold, weight: 700, style: "normal" }] }
  );
}
