"use client";

/**
 * <SmartVideo>: plays a video's 1080p adaptive stream (HLS) when one is ready, with a
 * "Watch in 4K" switch to the untouched original. Without a stream it renders a plain <video>
 * exactly like before.
 *
 *   - hls.js where MediaSource exists (loaded lazily, only when the player is near the viewport),
 *     native HLS on Safari, then the 1080p MP4 rendition, then the original file.
 *   - Any streaming failure falls back to the original at the same position.
 *   - The switch shows only when the original is taller than 1080p, labelled from its size.
 *
 * useSmartVideoSource() + <QualityToggle> are exported for players that own their <video>
 * (video review).
 */
import { useCallback, useEffect, useRef, useState, type RefObject, type SyntheticEvent } from "react";
import { cn } from "@/lib/utils";
import { canPlayNativeHls, loadHls, prefersNativeHls, type HlsInstance } from "@/lib/video-stream/hls-loader";
import { FULL_QUALITY_HINT, fullQualityLabel, type StreamSources } from "@/lib/video-stream/playable";

export type VideoQuality = "stream" | "original";

type Resume = { time: number; playing: boolean };

export function useSmartVideoSource(
  videoRef: RefObject<HTMLVideoElement | null>,
  opts: {
    stream: StreamSources | null | undefined;
    originalSrc: string | null | undefined;
    defaultQuality?: VideoQuality;
    /** Wait until the player is near the viewport before loading hls.js / the manifest. */
    lazy?: boolean;
    /** Muted background loop: cap renditions to the element size. */
    background?: boolean;
  }
) {
  const { stream, originalSrc, lazy = false, background = false } = opts;
  const [quality, setQuality] = useState<VideoQuality>(opts.defaultQuality ?? "stream");
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const resumeRef = useRef<Resume | null>(null);
  const hlsUrl = stream?.hls ?? null;
  const mp4Url = stream?.mp4 ?? null;
  const streamFailed = Boolean(hlsUrl) && failedUrl === hlsUrl;
  const active: VideoQuality = !hlsUrl || streamFailed ? "original" : quality;

  useEffect(() => {
    const video = videoRef.current;
    // No stream: the caller renders src itself (today's behavior).
    if (!video || !hlsUrl) return;
    let cancelled = false;
    let hls: HlsInstance | null = null;
    let io: IntersectionObserver | null = null;
    const cleanups: Array<() => void> = [];
    const resume = resumeRef.current;
    resumeRef.current = null;

    const listen = (type: string, fn: () => void, once = false) => {
      video.addEventListener(type, fn, { once });
      cleanups.push(() => video.removeEventListener(type, fn));
    };
    const restore = () => {
      if (!resume) return;
      if (resume.time > 0) {
        try {
          video.currentTime = resume.time;
        } catch {
          /* not seekable yet */
        }
      }
      if (resume.playing) void video.play().catch(() => {});
    };
    const setFile = (url: string, onFail?: () => void) => {
      // A switch mid-video must load metadata to seek back, even on preload="none" players.
      if (resume && video.preload === "none") video.preload = "metadata";
      video.src = url;
      listen("loadedmetadata", restore, true);
      if (onFail) listen("error", onFail, true);
      if (resume?.playing) void video.play().catch(() => {});
    };
    const fail = () => {
      if (cancelled) return;
      resumeRef.current = { time: video.currentTime || resume?.time || 0, playing: !video.paused || Boolean(resume?.playing) };
      setFailedUrl(hlsUrl);
    };

    if (active === "original") {
      if (originalSrc) setFile(originalSrc);
    } else {
      const start = async () => {
        if (prefersNativeHls(video)) {
          setFile(hlsUrl, fail);
          return;
        }
        const Hls = await loadHls();
        if (cancelled) return;
        if (!Hls) {
          if (canPlayNativeHls(video)) setFile(hlsUrl, fail);
          else if (mp4Url) setFile(mp4Url, fail);
          else fail();
          return;
        }
        const instance = new Hls({
          autoStartLoad: !lazy || Boolean(resume?.playing),
          startPosition: resume?.time ?? -1,
          capLevelToPlayerSize: background,
          maxBufferLength: 30,
        });
        hls = instance;
        instance.on(Hls.Events.ERROR, (_e, data) => {
          if (data?.fatal) fail();
        });
        instance.on(Hls.Events.MANIFEST_PARSED, () => {
          if (resume?.playing || background) void video.play().catch(() => {});
        });
        let loading = !lazy || Boolean(resume?.playing);
        listen("play", () => {
          if (!loading) {
            loading = true;
            instance.startLoad(video.currentTime > 0 ? video.currentTime : -1);
          }
        });
        instance.loadSource(hlsUrl);
        instance.attachMedia(video);
      };
      if (lazy && typeof IntersectionObserver !== "undefined" && !resume) {
        io = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              io?.disconnect();
              io = null;
              void start();
            }
          },
          { rootMargin: "400px" }
        );
        io.observe(video);
      } else {
        void start();
      }
    }

    return () => {
      cancelled = true;
      io?.disconnect();
      for (const c of cleanups) c();
      if (hls) {
        hls.destroy();
        hls = null;
      }
    };
  }, [videoRef, hlsUrl, mp4Url, originalSrc, active, lazy, background]);

  const switchQuality = useCallback(
    (next: VideoQuality) => {
      const video = videoRef.current;
      if (video) resumeRef.current = { time: video.currentTime || 0, playing: !video.paused };
      setQuality(next);
    },
    [videoRef]
  );

  return {
    /** What is actually playing. */
    quality: active,
    switchQuality,
    streamFailed,
    /** "4K" / "5K" / "6K"…; null hides the switch (no stream, failed, or source <= 1080p). */
    label: hlsUrl && !streamFailed ? fullQualityLabel(stream?.sourceHeight) : null,
  };
}

