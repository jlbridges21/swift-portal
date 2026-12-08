"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { OverlayKind, TemplateDefinition } from "@/lib/studio/catalog/types";

/**
 * Original animated storyboard for a template: abstract "shots" (palette + motif) play
 * in the template's section order with its transitions, pacing and title typography.
 * No third-party footage. Respects prefers-reduced-motion (shows one still frame).
 */

const SAMPLE: Partial<Record<OverlayKind, string>> = {
  "title-card": "42 Harbor View Lane",
  "address-lower-third": "42 Harbor View Lane · Seaside",
  specs: "4 bd · 3 ba · 2,850 sq ft",
  price: "$1,250,000",
  "agent-card": "Alex Rivera · (555) 010-2020",
  cta: "Schedule a private showing",
  "logo-intro": "YOUR LOGO",
  "logo-outro": "YOUR LOGO",
  "room-label": "Kitchen",
  "acreage-label": "12.4 acres",
  "location-pin": "The Home",
  "poi-label": "Marina · 3 min",
  "date-label": "Phase 2 · March",
  "just-listed-badge": "JUST LISTED",
  "sold-badge": "SOLD",
  "hook-text": "Wait for the backyard…",
};

interface PreviewShot {
  key: string;
  sectionLabel: string;
  overlays: OverlayKind[];
  seconds: number;
  hue: number;
}

function buildShots(t: TemplateDefinition): PreviewShot[] {
  const shots: PreviewShot[] = [];
  t.sections.forEach((s, si) => {
    const count = Math.max(1, Math.min(2, s.shots[0] || 1));
    for (let i = 0; i < count; i += 1) {
      const overlays = [...(i === 0 ? s.overlays ?? [] : []), ...(s.perShotOverlay ? [s.perShotOverlay] : [])];
      shots.push({
        key: `${s.id}-${i}`,
        sectionLabel: s.label,
        overlays,
        seconds: Math.max(0.6, Math.min(1.8, (s.shotSeconds[0] + s.shotSeconds[1]) / 4)),
        hue: (si * 47 + i * 19) % 360,
      });
    }
  });
  return shots;
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function TemplatePreview({ template, compact = false }: { template: TemplateDefinition; compact?: boolean }) {
  const shots = useMemo(() => buildShots(template), [template]);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const playing = !reduced && (!compact || hovering);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % shots.length), shots[index]?.seconds * 1000 || 1200);
    return () => window.clearTimeout(timer);
  }, [playing, index, shots]);

  const [bg, accent, light] = template.preview.palette;
  const vertical = template.aspect === "9:16";
  const shot = shots[index] ?? shots[0];
  const ts = template.titleStyle;
  const fontFamily = `"${ts.fontFamily}", ${/Garamond|Playfair|Serif|Baskerville/i.test(ts.fontFamily) ? "Georgia, serif" : "system-ui, sans-serif"}`;
  const transitionClass =
    template.transition === "cut"
      ? "duration-0"
      : template.transition === "blur"
        ? "duration-700 blur-0"
        : template.transition === "zoom"
          ? "duration-300"
          : "duration-700";

  return (
    <div
      className={cn("relative w-full overflow-hidden", compact ? "aspect-video" : vertical ? "mx-auto aspect-[9/16] max-h-[420px]" : "aspect-video")}
      style={{ background: bg }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        setIndex(0);
      }}
      aria-hidden
    >
      <style>{"@keyframes sp-drift{from{transform:translateX(-2%)}to{transform:translateX(2%)}}"}</style>
      <div className={cn("absolute inset-0", compact && vertical ? "mx-auto aspect-[9/16] h-full" : "")}>
        {shots.map((s, i) => (
          <div
            key={s.key}
            className={cn("absolute inset-0 transition-all ease-out", transitionClass, i === index ? "opacity-100" : "opacity-0")}
            style={{
              background: `linear-gradient(${120 + s.hue / 4}deg, ${bg} 0%, color-mix(in oklab, ${accent} 35%, ${bg}) 55%, color-mix(in oklab, ${light} 22%, ${bg}) 100%)`,
              transform: i === index && playing && template.transition === "zoom" ? "scale(1.04)" : undefined,
            }}
          >
            <Motif motif={template.preview.motif} accent={accent} light={light} active={i === index && playing} />
          </div>
        ))}
        <div className="absolute inset-0 flex flex-col justify-end p-[6%]" style={{ fontFamily }}>
          {shot.overlays.map((kind) => {
            const text = SAMPLE[kind];
            if (!text) return null;
            const isBadge = kind === "sold-badge" || kind === "just-listed-badge";
            const isTitle = kind === "title-card" || kind === "hook-text" || kind === "logo-intro";
            return (
              <span
                key={kind}
                className={cn(
                  "mb-1 inline-block max-w-full truncate text-white drop-shadow",
                  isTitle && "self-center text-center",
                  ts.align === "center" && "self-center text-center",
                  isBadge && "self-start rounded px-2 py-0.5 font-bold"
                )}
                style={{
                  fontSize: isTitle ? (compact ? 15 : 26) : compact ? 9 : 14,
                  letterSpacing: ts.uppercase ? Math.min(ts.tracking, 8) / 2 : 0,
                  textTransform: ts.uppercase || isBadge ? "uppercase" : undefined,
                  fontWeight: ts.fontWeight === "bold" ? 700 : ts.fontWeight === "semibold" ? 600 : 500,
                  background: isBadge ? accent : ts.backing === "bar" && !isTitle ? "rgba(0,0,0,.45)" : undefined,
                  padding: ts.backing === "bar" && !isTitle && !isBadge ? "2px 6px" : undefined,
                }}
              >
                {text}
              </span>
            );
          })}
        </div>
        {!compact && (
          <span className="absolute left-3 top-3 rounded bg-black/50 px-2 py-0.5 text-[11px] text-white">{shot.sectionLabel}</span>
        )}
        {compact && !playing && (
          <span className="absolute bottom-2 left-2 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-white">Hover to preview</span>
        )}
      </div>
    </div>
  );
}

