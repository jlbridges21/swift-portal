# Deployment

Studio ships dark: merging this branch changes nothing for customers until both the migration is applied and the rollout gate is opened.

## Build

`npm run build` runs `scripts/studio/build-engine.mjs` before `next build`: `npm ci --include=dev` in `studio/engine` (only when its lockfile changed), engine typecheck, Vite+ build into `public/studio-engine/` (gitignored, ~21 MB, content-hashed), and `src/lib/studio/engine-manifest.generated.json`. Under Vercel's build conditions this takes ~10 s and ~1.7 GB of memory. `STUDIO_ENGINE_SKIP=1` skips it (the editor page then shows a "not built" notice).

`next.config.js` excludes `public/studio-engine` and `public/studio-music` from serverless function bundles and sets long-lived caching for the hashed engine assets, daily revalidation for music, and `no-cache` for `/studio-sw.js`.

The 20 music files (52 MB) are committed under `public/studio-music/` and served as static files.

## Environment variables

| Variable | Effect |
|---|---|
| *(none set)* | Studio is **on** in local development and on Vercel **preview** deployments, **off** in production |
| `STUDIO_BETA_BUSINESS_IDS=<uuid>,<uuid>` | Production: on only for these businesses (internal testers) |
| `STUDIO_ENABLED=1` | Production: on for every business |
| `STUDIO_DISABLED=1` | Off everywhere, including previews (kill switch) |
| `STUDIO_ENGINE_SKIP=1` | Build without the engine (for unrelated CI jobs) |

No new secrets. Studio uses the existing Supabase service client on the server.

**Preview deployments share the production database** in this project's Vercel setup. Studio is on in previews, so anyone who signs in to a preview with a real account can create Studio data in the production database once v153 is applied there. Set `STUDIO_DISABLED=1` for the Preview environment if that is not wanted, or point previews at a staging database.

## Migration v153

Not applied anywhere. Apply it manually (as with other ShootPortal migrations), staging first:

1. Run `npm run test:studio-migration` locally (throwaway cluster) to confirm the file.
2. Apply `supabase/migration-v153-studio.sql` in the Supabase SQL editor of the staging project. It is additive and re-runnable; it creates six tables, triggers, and the private `studio-documents` bucket.
3. Check in the dashboard: the six `studio_*` tables have RLS enabled and no policies; the bucket is private.
4. Open Studio on a preview pointed at staging and run the manual test plan in [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md).
5. Apply to production only when releasing.

Until v153 is applied, Studio shows "Studio needs a one-time database update (migration v153) before it can save projects." and API routes that need the tables return 503.

## Rollout

1. Merge with no Studio variables set in Production (Studio stays off).
2. Apply v153 to production.
3. Add internal business ids to `STUDIO_BETA_BUSINESS_IDS`, redeploy, test with real footage and real deliveries.
4. Widen the beta list, then `STUDIO_ENABLED=1`.

## Rollback

- Turn Studio off: remove `STUDIO_ENABLED`/`STUDIO_BETA_BUSINESS_IDS` or set `STUDIO_DISABLED=1` and redeploy. Pages 404, APIs refuse, the nav item disappears. Delivered videos stay in projects and the media library as normal media assets.
- Users' local working files stay in their browsers; nothing breaks if Studio is off.
- The migration does not need reverting. If the tables must go, the rollback statements are at the top of `migration-v153-studio.sql` (drop tables; empty and delete the `studio-documents` bucket). This deletes all Studio projects and versions.
- Offline worker: browsers that opted in keep a worker scoped to `/admin/studio`. It is network-first, so it does nothing harmful when Studio is off; it unregisters when the user turns offline mode off. To force removal, serve a `studio-sw.js` that calls `self.registration.unregister()`.
