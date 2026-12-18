-- ShootPortal V160 — Signup bot protection
--
--   signup_attempts               one row per POST /api/signup that reached the bot checks: the
--                                 outcome (allowed, or the block reason) plus a hashed IP, the user
--                                 agent and the email DOMAIN only (never the full address). Used
--                                 for the per-IP rate limit (works across serverless instances)
--                                 and to check that blocks hit bots, not people.
--
--   signup_email_verifications    one row per self-serve email+password signup made after this
--                                 ships. Until verified_at is set, the lifecycle engine (trial
--                                 drips, founder "New signup" alert, referral notices) and the
--                                 legacy daily lifecycle job skip the business. Businesses with
--                                 NO row (every account that existed before this migration,
--                                 Google sign-ups, platform-created accounts) are never held.
--
-- Additive only. Without it: rate limiting falls back to per-instance memory, attempts are only
-- logged to the function logs, and no business is held (today's behaviour).
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS signup_email_verifications;
--   DROP TABLE IF EXISTS signup_attempts;

CREATE TABLE IF NOT EXISTS signup_attempts (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  -- sha256(salt + ip), hex. Rate-limit key; the raw IP is not stored.
  ip_hash TEXT NOT NULL,
  -- 'allowed' or a block reason: turnstile_failed, honeypot, too_fast, form_token_invalid,
  -- rate_limited, blocked_email_domain.
  outcome TEXT NOT NULL,
  detail TEXT,
  user_agent TEXT,
  email_domain TEXT,
  request_id TEXT
);
CREATE INDEX IF NOT EXISTS signup_attempts_ip_time_idx ON signup_attempts (ip_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS signup_attempts_time_idx ON signup_attempts (created_at DESC);
ALTER TABLE signup_attempts ENABLE ROW LEVEL SECURITY;
-- No policies: service role only.

CREATE TABLE IF NOT EXISTS signup_email_verifications (
  business_id UUID PRIMARY KEY REFERENCES businesses(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_sent_at TIMESTAMPTZ,
  send_count INT NOT NULL DEFAULT 0,
  verified_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS signup_email_verifications_pending_idx
  ON signup_email_verifications (created_at) WHERE verified_at IS NULL;
ALTER TABLE signup_email_verifications ENABLE ROW LEVEL SECURITY;
-- No policies: service role only.

-- Housekeeping (optional, run by hand now and then):
--   DELETE FROM signup_attempts WHERE created_at < now() - interval '90 days';
