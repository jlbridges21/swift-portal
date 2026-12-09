-- v155: Comment threads on client deliverable reviews.
--
--   asset_review_comments   one row per comment on one deliverable (photo, video, tour or document)
--                           during client review. Both sides write here: the client from the portal
--                           review viewer (author_role 'client') and the studio from the admin
--                           project page (author_role 'admin'). Newest at the bottom of a thread.
--
--   email_notified_at       set once the comment has been included in a batched email to the other
--                           side. The per-minute cron /api/cron/asset-review-comment-notifications
--                           claims un-notified comments per project and side (conditional update on
--                           email_notified_at IS NULL) a few minutes after the last one, so a client
--                           commenting on 10 photos gets the studio one email, not 10.
--
-- Read and written only by server code with the service role (RLS on, no policies), the same as
-- client_photo_favorites.
--
-- Backfill: every existing non-empty asset_reviews.feedback becomes the first comment on that
-- item, authored by the client who reviewed it (asset_reviews.reviewed_by). Skipped for items
-- that already have a comment, so re-running never duplicates. Backfilled rows are marked as
-- already emailed. asset_reviews.feedback itself is kept.
--
-- Additive only. Until it runs, the review viewer hides the Comment panel (approvals, favorites
-- and Request changes keep working) and the cron does nothing.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS public.asset_review_comments;

CREATE TABLE IF NOT EXISTS public.asset_review_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  asset_type TEXT NOT NULL CHECK (asset_type IN ('photo', 'video', 'tour', 'document')),
  asset_id UUID NOT NULL,
  author_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  author_role TEXT NOT NULL CHECK (author_role IN ('client', 'admin')),
  body TEXT NOT NULL CHECK (char_length(btrim(body)) BETWEEN 1 AND 4000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ,
  email_notified_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_asset_review_comments_thread
  ON public.asset_review_comments (project_id, asset_type, asset_id, created_at);

-- The notification cron only ever looks at comments still waiting for their email.
CREATE INDEX IF NOT EXISTS idx_asset_review_comments_unnotified
  ON public.asset_review_comments (created_at)
  WHERE email_notified_at IS NULL AND deleted_at IS NULL;

ALTER TABLE public.asset_review_comments ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.asset_review_comments FROM anon, authenticated;

COMMENT ON TABLE public.asset_review_comments IS
  'Deliverable review comment threads (client + studio). Service role only. v155.';
COMMENT ON COLUMN public.asset_review_comments.email_notified_at IS
  'When this comment went out in a batched email to the other side. Null = waiting for the cron.';

-- Backfill old single-note feedback as the first comment of each thread.
INSERT INTO public.asset_review_comments
  (business_id, project_id, asset_type, asset_id, author_user_id, author_role, body, created_at, email_notified_at)
SELECT
  ar.business_id,
  ar.project_id,
  ar.asset_type,
  ar.asset_id,
  ar.reviewed_by,
  'client',
  left(btrim(ar.feedback), 4000),
  COALESCE(ar.reviewed_at, ar.updated_at, ar.created_at),
  now()
FROM public.asset_reviews ar
WHERE ar.feedback IS NOT NULL
  AND btrim(ar.feedback) <> ''
  AND ar.business_id IS NOT NULL
  AND NOT EXISTS (
    SELECT 1
    FROM public.asset_review_comments c
    WHERE c.project_id = ar.project_id
      AND c.asset_type = ar.asset_type
      AND c.asset_id = ar.asset_id
  );
