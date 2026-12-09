-- v154: Sharp video posters.
--
--   media_assets.poster_path   storage key (bucket project-media) of a large poster frame for a
--                              video: up to 1920px wide, WebP (JPEG on browsers that can't encode
--                              WebP). Sits next to the video and its small grid thumbnail:
--                                {video path without extension}-thumb.{webp|jpg}    grids (640px)
--                                {video path without extension}-poster.{webp|jpg}   big players
--
-- The uploader's browser captures both frames after the video finishes uploading and saves them
-- through PATCH /api/media/{id}, which only accepts the poster key derived from the asset's own
-- file_path. Big players (business website portfolio, website hero, client portal player) use the
-- poster and fall back to thumbnail_url when it is missing. Only new uploads get a poster.
--
-- Additive only. Until it runs, uploads save the thumbnail exactly as before (the poster file is
-- still stored, the column write is skipped) and every surface keeps using thumbnail_url.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   ALTER TABLE public.media_assets DROP COLUMN IF EXISTS poster_path;

ALTER TABLE public.media_assets ADD COLUMN IF NOT EXISTS poster_path TEXT;

COMMENT ON COLUMN public.media_assets.poster_path IS
  'Storage key (project-media) of the large video poster: {file_path without ext}-poster.{webp|jpg}. Null for older videos.';
