/**
 * Business templates saved from a Studio project ("Save as template").
 *
 * A saved template keeps STRUCTURE only: shot slots (role, length, speed, transition,
 * grade/effects, camera motion), graphics with placeholder tokens, and a built-in
 * music track id. It never stores media ids, file names, thumbnails, or a previous
 * client's text — text layers are saved as placeholders (e.g. {{address}}) or generic
 * labels unless the user explicitly keeps the wording.
 */
import type { Aspect, CameraMotion, FootageRole } from "./types";

export const TEMPLATE_TOKENS = [
  "address",
  "city",
  "price",
  "beds",
  "baths",
  "sqft",
  "acreage",
  "agentName",
  "agentPhone",
  "agentEmail",
  "brokerage",
  "businessName",
  "website",
  "cta",
  "title",
] as const;
export type TemplateToken = (typeof TEMPLATE_TOKENS)[number];

export interface CustomTemplateShot {
  role: FootageRole | null;
  seconds: number;
  speed: number;
  transitionIn: { presentation: string; seconds: number } | null;
  effects: Array<{ gpuEffectType: string; params: Record<string, number | string | boolean> }>;
  motion: CameraMotion;
}

export interface CustomTemplateGraphic {
  kind: "text" | "shape";
  startSeconds: number;
  seconds: number;
  /** Text with {{token}} placeholders (text graphics only). */
  text?: string;
  /** Style-only subset of the engine item (font, size, color, transform, shape fields). */
  style: Record<string, string | number | boolean | null>;
  /** Studio overlay kind it came from (e.g. "agent-card"), so branding stays identifiable. */
  overlay?: string;
}

export interface CustomTemplateDefinition {
  version: 1;
  aspect: Aspect;
  fps: number;
  shots: CustomTemplateShot[];
  graphics: CustomTemplateGraphic[];
  musicTrackId: string | null;
  musicVolumeDb: number;
}

const ROLES: FootageRole[] = ["aerial", "aerial-detail", "exterior", "interior", "detail", "fpv", "community", "construction", "people", "other"];
const MOTIONS: CameraMotion[] = ["none", "push-in", "pull-out", "drift-left", "drift-right"];
const ASPECTS: Aspect[] = ["16:9", "9:16", "1:1", "4:5"];
const STYLE_KEYS = new Set([
  "fontFamily", "fontSize", "fontWeight", "fontStyle", "color", "textAlign", "verticalAlign", "lineHeight", "letterSpacing",
  "textShadow", "backgroundColor", "backgroundRadius", "textPadding", "strokeColor", "strokeWidth", "fillColor", "fillEnabled",
  "shapeType", "cornerRadius", "x", "y", "width", "height", "rotation", "opacity", "textTransform", "trackOrder",
]);

