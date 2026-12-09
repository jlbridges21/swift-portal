-- =============================================================================
-- v153 — ShootPortal Studio (video editor)
-- =============================================================================
-- Additive only. Creates Studio's own tables and one private Storage bucket; no
-- existing table, column, policy or function is changed.
--
-- Model
--   studio_projects          one row per editing project (metadata + current revision)
--   studio_project_versions  restorable snapshots (auto every ~15 min, named, conflict copies)
--   studio_exports           export history; links a finished video to its media_assets row
--   studio_templates         a business's own reusable templates (built-ins ship with the app)
--   studio_brand_kits        business + client/agent brand kits
--   studio_user_preferences  per-user favorites (templates, music) and workspace prefs
--
-- Project documents (the FreeCut timeline JSON + media manifest) are NOT stored in
-- rows. The browser gzips them and the server writes one object per revision to the
-- private `studio-documents` bucket (`{business}/{project}/r{revision}.json.gz`).
-- That keeps multi-MB timelines (per-frame stabilization / tracking keyframes) and
-- frequent autosaves off the database. Rows only hold the current path + revision;
-- revision is the optimistic-concurrency token (UPDATE … WHERE revision = base).
--
-- Finished videos saved to ShootPortal are ordinary media_assets rows in the existing
-- `project-media` bucket (counted by project_storage_usage like any upload). Footage
-- the user keeps on their computer never touches Storage.
--
-- Security: same posture as v117 (photo editor). RLS on, no policies, all privileges
-- revoked from anon/authenticated; only the service role (server routes, which filter
-- by business_id — tenant-lint enforced) can read or write. Same-business triggers stop
-- a row from pointing at another business's project, client, media or brand kit.
--
-- Rollback (drops all Studio data):
--   DROP TABLE IF EXISTS studio_user_preferences, studio_exports, studio_project_versions,
--     studio_templates, studio_projects, studio_brand_kits CASCADE;
--   (empty the bucket in Storage first) DELETE FROM storage.buckets WHERE id = 'studio-documents';
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Brand kits (created first: projects and templates reference them)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS studio_brand_kits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('business', 'agent')),
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  -- { names, colors, fonts, contact, logos (storage paths / urls), cta, intro, outro, watermark }
  kit JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (pg_column_size(kit) <= 65536),
  is_default BOOLEAN NOT NULL DEFAULT false,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_studio_brand_kits_business ON studio_brand_kits (business_id, updated_at DESC)
  WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_studio_brand_kits_client ON studio_brand_kits (business_id, client_id)
  WHERE client_id IS NOT NULL AND deleted_at IS NULL;

DROP TRIGGER IF EXISTS trg_studio_brand_kits_client_same_business ON studio_brand_kits;
CREATE TRIGGER trg_studio_brand_kits_client_same_business
  BEFORE INSERT OR UPDATE ON studio_brand_kits
  FOR EACH ROW EXECUTE FUNCTION enforce_same_business('clients', 'client_id');

