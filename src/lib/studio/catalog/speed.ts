/**
 * Speed ramp presets as curves: speed (playback multiplier) as a function of
 * normalized output time u ∈ [0, 1]. The engine samples a curve into short
 * constant-speed segments of the same source clip (continuous in source time, so
 * there are no jumps), which plays back identically in preview and export.
 */
import type { SpeedPresetId } from "./types";

export interface SpeedPreset {
  id: SpeedPresetId;
  name: string;
  description: string;
  /** Keyframes: [u, speed]; interpolated with smoothstep between points. */
  points: Array<[number, number]>;
}

export const SPEED_PRESETS: SpeedPreset[] = [
  { id: "slow-motion", name: "Slow motion", description: "Half speed throughout.", points: [[0, 0.5], [1, 0.5]] },
  { id: "smooth-speed-up", name: "Smooth speed-up", description: "Eases from normal to quick.", points: [[0, 1], [1, 2]] },
  { id: "slow-to-fast", name: "Slow to fast", description: "Starts slow and accelerates.", points: [[0, 0.5], [0.55, 1], [1, 2.5]] },
  { id: "fast-to-slow", name: "Fast to slow", description: "Rushes in, settles gently.", points: [[0, 2.5], [0.45, 1], [1, 0.5]] },
  { id: "fast-slow-fast", name: "Fast–slow–fast", description: "Speeds in, lingers, speeds out.", points: [[0, 2.4], [0.35, 0.6], [0.65, 0.6], [1, 2.4]] },
  { id: "cinematic-reveal", name: "Cinematic reveal", description: "Slow, deliberate reveal that eases off.", points: [[0, 0.6], [0.7, 0.8], [1, 1.2]] },
  { id: "orbit-ramp", name: "Orbit ramp", description: "Quick orbit that slows on the subject.", points: [[0, 2], [0.4, 0.7], [1, 1]] },
  { id: "flythrough-ramp", name: "Flythrough ramp", description: "Fast through corridors, slow at reveals.", points: [[0, 1.6], [0.45, 2.2], [0.6, 0.7], [1, 1.2]] },
  { id: "impact-ramp", name: "Impact ramp", description: "Punchy speed with a slow-motion hit.", points: [[0, 2.5], [0.45, 2.5], [0.55, 0.4], [1, 0.6]] },
];

export function getSpeedPreset(id: SpeedPresetId | null | undefined): SpeedPreset | null {
  if (!id || id === "none") return null;
  return SPEED_PRESETS.find((p) => p.id === id) ?? null;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

/** Speed at normalized output time u. */
export function speedAt(points: Array<[number, number]>, u: number): number {
  const first = points[0];
  const last = points[points.length - 1];
  if (!first || !last) return 1;
  if (u <= first[0]) return first[1];
  for (let i = 1; i < points.length; i += 1) {
    const next = points[i];
    const prev = points[i - 1];
    if (!next || !prev) continue;
    const [u1, s1] = next;
    const [u0, s0] = prev;
    if (u <= u1) {
      const t = u1 > u0 ? (u - u0) / (u1 - u0) : 1;
      return s0 + (s1 - s0) * smoothstep(t);
    }
  }
  return last[1];
}

export interface RampSegment {
  /** Output (timeline) duration in seconds. */
  outSeconds: number;
  /** Source duration consumed in seconds. */
  sourceSeconds: number;
  speed: number;
}

/**
 * Split an output duration into `count` constant-speed segments approximating the
 * curve. Speeds are clamped to the engine's supported range and rounded to 2
 * decimals so the source/timeline frame math stays exact.
 */
export function planRampSegments(
  points: Array<[number, number]>,
  outSeconds: number,
  options: { count?: number; minSpeed?: number; maxSpeed?: number } = {}
): RampSegment[] {
  const count = Math.max(1, Math.min(48, Math.round(options.count ?? Math.max(4, Math.min(16, outSeconds * 3)))));
  const minSpeed = options.minSpeed ?? 0.25;
  const maxSpeed = options.maxSpeed ?? 4;
  const segments: RampSegment[] = [];
  const each = outSeconds / count;
  for (let i = 0; i < count; i += 1) {
    // Average the curve across the segment (midpoint rule on 4 samples).
    let sum = 0;
    for (let k = 0; k < 4; k += 1) sum += speedAt(points, (i + (k + 0.5) / 4) / count);
    const speed = Math.round(Math.min(maxSpeed, Math.max(minSpeed, sum / 4)) * 100) / 100;
    segments.push({ outSeconds: each, sourceSeconds: each * speed, speed });
  }
  return segments;
}

/** Source seconds a ramp consumes for a given output duration. */
export function rampSourceSeconds(points: Array<[number, number]>, outSeconds: number, count?: number): number {
  return planRampSegments(points, outSeconds, { count }).reduce((acc, s) => acc + s.sourceSeconds, 0);
}
