/// <reference lib="webworker" />
/**
 * Studio CV worker: decodes a source range at analysis resolution (WebCodecs via
 * mediabunny, never the whole file in memory) and runs stabilization analysis,
 * planar tracking or horizon detection off the main thread.
 */

import { ALL_FORMATS, BlobSource, CanvasSink, Input } from 'mediabunny'
import { grayFromRgba, type Gray } from './image'
import { CameraPathAnalyzer, type FrameMotion } from './stabilize'
import { trackSequence } from './track'
import { estimateHorizonTilt } from './horizon'
import type { Point } from './features'

export type CvRequest =
  | { id: number; type: 'stabilize'; file: Blob; start: number; end: number; maxWidth: number }
  | { id: number; type: 'track'; file: Blob; start: number; end: number; maxWidth: number; refTime: number; polygon: Point[] }
  | { id: number; type: 'horizon'; file: Blob; times: number[]; maxWidth: number }
  | { id: number; type: 'cancel' }

export type CvResponse =
  | { id: number; type: 'progress'; done: number; total: number }
  | { id: number; type: 'stabilize-result'; motions: FrameMotion[]; times: number[]; width: number; height: number }
  | { id: number; type: 'track-result'; times: number[]; frames: Array<{ polygon: Point[] | null; confidence: number }>; width: number; height: number }
  | { id: number; type: 'horizon-result'; degrees: number; confidence: number }
  | { id: number; type: 'error'; message: string }

const cancelled = new Set<number>()

async function openSink(file: Blob, maxWidth: number) {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS })
  const track = await input.getPrimaryVideoTrack()
  if (!track) throw new Error('No video track')
  if (!(await track.canDecode())) throw new Error('This browser cannot decode this video')
  const dw = track.displayWidth || 1920
  const dh = track.displayHeight || 1080
  const width = Math.min(maxWidth, dw) & ~1
  const height = Math.round((width * dh) / dw) & ~1
  const sink = new CanvasSink(track, { width, height, fit: 'fill', poolSize: 2 })
  return { input, sink, width, height, duration: await input.computeDuration() }
}

function toGray(canvas: OffscreenCanvas, width: number, height: number): Gray {
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  return grayFromRgba(ctx.getImageData(0, 0, width, height).data, width, height)
}

self.onmessage = async (event: MessageEvent<CvRequest>) => {
  const req = event.data
  if (req.type === 'cancel') {
    cancelled.add(req.id)
    return
  }
  const post = (msg: CvResponse) => (self as unknown as Worker).postMessage(msg)
  try {
    if (req.type === 'horizon') {
      const { input, sink, width, height } = await openSink(req.file, req.maxWidth)
      const readings: Array<{ degrees: number; confidence: number }> = []
      for await (const wrapped of sink.canvasesAtTimestamps(req.times)) {
        if (wrapped) readings.push(estimateHorizonTilt(toGray(wrapped.canvas as OffscreenCanvas, width, height)))
      }
      input.dispose?.()
      const good = readings.filter((r) => r.confidence > 0.3).sort((a, b) => a.degrees - b.degrees)
      const median = good.length ? good[Math.floor(good.length / 2)]! : { degrees: 0, confidence: 0 }
      post({ id: req.id, type: 'horizon-result', degrees: median.degrees, confidence: good.length ? median.confidence * (good.length / readings.length) : 0 })
      return
    }

    const { input, sink, width, height, duration } = await openSink(req.file, req.maxWidth)
    const end = Math.min(req.end, duration)
    const total = Math.max(1, Math.round((end - req.start) * 30))
    const times: number[] = []
    if (req.type === 'stabilize') {
      const analyzer = new CameraPathAnalyzer()
      for await (const wrapped of sink.canvases(req.start, end)) {
        if (cancelled.has(req.id)) throw new Error('cancelled')
        analyzer.push(toGray(wrapped.canvas as OffscreenCanvas, width, height))
        times.push(wrapped.timestamp)
        if (times.length % 10 === 0) post({ id: req.id, type: 'progress', done: times.length, total })
      }
      input.dispose?.()
      post({ id: req.id, type: 'stabilize-result', motions: analyzer.motions, times, width, height })
      return
    }

    // track: decode the range once (8-bit gray to bound memory), then track both ways.
    const frames: Gray[] = []
    for await (const wrapped of sink.canvases(req.start, end)) {
      if (cancelled.has(req.id)) throw new Error('cancelled')
      const g = toGray(wrapped.canvas as OffscreenCanvas, width, height)
      frames.push({ w: g.w, h: g.h, data: g.data })
      times.push(wrapped.timestamp)
      if (frames.length % 10 === 0) post({ id: req.id, type: 'progress', done: frames.length, total: total * 2 })
      if (frames.length > 1800) break // 60 s at 30 fps: keep memory bounded
    }
    input.dispose?.()
    let ref = 0
    for (let i = 0; i < times.length; i += 1) if (Math.abs(times[i]! - req.refTime) < Math.abs(times[ref]! - req.refTime)) ref = i
    const result = trackSequence(frames, ref, req.polygon, (done, n) => {
      if (cancelled.has(req.id)) throw new Error('cancelled')
      if (done % 10 === 0) post({ id: req.id, type: 'progress', done: n + done, total: n * 2 })
    })
    post({ id: req.id, type: 'track-result', times, frames: result, width, height })
  } catch (error) {
    post({ id: req.id, type: 'error', message: error instanceof Error ? error.message : 'Analysis failed' })
  } finally {
    cancelled.delete(req.id)
  }
}
