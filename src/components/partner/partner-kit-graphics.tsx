"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { Download, ImagePlus, Loader2, Pencil, RotateCcw, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import {
  KIT_CARD_FORMATS,
  KIT_DEFAULT_PHOTOS,
  KIT_GRAPHICS,
  kitShareLink,
  type KitCardFormat,
  type KitGraphic,
  type KitGraphicText,
  type PartnerKitContext,
} from "@/lib/partner-kit-content";

/* ---------------------------------------------------------------- settings */

type ColorMode = "primary" | "accent" | "custom";

type Settings = {
  colorMode: ColorMode;
  custom: string;
  /** Overlay strength, 0.3 to 0.95. */
  strength: number;
  showQr: boolean;
  showOffer: boolean;
  showName: boolean;
  showLogo: boolean;
  /** Photo id per graphic (library "lib:<id>", "landing", "default:<x>", "upload:<n>"). */
  photos: Record<string, string>;
  text: Record<string, Partial<KitGraphicText>>;
};

const DEFAULTS: Settings = { colorMode: "primary", custom: "#0F172A", strength: 0.75, showQr: true, showOffer: true, showName: true, showLogo: true, photos: {}, text: {} };

type Photo = { id: string; thumb: string; full: string; label: string; source: "library" | "default" | "upload" };

/* ---------------------------------------------------------------- canvas helpers */

const FONT = "KitInter";
let fontsReady: Promise<void> | null = null;
function loadFonts(): Promise<void> {
  if (!fontsReady) {
    fontsReady = Promise.all([
      new FontFace(FONT, "url(/fonts/Inter-Bold.ttf)", { weight: "700" }).load(),
      new FontFace(FONT, "url(/fonts/Inter-Regular.ttf)", { weight: "400" }).load(),
    ])
      .then((faces) => faces.forEach((f) => document.fonts.add(f)))
      .catch(() => undefined);
  }
  return fontsReady;
}

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();
function loadImage(src: string): Promise<HTMLImageElement | null> {
  let p = imageCache.get(src);
  if (!p) {
    p = new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
    imageCache.set(src, p);
  }
  return p;
}

