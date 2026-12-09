/**
 * Lazy hls.js loader (browser only). Resolves to null when hls.js is unavailable (not installed,
 * chunk failed to load) or the browser has no MediaSource support; callers then use native HLS or
 * the original file.
 */

export type HlsInstance = {
  loadSource(url: string): void;
  attachMedia(el: HTMLMediaElement): void;
  startLoad(startPosition?: number): void;
  destroy(): void;
  on(event: string, cb: (event: string, data: { fatal?: boolean; type?: string; details?: string }) => void): void;
};

export type HlsConfig = {
  autoStartLoad?: boolean;
  startPosition?: number;
  capLevelToPlayerSize?: boolean;
  maxBufferLength?: number;
  enableWorker?: boolean;
};

export type HlsConstructor = {
  new (config?: HlsConfig): HlsInstance;
  isSupported(): boolean;
  Events: { MANIFEST_PARSED: string; ERROR: string };
};

let pending: Promise<HlsConstructor | null> | null = null;

export function loadHls(): Promise<HlsConstructor | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!pending) {
    pending = import("hls.js")
      .then((mod: unknown) => {
        const m = mod as { default?: unknown } | null;
        const Hls = (m && "default" in m ? m.default : m) as HlsConstructor | null;
        if (!Hls || typeof Hls.isSupported !== "function" || !Hls.isSupported()) return null;
        return Hls;
      })
      .catch(() => null);
  }
  return pending;
}

/** Safari (macOS/iOS) plays HLS itself; elsewhere prefer hls.js for adaptive bitrate control. */
export function prefersNativeHls(video: HTMLVideoElement): boolean {
  const native = video.canPlayType("application/vnd.apple.mpegurl") !== "";
  if (!native) return false;
  const vendor = typeof navigator !== "undefined" ? navigator.vendor ?? "" : "";
  return /apple/i.test(vendor);
}

export function canPlayNativeHls(video: HTMLVideoElement): boolean {
  return video.canPlayType("application/vnd.apple.mpegurl") !== "";
}