const num = (v: unknown, min: number, max: number, fallback: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;

function cleanText(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  return value.replace(/[\u0000-\u001f\u007f<>]/g, " ").slice(0, 240);
}

function cleanParams(value: unknown): Record<string, number | string | boolean> {
  const out: Record<string, number | string | boolean> = {};
  if (!value || typeof value !== "object") return out;
  for (const [k, v] of Object.entries(value as Record<string, unknown>).slice(0, 60)) {
    if (!/^[a-zA-Z][a-zA-Z0-9_]{0,40}$/.test(k)) continue;
    if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
    else if (typeof v === "boolean") out[k] = v;
    // LUT payloads are base64 (≤ ~200 KB); other strings stay short.
    else if (typeof v === "string" && v.length <= (k === "lutData" ? 240_000 : 200)) out[k] = v;
  }
  return out;
}

/** Strict re-validation of a definition coming from the browser. Returns null if unusable. */
export function sanitizeCustomTemplateDefinition(raw: unknown): CustomTemplateDefinition | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const shotsIn = Array.isArray(r.shots) ? r.shots.slice(0, 120) : [];
  const shots: CustomTemplateShot[] = [];
  for (const s of shotsIn) {
    if (!s || typeof s !== "object") continue;
    const shot = s as Record<string, unknown>;
    const ti = shot.transitionIn as Record<string, unknown> | null | undefined;
    shots.push({
      role: ROLES.includes(shot.role as FootageRole) ? (shot.role as FootageRole) : null,
      seconds: num(shot.seconds, 0.2, 120, 3),
      speed: num(shot.speed, 0.1, 10, 1),
      transitionIn:
        ti && typeof ti.presentation === "string" && /^[a-zA-Z-]{1,40}$/.test(ti.presentation)
          ? { presentation: ti.presentation, seconds: num(ti.seconds, 0.05, 5, 0.5) }
          : null,
      effects: (Array.isArray(shot.effects) ? shot.effects.slice(0, 12) : [])
        .filter((e): e is Record<string, unknown> => !!e && typeof e === "object" && typeof (e as { gpuEffectType?: unknown }).gpuEffectType === "string")
        .filter((e) => /^gpu-[a-z0-9-]{1,40}$/.test(String(e.gpuEffectType)))
        .map((e) => ({ gpuEffectType: String(e.gpuEffectType), params: cleanParams(e.params) })),
      motion: MOTIONS.includes(shot.motion as CameraMotion) ? (shot.motion as CameraMotion) : "none",
    });
  }
  if (shots.length === 0) return null;
  const graphics: CustomTemplateGraphic[] = [];
  for (const g of Array.isArray(r.graphics) ? r.graphics.slice(0, 80) : []) {
    if (!g || typeof g !== "object") continue;
    const graphic = g as Record<string, unknown>;
    if (graphic.kind !== "text" && graphic.kind !== "shape") continue;
    const style: CustomTemplateGraphic["style"] = {};
    for (const [k, v] of Object.entries((graphic.style as Record<string, unknown>) ?? {})) {
      if (!STYLE_KEYS.has(k)) continue;
      if (typeof v === "number" && Number.isFinite(v)) style[k] = v;
      else if (typeof v === "boolean" || v === null) style[k] = v;
      else if (typeof v === "string" && v.length <= 120) style[k] = v;
    }
    graphics.push({
      kind: graphic.kind,
      startSeconds: num(graphic.startSeconds, 0, 3600, 0),
      seconds: num(graphic.seconds, 0.1, 3600, 3),
      text: graphic.kind === "text" ? cleanText(graphic.text) : undefined,
      style,
      ...(typeof graphic.overlay === "string" && /^[a-z][a-z-]{0,39}$/.test(graphic.overlay) ? { overlay: graphic.overlay } : {}),
    });
  }
  const musicTrackId = typeof r.musicTrackId === "string" && /^[a-z0-9-]{1,80}$/.test(r.musicTrackId) ? r.musicTrackId : null;
  return {
    version: 1,
    aspect: ASPECTS.includes(r.aspect as Aspect) ? (r.aspect as Aspect) : "16:9",
    fps: num(r.fps, 12, 120, 30),
    shots,
    graphics,
    musicTrackId,
    musicVolumeDb: num(r.musicVolumeDb, -60, 6, -8),
  };
}

/** Parse a project's template reference: built-in id, or "custom:<uuid>" for a saved business template. */
export function parseTemplateRef(value: string | null | undefined): { kind: "built-in"; id: string } | { kind: "custom"; id: string } | null {
  if (!value) return null;
  const m = /^custom:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(value);
  if (m) return { kind: "custom", id: m[1]!.toLowerCase() };
  return { kind: "built-in", id: value };
}

/** Replace {{tokens}} with brand/property values; unknown or empty tokens collapse cleanly. */
export function fillTokens(text: string, values: Partial<Record<TemplateToken, string | null | undefined>>): string {
  return text
    .replace(/\{\{\s*([a-zA-Z]+)\s*\}\}/g, (_m, key: string) => {
      const v = values[key as TemplateToken];
      return typeof v === "string" ? v : "";
    })
    .replace(/\s*·\s*(·\s*)+/g, " · ")
    .replace(/^\s*·\s*|\s*·\s*$/g, "")
    .trim();
}