export function QualityToggle({
  label,
  quality,
  onChange,
  tone = "light",
  compact = false,
  className,
}: {
  label: string | null;
  quality: VideoQuality;
  onChange: (next: VideoQuality) => void;
  /** light = dark text (light page), dark = light text (dark page / player). */
  tone?: "light" | "dark";
  /** Over the video: hint text only from the sm breakpoint up, so phones keep the picture clear. */
  compact?: boolean;
  className?: string;
}) {
  if (!label) return null;
  const onOriginal = quality === "original";
  const name = label === "full quality" ? "full quality" : label;
  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-xs", className)}>
      <button
        type="button"
        onClick={() => onChange(onOriginal ? "stream" : "original")}
        aria-pressed={onOriginal}
        title={onOriginal ? undefined : FULL_QUALITY_HINT}
        className={cn(
          "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
          tone === "dark"
            ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20"
            : "bg-black/[0.04] text-current ring-1 ring-current/20 hover:bg-black/[0.08]"
        )}
      >
        {onOriginal ? "Back to faster HD" : `Watch in ${name}`}
      </button>
      <span className={cn(tone === "dark" ? "text-white/60" : "opacity-60", compact && "hidden sm:inline")}>
        {onOriginal ? `Playing the ${name} original` : FULL_QUALITY_HINT}
      </span>
    </div>
  );
}

export type SmartVideoProps = {
  /** The original file (today's playback URL). */
  src: string;
  /** Present only when the streaming copy is ready. */
  stream?: StreamSources | null;
  poster?: string | null;
  variant?: "player" | "background";
  /** below: switch row under the frame (websites). overlay: inside a relative parent, top-right. */
  togglePlacement?: "below" | "overlay";
  defaultQuality?: VideoQuality;
  /** Classes on the <video> element. */
  className?: string;
  /** Wraps the <video> (with a stream only). */
  frameClassName?: string;
  /** Outer wrapper: frame + switch row (with a stream only). */
  wrapperClassName?: string;
  toggleClassName?: string;
  tone?: "light" | "dark";
  controls?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  preload?: "none" | "metadata" | "auto";
  ariaLabel?: string;
  ariaHidden?: boolean;
  onLoadedMetadata?: (video: HTMLVideoElement) => void;
};

export function SmartVideo({
  src,
  stream,
  poster,
  variant = "player",
  togglePlacement = "below",
  defaultQuality = "stream",
  className,
  frameClassName,
  wrapperClassName,
  toggleClassName,
  tone = "light",
  controls = variant === "player",
  autoPlay,
  muted,
  loop,
  preload,
  ariaLabel,
  ariaHidden,
  onLoadedMetadata,
}: SmartVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const background = variant === "background";
  const lazy = !background && !autoPlay;
  const { quality, switchQuality, label } = useSmartVideoSource(ref, {
    stream,
    originalSrc: src,
    defaultQuality,
    lazy,
    background,
  });
  const common = {
    poster: poster ?? undefined,
    controls,
    autoPlay: background ? true : autoPlay,
    muted: background ? true : muted,
    loop: background ? true : loop,
    playsInline: true,
    preload,
    "aria-label": ariaLabel,
    "aria-hidden": ariaHidden,
    className,
    onLoadedMetadata: onLoadedMetadata ? (e: SyntheticEvent<HTMLVideoElement>) => onLoadedMetadata(e.currentTarget) : undefined,
  };

  if (!stream?.hls) return <video src={src} {...common} />;

  // src is set by the hook (HLS / MP4 / original); a remount on stream change resets it cleanly.
  const video = <video key={stream.hls} ref={ref} {...common} />;
  if (background) return video;
  if (togglePlacement === "overlay") {
    return (
      <>
        {video}
        {label ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-end p-2 sm:p-3">
            <div className="pointer-events-auto max-w-[calc(100%-1rem)] rounded-2xl bg-black/50 p-1 backdrop-blur-sm sm:px-2 sm:py-1.5">
              <QualityToggle label={label} quality={quality} onChange={switchQuality} tone="dark" compact className={toggleClassName} />
            </div>
          </div>
        ) : null}
      </>
    );
  }
  return (
    <div className={wrapperClassName}>
      <div className={frameClassName}>{video}</div>
      <QualityToggle label={label} quality={quality} onChange={switchQuality} tone={tone} className={cn("mt-3", toggleClassName)} />
    </div>
  );
}
