-- v152: Screenshots and files on support messages (the ? menu's "Send us a message").
--
--   support_messages.attachments   JSON list of what was attached:
--                                  [{ "path", "name", "type", "size", "width"?, "height"? }]
--   storage bucket support-attachments   private; files live at {profile_id}/{uuid}.{ext}
--
-- Uploads go straight from the browser to storage through signed upload URLs minted by
-- /api/support/attachments (any signed-in business user). Only the service role reads the
-- bucket; /platform/inbox shows files through short-lived signed URLs. No storage policies
-- needed: signed URLs and the service role bypass RLS on storage.objects.
--
-- Storage stays small without an expiry: screenshots are re-encoded in the browser (WebP/JPEG,
-- full resolution up to 3840px) before upload, about 0.3-0.8 MB each, and other files are
-- capped at 25 MB. Super admins can delete any attachment from the inbox.
--
-- Additive only. Until it runs, the composer can't attach (it says so, and the message
-- still sends without files) and the inbox reads exactly as before.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   ALTER TABLE support_messages DROP COLUMN IF EXISTS attachments;
--   (empty the bucket in Storage first) DELETE FROM storage.buckets WHERE id = 'support-attachments';

ALTER TABLE support_messages
  ADD COLUMN IF NOT EXISTS attachments JSONB NOT NULL DEFAULT '[]'::jsonb;

INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('support-attachments', 'support-attachments', false, 26214400)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit;
