-- ShootPortal V147 — Search Engine Discovery (IndexNow) for Business Websites
--
--   website_discovery_sites   one row per business with a Business Website: the canonical origin
--                             last seen, a "dirty" mark set when public content may have changed
--                             (Save Website, portfolio publish/remove, domain changes), sweep and
--                             submission status, retry/backoff state and a short worker lease.
--   website_discovery_keys    one IndexNow key per hostname the platform serves for a website
--                             (custom website domain, portal domain or {slug}.shootportal.app).
--                             The app serves https://{hostname}/{key}.txt itself — no customer setup.
--   website_discovery_urls    one row per public URL ever listed for a website: a fingerprint of
--                             its meaningful public content, when that content last changed
--                             (sitemap <lastmod>), and whether a discovery notification is pending.
--                             Removed pages keep a row (fingerprint NULL, removed = true) until
--                             their removal has been submitted, then are pruned after 30 days.
--   website_discovery_log     one row per IndexNow request (status code, outcome, URL count).
--                             Pruned after 60 days.
--
-- RLS is enabled with no policies on every table (service role only), like the calendar tables.
-- Nothing here is shown publicly except the key text served at /{key}.txt for its own hostname.
-- Additive only. Until this runs, websites keep working; the Search Engine Discovery section in
-- the website editor says discovery notifications aren't set up yet, and the sitemap falls back
-- to its previous dates.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS website_discovery_log, website_discovery_urls, website_discovery_keys, website_discovery_sites;

CREATE TABLE IF NOT EXISTS website_discovery_sites (
  business_id UUID PRIMARY KEY REFERENCES businesses(id) ON DELETE CASCADE,
  canonical_origin TEXT,
  -- Set when public content may have changed; cleared by the sweep that processed it.
  dirty_at TIMESTAMPTZ,
  last_swept_at TIMESTAMPTZ,
  last_submitted_at TIMESTAMPTZ,
  -- ok | pending | retrying | rate_limited | key_error | config_error | error | not_live
  last_status TEXT,
  last_status_code INTEGER,
  last_error TEXT,
  next_attempt_at TIMESTAMPTZ,
  attempts INTEGER NOT NULL DEFAULT 0,
  lease_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS website_discovery_sites_dirty_idx ON website_discovery_sites (dirty_at) WHERE dirty_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS website_discovery_sites_swept_idx ON website_discovery_sites (last_swept_at NULLS FIRST);

CREATE TABLE IF NOT EXISTS website_discovery_keys (
  hostname TEXT PRIMARY KEY CHECK (hostname = lower(hostname) AND hostname ~ '^[a-z0-9.-]{3,253}$'),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  indexnow_key TEXT NOT NULL UNIQUE CHECK (indexnow_key ~ '^[a-f0-9]{32}$'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS website_discovery_keys_business_idx ON website_discovery_keys (business_id);

CREATE TABLE IF NOT EXISTS website_discovery_urls (
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  url TEXT NOT NULL CHECK (url ~ '^https://' AND length(url) <= 2048),
  hostname TEXT NOT NULL,
  fingerprint TEXT,
  removed BOOLEAN NOT NULL DEFAULT false,
  content_changed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  pending BOOLEAN NOT NULL DEFAULT true,
  submitted_at TIMESTAMPTZ,
  PRIMARY KEY (business_id, url)
);

CREATE INDEX IF NOT EXISTS website_discovery_urls_pending_idx ON website_discovery_urls (business_id, hostname) WHERE pending;

CREATE TABLE IF NOT EXISTS website_discovery_log (
  id BIGSERIAL PRIMARY KEY,
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  hostname TEXT NOT NULL,
  url_count INTEGER NOT NULL,
  status_code INTEGER,
  outcome TEXT NOT NULL,
  detail TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS website_discovery_log_business_idx ON website_discovery_log (business_id, created_at DESC);
CREATE INDEX IF NOT EXISTS website_discovery_log_created_idx ON website_discovery_log (created_at);

ALTER TABLE website_discovery_sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_discovery_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_discovery_urls ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_discovery_log ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON website_discovery_sites, website_discovery_keys, website_discovery_urls, website_discovery_log FROM anon, authenticated;
