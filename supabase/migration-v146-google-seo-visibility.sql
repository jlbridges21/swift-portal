-- ShootPortal V146 — SEO & Visibility (Google Business Profile guide + Google Search Console)
--
--   google_business_profiles      one row per business: saved profile / review links, the guided
--                                 setup wizard's progress and the user-confirmed checklist.
--                                 No Google API is used for this — everything is user-entered.
--   search_console_connections    one row per business: the Search Console OAuth grant (tokens are
--                                 AES-256-GCM ciphertext), the chosen property, verification,
--                                 sitemap and sync state. Separate from google_calendar_connections
--                                 so connecting / disconnecting one never touches the other.
--   google_site_verifications     Google "META" verification tokens published on the business's own
--                                 website homepage (never on a shared platform host). Kept after a
--                                 disconnect so the business keeps its Google ownership.
--   search_console_reports        cached Search Analytics responses (one row per report + date
--                                 range). Short-lived: refreshed daily / on demand, pruned after 35 days.
--   search_console_inspections    URL Inspection results for the website's own public pages, and the
--                                 inspection queue (next_due_at / priority).
--   google_api_quota_usage        daily request counters per quota bucket (platform-wide and per
--                                 property) + an atomic "take" function so workers never overrun budgets.
--
-- RLS is enabled with no policies on every table (service role only), like the calendar tables.
-- Additive only. Without it the SEO & Visibility tab explains that this migration is needed and
-- every other ShootPortal feature keeps working.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP FUNCTION IF EXISTS google_api_quota_take(TEXT, DATE, INTEGER, INTEGER);
--   DROP TABLE IF EXISTS google_api_quota_usage, search_console_inspections, search_console_reports,
--     google_site_verifications, search_console_connections, google_business_profiles;

-- ── Google Business Profile guided setup ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS google_business_profiles (
  business_id UUID PRIMARY KEY REFERENCES businesses(id) ON DELETE CASCADE,
  profile_url TEXT,
  review_url TEXT,
  -- Wizard progress + choices (eligibility, categories, description override, chosen areas,
  -- user-confirmed checklist items). Validated and size-capped by the app.
  wizard JSONB NOT NULL DEFAULT '{}'::jsonb,
  setup_confirmed_at TIMESTAMPTZ,
  verification_confirmed_at TIMESTAMPTZ,
  -- SEO & Visibility dashboard preferences: { "dismissed": { "<recommendation id>": "<iso date>" } }.
  -- Only optional suggestions can be dismissed; critical issues always show.
  dashboard_prefs JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS google_business_profiles_updated_at ON google_business_profiles;
CREATE TRIGGER google_business_profiles_updated_at
  BEFORE UPDATE ON google_business_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Search Console connection ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS search_console_connections (
  business_id UUID PRIMARY KEY REFERENCES businesses(id) ON DELETE CASCADE,
  -- Single-use OAuth nonce for the authorization in flight (callback replay protection).
  pending_oauth_nonce TEXT,
  pending_oauth_expires_at TIMESTAMPTZ,
  connected_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  google_sub TEXT,
  google_email TEXT,
  scopes TEXT[] NOT NULL DEFAULT '{}',
  access_token_ciphertext TEXT,
  refresh_token_ciphertext TEXT,
  token_expires_at TIMESTAMPTZ,
  -- Short lease so two workers never refresh the same token at once.
  refresh_lock_until TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'disconnected'
    CHECK (status IN ('disconnected', 'authorized', 'property_required', 'verification_pending',
                      'verification_failed', 'connected', 'limited', 'review_required', 'needs_reconnect')),
  status_reason TEXT,
  -- Search Console property ("https://www.example.com/" or "sc-domain:example.com").
  property_url TEXT,
  property_type TEXT CHECK (property_type IS NULL OR property_type IN ('url_prefix', 'domain')),
  permission_level TEXT,
  -- Canonical website origin the property was chosen for ("https://www.example.com").
  site_origin TEXT,
  verification_status TEXT NOT NULL DEFAULT 'none'
    CHECK (verification_status IN ('none', 'not_needed', 'pending', 'verified', 'failed', 'unsupported')),
  verification_error TEXT,
  verified_at TIMESTAMPTZ,
  sitemap_url TEXT,
  sitemap_status TEXT NOT NULL DEFAULT 'none'
    CHECK (sitemap_status IN ('none', 'submitted', 'failed', 'invalid', 'unavailable')),
  sitemap_error TEXT,
  sitemap_submitted_at TIMESTAMPTZ,
  sitemap_info JSONB,
  sitemap_attempts INTEGER NOT NULL DEFAULT 0,
  sitemap_next_attempt_at TIMESTAMPTZ,
  -- Report sync
  last_sync_at TIMESTAMPTZ,
  last_sync_error TEXT,
  latest_data_date DATE,
  first_data_date DATE,
  sync_lock_until TIMESTAMPTZ,
  sync_attempts INTEGER NOT NULL DEFAULT 0,
  sync_next_attempt_at TIMESTAMPTZ,
  manual_refresh_at TIMESTAMPTZ,
  connected_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS search_console_connections_status
  ON search_console_connections (status, last_sync_at);

DROP TRIGGER IF EXISTS search_console_connections_updated_at ON search_console_connections;
CREATE TRIGGER search_console_connections_updated_at
  BEFORE UPDATE ON search_console_connections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Website ownership verification tokens ───────────────────────────────────
CREATE TABLE IF NOT EXISTS google_site_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  -- Exact website origin the token is published on ("https://www.example.com").
  origin TEXT NOT NULL,
  method TEXT NOT NULL DEFAULT 'META' CHECK (method IN ('META')),
  -- The content="" value only (validated: [A-Za-z0-9_-]{10,128}); never raw HTML.
  token TEXT NOT NULL CHECK (token ~ '^[A-Za-z0-9_-]{10,128}$'),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'failed')),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (business_id, origin, token)
);
CREATE INDEX IF NOT EXISTS google_site_verifications_origin
  ON google_site_verifications (business_id, origin);

