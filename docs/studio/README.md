# ShootPortal Studio

Studio is a video editor inside ShootPortal (sidebar: **Studio**, route `/admin/studio`). Photographers and drone pilots make listing videos three ways: **Quick Edit** (automatic first cut), **Start from Template** (15 built-in templates plus their own saved templates) or the **Advanced Editor** (full multi-track timeline). They then deliver straight to a ShootPortal project, the media library, or download.

The editor is the open-source **FreeCut** engine (MIT), vendored in `studio/engine/` and built into `public/studio-engine/`. It runs entirely in the browser (WebCodecs + WebGPU). Footage is decoded, analysed, edited and rendered on the user's computer. Nothing is sent to an AI service, and nothing is rendered on a server.

**Status: feature branch `feature/shootportal-studio`, not released.** Studio is off in production until `STUDIO_ENABLED=1` or a business is listed in `STUDIO_BETA_BUSINESS_IDS`, and migration v153 has not been applied to any Supabase project. See [DEPLOYMENT.md](DEPLOYMENT.md).

## Documents

| Document | What it covers |
|---|---|
| [USER_GUIDE.md](USER_GUIDE.md) | How to use Studio, for customers and support |
| [ARCHITECTURE.md](ARCHITECTURE.md) | How the pieces fit: Next.js host, engine bundle, storage, sync |
| [FREECUT_INTEGRATION.md](FREECUT_INTEGRATION.md) | Upstream pin, licence, what was removed or patched, how to update |
| [MEDIA_PROCESSING.md](MEDIA_PROCESSING.md) | Import, proxies, analysis, stabilization, tracking, color, beats, export |
| [DATABASE_AND_SECURITY.md](DATABASE_AND_SECURITY.md) | Tables, RLS posture, tenant isolation, permissions, storage, offline worker |
| [MUSIC_LICENSES.md](MUSIC_LICENSES.md) | The 20 CC0 tracks, provenance and checksums |
| [PERFORMANCE_BENCHMARKS.md](PERFORMANCE_BENCHMARKS.md) | What was measured, on what, and what was not |
| [TESTING.md](TESTING.md) | Automated checks, browser tests performed, gaps |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Environment variables, migration, rollout and rollback |
| [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md) | What Studio does not do (yet) and why |
| [IMPLEMENTATION_CHECKLIST.md](IMPLEMENTATION_CHECKLIST.md) | Item-by-item status |
| [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md) | Acceptance criteria status and manual test plan |

## Run it locally

```bash
npm run dev
```

`npm run dev` and `npm run build` build the engine first (`scripts/studio/build-engine.mjs`, cached by source hash; set `STUDIO_ENGINE_SKIP=1` to skip). Studio is always on in development.

Without a ShootPortal login or database, use the dev harness (mocked API, simulated uploads, real engine):

- `/dev/studio-harness?view=home` — landing page
- `/dev/studio-harness?view=editor&mode=quick&project=<uuid>` — Quick Edit on a new project
- `/dev/studio-harness?view=editor&mode=template&template=luxury-estate&project=<uuid>`

Synthetic test footage (generated, no real client media): `bash scripts/studio/make-fixtures.sh` → `.studio-fixtures/` (gitignored).

## Tests

```bash
npm run test:studio-engine      # 51 engine unit tests (CV, beats, compose, versions, sync, …)
npm run test:studio-sw          # offline worker, 10 checks against mocked caches/fetch
npm run test:studio-migration   # migration v153 in a throwaway local Postgres
```

See [TESTING.md](TESTING.md) for the browser tests that were run and what still needs a signed-in check.

## Where the code is

| Path | What |
|---|---|
| `studio/engine/` | Vendored FreeCut + `src/shootportal/` (all ShootPortal additions inside the engine) |
| `src/app/admin/studio/` | Landing page and editor page |
| `src/app/api/admin/studio/` | 23 API routes (projects, documents, versions, exports, media, templates, brand kits, music, preferences) |
| `src/lib/studio/` | Server helpers, rollout gate, shared types, catalog (templates, styles, grades, speed ramps, music) |
| `src/components/studio/` | Landing UI, template gallery, editor host, storage panel |
| `supabase/migration-v153-studio.sql` | Tables, triggers, RLS posture, private bucket |
| `public/studio-music/` | 20 CC0 music tracks |
| `public/studio-sw.js` | Opt-in offline worker, scoped to `/admin/studio` |
