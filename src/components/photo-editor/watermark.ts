"use client";

/**
 * Export watermark, drawn by ShootPortal on the rendered photo (both the live preview in the
 * Export dialog and the exported file use drawWatermark, so what you see is what you get).
 * Sizes are relative to the photo, so a preview and a 48 MP export look the same.
 */

export type WatermarkPosition =
  | "top-left"
  | "top"
  | "top-right"
  | "left"
  | "center"
  | "right"
  | "bottom-left"
  | "bottom"
  | "bottom-right";

export interface WatermarkConfig {
  kind: "none" | "text" | "logo";
  text: string;
  /** data: URL (uploaded) or https URL (business logo). */
  logoUrl: string | null;
  logoName: string | null;
  position: WatermarkPosition;
  /** Width of the watermark as a share of the photo's width (0.05..0.6). */
  size: number;
  /** 0..1 */
  opacity: number;
  /** Distance from the edge as a share of the photo's shorter side (0..0.2). */
  inset: number;
  /** Text colour. */
  color: "white" | "black";
}

export const DEFAULT_WATERMARK: WatermarkConfig = {
  kind: "none",
  text: "",
  logoUrl: null,
  logoName: null,
  position: "bottom-right",
  size: 0.2,
  opacity: 0.7,
  inset: 0.03,
  color: "white",
};

const logoCache = new Map<string, Promise<ImageBitmap | null>>();

export function loadWatermarkLogo(url: string): Promise<ImageBitmap | null> {
  let p = logoCache.get(url);
  if (!p) {
    p = (async () => {
      try {
        const res = await fetch(url, url.startsWith("data:") ? undefined : { mode: "cors" });
        if (!res.ok) return null;
        return await createImageBitmap(await res.blob());
      } catch {
        return null;
      }
    })();
    logoCache.set(url, p);
  }
  return p;
}

/** Draw the watermark onto a canvas that already holds the photo (w × h). */
export async function drawWatermark(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  w: number,
  h: number,
  wm: WatermarkConfig
): Promise<void> {
  if (wm.kind === "none") return;
  const targetW = Math.max(8, w * Math.min(0.9, Math.max(0.02, wm.size)));
  const inset = Math.min(w, h) * Math.max(0, wm.inset);
  let boxW: number;
  let boxH: number;
  let paint: (x: number, y: number) => void;
  if (wm.kind === "logo") {
    if (!wm.logoUrl) return;
    const logo = await loadWatermarkLogo(wm.logoUrl);
    if (!logo) return;
    boxW = targetW;
    boxH = (logo.height / logo.width) * targetW;
    paint = (x, y) => ctx.drawImage(logo, x, y, boxW, boxH);
  } else {
    const text = wm.text.trim();
    if (!text) return;
    // Fit the text to the target width.
    let fontPx = 100;
    ctx.font = `600 ${fontPx}px Inter, system-ui, -apple-system, sans-serif`;
    const measured = ctx.measureText(text).width || 1;
    fontPx = Math.max(6, (fontPx * targetW) / measured);
    ctx.font = `600 ${fontPx}px Inter, system-ui, -apple-system, sans-serif`;
    boxW = ctx.measureText(text).width;
    boxH = fontPx * 1.15;
    paint = (x, y) => {
      ctx.textBaseline = "top";
      ctx.shadowColor = wm.color === "white" ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.35)";
      ctx.shadowBlur = fontPx * 0.08;
      ctx.fillStyle = wm.color === "white" ? "#ffffff" : "#000000";
      ctx.fillText(text, x, y + fontPx * 0.05);
      ctx.shadowBlur = 0;
      ctx.shadowColor = "transparent";
    };
  }
  const [v, hz] = wm.position === "center" ? ["middle", "center"] : splitPosition(wm.position);
  const x = hz === "left" ? inset : hz === "right" ? w - inset - boxW : (w - boxW) / 2;
  const y = v === "top" ? inset : v === "bottom" ? h - inset - boxH : (h - boxH) / 2;
  ctx.save();
  ctx.globalAlpha = Math.min(1, Math.max(0, wm.opacity));
  paint(x, y);
  ctx.restore();
}

function splitPosition(p: WatermarkPosition): [string, string] {
  switch (p) {
    case "top-left":
      return ["top", "left"];
    case "top":
      return ["top", "center"];
    case "top-right":
      return ["top", "right"];
    case "left":
      return ["middle", "left"];
    case "right":
      return ["middle", "right"];
    case "bottom-left":
      return ["bottom", "left"];
    case "bottom":
      return ["bottom", "center"];
    default:
      return ["bottom", "right"];
  }
}

/**
 * Composite a watermark onto an encoded image; returns the new encoded file. Pass a lossless
 * (PNG) render so the photo is compressed only once, here.
 */
export async function applyWatermarkToFile(
  bytes: ArrayBuffer,
  inputMime: "image/jpeg" | "image/png",
  mime: "image/jpeg" | "image/png",
  quality: number,
  wm: WatermarkConfig
): Promise<Blob> {
  const bitmap = await createImageBitmap(new Blob([bytes], { type: inputMime }), { colorSpaceConversion: "none" });
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser can't add a watermark.");
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  await drawWatermark(ctx, canvas.width, canvas.height, wm);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mime, quality));
  canvas.width = canvas.height = 0;
  if (!blob) throw new Error("The watermarked photo couldn't be created.");
  return blob;
}