DROP TRIGGER IF EXISTS google_site_verifications_updated_at ON google_site_verifications;
CREATE TRIGGER google_site_verifications_updated_at
  BEFORE UPDATE ON google_site_verifications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Cached Search Analytics reports ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS search_console_reports (
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  property_url TEXT NOT NULL,
  -- e.g. "summary", "chart", "queries", "pages", "devices", "page_queries:<sha1>"
  report_key TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  payload JSONB NOT NULL,
  row_count INTEGER NOT NULL DEFAULT 0,
  -- true when Google returned the maximum rows requested (the list may be cut off).
  truncated BOOLEAN NOT NULL DEFAULT false,
  fetched_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (business_id, property_url, report_key, start_date, end_date)
);
CREATE INDEX IF NOT EXISTS search_console_reports_fetched
  ON search_console_reports (fetched_at);

-- ── URL Inspection results + queue ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS search_console_inspections (
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  property_url TEXT NOT NULL,
  page_type TEXT,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'done', 'error')),
  priority INTEGER NOT NULL DEFAULT 50,
  next_due_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  -- Google's response (indexStatusResult), mapped columns + the raw object for display.
  verdict TEXT,
  coverage_state TEXT,
  indexing_state TEXT,
  robots_txt_state TEXT,
  page_fetch_state TEXT,
  last_crawl_time TIMESTAMPTZ,
  google_canonical TEXT,
  user_canonical TEXT,
  result JSONB,
  inspected_at TIMESTAMPTZ,
  -- lastModified seen in the sitemap when last inspected (material change detection).
  content_marker TEXT,
  manual_requested_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (business_id, url)
);
CREATE INDEX IF NOT EXISTS search_console_inspections_due
  ON search_console_inspections (business_id, next_due_at, priority DESC);

DROP TRIGGER IF EXISTS search_console_inspections_updated_at ON search_console_inspections;
CREATE TRIGGER search_console_inspections_updated_at
  BEFORE UPDATE ON search_console_inspections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Google API quota accounting ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS google_api_quota_usage (
  bucket TEXT NOT NULL,
  day DATE NOT NULL,
  used INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (bucket, day)
);

-- Atomically reserve p_n units from a bucket's daily budget. Returns true when reserved.
CREATE OR REPLACE FUNCTION google_api_quota_take(p_bucket TEXT, p_day DATE, p_limit INTEGER, p_n INTEGER DEFAULT 1)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  ok BOOLEAN := false;
BEGIN
  IF p_n <= 0 OR p_limit <= 0 OR p_n > p_limit THEN
    RETURN false;
  END IF;
  INSERT INTO google_api_quota_usage AS q (bucket, day, used)
  VALUES (p_bucket, p_day, p_n)
  ON CONFLICT (bucket, day) DO UPDATE
    SET used = q.used + EXCLUDED.used
    WHERE q.used + EXCLUDED.used <= p_limit
  RETURNING true INTO ok;
  RETURN COALESCE(ok, false);
END;
$$;

-- ── Lock everything down: service role only ─────────────────────────────────
ALTER TABLE google_business_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_console_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE google_site_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_console_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_console_inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE google_api_quota_usage ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON google_business_profiles, search_console_connections, google_site_verifications,
  search_console_reports, search_console_inspections, google_api_quota_usage FROM PUBLIC, anon, authenticated;
GRANT ALL ON google_business_profiles, search_console_connections, google_site_verifications,
  search_console_reports, search_console_inspections, google_api_quota_usage TO service_role;

REVOKE ALL ON FUNCTION google_api_quota_take(TEXT, DATE, INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION google_api_quota_take(TEXT, DATE, INTEGER, INTEGER) TO service_role;
