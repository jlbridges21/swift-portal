-- ShootPortal V148 — Google Business Profile API (connected profile management)
--
--   gbp_connections        one row per business: the Business Profile OAuth grant (tokens are
--                          AES-256-GCM ciphertext), the ONE location the owner selected, and
--                          refresh state. Separate from search_console_connections and
--                          google_calendar_connections so each can be disconnected on its own.
--   gbp_cache              short-lived copies of Google-derived content (profile, reviews, media,
--                          posts, performance, categories) used only to display it inside
--                          ShootPortal. Every row has expires_at; nothing lives past 30 days, and
--                          disconnecting deletes the business's rows immediately.
--   gbp_change_log         audit of owner-approved writes to Google (profile edits, review replies,
--                          photo uploads, posts): who approved what, when, and Google's result.
--                          Stores the owner's own submitted values and field names — not copies
--                          of Google content. Also blocks replayed approvals (unique idempotency key).
--   gbp_media_publications ShootPortal media id ↔ Google media item, so the same portfolio photo
--                          is never uploaded twice to the same location by accident.
--
-- Reuses google_api_quota_usage + google_api_quota_take() from v146 for budgets.
-- RLS enabled with no policies on every table (service role only), like the v146 tables.
-- Additive only; requires v146. Without it the Business Profile tab keeps working in manual mode.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS gbp_media_publications, gbp_change_log, gbp_cache, gbp_connections;

CREATE TABLE IF NOT EXISTS gbp_connections (
  business_id UUID PRIMARY KEY REFERENCES businesses(id) ON DELETE CASCADE,
  pending_oauth_nonce TEXT,
  pending_oauth_expires_at TIMESTAMPTZ,
  connected_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  google_sub TEXT,
  google_email TEXT,
  scopes TEXT[] NOT NULL DEFAULT '{}',
  access_token_ciphertext TEXT,
  refresh_token_ciphertext TEXT,
  token_expires_at TIMESTAMPTZ,
  refresh_lock_until TIMESTAMPTZ,
  -- disconnected → authorized (grant stored, no location chosen) → connected (location selected)
  -- needs_reconnect: grant revoked/expired. api_unavailable: Google refused API access for the
  -- project (not approved / disabled) — retried only when the owner asks.
  status TEXT NOT NULL DEFAULT 'disconnected'
    CHECK (status IN ('disconnected', 'authorized', 'connected', 'needs_reconnect', 'api_unavailable')),
  status_reason TEXT,
  -- Identifiers only (e.g. "accounts/123", "locations/456"); never trusted from the browser —
  -- every request re-checks that the selected location belongs to the connected grant.
  account_name TEXT,
  location_name TEXT,
  location_title TEXT,
  connected_at TIMESTAMPTZ,
  location_selected_at TIMESTAMPTZ,
  last_refresh_at TIMESTAMPTZ,
  last_refresh_error TEXT,
  manual_refresh_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (account_name IS NULL OR account_name ~ '^accounts/[0-9]{1,40}$'),
  CHECK (location_name IS NULL OR location_name ~ '^locations/[0-9]{1,40}$')
);
CREATE INDEX IF NOT EXISTS gbp_connections_status ON gbp_connections (status, last_refresh_at);

DROP TRIGGER IF EXISTS gbp_connections_updated_at ON gbp_connections;
CREATE TRIGGER gbp_connections_updated_at
  BEFORE UPDATE ON gbp_connections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TABLE IF NOT EXISTS gbp_cache (
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  -- e.g. "location", "reviews:updateTime desc:", "media", "posts", "perf:2026-11-01:2026-11-28"
  cache_key TEXT NOT NULL CHECK (length(cache_key) BETWEEN 1 AND 200),
  location_name TEXT NOT NULL,
  payload JSONB NOT NULL,
  fetched_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  -- Hard cap: no Google-derived row may outlive 30 days, whatever expires_at the app asks for.
  CHECK (expires_at <= fetched_at + INTERVAL '30 days'),
  PRIMARY KEY (business_id, cache_key)
);
CREATE INDEX IF NOT EXISTS gbp_cache_expires ON gbp_cache (expires_at);

CREATE TABLE IF NOT EXISTS gbp_change_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  actor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  location_name TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN (
    'profile_update', 'review_reply', 'review_reply_delete', 'media_upload', 'media_delete',
    'post_create', 'post_update', 'post_delete', 'place_action_create', 'place_action_delete')),
  -- Field names (profile) or the Google resource touched (review / media / post id).
  target TEXT,
  fields TEXT[] NOT NULL DEFAULT '{}',
  -- The owner's own submitted values (what ShootPortal sent), capped by the app.
  submitted JSONB,
  -- Exact confirmation text the owner approved.
  consent_text TEXT NOT NULL,
  idempotency_key TEXT NOT NULL CHECK (length(idempotency_key) BETWEEN 8 AND 80),
  status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'succeeded', 'failed', 'pending_review')),
  error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ,
  UNIQUE (business_id, idempotency_key)
);
CREATE INDEX IF NOT EXISTS gbp_change_log_recent ON gbp_change_log (business_id, created_at DESC);

CREATE TABLE IF NOT EXISTS gbp_media_publications (
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  location_name TEXT NOT NULL,
  -- ShootPortal media row (project_media.id); a published portfolio photo only.
  media_id UUID NOT NULL,
  project_id UUID,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'uploading', 'published', 'failed')),
  category TEXT NOT NULL DEFAULT 'ADDITIONAL',
  google_media_name TEXT,
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  lock_until TIMESTAMPTZ,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (business_id, location_name, media_id)
);

DROP TRIGGER IF EXISTS gbp_media_publications_updated_at ON gbp_media_publications;
CREATE TRIGGER gbp_media_publications_updated_at
  BEFORE UPDATE ON gbp_media_publications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

ALTER TABLE gbp_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE gbp_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE gbp_change_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE gbp_media_publications ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON gbp_connections, gbp_cache, gbp_change_log, gbp_media_publications FROM PUBLIC, anon, authenticated;
GRANT ALL ON gbp_connections, gbp_cache, gbp_change_log, gbp_media_publications TO service_role;
