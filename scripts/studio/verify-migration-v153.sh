#!/usr/bin/env bash
# Apply supabase/migration-v153-studio.sql to a THROWAWAY local Postgres cluster
# (never a Supabase project) and check tenant isolation, grants, constraints and
# re-run safety. Needs local Postgres binaries (initdb, pg_ctl, psql).
#
#   bash scripts/studio/verify-migration-v153.sh [work-dir]
#
# The cluster lives in work-dir (default: a mktemp dir) and is deleted afterwards.
set -euo pipefail
# Postgres on macOS refuses to start without a valid locale in the environment.
export LC_ALL="${LC_ALL:-C}"

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
MIGRATION="$ROOT/supabase/migration-v153-studio.sql"
TENANT_FN="$ROOT/supabase/migration-v30-tenant-integrity.sql"
PG_BIN="${PG_BIN:-$(dirname "$(command -v initdb)")}"
WORK="${1:-$(mktemp -d)}"
PORT="${PGPORT_TEST:-55433}"
DATA="$WORK/data"
SOCK="$WORK/sock"

cleanup() {
  "$PG_BIN/pg_ctl" -D "$DATA" -m immediate stop >/dev/null 2>&1 || true
  rm -rf "$DATA" "$SOCK"
}
trap cleanup EXIT

mkdir -p "$SOCK"
"$PG_BIN/initdb" -D "$DATA" -U postgres -A trust -E UTF8 --locale=C >/dev/null
"$PG_BIN/pg_ctl" -D "$DATA" -o "-p $PORT -k $SOCK -c listen_addresses=''" -l "$WORK/pg.log" -w start >/dev/null

export PGOPTIONS="-c client_min_messages=warning"
PSQL=("$PG_BIN/psql" -h "$SOCK" -p "$PORT" -U postgres -d postgres -v ON_ERROR_STOP=1 -q -X)

# --- Stubs for what the migration references (shapes match production columns used) ---
"${PSQL[@]}" <<'SQL'
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE ROLE anon NOLOGIN;
CREATE ROLE authenticated NOLOGIN;
CREATE ROLE service_role NOLOGIN BYPASSRLS;
CREATE TABLE businesses (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name TEXT);
CREATE TABLE profiles (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), business_id UUID REFERENCES businesses(id));
CREATE TABLE clients (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), business_id UUID NOT NULL REFERENCES businesses(id));
CREATE TABLE projects (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), business_id UUID NOT NULL REFERENCES businesses(id));
CREATE TABLE media_assets (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), business_id UUID NOT NULL REFERENCES businesses(id));
CREATE SCHEMA storage;
CREATE TABLE storage.buckets (id TEXT PRIMARY KEY, name TEXT NOT NULL, public BOOLEAN DEFAULT false, file_size_limit BIGINT, allowed_mime_types TEXT[]);
-- As on Supabase: the server role can use existing tables; the API roles can use the schema.
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
SQL

# The real tenant-integrity trigger function from v30.
awk '/CREATE OR REPLACE FUNCTION enforce_same_business\(\)/,/^\$\$;/' "$TENANT_FN" | "${PSQL[@]}"

# --- Apply twice: the migration must be re-runnable ---
"${PSQL[@]}" -f "$MIGRATION"
"${PSQL[@]}" -f "$MIGRATION"
echo "  ✓ migration applies cleanly and re-runs without errors"

"${PSQL[@]}" <<'SQL'
\set QUIET on
DO $$
DECLARE
  a UUID; b UUID; pa UUID; pb UUID; ma UUID; mb UUID; ua UUID; ub UUID; ca UUID; cb UUID;
  sp UUID; kit_b UUID; n INT; failed BOOLEAN;
