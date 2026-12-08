# Database and security

## Migration v153 (`supabase/migration-v153-studio.sql`)

Additive only (new tables, triggers, one private bucket); nothing existing is altered. Safe to re-run. **Not applied to any Supabase project yet** — see [DEPLOYMENT.md](DEPLOYMENT.md). Until it is applied, Studio pages show a "setup required" notice and APIs return 503 (`isStudioSchemaMissing`), so code can ship ahead of the migration.

| Table | Purpose | Notable columns / limits |
|---|---|---|
| `studio_projects` | One editing project | `revision` (optimistic concurrency), `document_path`, `settings` JSON ≤ 64 KB, `creation_mode`, `template_id` (built-in id or `custom:<uuid>`, ≤ 80 chars), `shootportal_project_id`, `brand_kit_id`, `archived_at`, `status` |
| `studio_project_versions` | Version history | `kind` auto / named / conflict / before-restore, `revision`, `document_path`, label ≤ 160 |
| `studio_exports` | Export history and delivery records | `destination` project / library / download, `visibility` client / admin, `media_asset_id`, `client_token` (unique per business: one media row per delivery even on retries), settings ≤ 16 KB |
| `studio_templates` | Saved business templates | `definition` JSON ≤ 256 KB (structure only), soft delete |
| `studio_brand_kits` | Business and client/agent brand kits | `kind` business / agent, `client_id`, `kit` JSON ≤ 64 KB |
| `studio_user_preferences` | Per-user favorites, performance preset | PK (`business_id`, `user_id`), prefs ≤ 32 KB |

Bucket `studio-documents`: private, 25 MB per object, `application/gzip`, JPEG, PNG, WebP only. Holds project documents (per revision), version snapshots, thumbnails and brand kit images. Rendered videos go to the existing `project-media` bucket as normal media assets.

## Tenant isolation

1. **Server-only tables.** RLS is enabled on all six tables with **no policies**, and `anon`/`authenticated`/`PUBLIC` have all privileges revoked; only `service_role` is granted. The browser can never query Studio tables directly, even with a valid user JWT.
2. **Every query goes through `TenantServiceClient`** (`createTenantServiceClient(businessId)`), which appends `business_id = <tenant>` to every select/update/delete and stamps it on inserts (refusing a mismatching value). Studio files are listed in `scripts/tenant-lint.ts` on that basis; tenant-lint reports no Studio findings.
3. **Database triggers** (`enforce_same_business`, from v30) reject any row whose foreign key points at another business: linked ShootPortal project, brand kit, client, media asset, source project of a template, and version/export rows of a project.
4. **Storage paths** are prefixed with the business id; signed URLs are created server-side only after the access checks below.

Verified in a throwaway Postgres 17 cluster (`npm run test:studio-migration`): applies twice cleanly; cross-business links are refused by the triggers; `anon` and `authenticated` get `permission denied` for select, insert and delete on every table; duplicate delivery tokens are rejected; length/enum checks hold; deleting a project removes its versions and exports and keeps templates made from it; the bucket is private with the limits above.

## Who can do what

| Action | Rule |
|---|---|
| Open Studio, list/create/edit projects | Owner, or staff with the **Media** area (`requireAdminApi({ area: "media" })`); plus the rollout gate for the business |
| See a project | Owner: all. Staff: projects they created, or linked to a ShootPortal project they can access (`canSeeStudioProject`) |
| Link a project / pick footage from ShootPortal | Same staff project scope as the rest of ShootPortal (`canAccessProject`, `canAccessMediaAsset`) |
| Deliver to a project | `media.upload` permission and access to that project; **Hidden from client** is the default |
| Deliver to the media library (no project) | Owner only (same rule as the media library) |
| Visible-to-client delivery | Creates a normal client-visible media asset; client notifications follow the project's existing delivery rules |
| Saved templates, brand kits | Business-wide for Studio users |

The nav item is hidden when Studio is off or the staff member lacks Media access, but every page and API route checks the gate and permissions itself.

## Input validation

- Project documents: gzip ≤ 4 MB, decompressed ≤ 48 MB (`gunzipSync` with `maxOutputLength`), must parse as an object with the expected top-level shape; media manifest validated entry by entry. Optimistic concurrency via `X-Studio-Base-Revision` (409 on mismatch); forced saves keep the overwritten copy as a conflict version.
- Thumbnails ≤ 400 KB; brand images detected by magic bytes (PNG/JPEG/WebP only, **no SVG**).
- Saved templates are re-sanitized on the server (`sanitizeCustomTemplateDefinition`): only known keys, bounded numbers and strings, no media ids, file names, thumbnails or source paths; text that came from property/agent details is stored as `{{tokens}}`. Templates never carry a previous client's footage or details.
- Delivery completion (`exports/complete`) verifies the uploaded object exists at the expected business path in storage before creating the media row; it is idempotent on `client_token` and `file_path`.
- File names are cleaned (`cleanVideoFileName`), names length-limited, UUIDs validated on every route.

## Privacy and third parties

- No AI or ML service is called. FreeCut's on-device ML features (transcription, captions, text-to-speech, AI scene search, upscaling, frame interpolation, tagging) have their runtimes stubbed out of the bundle and every entry point hidden, so nothing downloads models or runtimes from third-party CDNs.
- No paid render or transcoding service: decode, analysis, rendering and encoding run in the browser.
- Footage from the user's computer stays there unless they press **Back up footage** (shows size and storage use first).
- Service-role credentials are used only in server code (`src/lib/supabase/*`, API routes). The engine bundle contains no keys; it calls ShootPortal's own API with the user's session cookie.

## Offline worker (`public/studio-sw.js`)

- Opt-in per browser ("Open Studio without internet"), scoped to `/admin/studio`; the app-wide push worker at `/` is unaffected.
- Network first: online behaviour is unchanged. It keeps copies of Studio pages and static code only (`/_next/static`, `/studio-engine/assets`); it never caches API responses, signed media URLs or uploads.
- A redirect (signed out), 401, 403 or 404 for a page removes its copy. When a different user signs in on the same browser, the previous user's pages are deleted. Turning the option off unregisters the worker and deletes all copies.
- The panel recommends leaving it off on shared computers. Studio's working files (OPFS) are, by design, on the device; "Studio on this computer" shows them and can clear the rebuildable ones.
- Covered by `npm run test:studio-sw` (10 checks against the real worker file).
