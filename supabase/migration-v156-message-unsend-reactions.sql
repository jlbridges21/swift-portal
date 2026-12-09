-- v156: Unsend a message (email held for an "Undo send" window) + iMessage-style reactions.
--
--   client_messages.unsent_at           when the sender unsent it (body is blanked at the same time)
--   client_messages.unsent_by           who unsent it (always the original sender)
--   client_messages.email_scheduled_at  when the notification email may go out
--                                       (created_at + UNSEND_WINDOW_SECONDS, src/lib/message-unsend.ts)
--   client_messages.email_sent_at       when /api/cron/message-emails claimed and sent the email
--
--   States (see src/lib/message-unsend.ts):
--     held     scheduled set, sent null, unsent null    → cron sends once scheduled has passed
--     unsent   unsent_at set                            → email never goes
--     emailed  sent set                                 → can't unsend
--     skipped  scheduled null, sent null, not unsent    → recipient read it before the window ended
--
--   client_message_reactions  one tapback per person per message (PK message_id, user_id).
--
-- Existing messages were emailed immediately when they were sent, so they are backfilled as
-- already emailed (email_sent_at = created_at). That is one UPDATE over client_messages. The table
-- is small (chat messages; a few thousand rows platform-wide), so a single statement is fine on the
-- Micro instance. If it has grown past ~100k rows, run the UPDATE in slices instead
-- (... AND created_at < '<date>') during a quiet hour. Rows that are already held
-- (email_scheduled_at set by new code) are never touched, so re-running is safe.
--
-- Additive only. Until it runs the app emails every message immediately (today's behavior),
-- hides Unsend, and hides reactions. The cron returns { skipped: "migration_not_applied" }.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS public.client_message_reactions;
--   DROP INDEX IF EXISTS public.idx_client_messages_email_due;
--   ALTER TABLE public.client_messages
--     DROP COLUMN IF EXISTS unsent_at, DROP COLUMN IF EXISTS unsent_by,
--     DROP COLUMN IF EXISTS email_scheduled_at, DROP COLUMN IF EXISTS email_sent_at;

-- 1. Unsend + email hold ---------------------------------------------------------------------

ALTER TABLE public.client_messages ADD COLUMN IF NOT EXISTS unsent_at TIMESTAMPTZ;
ALTER TABLE public.client_messages ADD COLUMN IF NOT EXISTS unsent_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL;
ALTER TABLE public.client_messages ADD COLUMN IF NOT EXISTS email_scheduled_at TIMESTAMPTZ;
ALTER TABLE public.client_messages ADD COLUMN IF NOT EXISTS email_sent_at TIMESTAMPTZ;

COMMENT ON COLUMN public.client_messages.unsent_at IS
  'Set when the sender unsent the message inside the email hold window. Body is blanked at the same time.';
COMMENT ON COLUMN public.client_messages.unsent_by IS 'Profile that unsent the message (the original sender).';
COMMENT ON COLUMN public.client_messages.email_scheduled_at IS
  'Notification email held until this time (unsend window). Null + email_sent_at null = skipped because the recipient read it.';
COMMENT ON COLUMN public.client_messages.email_sent_at IS
  'When the notification email was claimed and sent by /api/cron/message-emails. Pre-v156 rows: created_at.';

-- Existing rows were emailed at send time.
UPDATE public.client_messages
   SET email_sent_at = created_at
 WHERE email_sent_at IS NULL
   AND email_scheduled_at IS NULL
   AND unsent_at IS NULL;

-- The cron's scan: held, not sent, not unsent. Almost always empty, so this stays tiny.
CREATE INDEX IF NOT EXISTS idx_client_messages_email_due
  ON public.client_messages (email_scheduled_at)
  WHERE email_sent_at IS NULL AND email_scheduled_at IS NOT NULL AND unsent_at IS NULL;

-- 2. Reactions (tapbacks) ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.client_message_reactions (
  message_id  UUID NOT NULL REFERENCES public.client_messages(id) ON DELETE CASCADE,
  user_id     UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  emoji       TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (message_id, user_id),
  CONSTRAINT client_message_reactions_emoji_check
    CHECK (emoji IN ('👍', '❤️', '😂', '😮', '😢', '👎'))
);

CREATE INDEX IF NOT EXISTS idx_client_message_reactions_business
  ON public.client_message_reactions (business_id);

COMMENT ON TABLE public.client_message_reactions IS
  'iMessage-style tapbacks on client chat messages. One per person per message; same emoji again removes it. Service role only.';

-- Server routes use the service role; no direct client access.
ALTER TABLE public.client_message_reactions ENABLE ROW LEVEL SECURITY;
