import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import QRCode from "qrcode";
import { KIT_CARD_DESIGNS, KIT_CARD_FORMATS, kitShareLink, type KitCardFormat, type PartnerKitContext } from "@/lib/partner-kit-content";

/** A branded share graphic for one partner: their name, discount and a QR code to their link. */
export async function renderPartnerKitCard(ctx: PartnerKitContext, designId: string | null, formatKey: KitCardFormat): Promise<ImageResponse> {
  const design = KIT_CARD_DESIGNS.find((d) => d.id === designId) ?? KIT_CARD_DESIGNS[0];
  const format = KIT_CARD_FORMATS[formatKey] ?? KIT_CARD_FORMATS.square;
  const isStory = formatKey === "story";
  const isWide = formatKey === "landscape";
  const link = kitShareLink(ctx);
  const [logo, interBold, qr] = await Promise.all([
    readFile(join(process.cwd(), "public", "icons", "sp-logo-white.png")),
    readFile(join(process.cwd(), "public", "fonts", "Inter-Bold.ttf")),
    QRCode.toDataURL(link, { margin: 1, width: 320, color: { dark: "#0B1124", light: "#FFFFFF" } }),
  ]);

  const pad = isWide ? 64 : 88;
  const headlineSize = isWide ? 60 : isStory ? 92 : 78;
  const display = link.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: pad,
          background:
            "radial-gradient(ellipse 70% 60% at 100% 0%, rgba(99,102,241,0.65), transparent 60%), radial-gradient(ellipse 60% 50% at 0% 100%, rgba(168,85,247,0.45), transparent 60%), #0B1124",
          fontFamily: "Inter",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders <img> into the PNG */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={isWide ? 200 : 240} height={isWide ? 67 : 80} alt="" />
          <div style={{ display: "flex", padding: "10px 22px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.08)", fontSize: isWide ? 22 : 26, color: "#E0E7FF" }}>
            {design.eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: isWide ? 18 : 28 }}>
          <div style={{ display: "flex", fontSize: isWide ? 24 : 30, color: "#C7D2FE" }}>Recommended by {ctx.brandName}</div>
          <div style={{ display: "flex", fontSize: headlineSize, lineHeight: 1.08, letterSpacing: -2 }}>{design.headline}</div>
          {ctx.offerShort ? (
            <div style={{ display: "flex", alignSelf: "flex-start", padding: "12px 24px", borderRadius: 16, background: "#FACC15", color: "#0B1124", fontSize: isWide ? 26 : 34 }}>
              {ctx.offerShort} with my link
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", fontSize: isWide ? 26 : 34 }}>
              {ctx.trialDays > 0 ? `Free ${ctx.trialDays}-day trial. No credit card.` : "Free trial. No credit card."}
            </div>
            <div style={{ display: "flex", fontSize: isWide ? 22 : 28, color: "#A5B4FC" }}>{display}</div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders <img> into the PNG */}
          <img src={qr} width={isWide ? 150 : isStory ? 240 : 190} height={isWide ? 150 : isStory ? 240 : 190} alt="" style={{ borderRadius: 16 }} />
        </div>
      </div>
    ),
    { width: format.width, height: format.height, fonts: [{ name: "Inter", data: interBold, weight: 700, style: "normal" }] }
  );

}
