"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ChevronDown, Download, ImagePlus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import { usePortalBrand } from "@/components/brand/brand-provider";
import { DEFAULT_WATERMARK, drawWatermark, type WatermarkConfig, type WatermarkPosition } from "./watermark";

/**
 * Export dialog (ShootPortal's own; LightCraft's built-in one has every option at once).
 * Simple by default: pick a size, export. Format, quality, naming live under "More options".
 * The last settings used are remembered on this computer, so the next export starts from them.
 */

export type ExportPreset = "full" | "large" | "web" | "social" | "custom";

export interface ExportSettings {
  preset: ExportPreset;
  format: "jpeg" | "png";
  quality: number;
  /** Long edge in px for the "custom" preset. */
  longEdge: number;
  naming: "original" | "custom";
  customName: string;
  watermark: WatermarkConfig;
}

export const EXPORT_PRESETS: Record<Exclude<ExportPreset, "custom">, { label: string; hint: string; longEdge: number; quality: number }> = {
  full: { label: "Full size", hint: "Original resolution, maximum quality", longEdge: 0, quality: 100 },
  large: { label: "Large", hint: "4096 px, for printing and clients", longEdge: 4096, quality: 90 },
  web: { label: "Web", hint: "2048 px, for websites and email", longEdge: 2048, quality: 85 },
  social: { label: "Social", hint: "1080 px, for Instagram and Facebook", longEdge: 1080, quality: 90 },
};

const STORAGE_KEY = "sp:photo-editor:export:v1";
/** Uploaded watermark logos larger than this aren't remembered (localStorage is small). */
const MAX_REMEMBERED_LOGO_CHARS = 600_000;

export const DEFAULT_EXPORT: ExportSettings = {
  preset: "full",
  format: "jpeg",
  quality: 100,
  longEdge: 3000,
  naming: "original",
  customName: "",
  watermark: DEFAULT_WATERMARK,
};

export function loadExportSettings(): ExportSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_EXPORT;
    const saved = JSON.parse(raw) as Partial<ExportSettings>;
    // Full size used to default to 92; it now means maximum quality.
    if (saved.preset === "full" && saved.quality === 92) saved.quality = EXPORT_PRESETS.full.quality;
    return { ...DEFAULT_EXPORT, ...saved, watermark: { ...DEFAULT_WATERMARK, ...(saved.watermark ?? {}) } };
  } catch {
    return DEFAULT_EXPORT;
  }
}

function rememberExportSettings(s: ExportSettings) {
  try {
    const wm = s.watermark.logoUrl && s.watermark.logoUrl.length > MAX_REMEMBERED_LOGO_CHARS ? { ...s.watermark, logoUrl: null, logoName: null } : s.watermark;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...s, watermark: wm }));
  } catch {
    /* storage full or blocked: settings just aren't remembered */
  }
}

/** Effective long edge (0 = full size) and quality for the settings. */
export function exportTarget(s: ExportSettings): { longEdge: number; quality: number } {
  if (s.preset === "custom") return { longEdge: Math.max(256, Math.round(s.longEdge)), quality: s.quality };
  return { longEdge: EXPORT_PRESETS[s.preset].longEdge, quality: s.quality };
}