function Motif({ motif, accent, light, active }: { motif: TemplateDefinition["preview"]["motif"]; accent: string; light: string; active: boolean }) {
  const anim = active ? "motion-safe:animate-[sp-drift_3s_ease-in-out_infinite_alternate]" : "";
  switch (motif) {
    case "sweep":
      return (
        <svg className={cn("absolute inset-0 h-full w-full", anim)} viewBox="0 0 160 90" preserveAspectRatio="none">
          <path d="M0 62 Q40 48 80 58 T160 50 L160 90 L0 90 Z" fill={accent} opacity="0.35" />
          <path d="M0 72 Q50 60 100 70 T160 66 L160 90 L0 90 Z" fill={light} opacity="0.18" />
        </svg>
      );
    case "grid":
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 160 90" preserveAspectRatio="none">
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20 + 10} y2="90" stroke={light} strokeOpacity="0.12" />
          ))}
          <polygon points="45,30 120,24 132,66 52,72" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.2" strokeDasharray="4 3" className={active ? "motion-safe:animate-pulse" : ""} />
        </svg>
      );
    case "pin":
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 160 90">
          <circle cx="80" cy="44" r="5" fill={accent} className={active ? "motion-safe:animate-ping" : ""} opacity="0.6" />
          <circle cx="80" cy="44" r="3" fill={accent} />
          <line x1="80" y1="44" x2="80" y2="28" stroke={light} strokeWidth="1" />
        </svg>
      );
    case "pulse":
      return (
        <div className="absolute inset-x-[10%] bottom-[18%] flex h-1/3 items-end gap-[3%]">
          {[0.4, 0.8, 0.55, 1, 0.65, 0.9, 0.5].map((h, i) => (
            <span
              key={i}
              className={cn("w-full rounded-sm", active && "motion-safe:animate-pulse")}
              style={{ height: `${h * 100}%`, background: accent, opacity: 0.35, animationDelay: `${i * 90}ms` }}
            />
          ))}
        </div>
      );
    case "timeline":
      return (
        <div className="absolute inset-x-[8%] top-[14%] h-1.5 rounded-full bg-white/15">
          <div className="h-full rounded-full transition-all duration-1000" style={{ width: active ? "62%" : "30%", background: accent }} />
        </div>
      );
    case "badge":
      return <div className="absolute right-[8%] top-[12%] h-[18%] w-[26%] -rotate-6 rounded-md opacity-30" style={{ background: accent }} />;
    case "rise":
      return <div className={cn("absolute inset-x-0 bottom-0 h-1/2", anim)} style={{ background: `linear-gradient(to top, ${accent}55, transparent)` }} />;
    case "line":
    default:
      return <div className="absolute inset-x-[8%] top-1/2 h-px opacity-40" style={{ background: light }} />;
  }
}
