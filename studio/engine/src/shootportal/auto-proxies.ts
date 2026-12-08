/**
 * Automatic smooth-playback copies (proxies).
 *
 * Drone footage is usually 4K, often H.265 and 10-bit: decoding several of those at
 * once (two at every transition) is what makes browser playback stall or flash black.
 * Studio therefore queues a lightweight 960×540 H.264 proxy in the background for every
 * video bigger than 720p as soon as it is in the project. Playback switches to each
 * proxy when it is ready; exports always use the full-quality originals.
 */

import type { MediaMetadata } from '@/types/storage'
import { useMediaLibraryStore } from '@/features/media-library/stores/media-library-store'
import { proxyService } from '@/features/media-library/services/proxy-service'
import { importMediaLibraryService } from '@/features/media-library/services/media-library-service-loader'
import { getSharedProxyKey } from '@/features/media-library/utils/proxy-key'

/** Videos above this many pixels get a proxy (720p and smaller play fine as they are). */
const PROXY_ABOVE_PIXELS = 1280 * 720

export function wantsAutoProxy(media: Pick<MediaMetadata, 'mimeType' | 'width' | 'height' | 'codec'>): boolean {
  if (!media.mimeType.startsWith('video/')) return false
  const pixels = (media.width || 0) * (media.height || 0)
  const heavyCodec = /hev|hvc|h265|hevc|prores|ap4|apch/i.test(media.codec ?? '')
  return pixels > PROXY_ABOVE_PIXELS || heavyCodec
}

export function startAutoProxies(): () => void {
  const requested = new Set<string>()
  const queue = (mediaById: Record<string, MediaMetadata | undefined>, status: Map<string, string>) => {
    for (const media of Object.values(mediaById)) {
      if (!media || requested.has(media.id) || !wantsAutoProxy(media)) continue
      if (!proxyService.canGenerateProxy(media.mimeType)) continue
      const current = status.get(media.id)
      if (current === 'ready' || current === 'generating' || current === 'error') continue
      const key = getSharedProxyKey(media)
      if (proxyService.hasProxy(media.id, key)) continue
      requested.add(media.id)
      proxyService.setProxyKey(media.id, key)
      proxyService.generateProxy(
        media.id,
        media.storageType === 'opfs' && media.opfsPath
          ? { kind: 'opfs', path: media.opfsPath, mimeType: media.mimeType }
          : async () => {
              const { mediaLibraryService } = await importMediaLibraryService()
              return mediaLibraryService.getMediaFile(media.id)
            },
        media.width,
        media.height,
        key,
        { priority: 'background' },
      )
    }
  }
  // Let the editor finish opening (and existing proxies register) before queueing work.
  const timer = window.setTimeout(() => {
    const s = useMediaLibraryStore.getState()
    queue(s.mediaById, s.proxyStatus as Map<string, string>)
  }, 2500)
  const unsubscribe = useMediaLibraryStore.subscribe((s, prev) => {
    if (s.mediaById === prev.mediaById) return
    window.setTimeout(() => {
      const now = useMediaLibraryStore.getState()
      queue(now.mediaById, now.proxyStatus as Map<string, string>)
    }, 1500)
  })
  return () => {
    window.clearTimeout(timer)
    unsubscribe()
  }
}