BEGIN
  INSERT INTO businesses (name) VALUES ('A') RETURNING id INTO a;
  INSERT INTO businesses (name) VALUES ('B') RETURNING id INTO b;
  INSERT INTO profiles (business_id) VALUES (a) RETURNING id INTO ua;
  INSERT INTO profiles (business_id) VALUES (b) RETURNING id INTO ub;
  INSERT INTO projects (business_id) VALUES (a) RETURNING id INTO pa;
  INSERT INTO projects (business_id) VALUES (b) RETURNING id INTO pb;
  INSERT INTO media_assets (business_id) VALUES (a) RETURNING id INTO ma;
  INSERT INTO media_assets (business_id) VALUES (b) RETURNING id INTO mb;
  INSERT INTO clients (business_id) VALUES (a) RETURNING id INTO ca;
  INSERT INTO clients (business_id) VALUES (b) RETURNING id INTO cb;

  -- RLS on, with no policies: only the server (service role) can read or write.
  SELECT count(*) INTO n FROM pg_class WHERE relname LIKE 'studio\_%' ESCAPE '\' AND relkind = 'r' AND relrowsecurity;
  IF n <> 6 THEN RAISE EXCEPTION 'expected RLS on 6 studio tables, got %', n; END IF;
  SELECT count(*) INTO n FROM pg_policies WHERE tablename LIKE 'studio\_%' ESCAPE '\';
  IF n <> 0 THEN RAISE EXCEPTION 'expected no RLS policies, got %', n; END IF;

  -- Linking a project from business A to business B's ShootPortal project must fail.
  failed := false;
  BEGIN
    INSERT INTO studio_projects (business_id, name, shootportal_project_id) VALUES (a, 'x', pb);
  EXCEPTION WHEN others THEN failed := SQLERRM LIKE '%tenant integrity%';
  END;
  IF NOT failed THEN RAISE EXCEPTION 'cross-business shootportal_project_id was allowed'; END IF;

  INSERT INTO studio_projects (business_id, name, shootportal_project_id, template_id, created_by)
  VALUES (a, 'Lake House', pa, 'custom:' || gen_random_uuid(), ua) RETURNING id INTO sp;

  -- Brand kit from another business.
  INSERT INTO studio_brand_kits (business_id, kind, name, client_id) VALUES (b, 'agent', 'B kit', cb) RETURNING id INTO kit_b;
  failed := false;
  BEGIN
    UPDATE studio_projects SET brand_kit_id = kit_b WHERE id = sp;
  EXCEPTION WHEN others THEN failed := SQLERRM LIKE '%tenant integrity%';
  END;
  IF NOT failed THEN RAISE EXCEPTION 'cross-business brand_kit_id was allowed'; END IF;
  failed := false;
  BEGIN
    INSERT INTO studio_brand_kits (business_id, kind, name, client_id) VALUES (a, 'agent', 'bad', cb);
  EXCEPTION WHEN others THEN failed := SQLERRM LIKE '%tenant integrity%';
  END;
  IF NOT failed THEN RAISE EXCEPTION 'brand kit for another business''s client was allowed'; END IF;

  -- Versions / exports / templates must belong to the same business as the project.
  failed := false;
  BEGIN
    INSERT INTO studio_project_versions (business_id, studio_project_id, revision, kind, document_path)
    VALUES (b, sp, 1, 'auto', 'x');
  EXCEPTION WHEN others THEN failed := SQLERRM LIKE '%tenant integrity%';
  END;
  IF NOT failed THEN RAISE EXCEPTION 'cross-business version was allowed'; END IF;
  failed := false;
  BEGIN
    INSERT INTO studio_exports (business_id, studio_project_id, destination, media_asset_id)
    VALUES (a, sp, 'project', mb);
  EXCEPTION WHEN others THEN failed := SQLERRM LIKE '%tenant integrity%';
  END;
  IF NOT failed THEN RAISE EXCEPTION 'export pointing at another business''s media was allowed'; END IF;
  failed := false;
  BEGIN
    INSERT INTO studio_templates (business_id, name, aspect, definition, source_studio_project_id)
    VALUES (b, 't', '16:9', '{}'::jsonb, sp);
  EXCEPTION WHEN others THEN failed := SQLERRM LIKE '%tenant integrity%';
  END;
  IF NOT failed THEN RAISE EXCEPTION 'template sourced from another business''s project was allowed'; END IF;

  -- Valid rows.
  INSERT INTO studio_project_versions (business_id, studio_project_id, revision, kind, document_path) VALUES (a, sp, 1, 'auto', 'a/1.json.gz');
  INSERT INTO studio_exports (business_id, studio_project_id, destination, visibility, project_id, media_asset_id, client_token)
  VALUES (a, sp, 'project', 'admin', pa, ma, 'sp-token-1');
  INSERT INTO studio_templates (business_id, name, aspect, definition, source_studio_project_id) VALUES (a, 't', '16:9', '{"version":1}'::jsonb, sp);

  -- Retry with the same idempotency token is rejected (one media row per delivery).
  failed := false;
  BEGIN
    INSERT INTO studio_exports (business_id, studio_project_id, destination, client_token) VALUES (a, sp, 'download', 'sp-token-1');
  EXCEPTION WHEN unique_violation THEN failed := true;
  END;
  IF NOT failed THEN RAISE EXCEPTION 'duplicate client_token was allowed'; END IF;

  -- Constraints.
  failed := false;
  BEGIN
    UPDATE studio_projects SET template_id = repeat('x', 81) WHERE id = sp;
  EXCEPTION WHEN check_violation THEN failed := true;
  END;
  IF NOT failed THEN RAISE EXCEPTION 'template_id over 80 chars was allowed'; END IF;
  failed := false;
  BEGIN
    INSERT INTO studio_exports (business_id, studio_project_id, destination) VALUES (a, sp, 'email');
  EXCEPTION WHEN check_violation THEN failed := true;
  END;
  IF NOT failed THEN RAISE EXCEPTION 'unknown export destination was allowed'; END IF;

  -- Preferences upsert target used by the API (business_id, user_id).
  INSERT INTO studio_user_preferences (business_id, user_id, prefs) VALUES (a, ua, '{"performance":"auto"}')
  ON CONFLICT (business_id, user_id) DO UPDATE SET prefs = EXCLUDED.prefs;
  INSERT INTO studio_user_preferences (business_id, user_id, prefs) VALUES (a, ua, '{"performance":"balanced"}')
  ON CONFLICT (business_id, user_id) DO UPDATE SET prefs = EXCLUDED.prefs;
  SELECT count(*) INTO n FROM studio_user_preferences WHERE user_id = ua;
  IF n <> 1 THEN RAISE EXCEPTION 'preferences upsert created % rows', n; END IF;

  -- Deleting the editing project removes its versions and exports, keeps the template.
  DELETE FROM studio_projects WHERE id = sp;
  SELECT count(*) INTO n FROM studio_project_versions WHERE studio_project_id = sp;
  IF n <> 0 THEN RAISE EXCEPTION 'versions survived project delete'; END IF;
  SELECT count(*) INTO n FROM studio_exports WHERE studio_project_id = sp;
  IF n <> 0 THEN RAISE EXCEPTION 'exports survived project delete'; END IF;
  SELECT count(*) INTO n FROM studio_templates WHERE business_id = a AND source_studio_project_id IS NULL;
  IF n <> 1 THEN RAISE EXCEPTION 'template should survive with source cleared'; END IF;

  -- Private bucket with limits.
  SELECT count(*) INTO n FROM storage.buckets
  WHERE id = 'studio-documents' AND public = false AND file_size_limit = 26214400 AND 'application/gzip' = ANY(allowed_mime_types);
  IF n <> 1 THEN RAISE EXCEPTION 'studio-documents bucket missing or public'; END IF;
