/**
 * Browser / hardware capability detection for Studio. Everything here is a
 * real probe (WebCodecs isConfigSupported, WebGPU adapter request), never a
 * user-agent guess, so the messaging matches what the machine can actually do.
 */

export interface CodecSupport {
  h264Decode4k: boolean
  hevcDecode8bit: boolean
  hevcDecode10bit: boolean
  h264Encode1080: boolean
  h264Encode4k: boolean
  hevcEncode4k: boolean
}

export interface StudioCapabilities {
  webCodecs: boolean
  webGpu: boolean
  opfs: boolean
  fileSystemAccess: boolean
  codecs: CodecSupport
  cores: number
  memoryGb: number | null
  coarsePointer: boolean
  smallScreen: boolean
  /** Full timeline editing is available. */
  canEdit: boolean
  /** Human readable reasons editing is limited or unavailable. */
  blockers: string[]
  warnings: string[]
  recommendedPerformance: 'best-performance' | 'balanced' | 'best-quality'
}

async function decodeSupported(codec: string, width: number, height: number): Promise<boolean> {
  try {
    if (typeof VideoDecoder === 'undefined') return false
    const result = await VideoDecoder.isConfigSupported({ codec, codedWidth: width, codedHeight: height })
    return !!result.supported
  } catch {
    return false
  }
}

async function encodeSupported(codec: string, width: number, height: number): Promise<boolean> {
  try {
    if (typeof VideoEncoder === 'undefined') return false
    const result = await VideoEncoder.isConfigSupported({
      codec,
      width,
      height,
      bitrate: width >= 3840 ? 45_000_000 : 12_000_000,
      framerate: 30,
    })
    return !!result.supported
  } catch {
    return false
  }
}

let cached: Promise<StudioCapabilities> | null = null

export function detectStudioCapabilities(): Promise<StudioCapabilities> {
  if (!cached) cached = probe()
  return cached
}

async function probe(): Promise<StudioCapabilities> {
  const webCodecs = typeof VideoDecoder !== 'undefined' && typeof VideoEncoder !== 'undefined'
  const opfs = !!navigator.storage?.getDirectory
  const fileSystemAccess = typeof (window as { showOpenFilePicker?: unknown }).showOpenFilePicker === 'function'
  let webGpu = false
  try {
    const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu
    webGpu = !!(gpu && (await gpu.requestAdapter()))
  } catch {
    webGpu = false
  }
  const [h264Decode4k, hevcDecode8bit, hevcDecode10bit, h264Encode1080, h264Encode4k, hevcEncode4k] =
    await Promise.all([
      decodeSupported('avc1.640033', 3840, 2160),
      decodeSupported('hvc1.1.6.L153.B0', 3840, 2160),
      decodeSupported('hvc1.2.4.L153.B0', 3840, 2160),
      encodeSupported('avc1.640028', 1920, 1080),
      encodeSupported('avc1.640033', 3840, 2160),
      encodeSupported('hvc1.1.6.L153.B0', 3840, 2160),
    ])
  const cores = navigator.hardwareConcurrency || 4
  const memoryGb = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? null
  const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false
  const smallScreen = Math.min(window.screen.width, window.screen.height) < 700

  const blockers: string[] = []
  const warnings: string[] = []
  if (!webCodecs) blockers.push('This browser cannot decode and encode video in the page (WebCodecs).')
  if (!opfs) blockers.push('This browser does not provide private file storage for projects (OPFS).')
  if (coarsePointer && smallScreen) {
    blockers.push('Timeline editing needs a computer with a mouse or trackpad and a larger screen.')
  }
  if (webCodecs && !h264Encode1080) blockers.push('This browser cannot encode H.264 video, so videos could not be exported.')
  if (!webGpu) warnings.push('GPU acceleration (WebGPU) is unavailable, so effects and previews will be slower.')
  if (!fileSystemAccess) {
    warnings.push('This browser cannot keep links to files on your drives, so local footage must be re-selected after a reload. Chrome or Edge recommended.')
  }
  if (webCodecs && !hevcDecode8bit) {
    warnings.push('H.265/HEVC footage cannot be decoded in this browser. Use Chrome or Edge on a computer with HEVC support, convert the files to H.264 first, or record in H.264.')
  } else if (webCodecs && !hevcDecode10bit) {
    warnings.push('10-bit H.265 footage (D-Log M, HLG) cannot be decoded on this computer. Use a computer with 10-bit HEVC support or convert the files to H.264 first.')
  }
  if (webCodecs && !h264Encode4k) warnings.push('4K H.264 export is not supported on this machine; exports are limited to 1440p.')

  const canEdit = blockers.length === 0
  let recommendedPerformance: StudioCapabilities['recommendedPerformance'] = 'balanced'
  if ((memoryGb !== null && memoryGb <= 4) || cores <= 4 || !webGpu) recommendedPerformance = 'best-performance'
  else if ((memoryGb === null || memoryGb >= 8) && cores >= 10 && h264Encode4k) recommendedPerformance = 'best-quality'

  return {
    webCodecs,
    webGpu,
    opfs,
    fileSystemAccess,
    codecs: { h264Decode4k, hevcDecode8bit, hevcDecode10bit, h264Encode1080, h264Encode4k, hevcEncode4k },
    cores,
    memoryGb,
    coarsePointer,
    smallScreen,
    canEdit,
    blockers,
    warnings,
    recommendedPerformance,
  }
}
