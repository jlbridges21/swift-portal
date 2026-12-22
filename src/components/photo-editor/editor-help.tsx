"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, HelpCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Search for the Photo Editor, like Help ▸ Search in macOS apps (Lightroom, Photoshop): type what
 * you're looking for ("photo grid", "watermark", "white balance") and either run the command or
 * read where to find it. Covers ShootPortal's own commands, how-tos, and every item in
 * LightCraft's File / Edit / View / Photo / Window / Help menus. Opens from the search box in the
 * top bar, ⌘/ or F1.
 */

export interface HelpTopic {
  id: string;
  title: string;
  /** Where it lives / how to do it. */
  body: string;
  keywords: string[];
  shortcut?: string;
  /** Where it lives, shown beside the title (e.g. "View menu"). */
  location?: string;
  /** Runs the command; omit for "how to" topics. */
  run?: () => void;
  disabled?: boolean;
  disabledReason?: string;
}

function score(topic: HelpTopic, terms: string[]): number {
  if (!terms.length) return 1;
  const title = topic.title.toLowerCase();
  const hay = `${title} ${topic.location ?? ""} ${topic.keywords.join(" ")} ${topic.body}`.toLowerCase();
  let total = 0;
  for (const t of terms) {
    if (title.startsWith(t)) total += 6;
    else if (title.includes(t)) total += 4;
    else if (topic.keywords.some((k) => k.startsWith(t))) total += 3;
    else if (hay.includes(t)) total += 1;
    else return 0;
  }
  return total + (topic.run ? 0.5 : 0);
}