END $$;
SQL
echo "  ✓ tenant integrity, idempotency tokens, constraints, cascades and private bucket"

# anon / authenticated get nothing, even with RLS bypassed by a policy-less table.
for role in anon authenticated; do
  for table in studio_projects studio_project_versions studio_exports studio_templates studio_brand_kits studio_user_preferences; do
    # Must fail for lack of privileges (not some other error).
    for stmt in "SELECT 1 FROM $table LIMIT 1" "INSERT INTO $table DEFAULT VALUES" "DELETE FROM $table"; do
      out="$("${PSQL[@]}" -c "SET ROLE $role; $stmt;" 2>&1 || true)"
      if [[ "$out" != *"permission denied"* ]]; then
        echo "  ✗ $role: '$stmt' was not refused ($out)" >&2
        exit 1
      fi
    done
  done
done
echo "  ✓ anon and authenticated cannot read or write any Studio table"

"${PSQL[@]}" -c "SET ROLE service_role; SELECT count(*) FROM studio_projects; INSERT INTO studio_user_preferences (business_id, user_id, prefs) SELECT business_id, id, '{}' FROM profiles WHERE business_id IS NOT NULL ON CONFLICT DO NOTHING;" >/dev/null
echo "  ✓ service role (server routes) can read and write"

echo "migration v153: all checks passed (throwaway cluster removed)"
