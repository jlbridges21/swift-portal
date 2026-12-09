# Studio architecture

## Overview

```
 Browser                                                          Server (Next.js on Vercel)
┌──────────────────────────────────────────────────────────┐    ┌──────────────────────────────────┐
│ /admin/studio  (Next page, React)                        │    │ studioRouteContext()             │
│   StudioHome: create, list, rename, duplicate, delete,   │◄──►│  • requireAdminApi area "media"  │
│   archive, templates, export history, storage panel      │    │  • studioEnabledFor(businessId)  │
│                                                          │    │  • TenantServiceClient (db)      │
│ /admin/studio/edit/[id]  (Next page)                     │    │                                  │
│   StudioEditorHost ── loads /studio-engine/<hash>.js ──┐ │    │ /api/admin/studio/*  (23 routes) │
│   window.ShootPortalStudio.mount(el, hostConfig)       │ │    │  projects, document (gzip PUT),  │
│ ┌──────────────────────────────────────────────────────▼┐│    │  versions, exports/complete,     │
│ │ FreeCut engine (React 19, Zustand, mediabunny,        ││    │  media (signed URLs), templates, │
│ │ WebCodecs, WebGPU) + src/shootportal/*                ││    │  brand kits, music, preferences  │
│ │  • memory router pinned to /editor/<id>               ││    └──────────────┬───────────────────┘
│ │  • OPFS workspace shootportal-studio/<businessId>     ││                   │
│ │  • autosave → OPFS → gzip PUT to cloud (revision)     ││    ┌──────────────▼───────────────────┐
│ │  • CV worker (stabilize, track, horizon)              ││    │ Supabase                          │
│ │  • render queue (one job at a time) → OPFS exports    ││    │  studio_* tables (server-only)    │
│ │  • Deliver → ShootPortal resumable upload             ││    │  studio-documents bucket (private)│
│ └───────────────────────────────────────────────────────┘│    │  project-media bucket (existing)  │
└──────────────────────────────────────────────────────────┘    └──────────────────────────────────┘
```

## The engine is a separate bundle, mounted in-page

- `studio/engine/` is a separate npm package (its own lockfile) built with Vite+ (`vite.shootportal.config.ts`) into `public/studio-engine/` with content-hashed file names. `scripts/studio/build-engine.mjs` installs (`npm ci --include=dev`), typechecks (`tsconfig.shootportal.json`) and builds it, then writes `src/lib/studio/engine-manifest.generated.json` (entry + CSS paths). The build is skipped when sources are unchanged.
- The editor page reads the manifest server-side, injects the engine's CSS, imports the entry module and calls `window.ShootPortalStudio.mount(element, config)`. No iframe and no redirect to freecut.net: the engine runs same-origin in ShootPortal's page, behind ShootPortal's auth.
- The root Next app never compiles engine sources (`tsconfig.json` and ESLint exclude `studio/`; Tailwind is told `@source not "../../studio"`).
- `#sp-studio-root` is a fixed full-viewport layer (z-index 40). The admin shell renders no chrome on `/admin/studio/edit/*`, and the engine's own dialogs/menus (Radix, portaled to `<body>` at z-50) sit above it.

## Host config and bridge (`studio/engine/src/shootportal/host.ts`)

The server builds a `StudioHostConfig` per page load: project id, business id, user, brand (business name, logo, colors, contact), the cloud copy of the project (document, media manifest, revision, size, fps, linked ShootPortal project, creation mode, template id), feature switches, permissions (`saveToProject`, `saveToLibrary`), optional `initialAction` and `seekSeconds` (from `?t=`). The host also passes a bridge with `uploadExport` (ShootPortal's resumable media upload with a Studio completion endpoint), `uploadFootage` (optional cloud backup) and `storageSummary`. The engine never reads globals or cookies itself; API calls go through `hostApi()` to `/api/admin/studio/*` with the user's session cookie.

## Storage and sync

| Where | What |
|---|---|
| OPFS `shootportal-studio/<businessId>/projects/<id>` | The FreeCut project (timeline, sequences, keyframes) and `exports/` (renders) |
| OPFS `shootportal-studio/<businessId>/media` | Media metadata, thumbnails; linked handles for local originals (never copied) |
| OPFS `shootportal-studio/<businessId>/sp-cache/asset/<id>` | Downloaded copies of ShootPortal library media |
| OPFS root `proxies/`, `filmstrips/`, `waveforms/` | FreeCut's derived files (rebuildable) |
| `studio-documents` bucket | gzip `{document, mediaManifest, durationSeconds}` per revision + snapshots + thumbnails |
| `studio_projects` row | Name, status, revision, document path, settings, links |

Save path (`cloud-sync.ts`): any change to items, keyframes, transitions, markers, compositions (version tabs) or the sequence list bumps a change counter → local save to OPFS (debounced) → cloud push (gzip PUT with `X-Studio-Base-Revision`). A save that started before a later edit re-runs, so nothing is marked clean too early. The server rejects stale bases with 409 → the toolbar shows "Saved elsewhere" with *Keep mine* (forced push, server keeps the other copy as a conflict version) or *Load theirs*. Every 15 minutes the server keeps an automatic version; users add named checkpoints; restoring a version first saves a before-restore version.

Opening a project (`project-hydrate.ts`) reconciles OPFS and cloud copies by revision and content hash (`sync-state.ts`): the newer side wins; when both changed, the local copy is preserved in Version history. The media manifest maps media ids to their source (ShootPortal library asset, local file name/size/date, built-in music track, brand asset) so another computer can re-download library media under the same ids and mark local-only footage as missing for **Relink**.

## Generation (Quick Edit, templates)

`wizard/setup-wizard.tsx` → `analysis/` (per-clip sampling in a worker: exposure, sharpness, motion, shake, scene cuts, role guess, perceptual hash) → `generator/compose.ts` (built-in templates: sections, roles, pacing, beat snapping; seeded and deterministic) or `generator/compose-custom.ts` (saved business templates: fixed slots) → `generator/build-timeline.ts`, which builds an ordinary editable FreeCut timeline through FreeCut's headless edit operations (`applyOp`). Every clip, title, transition, grade and keyframe is a normal timeline element. Regenerate saves the current edit to Version history and re-runs with a new seed.

## Pro tools

`cv/` (feature detection, pyramidal Lucas–Kanade, RANSAC similarity/homography, trajectory smoothing, planar tracking, Hough horizon) runs in a Web Worker on frames decoded with mediabunny. Results become standard FreeCut keyframes (transform for stabilization/leveling, path-vertex positions for tracked boundaries) so they render identically in preview and export. Details in [MEDIA_PROCESSING.md](MEDIA_PROCESSING.md).

## Export and delivery

FreeCut's export dialog and render queue are used as is (codec fallback, progress, cancel, retry). Studio adds:
- **Deliver** after a render, and on every file in Render queue → Exports: *Save to a project* (Hidden from client by default, or Visible), *Save to Media Library*, or *Download* (no upload). One upload per destination, idempotent by token; the rendered blob is reused, never rendered twice.
- **Export versions**: unbranded / vertical / square / portrait / 15 s / 30 s variants become sequence tabs built from copies of the Main timeline (`export/versions.ts`), reviewed for branding, then queued; the queue renders one job at a time.

## Rollout gate

`src/lib/studio/config.ts`: on in development and Vercel previews; in production only with `STUDIO_ENABLED=1` or the business in `STUDIO_BETA_BUSINESS_IDS`; `STUDIO_DISABLED=1` forces off everywhere. Every Studio page and API route checks it (the nav item is a convenience, not the protection).