export function EditorHelp({ open, onClose, topics }: { open: boolean; onClose: () => void; topics: HelpTopic[] }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setIndex(0);
    const t = setTimeout(() => inputRef.current?.focus(), 0);
    return () => clearTimeout(t);
  }, [open]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return topics
      .map((t) => ({ t, s: score(t, terms) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.t);
  }, [query, topics]);

  const active = results[Math.min(index, Math.max(0, results.length - 1))];

  function choose(topic: HelpTopic | undefined) {
    if (!topic?.run || topic.disabled) return;
    onClose();
    topic.run();
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[270] flex items-start justify-center bg-black/50 p-4 pt-[12vh]" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-label="Search menus and help"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-[#202329] text-white shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-3">
          <Search className="h-4 w-4 shrink-0 text-white/50" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIndex((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                choose(active);
              } else if (e.key === "Escape") {
                e.preventDefault();
                onClose();
              }
            }}
            placeholder="Search menus & help — e.g. photo grid, watermark, crop"
            className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
            aria-label="Search menus and help"
          />
          <kbd className="hidden rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-white/50 sm:block">esc</kbd>
        </div>
        <div className="grid max-h-[60vh] grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <ul className="max-h-[60vh] overflow-y-auto border-white/10 py-1 sm:border-r" role="listbox">
            {results.length === 0 ? (
              <li className="px-3 py-6 text-center text-xs text-white/50">No matches. Try another word.</li>
            ) : (
              results.slice(0, 80).map((t, i) => (
                <li key={t.id} role="option" aria-selected={t === active}>
                  <button
                    type="button"
                    onMouseEnter={() => setIndex(i)}
                    onClick={() => (t.run ? choose(t) : setIndex(i))}
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 text-left text-sm",
                      t === active ? "bg-white/10" : "hover:bg-white/5",
                      t.disabled && "opacity-50"
                    )}
                  >
                    {t.run ? (
                      <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-accent" />
                    ) : (
                      <HelpCircle className="h-3.5 w-3.5 shrink-0 text-white/40" />
                    )}
                    <span className="min-w-0 flex-1 truncate">{t.title}</span>
                    {t.location ? (
                      <span className="shrink-0 rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-white/45">{t.location}</span>
                    ) : null}
                    {t.shortcut ? <span className="shrink-0 text-[11px] text-white/40">{t.shortcut}</span> : null}
                  </button>
                </li>
              ))
            )}
          </ul>
          {active ? (
            <div className="hidden overflow-y-auto p-4 text-sm sm:block">
              <p className="font-semibold">{active.title}</p>
              {active.location ? <p className="mt-0.5 text-[11px] text-white/45">{active.location}</p> : null}
              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-white/70">{active.body}</p>
              {active.run ? (
                <button
                  type="button"
                  onClick={() => choose(active)}
                  disabled={active.disabled}
                  className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-md bg-accent px-3 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40"
                >
                  Do it now
                  <CornerDownLeft className="h-3.5 w-3.5" />
                </button>
              ) : null}
              {active.disabled && active.disabledReason ? (
                <p className="mt-2 text-[11px] text-amber-300">{active.disabledReason}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** How-to topics for tools that live in LightCraft's own panels (no command to run). */
export const ENGINE_HOW_TO: HelpTopic[] = [
  {
    id: "howto-light",
    title: "Exposure, contrast, highlights & shadows",
    body: "Right panel ▸ Edit (sliders icon) ▸ Light. Drag a slider; double-click it to reset. While dragging, the preview renders at lower detail and sharpens when you let go.",
    keywords: ["exposure", "brightness", "contrast", "highlights", "shadows", "whites", "blacks", "light", "slider", "blurry"],
  },
  {
    id: "howto-wb",
    title: "White balance (temperature & tint)",
    body: "Right panel ▸ Edit (sliders icon) ▸ Color. Use the white-balance eyedropper on something neutral grey, or drag Temp and Tint.",
    keywords: ["white balance", "temperature", "temp", "tint", "warm", "cool", "color", "eyedropper"],
  },
  {
    id: "howto-crop",
    title: "Crop & straighten",
    body: "Right-hand toolbar ▸ Crop icon (the square with corners). Drag the corners, pick an aspect ratio, or rotate to straighten the horizon.",
    keywords: ["crop", "straighten", "rotate", "aspect", "ratio", "horizon", "level", "trim"],
  },
  {
    id: "howto-heal",
    title: "Remove spots & objects (healing)",
    body: "Right-hand toolbar ▸ Eraser icon. Paint over a dust spot, wire or object and the editor fills it from nearby pixels.",
    keywords: ["heal", "healing", "spot", "remove", "erase", "clone", "dust", "object"],
  },
  {
    id: "howto-masks",
    title: "Masks (sky, subject, brush, gradient)",
    body: "Right-hand toolbar ▸ Masking icon. Add a mask (brush, gradient, or a detected area), then adjust just that area.",
    keywords: ["mask", "masking", "sky", "subject", "brush", "gradient", "radial", "linear", "local"],
  },
  {
    id: "howto-curves",
    title: "Tone curve & HSL",
    body: "Right panel ▸ Edit (sliders icon) ▸ Curve for the tone curve. The Color section below it adjusts individual hues.",
    keywords: ["curve", "tone curve", "hsl", "hue", "saturation", "luminance", "color mixer", "vibrance"],
  },
  {
    id: "howto-detail",
    title: "Sharpening & noise reduction",
    body: "Right panel ▸ Edit (sliders icon): scroll down to the detail section. Zoom in to judge sharpening and noise.",
    keywords: ["sharpen", "sharpening", "noise", "detail", "grain", "denoise"],
  },
  {
    id: "howto-lens",
    title: "Lens corrections & vignette",
    body: "Right panel ▸ Edit (sliders icon): scroll down to the lens and effects sections for distortion, chromatic aberration and vignetting.",
    keywords: ["lens", "distortion", "vignette", "chromatic", "aberration", "optics", "perspective", "transform", "geometry"],
  },
  {
    id: "howto-presets",
    title: "Presets & profiles",
    body: "Right panel ▸ Edit ▸ Profile picks the base look. To reuse your own look on other photos, use Copy adjustments and Paste adjustments.",
    keywords: ["preset", "presets", "profile", "look", "style", "filter"],
  },
  {
    id: "howto-zoom",
    title: "Zoom in",
    body: "Click the photo to zoom in, click again to fit. Scroll or pinch to zoom further.",
    keywords: ["zoom", "100%", "fit", "magnify", "pixel"],
  },
];