-- ---------------------------------------------------------------------------
-- Editing projects
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS studio_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 160),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'finished')),
  creation_mode TEXT NOT NULL DEFAULT 'blank' CHECK (creation_mode IN ('quick', 'template', 'blank')),
  -- Built-in template key ("luxury-estate") or a studio_templates id; free text, validated in app.
  template_id TEXT CHECK (template_id IS NULL OR char_length(template_id) <= 80),
  shootportal_project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  brand_kit_id UUID REFERENCES studio_brand_kits(id) ON DELETE SET NULL,
  width INTEGER NOT NULL DEFAULT 1920 CHECK (width BETWEEN 16 AND 8192),
  height INTEGER NOT NULL DEFAULT 1080 CHECK (height BETWEEN 16 AND 8192),
  fps NUMERIC(6,3) NOT NULL DEFAULT 30 CHECK (fps > 0 AND fps <= 240),
  duration_seconds NUMERIC(10,3) NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  -- Optimistic-concurrency token; bumped on every accepted document save.
  revision INTEGER NOT NULL DEFAULT 0 CHECK (revision >= 0),
  document_path TEXT CHECK (document_path IS NULL OR char_length(document_path) <= 400),
  document_bytes INTEGER CHECK (document_bytes IS NULL OR document_bytes >= 0),
  media_count INTEGER NOT NULL DEFAULT 0 CHECK (media_count >= 0),
  thumbnail_path TEXT CHECK (thumbnail_path IS NULL OR char_length(thumbnail_path) <= 400),
  -- Small UI settings (export presets, selected variants, wizard answers). Not the timeline.
  settings JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (pg_column_size(settings) <= 65536),
  last_opened_at TIMESTAMPTZ,
  archived_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_studio_projects_business_updated
  ON studio_projects (business_id, updated_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_studio_projects_sp_project
  ON studio_projects (business_id, shootportal_project_id) WHERE shootportal_project_id IS NOT NULL;

DROP TRIGGER IF EXISTS trg_studio_projects_project_same_business ON studio_projects;
CREATE TRIGGER trg_studio_projects_project_same_business
  BEFORE INSERT OR UPDATE ON studio_projects
  FOR EACH ROW EXECUTE FUNCTION enforce_same_business('projects', 'shootportal_project_id');

DROP TRIGGER IF EXISTS trg_studio_projects_brand_kit_same_business ON studio_projects;
CREATE TRIGGER trg_studio_projects_brand_kit_same_business
  BEFORE INSERT OR UPDATE ON studio_projects
  FOR EACH ROW EXECUTE FUNCTION enforce_same_business('studio_brand_kits', 'brand_kit_id');

-- ---------------------------------------------------------------------------
-- Version history (snapshots point at objects in studio-documents)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS studio_project_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  studio_project_id UUID NOT NULL REFERENCES studio_projects(id) ON DELETE CASCADE,
  revision INTEGER NOT NULL CHECK (revision >= 0),
  kind TEXT NOT NULL CHECK (kind IN ('auto', 'named', 'conflict', 'before-restore')),
  label TEXT CHECK (label IS NULL OR char_length(label) <= 160),
  document_path TEXT NOT NULL CHECK (char_length(document_path) <= 400),
  document_bytes INTEGER CHECK (document_bytes IS NULL OR document_bytes >= 0),
  duration_seconds NUMERIC(10,3),
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_studio_project_versions_project
  ON studio_project_versions (studio_project_id, created_at DESC);

DROP TRIGGER IF EXISTS trg_studio_project_versions_same_business ON studio_project_versions;
CREATE TRIGGER trg_studio_project_versions_same_business
  BEFORE INSERT OR UPDATE ON studio_project_versions
  FOR EACH ROW EXECUTE FUNCTION enforce_same_business('studio_projects', 'studio_project_id');

-- ---------------------------------------------------------------------------
-- Export history
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS studio_exports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  studio_project_id UUID NOT NULL REFERENCES studio_projects(id) ON DELETE CASCADE,
  -- Revision of the project document that was rendered (for "open the version the client saw").
  project_revision INTEGER,
  destination TEXT NOT NULL CHECK (destination IN ('project', 'library', 'download')),
  -- Client visibility chosen at export time (project destination only).
  visibility TEXT CHECK (visibility IS NULL OR visibility IN ('client', 'admin')),
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  media_asset_id UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  -- Client idempotency key so a retried upload never creates a second media row.
  client_token TEXT CHECK (client_token IS NULL OR char_length(client_token) <= 80),
  variant_label TEXT CHECK (variant_label IS NULL OR char_length(variant_label) <= 120),
  file_name TEXT CHECK (file_name IS NULL OR char_length(file_name) <= 255),
  file_size BIGINT CHECK (file_size IS NULL OR file_size >= 0),
  width INTEGER,
  height INTEGER,
  fps NUMERIC(6,3),
  duration_seconds NUMERIC(10,3),
  -- { codec, container, preset, branded, aspect, timelineMappable }
  settings JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (pg_column_size(settings) <= 16384),
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('uploading', 'completed', 'failed')),
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_studio_exports_project ON studio_exports (studio_project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_studio_exports_media ON studio_exports (media_asset_id) WHERE media_asset_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_studio_exports_client_token
  ON studio_exports (business_id, client_token) WHERE client_token IS NOT NULL;

DROP TRIGGER IF EXISTS trg_studio_exports_studio_project_same_business ON studio_exports;
CREATE TRIGGER trg_studio_exports_studio_project_same_business
  BEFORE INSERT OR UPDATE ON studio_exports
  FOR EACH ROW EXECUTE FUNCTION enforce_same_business('studio_projects', 'studio_project_id');
DROP TRIGGER IF EXISTS trg_studio_exports_project_same_business ON studio_exports;
CREATE TRIGGER trg_studio_exports_project_same_business
  BEFORE INSERT OR UPDATE ON studio_exports
  FOR EACH ROW EXECUTE FUNCTION enforce_same_business('projects', 'project_id');
DROP TRIGGER IF EXISTS trg_studio_exports_media_same_business ON studio_exports;
CREATE TRIGGER trg_studio_exports_media_same_business
  BEFORE INSERT OR UPDATE ON studio_exports
  FOR EACH ROW EXECUTE FUNCTION enforce_same_business('media_assets', 'media_asset_id');

-- ---------------------------------------------------------------------------
-- Business templates (saved from a project; client footage is never copied in)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS studio_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  description TEXT CHECK (description IS NULL OR char_length(description) <= 600),
  aspect TEXT NOT NULL DEFAULT '16:9' CHECK (aspect IN ('16:9', '9:16', '1:1', '4:5')),
  duration_seconds NUMERIC(10,3),
  -- Template definition: slots, pacing, graphics, transitions, grade, music. No media ids.
  definition JSONB NOT NULL CHECK (pg_column_size(definition) <= 262144),
  thumbnail_path TEXT CHECK (thumbnail_path IS NULL OR char_length(thumbnail_path) <= 400),
  source_studio_project_id UUID REFERENCES studio_projects(id) ON DELETE SET NULL,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_studio_templates_business ON studio_templates (business_id, updated_at DESC)
  WHERE deleted_at IS NULL;

DROP TRIGGER IF EXISTS trg_studio_templates_source_same_business ON studio_templates;
CREATE TRIGGER trg_studio_templates_source_same_business
  BEFORE INSERT OR UPDATE ON studio_templates
  FOR EACH ROW EXECUTE FUNCTION enforce_same_business('studio_projects', 'source_studio_project_id');

-- ---------------------------------------------------------------------------
-- Per-user preferences (favorite templates / music, workspace layout, performance)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS studio_user_preferences (
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  prefs JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (pg_column_size(prefs) <= 32768),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (business_id, user_id)
);

-- ---------------------------------------------------------------------------
-- RLS: server-only tables (see header).
-- ---------------------------------------------------------------------------
ALTER TABLE studio_brand_kits ENABLE ROW LEVEL SECURITY;
ALTER TABLE studio_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE studio_project_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE studio_exports ENABLE ROW LEVEL SECURITY;
ALTER TABLE studio_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE studio_user_preferences ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON studio_brand_kits FROM PUBLIC, anon, authenticated;
REVOKE ALL ON studio_projects FROM PUBLIC, anon, authenticated;
REVOKE ALL ON studio_project_versions FROM PUBLIC, anon, authenticated;
REVOKE ALL ON studio_exports FROM PUBLIC, anon, authenticated;
REVOKE ALL ON studio_templates FROM PUBLIC, anon, authenticated;
REVOKE ALL ON studio_user_preferences FROM PUBLIC, anon, authenticated;

GRANT ALL ON studio_brand_kits TO service_role;
GRANT ALL ON studio_projects TO service_role;
GRANT ALL ON studio_project_versions TO service_role;
GRANT ALL ON studio_exports TO service_role;
GRANT ALL ON studio_templates TO service_role;
GRANT ALL ON studio_user_preferences TO service_role;

-- ---------------------------------------------------------------------------
-- Private bucket for project documents, version snapshots, thumbnails and brand
-- kit images. Server routes write with the service role; nothing is public.
-- 25 MB cap per object (gzipped documents are typically < 1 MB).
-- ---------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'studio-documents', 'studio-documents', false, 26214400,
  ARRAY['application/gzip', 'image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;
