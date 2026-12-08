/**
 * Performance presets: map "Best performance / Balanced / Best quality" (or
 * Automatic, from the capability check) onto the editor's playback settings.
 *
 * Applied only when the preset changes, so a proxy or preview-quality toggle
 * made in the editor sticks until the user picks another preset.
 */

import type { StudioCapabilities } from './capabilities'

export type PerformancePreset = 'best-performance' | 'balanced' | 'best-quality'
export type PerformancePreference = PerformancePreset | 'auto'

// v2: proxies are now on in every preset (re-apply once for people who had Best quality).
const APPLIED_KEY = 'sp-studio:performance-applied-v2'

export interface PlaybackSettings {
  useProxy: boolean
  previewQuality: 1 | 0.5 | 0.33 | 0.25
  maxUndoHistory: number
}

export function resolvePreset(preference: unknown, capabilities: Pick<StudioCapabilities, 'recommendedPerformance'>): PerformancePreset {
  if (preference === 'best-performance' || preference === 'balanced' || preference === 'best-quality') return preference
  return capabilities.recommendedPerformance
}

/** Pure mapping, so it can be tested. Large canvases get a lighter preview on Balanced. */
export function playbackSettingsFor(preset: PerformancePreset, canvas: { width: number; height: number }): PlaybackSettings {
  const pixels = canvas.width * canvas.height
  if (preset === 'best-performance') return { useProxy: true, previewQuality: 0.5, maxUndoHistory: 30 }
  // Proxies stay on even here: 4K/H.265 drone originals stall at transitions in the
  // browser. Preview quality is full; exports always use the originals.
  if (preset === 'best-quality') return { useProxy: true, previewQuality: 1, maxUndoHistory: 100 }
  return { useProxy: true, previewQuality: pixels > 1920 * 1080 ? 0.5 : 1, maxUndoHistory: 50 }
}

export async function applyPerformancePreference(
  preference: unknown,
  capabilities: Pick<StudioCapabilities, 'recommendedPerformance'>,
  canvas: { width: number; height: number },
): Promise<PerformancePreset> {
  const preset = resolvePreset(preference, capabilities)
  const marker = `${preset}:${canvas.width}x${canvas.height}`
  let previous: string | null = null
  try {
    previous = localStorage.getItem(APPLIED_KEY)
  } catch {
    /* storage blocked: apply every time */
  }
  if (previous === marker) return preset
  const settings = playbackSettingsFor(preset, canvas)
  const [{ usePlaybackStore }, { useSettingsStore }] = await Promise.all([
    import('@/shared/state/playback'),
    import('@/features/settings/stores/settings-store'),
  ])
  const playback = usePlaybackStore.getState()
  if (playback.useProxy !== settings.useProxy) playback.toggleUseProxy()
  playback.setPreviewQuality(settings.previewQuality)
  useSettingsStore.getState().setSetting('maxUndoHistory', settings.maxUndoHistory)
  try {
    localStorage.setItem(APPLIED_KEY, marker)
  } catch {
    /* ignore */
  }
  return preset
}
