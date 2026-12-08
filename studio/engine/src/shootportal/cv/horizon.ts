/**
 * Horizon tilt estimation: Hough-style voting over strong, long, near-horizontal edges
 * (±12°). Returns the tilt in degrees (clockwise positive, image coords) and a
 * confidence; callers fall back to manual leveling when confidence is low.
 */

import { gradients, type Gray } from './image'

export function estimateHorizonTilt(img: Gray): { degrees: number; confidence: number } {
  const { w, h } = img
  const { gx, gy } = gradients(img)
  const maxDeg = 12
  const step = 0.1
  const bins = Math.round((2 * maxDeg) / step) + 1
  const rhoBins = Math.ceil(Math.hypot(w, h)) * 2
  // votes[angleBin][rho] — angles are of the LINE (edge direction), around 0°.
  const votes: Float32Array[] = Array.from({ length: bins }, () => new Float32Array(rhoBins))
  let magMax = 0
  for (let i = 0; i < w * h; i += 1) magMax = Math.max(magMax, Math.hypot(gx[i]!, gy[i]!))
  const thr = magMax * 0.25
  for (let y = 2; y < h - 2; y += 2) {
    for (let x = 2; x < w - 2; x += 2) {
      const i = y * w + x
      const ax = gx[i]!
      const ay = gy[i]!
      const mag = Math.hypot(ax, ay)
      if (mag < thr) continue
      // Gradient is perpendicular to the edge; a horizontal edge has a vertical gradient.
      let a = (Math.atan2(-ax, ay) * 180) / Math.PI
      while (a > 90) a -= 180
      while (a <= -90) a += 180
      if (Math.abs(a) > maxDeg + 1) continue
      for (let b = 0; b < bins; b += 1) {
        const theta = ((-maxDeg + b * step) * Math.PI) / 180
        if (Math.abs(-maxDeg + b * step - a) > 3) continue
        // Normal form: rho = -x·sinθ + y·cosθ
        const rho = Math.round(-x * Math.sin(theta) + y * Math.cos(theta)) + rhoBins / 2
        if (rho >= 0 && rho < rhoBins) votes[b]![rho]! += mag
      }
    }
  }
  let best = { b: Math.floor(bins / 2), r: 0, v: 0 }
  for (let b = 0; b < bins; b += 1) {
    const row = votes[b]!
    for (let r = 0; r < rhoBins; r += 1) if (row[r]! > best.v) best = { b, r, v: row[r]! }
  }
  const degrees = -maxDeg + best.b * step
  // Confidence: how much of the frame width the winning line actually spans
  // (a real horizon crosses the frame; texture produces short, scattered edges).
  const theta = (degrees * Math.PI) / 180
  const rho = best.r - rhoBins / 2
  const covered = new Uint8Array(Math.ceil(w / 4))
  for (let y = 2; y < h - 2; y += 1) {
    for (let x = 2; x < w - 2; x += 2) {
      const i = y * w + x
      if (Math.hypot(gx[i]!, gy[i]!) < thr) continue
      if (Math.abs(-x * Math.sin(theta) + y * Math.cos(theta) - rho) <= 1.5) covered[Math.floor(x / 4)] = 1
    }
  }
  const coverage = covered.reduce((s, v) => s + v, 0) / covered.length
  const confidence = best.v > 0 ? Math.max(0, Math.min(1, (coverage - 0.25) / 0.6)) : 0
  return { degrees, confidence }
}

/** Zoom needed so a frame rotated by `degrees` still fills the canvas. */
export function zoomForRotation(degrees: number, w: number, h: number): number {
  const t = Math.abs((degrees * Math.PI) / 180)
  return Math.max((w * Math.cos(t) + h * Math.sin(t)) / w, (w * Math.sin(t) + h * Math.cos(t)) / h)
}
