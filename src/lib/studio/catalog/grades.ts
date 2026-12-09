/**
 * Grading presets. Each is a set of parameters for the engine's GPU color-wheels node
 * (`gpu-color-wheels`: temperature/tint/saturation/exposure/contrast/lift/gamma/gain/
 * shadows/highlights/colorBoost(vibrance)/wheels) plus optional vignette and sharpen.
 * Non-destructive: they become ordinary, editable effects on each clip.
 *
 * Values are deliberately restrained — real estate clients want accurate color first.
 */
import type { GradePresetId } from "./types";

export interface GradePreset {
  id: GradePresetId;
  name: string;
  description: string;
  wheels: Record<string, number>;
  vignette?: { amount: number; size: number; softness: number };
  sharpen?: { amount: number; radius: number };
  swatch: [string, string];
}

export const GRADE_PRESETS: GradePreset[] = [
  {
    id: "natural-real-estate",
    name: "Natural Real Estate",
    description: "True-to-life color, a touch of contrast and clean whites.",
    wheels: { contrast: 1.06, saturation: 4, colorBoost: 8, highlights: -10, shadows: 6 },
    sharpen: { amount: 0.25, radius: 1 },
    swatch: ["#e7e5e4", "#60a5fa"],
  },
  {
    id: "luxury-neutral",
    name: "Luxury Neutral",
    description: "Soft, slightly desaturated, creamy highlights.",
    wheels: { contrast: 1.04, saturation: -8, temperature: 4, highlights: -18, shadows: 8, highlightsHue: 45, highlightsAmount: 0.06 },
    vignette: { amount: 0.18, size: 0.7, softness: 0.7 },
    swatch: ["#e8dcc4", "#78716c"],
  },
  {
    id: "warm-cinematic",
    name: "Warm Cinematic",
    description: "Warm mids, cool shadows, gentle filmic contrast.",
    wheels: { contrast: 1.1, temperature: 10, saturation: 2, shadowsHue: 205, shadowsAmount: 0.08, highlightsHue: 38, highlightsAmount: 0.08, highlights: -12 },
    vignette: { amount: 0.22, size: 0.65, softness: 0.7 },
    swatch: ["#f59e0b", "#1e3a8a"],
  },
  {
    id: "clean-architectural",
    name: "Clean Architectural",
    description: "Neutral whites, crisp lines, steady contrast.",
    wheels: { contrast: 1.08, temperature: -3, saturation: -4, highlights: -6, shadows: 4 },
    sharpen: { amount: 0.4, radius: 1 },
    swatch: ["#f1f5f9", "#475569"],
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    description: "Sun-kissed warmth for exteriors and twilight.",
    wheels: { temperature: 18, tint: 4, saturation: 8, colorBoost: 10, highlights: -14, highlightsHue: 40, highlightsAmount: 0.12 },
    swatch: ["#fbbf24", "#9a3412"],
  },
  {
    id: "coastal",
    name: "Coastal",
    description: "Clean blues and teals, bright and airy.",
    wheels: { temperature: -6, saturation: 6, colorBoost: 14, exposure: 0.05, highlights: -10, midtonesHue: 190, midtonesAmount: 0.05 },
    swatch: ["#22d3ee", "#f0f9ff"],
  },
  {
    id: "vibrant-aerial",
    name: "Vibrant Aerial",
    description: "Richer skies and greens without neon.",
    wheels: { contrast: 1.08, saturation: 6, colorBoost: 22, highlights: -16, shadows: 4 },
    sharpen: { amount: 0.3, radius: 1 },
    swatch: ["#22c55e", "#0ea5e9"],
  },
  {
    id: "soft-interior",
    name: "Soft Interior",
    description: "Lifted shadows and warm, gentle light for rooms.",
    wheels: { contrast: 0.96, temperature: 5, saturation: -2, shadows: 14, highlights: -14, exposure: 0.06 },
    swatch: ["#fde68a", "#e7e5e4"],
  },
  {
    id: "moody-commercial",
    name: "Moody Commercial",
    description: "Deeper blacks and cooler tones for commercial spaces.",
    wheels: { contrast: 1.14, temperature: -8, saturation: -10, lift: -0.02, highlights: -8, shadowsHue: 210, shadowsAmount: 0.1 },
    vignette: { amount: 0.28, size: 0.6, softness: 0.65 },
    swatch: ["#1e293b", "#94a3b8"],
  },
  {
    id: "high-contrast",
    name: "High Contrast",
    description: "Punchy contrast for FPV and social.",
    wheels: { contrast: 1.22, saturation: 6, colorBoost: 12, highlights: -6 },
    sharpen: { amount: 0.35, radius: 1 },
    swatch: ["#0a0a0a", "#fafafa"],
  },
];

export function getGradePreset(id: GradePresetId | null | undefined): GradePreset | null {
  if (!id || id === "none") return null;
  return GRADE_PRESETS.find((g) => g.id === id) ?? null;
}
