-- v157: Fast video playback (adaptive streaming through a video provider, Mux first).
--
--   media_assets.stream_provider          'mux' (or 'cloudflare' later). Null = never sent to a provider.
--   media_assets.stream_asset_id          provider asset id (used by the webhook and to delete the copy).
--   media_assets.stream_playback_id       provider playback id (signed playback; tokens minted per request).
--   media_assets.stream_status            'pending' | 'ready' | 'errored'. Null = not sent yet.
--   media_assets.stream_max_height        tallest streaming rendition (1080 by default: the "Watch in 4K"
--                                         path plays the original file from Storage instead).
--   media_assets.source_height            short edge of the ORIGINAL file in pixels (2160 for 4K landscape
--                                         and 4K portrait alike). Drives the "Watch in 4K/5K/6K" label,
--                                         which only shows above 1080.
--   media_assets.stream_duration_seconds  duration reported by the provider (stored-minutes cost tracking
--                                         on /platform/economics/storage).
--   media_assets.stream_requested_at      when the provider ingest was requested (retry / stuck detection).
--
-- poster_path was added by v154 and is reused: when a video becomes ready and has no poster yet, the
-- webhook saves the provider's 1920px thumbnail at {video path without ext}-poster.webp.
--
-- How it is used: only when VIDEO_STREAMING_ENABLED is on and the Mux keys are set. Videos that are
-- client-visible in a project (or on a published website / listing site) are sent to the provider
-- after upload or on first playback; players stream them at up to 1080p once stream_status = 'ready'
-- and keep playing the signed original until then. Downloads always serve the original file.
--
-- Additive only. Until it runs, every read of these columns falls back to today's behavior
-- (original file playback) and ingest is skipped.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP INDEX IF EXISTS public.idx_media_assets_stream_asset_id;
--   ALTER TABLE public.media_assets
--     DROP COLUMN IF EXISTS stream_provider, DROP COLUMN IF EXISTS stream_asset_id,
--     DROP COLUMN IF EXISTS stream_playback_id, DROP COLUMN IF EXISTS stream_status,
--     DROP COLUMN IF EXISTS stream_max_height, DROP COLUMN IF EXISTS source_height,
--     DROP COLUMN IF EXISTS stream_duration_seconds, DROP COLUMN IF EXISTS stream_requested_at;

ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS stream_provider TEXT;
ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS stream_asset_id TEXT;
ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS stream_playback_id TEXT;
ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS stream_status TEXT;
ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS stream_max_height INTEGER;
ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS source_height INTEGER;
ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS stream_duration_seconds NUMERIC;
ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS stream_requested_at TIMESTAMPTZ;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'media_assets_stream_status_check'
  ) THEN
    ALTER TABLE public.media_assets
      ADD CONSTRAINT media_assets_stream_status_check
      CHECK (stream_status IS NULL OR stream_status IN ('pending', 'ready', 'errored'));
  END IF;
END $$;

-- Webhooks look rows up by provider asset id (no tenant context).
CREATE INDEX IF NOT EXISTS idx_media_assets_stream_asset_id
  ON public.media_assets (stream_asset_id)
  WHERE stream_asset_id IS NOT NULL;

COMMENT ON COLUMN public.media_assets.stream_provider IS 'Video provider holding a streaming copy (mux). Null = not sent.';
COMMENT ON COLUMN public.media_assets.stream_asset_id IS 'Provider asset id of the streaming copy.';
COMMENT ON COLUMN public.media_assets.stream_playback_id IS 'Provider playback id (signed playback).';
COMMENT ON COLUMN public.media_assets.stream_status IS 'pending | ready | errored. Players use the original file unless ready.';
COMMENT ON COLUMN public.media_assets.stream_max_height IS 'Tallest streaming rendition in pixels (1080 by default).';
COMMENT ON COLUMN public.media_assets.source_height IS 'Short edge of the original video in pixels (labels "Watch in 4K/5K/6K").';
COMMENT ON COLUMN public.media_assets.stream_duration_seconds IS 'Duration reported by the video provider (stored-minutes cost tracking).';
COMMENT ON COLUMN public.media_assets.stream_requested_at IS 'When the provider ingest was requested.';