export function exportFileName(s: ExportSettings, originalName: string, index: number, total: number): string {
  const ext = s.format === "png" ? "png" : "jpg";
  if (s.naming === "custom" && s.customName.trim()) {
    const base = s.customName.trim().replace(/[\\/:*?"<>|]+/g, "-");
    return total > 1 ? `${base}-${String(index + 1).padStart(String(total).length < 2 ? 2 : String(total).length, "0")}.${ext}` : `${base}.${ext}`;
  }
  const base = originalName.replace(/\.[^.]+$/, "").trim() || "Photo";
  return `${base}.${ext}`;
}

export type ExportScope = "active" | "selected" | "all";

const POSITIONS: WatermarkPosition[] = ["top-left", "top", "top-right", "left", "center", "right", "bottom-left", "bottom", "bottom-right"];

export function ExportDialog({
  open,
  onClose,
  counts,
  defaultScope,
  renderPreview,
  onExport,
  progress,
}: {
  open: boolean;
  onClose: () => void;
  counts: { selected: number; all: number };
  defaultScope: ExportScope;
  /** Small render of the open photo with its current adjustments (for the watermark preview). */
  renderPreview: () => Promise<Blob | null>;
  onExport: (scope: ExportScope, settings: ExportSettings) => void;
  progress: { done: number; total: number; label: string } | null;
}) {
  const brand = usePortalBrand();
  const [settings, setSettings] = useState<ExportSettings>(DEFAULT_EXPORT);
  const [scope, setScope] = useState<ExportScope>(defaultScope);
  const [advanced, setAdvanced] = useState(false);
  const [preview, setPreview] = useState<ImageBitmap | null>(null);
  const [previewState, setPreviewState] = useState<"idle" | "loading" | "failed">("idle");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const running = progress != null;

  // Start from the last settings used.
  useEffect(() => {
    if (!open) return;
    const saved = loadExportSettings();
    setSettings(saved);
    setScope(defaultScope);
    setAdvanced(saved.preset === "custom" || saved.format !== "jpeg" || saved.naming !== "original");
  }, [open, defaultScope]);

  const wm = settings.watermark;
  const wantsPreview = open && wm.kind !== "none";

  useEffect(() => {
    if (!wantsPreview || preview || previewState !== "idle") return;
    let cancelled = false;
    setPreviewState("loading");
    renderPreview()
      .then(async (blob) => {
        if (cancelled) return;
        if (!blob) {
          setPreviewState("failed");
          return;
        }
        setPreview(await createImageBitmap(blob));
        setPreviewState("idle");
      })
      .catch(() => !cancelled && setPreviewState("failed"));
    return () => {
      cancelled = true;
    };
  }, [preview, previewState, renderPreview, wantsPreview]);

  // Forget the preview when the dialog closes (the photo or its adjustments may change).
  useEffect(() => {
    if (open) return;
    setPreview((p) => {
      p?.close();
      return null;
    });
    setPreviewState("idle");
  }, [open]);

  // Live watermark preview on the real photo.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !preview) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = preview.width;
    canvas.height = preview.height;
    ctx.drawImage(preview, 0, 0);
    let stale = false;
    void (async () => {
      await drawWatermark(ctx, canvas.width, canvas.height, wm);
      if (stale) {
        ctx.drawImage(preview, 0, 0);
      }
    })();
    return () => {
      stale = true;
    };
  }, [preview, wm]);

  const set = (patch: Partial<ExportSettings>) => setSettings((s) => ({ ...s, ...patch }));
  const setWm = (patch: Partial<WatermarkConfig>) => setSettings((s) => ({ ...s, watermark: { ...s.watermark, ...patch } }));

  const count = scope === "all" ? counts.all : scope === "selected" ? counts.selected : 1;
  const businessLogo = brand.documentLogoUrl || brand.logoUrl || null;

  function pickPreset(p: ExportPreset) {
    if (p === "custom") set({ preset: p });
    else set({ preset: p, quality: EXPORT_PRESETS[p].quality });
  }

  function onLogoFile(file: File | undefined) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) return;
    const reader = new FileReader();
    reader.onload = () => setWm({ kind: "logo", logoUrl: String(reader.result), logoName: file.name });
    reader.readAsDataURL(file);
  }

  const watermarkInvalid = (wm.kind === "text" && !wm.text.trim()) || (wm.kind === "logo" && !wm.logoUrl);

  function submit() {
    rememberExportSettings(settings);
    onExport(scope, settings);
  }

  const target = exportTarget(settings);

  return (
    <Modal
      open={open}
      onClose={running ? () => undefined : onClose}
      title="Export"
      overlayClassName="z-[260]"
      className="max-w-3xl"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
          {progress ? (
            <p className="mr-auto text-xs text-muted">
              {progress.label} ({progress.done} of {progress.total})
            </p>
          ) : (
            <p className="mr-auto hidden text-xs text-muted sm:block">Your settings are remembered for next time.</p>
          )}
          <Button variant="outline" onClick={onClose} disabled={running} className="min-h-11 sm:min-h-10">
            Cancel
          </Button>
          <Button variant="accent" onClick={submit} disabled={running || watermarkInvalid || count === 0} className="min-h-11 sm:min-h-10">
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            {count === 1 ? "Export 1 photo" : `Export ${count} photos`}
          </Button>
        </div>
      }
    >
      <div className="space-y-5 text-sm text-foreground">
        {/* What */}
        {counts.all > 1 ? (
          <Section title="Photos">
            <div className="flex flex-wrap gap-2">
              <Choice active={scope === "active"} onClick={() => setScope("active")} disabled={running}>
                This photo
              </Choice>
              {counts.selected > 1 ? (
                <Choice active={scope === "selected"} onClick={() => setScope("selected")} disabled={running}>
                  {counts.selected} selected
                </Choice>
              ) : null}
              <Choice active={scope === "all"} onClick={() => setScope("all")} disabled={running}>
                All {counts.all} photos
              </Choice>
            </div>
            {count > 1 ? <p className="mt-1.5 text-xs text-muted">Downloads as one .zip file.</p> : null}
          </Section>
        ) : null}

        {/* Size */}
        <Section title="Size">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(Object.keys(EXPORT_PRESETS) as (keyof typeof EXPORT_PRESETS)[]).map((key) => (
              <button
                key={key}
                type="button"
                disabled={running}
                onClick={() => pickPreset(key)}
                className={cn(
                  "rounded-lg border px-3 py-2 text-left transition-colors",
                  settings.preset === key ? "border-accent bg-accent/10" : "border-border hover:bg-subtle"
                )}
              >
                <span className="block text-sm font-medium">{EXPORT_PRESETS[key].label}</span>
                <span className="block text-[11px] leading-snug text-muted">{EXPORT_PRESETS[key].hint}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Watermark */}
        <Section title="Watermark">
          <div className="flex flex-wrap gap-2">
            <Choice active={wm.kind === "none"} onClick={() => setWm({ kind: "none" })} disabled={running}>
              None
            </Choice>
            <Choice
              active={wm.kind === "logo"}
              onClick={() => setWm({ kind: "logo", logoUrl: wm.logoUrl ?? businessLogo, logoName: wm.logoUrl ? wm.logoName : wm.logoName ?? "Business logo" })}
              disabled={running}
            >
              Logo
            </Choice>
            <Choice active={wm.kind === "text"} onClick={() => setWm({ kind: "text", text: wm.text || `© ${brand.name ?? ""}`.trim() })} disabled={running}>
              Text
            </Choice>
          </div>

          {wm.kind !== "none" ? (
            <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
              <div className="relative flex min-h-40 items-center justify-center overflow-hidden rounded-lg bg-[#1c1c1c]">
                {preview ? (
                  <canvas ref={canvasRef} className="max-h-72 w-auto max-w-full" aria-label="Watermark preview" />
                ) : previewState === "failed" ? (
                  <p className="px-4 text-center text-xs text-white/60">The preview couldn&apos;t be rendered, but the watermark will still be added.</p>
                ) : (
                  <Loader2 className="h-5 w-5 animate-spin text-white/60" />
                )}
              </div>
              <div className="space-y-3">
                {wm.kind === "logo" ? (
                  <div className="space-y-2">
                    <p className="truncate text-xs text-muted" title={wm.logoName ?? undefined}>
                      {wm.logoUrl ? wm.logoName ?? "Logo" : "No logo chosen"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {businessLogo ? (
                        <button
                          type="button"
                          className="rounded-md border border-border px-2 py-1 text-xs hover:bg-subtle"
                          onClick={() => setWm({ logoUrl: businessLogo, logoName: "Business logo" })}
                        >
                          Use business logo
                        </button>
                      ) : null}
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs hover:bg-subtle"
                        onClick={() => fileRef.current?.click()}
                      >
                        <ImagePlus className="h-3.5 w-3.5" />
                        Choose file…
                      </button>
                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        className="hidden"
                        onChange={(e) => {
                          onLogoFile(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-muted">A PNG with a transparent background looks best.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <input
                      value={wm.text}
                      onChange={(e) => setWm({ text: e.target.value })}
                      placeholder="© Your Business"
                      className="h-9 w-full rounded-md border border-border bg-transparent px-2.5 text-sm"
                    />
                    <div className="flex gap-2">
                      {(["white", "black"] as const).map((c) => (
                        <Choice key={c} small active={wm.color === c} onClick={() => setWm({ color: c })}>
                          {c === "white" ? "White" : "Black"}
                        </Choice>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <p className="mb-1 text-xs text-muted">Position</p>
                  <div className="grid w-24 grid-cols-3 gap-1">
                    {POSITIONS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        aria-label={p.replace("-", " ")}
                        onClick={() => setWm({ position: p })}
                        className={cn(
                          "h-6 rounded border",
                          wm.position === p ? "border-accent bg-accent" : "border-border hover:bg-subtle"
                        )}
                      />
                    ))}
                  </div>
                </div>
                <Slider label="Size" value={Math.round(wm.size * 100)} min={5} max={60} suffix="%" onChange={(v) => setWm({ size: v / 100 })} />
                <Slider label="Opacity" value={Math.round(wm.opacity * 100)} min={10} max={100} suffix="%" onChange={(v) => setWm({ opacity: v / 100 })} />
                <Slider label="Margin" value={Math.round(wm.inset * 100)} min={0} max={15} suffix="%" onChange={(v) => setWm({ inset: v / 100 })} />
              </div>
            </div>
          ) : null}
        </Section>

        {/* Advanced */}
        <div>
          <button
            type="button"
            onClick={() => setAdvanced((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-foreground"
            aria-expanded={advanced}
          >
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", advanced && "rotate-180")} />
            More options
          </button>
          {advanced ? (
            <div className="mt-3 space-y-4 rounded-lg border border-border p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-20 text-xs text-muted">Format</span>
                <Choice small active={settings.format === "jpeg"} onClick={() => set({ format: "jpeg" })}>
                  JPEG
                </Choice>
                <Choice small active={settings.format === "png"} onClick={() => set({ format: "png" })}>
                  PNG
                </Choice>
              </div>
              {settings.format === "jpeg" ? (
                <Slider label="Quality" value={settings.quality} min={50} max={100} onChange={(v) => set({ quality: v })} />
              ) : null}
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-20 text-xs text-muted">Custom size</span>
                <Choice small active={settings.preset === "custom"} onClick={() => pickPreset("custom")}>
                  Long edge
                </Choice>
                <input
                  type="number"
                  min={256}
                  max={20000}
                  value={settings.longEdge}
                  onChange={(e) => set({ preset: "custom", longEdge: Number(e.target.value) || 0 })}
                  className="h-8 w-24 rounded-md border border-border bg-transparent px-2 text-sm"
                />
                <span className="text-xs text-muted">px (never enlarged)</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-20 text-xs text-muted">File names</span>
                <Choice small active={settings.naming === "original"} onClick={() => set({ naming: "original" })}>
                  Original
                </Choice>
                <Choice small active={settings.naming === "custom"} onClick={() => set({ naming: "custom" })}>
                  Custom
                </Choice>
                {settings.naming === "custom" ? (
                  <input
                    value={settings.customName}
                    onChange={(e) => set({ customName: e.target.value })}
                    placeholder="123-Main-St"
                    className="h-8 min-w-0 flex-1 rounded-md border border-border bg-transparent px-2 text-sm"
                  />
                ) : null}
              </div>
              {settings.naming === "custom" && settings.customName.trim() ? (
                <p className="text-[11px] text-muted">e.g. {exportFileName(settings, "photo.jpg", 0, Math.max(2, count))}</p>
              ) : null}
            </div>
          ) : null}
        </div>

        <p className="text-xs text-muted">
          {settings.format === "png" ? "PNG" : `JPEG, quality ${target.quality}`} ·{" "}
          {target.longEdge ? `${target.longEdge} px long edge` : "full resolution"} · your adjustments are included.
          {settings.preset === "full" && wm.kind === "none"
            ? " Photos you haven't adjusted download as the original file, untouched."
            : ""}{" "}
          Exports download to this computer; to deliver edits to clients, use Save to Project.
        </p>
        {watermarkInvalid ? (
          <p className="flex items-center gap-1.5 text-xs text-amber-600">
            <AlertTriangle className="h-3.5 w-3.5" />
            {wm.kind === "text" ? "Type the watermark text, or choose None." : "Choose a logo, or choose None."}
          </p>
        ) : null}
      </div>
    </Modal>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
      {children}
    </div>
  );
}

function Choice({
  active,
  onClick,
  disabled,
  small,
  children,
}: {
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  small?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-md border font-medium transition-colors disabled:opacity-50",
        small ? "h-7 px-2.5 text-xs" : "h-8 px-3 text-sm",
        active ? "border-accent bg-accent/10 text-foreground" : "border-border text-muted hover:bg-subtle hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between text-xs text-muted">
        <span>{label}</span>
        <span className="tabular-nums">
          {value}
          {suffix ?? ""}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--accent)]"
      />
    </label>
  );
}