function luminance(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return 0;
  const n = parseInt(m[1], 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

/** True when dark text reads better than white on this color (WCAG contrast). */
function prefersDarkText(hex: string): boolean {
  const L = luminance(hex);
  return (L + 0.05) / 0.056 > 1.05 / (L + 0.05);
}

function rgba(hex: string, a: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${Math.max(0, Math.min(1, a))})`;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    const words = para.split(/\s+/).filter(Boolean);
    let line = "";
    for (const w of words) {
      const next = line ? `${line} ${w}` : w;
      if (ctx.measureText(next).width <= maxW || !line) line = next;
      else {
        out.push(line);
        line = w;
      }
    }
    if (line) out.push(line);
  }
  return out;
}

type DrawInput = {
  format: KitCardFormat;
  scale: number;
  photo: HTMLImageElement | null;
  text: KitGraphicText;
  layout: KitGraphic["layout"];
  color: string;
  strength: number;
  qr: HTMLImageElement | null;
  logo: HTMLImageElement | null;
  offer: string | null;
  name: string | null;
  link: string;
};

/** Draws one share graphic. Everything is sized from the format so all three read the same. */
function drawGraphic(canvas: HTMLCanvasElement, d: DrawInput) {
  const { width: W0, height: H0 } = KIT_CARD_FORMATS[d.format];
  const W = Math.round(W0 * d.scale);
  const H = Math.round(H0 * d.scale);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const u = (d.format === "landscape" ? 0.68 : 1) * (W / 1080);
  const pad = (d.format === "landscape" ? 64 : 84) * u;
  const dark = prefersDarkText(d.color);
  const ink = dark ? "#0B1124" : "#FFFFFF";
  const soft = dark ? "rgba(11,17,36,0.78)" : "rgba(255,255,255,0.85)";

  // Photo, cover-cropped.
  ctx.fillStyle = d.color;
  ctx.fillRect(0, 0, W, H);
  if (d.photo) {
    const r = Math.max(W / d.photo.naturalWidth, H / d.photo.naturalHeight);
    const iw = d.photo.naturalWidth * r;
    const ih = d.photo.naturalHeight * r;
    ctx.drawImage(d.photo, (W - iw) / 2, (H - ih) / 2, iw, ih);
  }

  // Color overlay.
  const s = d.strength;
  if (d.layout === "center" || d.layout === "list") {
    ctx.fillStyle = rgba(d.color, s * 0.88);
    ctx.fillRect(0, 0, W, H);
  } else {
    ctx.fillStyle = rgba(d.color, s * 0.22);
    ctx.fillRect(0, 0, W, H);
    const fromTop = d.layout === "top";
    const g = ctx.createLinearGradient(0, fromTop ? 0 : H, 0, fromTop ? H * 0.78 : H * 0.22);
    g.addColorStop(0, rgba(d.color, Math.min(1, s + 0.15)));
    g.addColorStop(0.55, rgba(d.color, s * 0.85));
    g.addColorStop(1, rgba(d.color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    if (fromTop) {
      // Keep the footer readable.
      const f = ctx.createLinearGradient(0, H, 0, H * 0.7);
      f.addColorStop(0, rgba(d.color, s * 0.9));
      f.addColorStop(1, rgba(d.color, 0));
      ctx.fillStyle = f;
      ctx.fillRect(0, 0, W, H);
    }
  }

  ctx.textBaseline = "top";
  const maxW = W - pad * 2;

  // Top row: partner name and the ShootPortal mark.
  const topY = pad;
  let headerH = 0;
  if (d.name) {
    ctx.font = `700 ${30 * u}px ${FONT}`;
    ctx.fillStyle = ink;
    ctx.fillText(d.name, pad, topY, maxW * 0.6);
    headerH = 30 * u;
  }
  if (d.logo) {
    const lh = 44 * u;
    const lw = (d.logo.naturalWidth / d.logo.naturalHeight) * lh;
    ctx.globalAlpha = 0.9;
    ctx.drawImage(d.logo, W - pad - lw, topY - 6 * u, lw, lh);
    ctx.globalAlpha = 1;
    headerH = Math.max(headerH, lh);
  }

  // Footer: CTA + link on the left, QR on the right.
  const qrSize = d.qr ? (d.format === "story" ? 210 : d.format === "landscape" ? 150 : 170) * u : 0;
  const footW = maxW - (qrSize ? qrSize + 28 * u : 0);
  ctx.font = `700 ${32 * u}px ${FONT}`;
  const ctaLines = wrap(ctx, d.text.cta, footW).slice(0, 2);
  const ctaLH = 40 * u;
  const linkSize = 24 * u;
  const footTextH = ctaLines.length * ctaLH + 10 * u + linkSize;
  const footerH = Math.max(qrSize, footTextH);
  const footerTop = H - pad - footerH;
  let fy = footerTop + (footerH - footTextH);
  ctx.fillStyle = ink;
  for (const l of ctaLines) {
    ctx.fillText(l, pad, fy);
    fy += ctaLH;
  }
  ctx.font = `400 ${linkSize}px ${FONT}`;
  ctx.fillStyle = soft;
  ctx.fillText(d.link.replace(/^https?:\/\//, ""), pad, fy + 10 * u, footW);
  if (d.qr && qrSize) {
    const qx = W - pad - qrSize;
    const qy = H - pad - qrSize;
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.roundRect(qx - 10 * u, qy - 10 * u, qrSize + 20 * u, qrSize + 20 * u, 18 * u);
    ctx.fill();
    ctx.drawImage(d.qr, qx, qy, qrSize, qrSize);
  }

  // Main text block.
  const regionTop = topY + headerH + 40 * u;
  const regionBottom = footerTop - 44 * u;
  const blocks: { draw: (y: number) => void; h: number }[] = [];

  if (d.text.eyebrow) {
    const size = 30 * u;
    ctx.font = `700 ${size}px ${FONT}`;
    const lines = wrap(ctx, d.text.eyebrow.toUpperCase(), maxW).slice(0, 2);
    const lh = size * 1.25;
    blocks.push({
      h: lines.length * lh + 18 * u,
      draw: (y) => {
        ctx.font = `700 ${size}px ${FONT}`;
        ctx.fillStyle = soft;
        lines.forEach((l, i) => ctx.fillText(l, pad, y + i * lh));
      },
    });
  }

  const maxHeadLines = d.format === "story" ? 5 : d.layout === "list" ? 2 : d.format === "landscape" ? 3 : 4;
  let hs = (d.format === "story" ? 104 : d.format === "landscape" ? 84 : 88) * u;
  ctx.font = `700 ${hs}px ${FONT}`;
  let headLines = wrap(ctx, d.text.headline, maxW);
  while (headLines.length > maxHeadLines && hs > 40 * u) {
    hs *= 0.92;
    ctx.font = `700 ${hs}px ${FONT}`;
    headLines = wrap(ctx, d.text.headline, maxW);
  }
  const headLH = hs * 1.08;
  const headSize = hs;
  blocks.push({
    h: headLines.length * headLH + 24 * u,
    draw: (y) => {
      ctx.font = `700 ${headSize}px ${FONT}`;
      ctx.fillStyle = ink;
      headLines.forEach((l, i) => ctx.fillText(l, pad, y + i * headLH));
    },
  });

  if (d.text.body) {
    if (d.layout === "list") {
      const size = (d.format === "landscape" ? 34 : 40) * u;
      ctx.font = `700 ${size}px ${FONT}`;
      const items = d.text.body.split("\n").map((t) => t.trim()).filter(Boolean).slice(0, 6);
      const rowH = size * 1.55;
      const half = d.format === "landscape" && items.length > 3;
      const rows = half ? Math.ceil(items.length / 2) : items.length;
      blocks.push({
        h: rows * rowH + 16 * u,
        draw: (y) => {
          ctx.font = `700 ${size}px ${FONT}`;
          items.forEach((t, i) => {
            const col = half ? Math.floor(i / rows) : 0;
            const row = half ? i % rows : i;
            const x = pad + col * (maxW / 2);
            const yy = y + row * rowH;
            const r = size * 0.42;
            ctx.fillStyle = ink;
            ctx.beginPath();
            ctx.arc(x + r, yy + size * 0.55, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = d.color;
            ctx.lineWidth = Math.max(2, size * 0.1);
            ctx.beginPath();
            ctx.moveTo(x + r * 0.55, yy + size * 0.55);
            ctx.lineTo(x + r * 0.9, yy + size * 0.55 + r * 0.35);
            ctx.lineTo(x + r * 1.5, yy + size * 0.55 - r * 0.35);
            ctx.stroke();
            ctx.fillStyle = ink;
            ctx.fillText(t, x + r * 2 + 16 * u, yy, (half ? maxW / 2 : maxW) - r * 2 - 24 * u);
          });
        },
      });
    } else {
      const size = (d.format === "landscape" ? 30 : 38) * u;
      ctx.font = `400 ${size}px ${FONT}`;
      const lines = wrap(ctx, d.text.body, maxW * (d.format === "landscape" ? 0.8 : 0.92)).slice(0, d.format === "story" ? 5 : 3);
      const lh = size * 1.35;
      blocks.push({
        h: lines.length * lh + 20 * u,
        draw: (y) => {
          ctx.font = `400 ${size}px ${FONT}`;
          ctx.fillStyle = soft;
          lines.forEach((l, i) => ctx.fillText(l, pad, y + i * lh));
        },
      });
    }
  }

  if (d.offer) {
    const size = (d.format === "landscape" ? 26 : 32) * u;
    ctx.font = `700 ${size}px ${FONT}`;
    const label = `${d.offer} with my link`;
    const tw = Math.min(ctx.measureText(label).width, maxW - 48 * u);
    const ph = size * 1.9;
    blocks.push({
      h: ph + 8 * u,
      draw: (y) => {
        ctx.fillStyle = dark ? "#0B1124" : "#FACC15";
        ctx.beginPath();
        ctx.roundRect(pad, y + 8 * u, tw + 48 * u, ph, ph / 2);
        ctx.fill();
        ctx.font = `700 ${size}px ${FONT}`;
        ctx.fillStyle = dark ? "#FACC15" : "#0B1124";
        ctx.fillText(label, pad + 24 * u, y + 8 * u + (ph - size) / 2 - size * 0.05, tw);
      },
    });
  }

  const total = blocks.reduce((a, b) => a + b.h, 0);
  let y =
    d.layout === "top" || d.layout === "list"
      ? regionTop
      : d.layout === "center"
        ? regionTop + Math.max(0, (regionBottom - regionTop - total) / 2)
        : Math.max(regionTop, regionBottom - total);
  for (const b of blocks) {
    b.draw(y);
    y += b.h;
  }
}

/* ---------------------------------------------------------------- component */

function downscale(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const r = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * r);
      c.height = Math.round(img.naturalHeight * r);
      c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Couldn't read that image."));
    };
    img.src = url;
  });
}

/**
 * Share graphics studio: 9 designs in 3 sizes, drawn in the browser over the partner's own photos
 * (library, landing photo or an upload) with their brand color. Every word is editable. Settings
 * are kept in this browser per partner.
 */
export function PartnerKitGraphics({ ctx, photoQuery }: { ctx: PartnerKitContext; photoQuery: string | null }) {
  const storeKey = `sp-kit-graphics:${ctx.referralCode}`;
  const uploadKey = `${storeKey}:uploads`;
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [uploads, setUploads] = useState<{ id: string; src: string }[]>([]);
  const [library, setLibrary] = useState<Photo[] | null>(null);
  const [format, setFormat] = useState<KitCardFormat>("square");
  const [editing, setEditing] = useState<string | null>(null);
  const [picking, setPicking] = useState<string | null>(null);
  const [assets, setAssets] = useState<{ qr: HTMLImageElement | null; logoWhite: HTMLImageElement | null; logoDark: HTMLImageElement | null; ready: boolean }>({ qr: null, logoWhite: null, logoDark: null, ready: false });
  const [uploadError, setUploadError] = useState<string | null>(null);
  const link = kitShareLink(ctx);

  // Load saved settings and uploads.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storeKey);
      if (raw) setSettings({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<Settings>) });
      const up = window.localStorage.getItem(uploadKey);
      if (up) setUploads(JSON.parse(up) as { id: string; src: string }[]);
    } catch {
      /* storage blocked */
    }
  }, [storeKey, uploadKey]);

  const update = useCallback(
    (patch: Partial<Settings> | ((s: Settings) => Partial<Settings>)) =>
      setSettings((s) => {
        const next = { ...s, ...(typeof patch === "function" ? patch(s) : patch) };
        try {
          window.localStorage.setItem(storeKey, JSON.stringify(next));
        } catch {
          /* storage blocked */
        }
        return next;
      }),
    [storeKey]
  );

  // Fonts, QR and logos.
  useEffect(() => {
    let alive = true;
    void (async () => {
      const [, qrUrl, logoWhite, logoDark] = await Promise.all([
        loadFonts(),
        QRCode.toDataURL(link, { margin: 1, width: 512, color: { dark: "#0B1124", light: "#FFFFFF" } }).catch(() => null),
        loadImage("/icons/sp-logo-white.png"),
        loadImage("/icons/sp-logo-primary.png"),
      ]);
      const qr = qrUrl ? await loadImage(qrUrl) : null;
      if (alive) setAssets({ qr, logoWhite, logoDark, ready: true });
    })();
    return () => {
      alive = false;
    };
  }, [link]);

  // The partner's own photos.
  useEffect(() => {
    if (photoQuery === null) {
      setLibrary([]);
      return;
    }
    const controller = new AbortController();
    const q = photoQuery ? `&${photoQuery}` : "";
    fetch(`/api/partner/kit/photos${photoQuery ? `?${photoQuery}` : ""}`, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { photos?: { id: string; label: string }[] };
        setLibrary(
          (data.photos ?? []).map((p) => ({
            id: p.id === "landing" ? "landing" : `lib:${p.id}`,
            thumb: `/api/partner/kit/photo?id=${encodeURIComponent(p.id)}&w=400${q}`,
            full: `/api/partner/kit/photo?id=${encodeURIComponent(p.id)}&w=1600${q}`,
            label: p.label,
            source: "library" as const,
          }))
        );
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setLibrary([]);
      });
    return () => controller.abort();
  }, [photoQuery]);

  const defaults: Photo[] = useMemo(() => KIT_DEFAULT_PHOTOS.map((p) => ({ id: p.id, thumb: p.src, full: p.src, label: p.label, source: "default" as const })), []);
  const uploaded: Photo[] = useMemo(() => uploads.map((u) => ({ id: u.id, thumb: u.src, full: u.src, label: "Your upload", source: "upload" as const })), [uploads]);
  const allPhotos = useMemo(() => [...uploaded, ...(library ?? []), ...defaults], [uploaded, library, defaults]);
  const byId = useMemo(() => new Map(allPhotos.map((p) => [p.id, p])), [allPhotos]);
  /** Rotation pool for graphics with no chosen photo: own photos first, kit photos if none. */
  const pool = useMemo(() => {
    const own = [...uploaded, ...(library ?? [])];
    return own.length ? own : defaults;
  }, [uploaded, library, defaults]);

  const photoFor = useCallback(
    (g: KitGraphic, i: number): Photo => byId.get(settings.photos[g.id] ?? "") ?? pool[i % pool.length] ?? defaults[0],
    [byId, settings.photos, pool, defaults]
  );
  const textFor = useCallback((g: KitGraphic): KitGraphicText => ({ ...g.text(ctx), ...(settings.text[g.id] ?? {}) }), [ctx, settings.text]);
  const color = settings.colorMode === "primary" ? ctx.brandPrimary : settings.colorMode === "accent" ? ctx.brandAccent : settings.custom;

  const render = useCallback(
    async (canvas: HTMLCanvasElement, g: KitGraphic, i: number, fmt: KitCardFormat, scale: number) => {
      const photo = await loadImage(photoFor(g, i).full);
      const dark = prefersDarkText(color);
      drawGraphic(canvas, {
        format: fmt,
        scale,
        photo,
        text: textFor(g),
        layout: g.layout,
        color,
        strength: settings.strength,
        qr: settings.showQr ? assets.qr : null,
        logo: settings.showLogo ? (dark ? assets.logoDark : assets.logoWhite) : null,
        offer: settings.showOffer ? ctx.offerShort : null,
        name: settings.showName ? ctx.brandName : null,
        link,
      });
    },
    [photoFor, textFor, color, settings.strength, settings.showQr, settings.showLogo, settings.showOffer, settings.showName, assets, ctx.offerShort, ctx.brandName, link]
  );

  const download = useCallback(
    async (g: KitGraphic, i: number, fmt: KitCardFormat) => {
      const c = document.createElement("canvas");
      await render(c, g, i, fmt, 1);
      c.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        const slug = ctx.brandName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "partner";
        a.download = `${slug}-${g.id}-${fmt}.png`;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      }, "image/png");
    },
    [render, ctx.brandName]
  );

  const onUpload = async (file: File | undefined, applyTo: string | null) => {
    if (!file) return;
    setUploadError(null);
    try {
      const src = await downscale(file);
      const id = `upload:${Date.now()}`;
      setUploads((u) => {
        const next = [{ id, src }, ...u].slice(0, 6);
        try {
          window.localStorage.setItem(uploadKey, JSON.stringify(next));
        } catch {
          /* too big for storage: kept for this visit only */
        }
        return next;
      });
      if (applyTo === "__all") update({ photos: Object.fromEntries(KIT_GRAPHICS.map((g) => [g.id, id])) });
      else if (applyTo) update((s) => ({ photos: { ...s.photos, [applyTo]: id } }));
      setPicking(null);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Couldn't use that image.");
    }
  };

  const editingGraphic = KIT_GRAPHICS.find((g) => g.id === editing) ?? null;
  const editingIndex = editingGraphic ? KIT_GRAPHICS.indexOf(editingGraphic) : 0;
  const pickingGraphic = picking === "__all" ? null : KIT_GRAPHICS.find((g) => g.id === picking) ?? null;

  const swatch = (mode: ColorMode, value: string, label: string) => (
    <button
      type="button"
      onClick={() => update({ colorMode: mode })}
      aria-pressed={settings.colorMode === mode}
      className={cn("inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-sm font-medium", settings.colorMode === mode ? "border-slate-900 bg-slate-900 text-white" : "border-border bg-card text-heading hover:bg-subtle")}
    >
      <span className="h-4 w-4 rounded-full border border-white/40 shadow-inner" style={{ backgroundColor: value }} aria-hidden />
      {label}
    </button>
  );

  const toggle = (key: "showQr" | "showOffer" | "showName" | "showLogo", label: string) => (
    <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 text-sm text-heading">
      <input type="checkbox" checked={settings[key]} onChange={(e) => update({ [key]: e.target.checked } as Partial<Settings>)} className="h-4 w-4 accent-indigo-600" />
      {label}
    </label>
  );

  return (
    <div>
      {/* Controls */}
      <div className="space-y-3 rounded-xl border border-border bg-subtle/40 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-16 shrink-0 text-xs font-semibold uppercase tracking-wide text-muted">Size</span>
          {(Object.keys(KIT_CARD_FORMATS) as KitCardFormat[]).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={format === f}
              onClick={() => setFormat(f)}
              className={cn("min-h-9 rounded-full px-3 text-sm font-medium", format === f ? "bg-slate-900 text-white" : "bg-card text-muted ring-1 ring-border hover:text-heading")}
            >
              {KIT_CARD_FORMATS[f].label}
            </button>
          ))}
          <span className="text-xs text-muted">
            {KIT_CARD_FORMATS[format].width} × {KIT_CARD_FORMATS[format].height}px. {KIT_CARD_FORMATS[format].hint}.
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-16 shrink-0 text-xs font-semibold uppercase tracking-wide text-muted">Color</span>
          {swatch("primary", ctx.brandPrimary, "Primary")}
          {swatch("accent", ctx.brandAccent, "Accent")}
          <label className={cn("inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm font-medium", settings.colorMode === "custom" ? "border-slate-900 bg-slate-900 text-white" : "border-border bg-card text-heading")}>
            <input type="color" value={settings.custom} onChange={(e) => update({ colorMode: "custom", custom: e.target.value })} className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0" aria-label="Custom color" />
            Custom
          </label>
          <label className="ml-1 inline-flex items-center gap-2 text-sm text-heading">
            <span className="text-xs text-muted">Overlay</span>
            <input type="range" min={30} max={95} value={Math.round(settings.strength * 100)} onChange={(e) => update({ strength: Number(e.target.value) / 100 })} className="w-28 accent-indigo-600" aria-label="Overlay strength" />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="w-16 shrink-0 text-xs font-semibold uppercase tracking-wide text-muted">Show</span>
          {toggle("showName", "My name")}
          {ctx.offerShort ? toggle("showOffer", "My discount") : null}
          {toggle("showQr", "QR code")}
          {toggle("showLogo", "ShootPortal logo")}
          <button type="button" onClick={() => setPicking("__all")} className="ml-auto inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-accent-subtle">
            <ImagePlus className="h-4 w-4" aria-hidden />
            One photo for all
          </button>
        </div>
        {library && library.length === 0 && photoQuery !== null ? (
          <p className="text-xs text-muted">
            No photos in your ShootPortal library yet, so these use kit photos. Upload your own work from any graphic&apos;s Photo button.
          </p>
        ) : null}
      </div>

      {/* Gallery */}
      <div className={cn("mt-4 grid gap-4", format === "story" ? "grid-cols-2 md:grid-cols-3" : format === "landscape" ? "md:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3")}>
        {KIT_GRAPHICS.map((g, i) => (
          <figure key={g.id} id={`graphic-${g.id}`} className="scroll-mt-28 overflow-hidden rounded-xl border border-border bg-card transition-shadow">
            <Preview ready={assets.ready && library !== null} draw={(c) => render(c, g, i, format, format === "story" ? 0.36 : 0.5)} deps={[render, format, g, i]} format={format} label={textFor(g).headline} />
            <figcaption className="flex flex-wrap items-center gap-1.5 p-2.5">
              <span className="w-full truncate text-xs font-medium text-heading">{g.name}</span>
              <button type="button" onClick={() => setEditing(g.id)} className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-border px-2 text-xs font-medium text-heading hover:bg-accent-subtle" aria-label={`Edit ${g.name}`}>
                <Pencil className="h-3.5 w-3.5" aria-hidden />
                Edit
              </button>
              <button type="button" onClick={() => setPicking(g.id)} className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-border px-2 text-xs font-medium text-heading hover:bg-accent-subtle" aria-label={`Change photo for ${g.name}`}>
                <ImagePlus className="h-3.5 w-3.5" aria-hidden />
                Photo
              </button>
              <button type="button" onClick={() => void download(g, i, format)} className="ml-auto inline-flex min-h-9 items-center gap-1 rounded-lg bg-accent px-2.5 text-xs font-semibold text-white hover:opacity-90" aria-label={`Download ${g.name} as PNG`}>
                <Download className="h-3.5 w-3.5" aria-hidden />
                PNG
              </button>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Edit text */}
      {editingGraphic ? (
        <Modal
          open
          onClose={() => setEditing(null)}
          title={`Edit: ${editingGraphic.name}`}
          className="sm:max-w-4xl"
          footer={
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  update((s) => {
                    const text = { ...s.text };
                    delete text[editingGraphic.id];
                    return { text };
                  })
                }
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted hover:text-heading"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                Reset words
              </button>
              <div className="flex gap-2">
                <button type="button" onClick={() => setPicking(editingGraphic.id)} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-heading hover:bg-subtle">
                  <ImagePlus className="h-4 w-4" aria-hidden />
                  Change photo
                </button>
                <button type="button" onClick={() => void download(editingGraphic, editingIndex, format)} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:opacity-90">
                  <Download className="h-4 w-4" aria-hidden />
                  Download PNG
                </button>
              </div>
            </div>
          }
        >
          <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
            <div className={cn("mx-auto w-full", format === "story" ? "max-w-[260px]" : "")}>
              <Preview ready={assets.ready} draw={(c) => render(c, editingGraphic, editingIndex, format, format === "story" ? 0.45 : 0.6)} deps={[render, format, editingGraphic, editingIndex]} format={format} label="Preview" />
            </div>
            <div className="space-y-3">
              {(
                [
                  ["eyebrow", "Small line on top", false],
                  ["headline", "Headline", true],
                  ["body", editingGraphic.layout === "list" ? "List (one item per line)" : "Supporting line", true],
                  ["cta", "Call to action", false],
                ] as const
              ).map(([key, label, multi]) => {
                const value = textFor(editingGraphic)[key];
                const set = (v: string) => update((s) => ({ text: { ...s.text, [editingGraphic.id]: { ...(s.text[editingGraphic.id] ?? {}), [key]: v } } }));
                return (
                  <label key={key} className="block space-y-1">
                    <span className="text-xs font-medium text-muted">{label}</span>
                    {multi ? (
                      <textarea value={value} onChange={(e) => set(e.target.value)} rows={key === "body" && editingGraphic.layout === "list" ? 5 : 3} className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-heading" />
                    ) : (
                      <input value={value} onChange={(e) => set(e.target.value)} className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-heading" />
                    )}
                  </label>
                );
              })}
              <p className="text-xs text-muted">Keep the headline under about 8 words. Your words are saved in this browser.</p>
            </div>
          </div>
        </Modal>
      ) : null}

      {/* Photo picker */}
      {picking ? (
        <Modal open onClose={() => setPicking(null)} title={pickingGraphic ? `Photo for: ${pickingGraphic.name}` : "One photo for every graphic"} className="sm:max-w-3xl">
          <div className="space-y-4 pb-2">
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border px-4 py-5 text-sm font-medium text-heading hover:bg-subtle">
              <Upload className="h-4 w-4" aria-hidden />
              Upload a photo from this device
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  void onUpload(f, picking);
                }}
              />
            </label>
            {uploadError ? <p className="text-sm text-red-700">{uploadError}</p> : null}
            {(
              [
                ["Your uploads", uploaded],
                ["Your ShootPortal photos", library ?? []],
                ["Kit photos", defaults],
              ] as const
            ).map(([title, list]) =>
              list.length ? (
                <div key={title}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                    {list.map((p) => {
                      const selected = pickingGraphic ? photoFor(pickingGraphic, KIT_GRAPHICS.indexOf(pickingGraphic)).id === p.id : false;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            if (pickingGraphic) update((s) => ({ photos: { ...s.photos, [pickingGraphic.id]: p.id } }));
                            else update({ photos: Object.fromEntries(KIT_GRAPHICS.map((g) => [g.id, p.id])) });
                            setPicking(null);
                          }}
                          className={cn("relative aspect-square overflow-hidden rounded-lg bg-subtle ring-offset-2 hover:opacity-90", selected && "ring-2 ring-accent")}
                          aria-label={`Use ${p.label}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element -- same-origin proxy or data URL */}
                          <img src={p.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null
            )}
            {library === null ? (
              <p className="flex items-center gap-2 text-sm text-muted">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading your photos…
              </p>
            ) : null}
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

function Preview({ ready, draw, deps, format, label }: { ready: boolean; draw: (c: HTMLCanvasElement) => Promise<void>; deps: unknown[]; format: KitCardFormat; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    if (!ready || !ref.current) return;
    let alive = true;
    void draw(ref.current).then(() => alive && setDrawn(true));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps passed by the caller
  }, [ready, ...deps]);
  const f = KIT_CARD_FORMATS[format];
  return (
    <div className="relative bg-slate-900" style={{ aspectRatio: `${f.width} / ${f.height}` }}>
      <canvas ref={ref} role="img" aria-label={label} className="h-full w-full" />
      {!drawn ? (
        <div className="absolute inset-0 flex items-center justify-center text-slate-400">
          <Loader2 className="h-5 w-5 animate-spin" aria-label="Drawing" />
        </div>
      ) : null}
    </div>
  );
}
