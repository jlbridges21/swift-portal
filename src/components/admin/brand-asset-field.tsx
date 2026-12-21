"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  IMAGE_UPLOAD_ACCEPT,
  IMAGE_UPLOAD_HINT,
  imageOptimizationErrorMessage,
  optimizeImageForUpload,
} from "@/lib/optimize-upload-image";

export type BrandAssetKind = "logo" | "emailLogo" | "documentLogo" | "favicon" | "heroImage" | "howItWorksImage" | "landingLogo";

const MAX_BYTES = 4 * 1024 * 1024;

const KIND_UI: Record<
  BrandAssetKind,
  {
    label: string;
    accept: string;
    hint: string;
    types: Set<string>;
    extraExt: Set<string>;
    /** Resize/compress in the browser instead of rejecting files over 4MB. */
    optimize?: boolean;
  }
> = {
  logo: {
    label: "Logo",
    accept: "image/png,image/jpeg,image/webp",
    hint: "PNG, JPEG, or WebP, under 4MB. You can also paste a link to a logo already hosted online.",
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    extraExt: new Set(),
  },
  emailLogo: {
    label: "Email logo",
    accept: "image/png,image/jpeg,image/webp",
    hint: "Shown at the top of notification emails. PNG, JPEG, or WebP, under 4MB.",
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    extraExt: new Set(),
  },
  documentLogo: {
    label: "Invoice & proposal logo",
    accept: "image/png,image/jpeg,image/webp",
    hint: "Printed on proposals, invoices and receipts (white paper). PNG, JPEG, or WebP, under 4MB.",
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    extraExt: new Set(),
  },
  favicon: {
    label: "Favicon",
    accept: "image/png,image/x-icon,image/vnd.microsoft.icon,image/svg+xml,.ico,.png,.svg",
    hint: "Browser tab icon. PNG, ICO, or SVG, under 4MB. Square 32×32 or 48×48 recommended (192×192 also works).",
    types: new Set(["image/png", "image/x-icon", "image/vnd.microsoft.icon", "image/svg+xml", "image/webp"]),
    extraExt: new Set(["ico", "svg", "png", "webp"]),
  },
  heroImage: {
    label: "Hero image",
    accept: IMAGE_UPLOAD_ACCEPT,
    hint: IMAGE_UPLOAD_HINT,
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    extraExt: new Set(),
    optimize: true,
  },
  howItWorksImage: {
    label: "Step image",
    accept: "image/png,image/jpeg,image/webp",
    hint: "Optional. PNG, JPEG, or WebP, under 4MB. Oversized images are resized. Paste an https URL or upload.",
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    extraExt: new Set(),
  },
  landingLogo: {
    label: "Landing header logo",
    accept: "image/png,image/jpeg,image/webp",
    hint: "Optional. Transparent PNG recommended on dark headers. Under 4MB.",
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    extraExt: new Set(),
  },
};

async function parseApiResponse(res: Response): Promise<Record<string, unknown>> {
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    let data: Record<string, unknown>;
    try {
      data = (await res.json()) as Record<string, unknown>;
    } catch {
      throw new Error(`Request failed with HTTP ${res.status}`);
    }
    if (!res.ok) {
      const message = typeof data.error === "string" && data.error.trim() ? data.error : null;
      throw new Error(message || `Request failed with HTTP ${res.status}`);
    }
    return data;
  }

  const text = (await res.text()).trim().replace(/\s+/g, " ").slice(0, 180);
  throw new Error(
    text
      ? `Request failed with HTTP ${res.status}: ${text}`
      : `Request failed with HTTP ${res.status}`
  );
}

type UploadPhase = "idle" | "optimizing" | "uploading";

/**
 * Upload logic shared by BrandAssetField and the Settings logo tiles: validates the file
 * (or optimizes it for kinds that allow it), uploads it and reports the new URL.
 * Render `fileInput` somewhere in the tree and call `openPicker()` from a button.
 */
