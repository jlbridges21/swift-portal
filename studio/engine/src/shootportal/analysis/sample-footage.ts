/**
 * Decode a handful of tiny frames per clip (WebCodecs via mediabunny, hardware
 * decode where available) and compute metrics. Never loads whole files into JS
 * memory: mediabunny reads the container by range from the Blob/File.
 */

import { ALL_FORMATS, BlobSource, CanvasSink, Input } from 'mediabunny'
import type { MediaMetadata } from '@/types/storage'
import { computeFrameMetrics, estimateShift, toLuma } from './metrics'
import { analyzeClip, type ClipAnalysis, type ClipInfo, type ClipSample } from './clip-analysis'

const W = 160
const H = 90

function samplingTimes(duration: number): number[] {
  // ~2 samples/s for short clips, capped at 90 samples for long ones.
  const count = Math.max(6, Math.min(90, Math.round(duration * 2)))
  const step = duration / count
  return Array.from({ length: count }, (_, i) => Math.min(duration - 0.05, (i + 0.5) * step))
}

function pixelsOf(canvas: OffscreenCanvas | HTMLCanvasElement): Uint8ClampedArray {
  const ctx = canvas.getContext('2d', { willReadFrequently: true }) as
    | OffscreenCanvasRenderingContext2D
    | CanvasRenderingContext2D
    | null
  if (!ctx) throw new Error('2D canvas unavailable')
  return ctx.getImageData(0, 0, W, H).data
}

/** Camera family from free-form metadata text (make, model, encoder, handler names). */
export function cameraFromText(text: string): ClipInfo['camera'] {
  if (/\bDJI\b|DJI[ _-]|Mavic|Phantom|Inspire|Autel|EVO II|Skydio|Avata/i.test(text)) return 'drone'
  if (/\bApple\b|iPhone|iPad|samsung|Galaxy|Google|Pixel|OnePlus|Xiaomi|motorola|HUAWEI/i.test(text)) return 'phone'
  if (/Canon|NIKON|SONY|FUJIFILM|Panasonic|OLYMPUS|OM Digital|Blackmagic|Leica/i.test(text)) return 'camera'
  return null
}

/** Reads printable text from the first bytes of a still (EXIF Make/Model live there). */
async function imageCamera(file: Blob): Promise<ClipInfo['camera']> {
  try {
    const bytes = new Uint8Array(await file.slice(0, 128 * 1024).arrayBuffer())
    let text = ''
    for (let i = 0; i < bytes.length; i += 1) {
      const c = bytes[i]!
      text += c >= 32 && c < 127 ? String.fromCharCode(c) : ' '
    }
    return cameraFromText(text)
  } catch {
    return null
  }
}

/** Container metadata (QuickTime/MP4 udta & meta, Matroska tags) flattened to text. */
async function videoCamera(input: Input): Promise<ClipInfo['camera']> {
  try {
    const tags = (await input.getMetadataTags()) as { raw?: Record<string, unknown> } & Record<string, unknown>
    const parts: string[] = []
    const visit = (v: unknown, depth: number) => {
      if (depth > 3 || parts.length > 200) return
      if (typeof v === 'string') parts.push(v.slice(0, 200))
      else if (v && typeof v === 'object' && !(v instanceof Uint8Array)) {
        for (const [k, x] of Object.entries(v)) {
          parts.push(k)
          visit(x, depth + 1)
        }
      }
    }
    visit(tags, 0)
    return cameraFromText(parts.join(' '))
  } catch {
    return null
  }
}

async function analyzeImage(file: Blob, info: ClipInfo): Promise<ClipAnalysis> {
  info.camera = await imageCamera(file)
  const bitmap = await createImageBitmap(file, { resizeWidth: W, resizeHeight: H, resizeQuality: 'medium' })
  const canvas = new OffscreenCanvas(W, H)
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(bitmap, 0, 0, W, H)
  bitmap.close()
  const metrics = computeFrameMetrics(ctx.getImageData(0, 0, W, H).data, W, H)
  return analyzeClip({ ...info, isImage: true, duration: 4 }, [{ t: 0, metrics }])
}

export async function analyzeMediaFile(
  file: Blob,
  media: Pick<MediaMetadata, 'id' | 'fileName' | 'duration' | 'fps' | 'width' | 'height' | 'mimeType'>,
  signal?: AbortSignal,
): Promise<ClipAnalysis> {
  const info: ClipInfo = {
    id: media.id,
    fileName: media.fileName,
    duration: media.duration || 0,
    fps: media.fps || 30,
    width: media.width || 0,
    height: media.height || 0,
  }
  if (media.mimeType.startsWith('image/')) return analyzeImage(file, info)

  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS })
  let sink: CanvasSink | null = null
  try {
    const track = await input.getPrimaryVideoTrack()
    if (!track) throw new Error('No video track')
    info.camera = await videoCamera(input)
    if (!(await track.canDecode())) throw new Error('This browser cannot decode this video')
    const duration = info.duration || (await input.computeDuration())
    info.duration = duration
    sink = new CanvasSink(track, { width: W, height: H, fit: 'fill', poolSize: 2 })
    const samples: ClipSample[] = []
    let prevLuma: Float32Array | null = null
    for await (const wrapped of sink.canvasesAtTimestamps(samplingTimes(duration))) {
      if (signal?.aborted) throw new DOMException('Analysis cancelled', 'AbortError')
      if (!wrapped) continue
      const data = pixelsOf(wrapped.canvas as OffscreenCanvas)
      const metrics = computeFrameMetrics(data, W, H)
      const luma = toLuma(data, W, H)
      const sample: ClipSample = { t: wrapped.timestamp, metrics }
      if (prevLuma) {
        const shift = estimateShift(prevLuma, luma, W, H, 6)
        sample.dx = shift.dx
        sample.dy = shift.dy
        sample.diff = shift.diff
      }
      prevLuma = luma
      samples.push(sample)
    }
    if (samples.length === 0) throw new Error('No frames could be decoded')
    return analyzeClip(info, samples)
  } finally {
    ;(sink as unknown as { dispose?: () => void } | null)?.dispose?.()
    input.dispose?.()
  }
}
