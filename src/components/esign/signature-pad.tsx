"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import localFont from "next/font/local";
import { Eraser, PenLine, Type } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const scriptFont = localFont({ src: "../../lib/fonts/GreatVibes-Regular.ttf", display: "swap" });

export type SignatureKind = "signature" | "initials";

export function initialsOf(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0]!.toUpperCase())
    .slice(0, 3)
    .join("");
}

/** Crop a canvas to its ink (plus padding) and return a PNG data URL, or null when empty. */
function trimToPng(source: HTMLCanvasElement, pad = 8): string | null {
  const ctx = source.getContext("2d");
  if (!ctx) return null;
  const { width, height } = source;
  const data = ctx.getImageData(0, 0, width, height).data;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(width - 1, maxX + pad);
  maxY = Math.min(height - 1, maxY + pad);
  const out = document.createElement("canvas");
  // Keep the PNG small: at most 900px wide.
  const scale = Math.min(1, 900 / (maxX - minX + 1));
  out.width = Math.max(1, Math.round((maxX - minX + 1) * scale));
  out.height = Math.max(1, Math.round((maxY - minY + 1) * scale));
  out.getContext("2d")?.drawImage(source, minX, minY, maxX - minX + 1, maxY - minY + 1, 0, 0, out.width, out.height);
  return out.toDataURL("image/png");
}

async function renderTyped(text: string, kind: SignatureKind): Promise<string | null> {
  const family = scriptFont.style.fontFamily;
  const size = kind === "initials" ? 140 : 120;
  try {
    await document.fonts.load(`${size}px ${family}`);
  } catch {
    // Falls back to the browser's cursive font.
  }
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.font = `${size}px ${family}, cursive`;
  // Generous side margins: script capitals reach well left of their origin (trimmed afterwards).
  const margin = Math.round(size * 0.6);
  const w = Math.ceil(ctx.measureText(text).width) + margin * 2;
  canvas.width = Math.min(4000, Math.max(200, w));
  canvas.height = Math.round(size * 2.2);
  ctx.font = `${size}px ${family}, cursive`;
  ctx.fillStyle = "#0f1738";
  ctx.textBaseline = "middle";
  ctx.fillText(text, margin, canvas.height / 2);
  return trimToPng(canvas, 10);
}

/**
 * Adopt a signature or initials: draw with a finger or mouse, or type it in a script font.
 * Returns a trimmed PNG data URL.
 */
export function SignaturePad({
  open,
  kind,
  defaultName,
  onAdopt,
  onClose,
  title,
}: {
  open: boolean;
  kind: SignatureKind;
  defaultName: string;
  onAdopt: (dataUrl: string, typedName: string | null) => void;
  onClose: () => void;
  title?: string;
}) {
  const [mode, setMode] = useState<"type" | "draw">("type");
  const [text, setText] = useState("");
  const [hasInk, setHasInk] = useState(false);
  const [busy, setBusy] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!open) return;
    setText(kind === "initials" ? initialsOf(defaultName) : defaultName.trim());
    setHasInk(false);
  }, [open, kind, defaultName]);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0f1738";
    ctx.lineWidth = kind === "initials" ? 3.2 : 2.6;
    setHasInk(false);
  }, [kind]);

  // Size the canvas as soon as it's laid out (not on the next frame, which could wipe a fast first stroke).
  useLayoutEffect(() => {
    if (open && mode === "draw") setupCanvas();
  }, [open, mode, setupCanvas]);

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  async function adopt() {
    setBusy(true);
    try {
      if (mode === "type") {
        const value = text.trim();
        if (!value) return;
        const png = await renderTyped(value, kind);
        if (png) onAdopt(png, value);
      } else {
        const canvas = canvasRef.current;
        const png = canvas ? trimToPng(canvas, 12) : null;
        if (png) onAdopt(png, null);
      }
    } finally {
      setBusy(false);
    }
  }

  const label = kind === "initials" ? "initials" : "signature";
  const canAdopt = mode === "type" ? text.trim().length > 0 : hasInk;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title ?? (kind === "initials" ? "Add your initials" : "Add your signature")}
      overlayClassName="z-[140]"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="accent" disabled={!canAdopt || busy} onClick={() => void adopt()}>
            Adopt {label}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div role="tablist" className="inline-flex rounded-lg border border-border bg-background p-1">
          {(
            [
              { id: "type", label: "Type", icon: Type },
              { id: "draw", label: "Draw", icon: PenLine },
            ] as const
          ).map(({ id, label: tabLabel, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium",
                mode === id ? "bg-card text-heading shadow-sm" : "text-muted hover:text-heading"
              )}
            >
              <Icon className="h-4 w-4" /> {tabLabel}
            </button>
          ))}
        </div>

        {mode === "type" ? (
          <div className="space-y-3">
            <Input
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, kind === "initials" ? 6 : 80))}
              placeholder={kind === "initials" ? "Your initials" : "Your full name"}
              aria-label={kind === "initials" ? "Your initials" : "Your full name"}
              autoFocus
            />
            <div className="flex h-28 items-center overflow-hidden rounded-lg border border-dashed border-border bg-white px-3">
              <span
                // No overflow clipping on the text itself: script capitals (the "J") start with a lead-in
                // stroke left of the letter, which `truncate` cut off and left a stray mark.
                className={cn(
                  scriptFont.className,
                  "whitespace-nowrap py-2 pl-[0.45em] pr-[0.25em] leading-normal text-[#0f1738]",
                  kind === "initials" ? "text-6xl" : "text-5xl"
                )}
              >
                {text.trim() || " "}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="relative">
              <canvas
                ref={canvasRef}
                aria-label={`Draw your ${label}`}
                className="h-44 w-full touch-none rounded-lg border border-dashed border-border bg-white"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  drawing.current = point(e);
                  const ctx = e.currentTarget.getContext("2d");
                  if (ctx) {
                    ctx.beginPath();
                    ctx.arc(drawing.current.x, drawing.current.y, ctx.lineWidth / 2, 0, Math.PI * 2);
                    ctx.fillStyle = "#0f1738";
                    ctx.fill();
                  }
                  setHasInk(true);
                }}
                onPointerMove={(e) => {
                  if (!drawing.current) return;
                  const ctx = e.currentTarget.getContext("2d");
                  if (!ctx) return;
                  const next = point(e);
                  const prev = drawing.current;
                  const mid = { x: (prev.x + next.x) / 2, y: (prev.y + next.y) / 2 };
                  ctx.beginPath();
                  ctx.moveTo(prev.x, prev.y);
                  ctx.quadraticCurveTo(prev.x, prev.y, mid.x, mid.y);
                  ctx.lineTo(next.x, next.y);
                  ctx.stroke();
                  drawing.current = next;
                }}
                onPointerUp={() => (drawing.current = null)}
                onPointerCancel={() => (drawing.current = null)}
              />
              <div className="pointer-events-none absolute inset-x-6 bottom-10 border-b border-slate-300" aria-hidden />
            </div>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Sign above the line with your mouse or finger.</span>
              <button type="button" className="inline-flex items-center gap-1 font-medium hover:text-heading" onClick={setupCanvas}>
                <Eraser className="h-3.5 w-3.5" /> Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

/** Script font class, for showing a typed name the way it will be stamped. */
export const signatureScriptClass = scriptFont.className;