export function useBrandAssetUpload({
  kind,
  inputId,
  onUrlChange,
  onUploaded,
  onLogoMeasured,
  refreshOnUpload = false,
}: {
  kind: BrandAssetKind;
  inputId: string;
  onUrlChange: (url: string) => void;
  onUploaded?: (url: string) => void;
  onLogoMeasured?: (logoLuminance: number | null) => void;
  refreshOnUpload?: boolean;
}) {
  const router = useRouter();
  const ui = KIND_UI[kind];
  const fileInputId = `${inputId}-file`;
  const [phase, setPhase] = useState<UploadPhase>("idle");
  const busy = phase !== "idle";

  const fileInput = (
    <input
      id={fileInputId}
      type="file"
      accept={ui.accept}
      className="hidden"
      onChange={async (e) => {
        let file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;
        if (ui.optimize) {
          // Type, 25MB original cap and decode errors are all reported by the optimizer.
          setPhase("optimizing");
          try {
            file = (await optimizeImageForUpload(file)).file;
          } catch (error) {
            setPhase("idle");
            toast.error(imageOptimizationErrorMessage(error));
            return;
          }
        } else {
          const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
          if (!ui.types.has(file.type) && !ui.extraExt.has(ext)) {
            toast.error(
              kind === "favicon"
                ? "Favicon must be a PNG, ICO, or SVG file."
                : `${ui.label} must be a PNG, JPEG, or WebP image.`
            );
            return;
          }
          if (file.size > MAX_BYTES) {
            toast.error(`${ui.label} must be under 4MB.`);
            return;
          }
        }
        setPhase("uploading");
        const form = new FormData();
        form.append("file", file);
        form.append("kind", kind);
        try {
          const res = await fetch("/api/admin/settings/logo", {
            method: "POST",
            credentials: "include",
            body: form,
          });
          const data = await parseApiResponse(res);
          const url = typeof data.url === "string" ? data.url : "";
          if (!url) throw new Error("Upload failed");
          onUrlChange(url);
          if (kind === "logo" && onLogoMeasured) {
            const measured = data.logoLuminance;
            onLogoMeasured(typeof measured === "number" && Number.isFinite(measured) ? measured : null);
          }
          onUploaded?.(url);
          toast.success(`${ui.label} uploaded`);
          if (refreshOnUpload) router.refresh();
        } catch (error) {
          toast.error(error instanceof Error ? error.message : "Upload failed");
        } finally {
          setPhase("idle");
        }
      }}
    />
  );

  return {
    phase,
    busy,
    label: ui.label,
    hint: ui.hint,
    fileInput,
    openPicker: () => document.getElementById(fileInputId)?.click(),
  };
}

/**
 * Upload / paste URL control for brand assets.
 *
 * refreshOnUpload defaults OFF: callers inside draft forms (settings, landing,
 * onboarding) must not router.refresh() — that re-fetches server props and
 * wipes unsaved local state (e.g. hero mediaType flipping back to none).
 */
export function BrandAssetField({
  kind,
  value,
  inputId,
  onUrlChange,
  onUploaded,
  onLogoMeasured,
  refreshOnUpload = false,
}: {
  kind: BrandAssetKind;
  value: string;
  inputId: string;
  onUrlChange: (url: string) => void;
  onUploaded?: (url: string) => void;
  /** Portal logo uploads include the opaque-pixel luminance, or null when unknown. */
  onLogoMeasured?: (logoLuminance: number | null) => void;
  /** Opt-in. Default false so draft forms keep unsaved state. */
  refreshOnUpload?: boolean;
}) {
  const ui = KIND_UI[kind];
  const showPreview = Boolean(value.trim());
  const { phase, busy, fileInput, openPicker } = useBrandAssetUpload({
    kind,
    inputId,
    onUrlChange,
    onUploaded,
    onLogoMeasured,
    refreshOnUpload,
  });

  return (
    <div className="space-y-2 sm:col-span-2">
      <Label htmlFor={inputId}>{ui.label}</Label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Input id={inputId} value={value} onChange={(e) => onUrlChange(e.target.value)} />
        <Button
          type="button"
          variant="outline"
          className="shrink-0"
          disabled={busy}
          aria-busy={busy}
          onClick={openPicker}
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {phase === "optimizing"
            ? "Optimizing image…"
            : phase === "uploading"
              ? "Uploading…"
              : `Upload ${ui.label.toLowerCase()}`}
        </Button>
        {fileInput}
      </div>
      {showPreview ? (
        <div className="flex flex-wrap items-start gap-3">
          <div className="relative h-20 w-32 overflow-hidden rounded-lg border border-border bg-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element -- tenant URL; domain allowlist unknown */}
            <img
              src={value}
              alt=""
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 px-2 text-xs text-red-700 surface-dark:text-red-200"
            onClick={() => onUrlChange("")}
          >
            Remove image
          </Button>
        </div>
      ) : null}
      <p className="text-xs text-muted">{ui.hint}</p>
    </div>
  );
}
