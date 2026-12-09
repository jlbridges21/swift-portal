# Studio implementation report

Date: 2026-12-08 · Branch: `feature/shootportal-studio` · Upstream: FreeCut `5ceeeb38` (MIT)

## Summary

Studio is a browser-based video editor inside ShootPortal for real estate and drone media businesses. FreeCut (React 19, WebCodecs, WebGPU) is vendored as a separate bundle and mounted same-origin in a ShootPortal page (no iframe), with ShootPortal handling sign-in, tenancy, storage and delivery. On top of FreeCut, Studio adds: ShootPortal media import and cloud project sync with version history and conflict handling; Quick Edit and 15 templates driven by local footage analysis and beat detection; saved business templates; real stabilization, horizon leveling and planar boundary tracking (computer vision in a Web Worker, results as editable keyframes); speed-ramp presets; DJI color profiles and grading presets; brand kits; three-way delivery with *Hidden from client* by default; multi-version export with a branding review; client feedback → *Open in Studio*; an opt-in offline worker; storage and performance settings. No AI services and no server-side rendering are used.

Architecture decisions: separate engine bundle built at deploy time (keeps FreeCut's toolchain out of the Next app); OPFS as the working store with the cloud as the shared copy (fast local editing, offline-tolerant); server-only database tables behind the tenant client; every generated edit is an ordinary FreeCut timeline so users can change everything.

## Acceptance criteria

Statuses: **Verified** = implemented and tested in a browser or by automated tests · **Validation limitation** = implemented; the engine side was tested in the dev harness with the API mocked, or only automated/code-level checks were possible · **Partial** · **Blocked**.

| Criterion | Status | Evidence / limitation |
|---|---|---|
| Open Studio from the sidebar | Validation limitation | Nav item and gate code typechecked; harness does not include the admin shell |
| Create a Quick Edit project | Validation limitation | Wizard → editable 31 s edit verified in the harness; real `POST /projects` not run |
| Create a project from any template | Validation limitation | All 15 templates' rules unit-tested; a subset browser-tested; saved templates end to end in the harness |
| Create a blank advanced project | Validation limitation | Blank mode opens the editor in the harness |
| Import media organized by ShootPortal project | Validation limitation | Library panel by project verified with mocked API; real `/media` route untested |
| Import local video and audio | Validation limitation | FreeCut picker/drag-drop; not automated (native file dialogs) |
| Keep local footage off cloud storage by default | Verified (code) / limitation | Mirroring disabled; storage walk shows only library copies in OPFS; no upload without the explicit backup action |
| Optional footage backup to ShootPortal | Validation limitation | UI with storage impact; upload path not run against real storage |
| Edit supported 4K drone footage | Validation limitation | Synthetic 4K H.264 and 4K 10-bit HEVC imported, analysed, edited, rendered; no real DJI files tested |
| Generate and use proxies | Validation limitation | FreeCut proxies + presets toggle them; generation not timed |
| Actual stabilization | Verified | Real decode of a shaky clip: jitter −90%; unit tests on synthetic shake |
| Editable speed ramps | Verified | 9 presets + custom curve; ramp segments are normal editable clips; unit tests |
| DJI color corrections and grading | Verified | D-Log math matches reference code values (tests); presets applied in generated edits |
| Import custom LUTs | Validation limitation | `.cube` import → GPU LUT effect; not exercised with a real LUT file in this pass |
| Draw property boundaries | Verified | Boundary tool in harness; dashed strokes |
| Track boundaries through footage | Verified | 82/82 frames, 5.1% error vs ground truth; keyframes persisted |
| Tracked labels and graphics | Validation limitation | Same tracker (single-anchor mode); not browser-tested separately |
| Select and preview built-in licensed music | Verified | 20 CC0 tracks with provenance; used and played in generated edits |
| Upload own music | Validation limitation | FreeCut audio import; not automated |
| Automatically sync editing to music | Verified | Beat detection tests (±3 BPM, 40 ms); music starts on the first downbeat |
| Apply business and client branding | Validation limitation | Business brand + agent card in generated edits verified; client brand kit API untested |
| Automatically generate editable videos | Verified | Generated edits are ordinary timelines (clips, titles, transitions, keyframes) |
| Customize every generated decision | Verified | Same as above; roles/exclusions/pins before generation; Regenerate |
| Save reusable business templates | Verified (harness) | Save → start new video from it → identical structure |
| Automatically save progress | Verified (harness) | OPFS + mock cloud; in-flight-save race fixed and tested |
| Restore editing projects | Validation limitation | Version history UI and restore route; mock returns no versions |
| Recover from interrupted sessions | Verified (harness) | Reload recovers from OPFS/cloud reconcile |
| Export up to 4K 60 fps | Validation limitation | FreeCut supports it where the encoder does; only 1080p/30 renders were run |
| Branded and unbranded versions | Verified | Rendered files inspected: agent card only in branded |
| Multiple aspect ratios | Verified | Vertical rendered at 1080×1920 and inspected; square/portrait unit-tested |
| Export to project, client visible | Validation limitation | Deliver panel + completion route; mocked bridge only |
| Export to project, hidden from client | Validation limitation | Default verified in harness (`visibility: admin` recorded); real route untested |
| Export to media library (no project) | Validation limitation | Owner-only rule in route; mocked bridge only |
| Download locally without cloud upload | Validation limitation | Client-side download + history record; not exercised this pass |
| Reopen a project for client revisions | Validation limitation | *Open in Studio* on review pages with `?t=` seek; needs signed-in test |
| Access version history | Validation limitation | Snapshot POST verified (Regenerate); listing/restore against real API untested |
| Install ShootPortal as a PWA | Validation limitation | Existing ShootPortal manifest + quiet install button; not installed in testing |
| Continue editing offline | Validation limitation | Mid-session: status + local saves + push on reconnect; cold start: worker logic covered by 10 automated checks, not run on a signed-in page |
| No unauthorized external AI API usage | Verified | No AI packages or calls; ML runtimes stubbed and all ML UI hidden (found and fixed during review) |
| No unauthorized paid infrastructure | Verified | Rendering and analysis in the browser; no new services |
| No unauthorized music redistribution | Verified | CC0 only, provenance and SHA-256 in MUSIC_LICENSES.md |
| No known critical security vulnerabilities | Verified (review) | Independent review; all high/medium findings fixed on the branch (see Security review). A pre-existing weakness on main was found and is fixed here too |
| No known cross-tenant data leakage | Verified | Server-only tables, tenant client, triggers tested in Postgres; storage-key traversal fixed and tested |
| No destructive changes to production | Verified | No migration applied; nothing deployed to production; branch only |
| No critical regressions | Validation limitation | Root typecheck clean; Vercel preview build (full `next build`) green; changes to shared code are additive (optional upload endpoint, review page button, nav item); no signed-in regression pass |
| Builds, type checks, lint, tests | Verified | See below |
| Feature branch pushed | Verified | `origin/feature/shootportal-studio` |

## Test results

- Engine unit tests: 51/51 passed. Offline worker: 10/10. Storage key guard: passed. Migration v153 in throwaway Postgres 17: all checks passed.
- Typecheck: root `tsc --noEmit` clean; engine `tsc -p tsconfig.shootportal.json` clean.
- Lint: all changed app files clean. Repo-wide `eslint .` still has one pre-existing error on main (`src/components/admin/sites/seo/seo-dashboard.tsx`).
- Build: Vercel preview deployment for `58c5fbe` succeeded (full production `next build` + engine build). The earlier preview failure (engine devDependencies skipped under `NODE_ENV=production`) was fixed.
- Tenant-lint: no Studio findings. `verify-staff-scope-endpoints.ts` fails on main for 20 unrelated routes; Studio routes are outside its prefixes.
- End-to-end: dev-harness browser tests listed in [TESTING.md](TESTING.md). No signed-in end-to-end run (no staging database with v153).

## Security review

An independent read-only review covered all 23 Studio API routes, the Studio pages, the review-page change, the upload client change, the offline worker, the migration and the dev-only routes. Findings and what was done:

| Severity | Finding | Status |
|---|---|---|
| High | Storage key traversal: the shared prefix check (`isTenantPrefixedStoragePath`) accepted `A/../B/…`, which URL parsing collapses to business B's object. A business could register another business's file as its own media and mint signed URLs for it. **The same weakness exists on main today in `/api/media/upload/complete`.** | Fixed on this branch in the shared helper (`isSafeStorageKey`), so it also fixes the existing upload routes once merged; Studio delivery also requires the exact signed prefix. `npm run test:storage-key-guard` |
| Medium | Two windows saving the same base revision wrote the same object key; the losing save deleted the winner's document | Fixed: unique key per attempt, no overwrite |
| Low | Staff could list agent kits (client contact details) outside their scope and edit/delete shared kits and templates | Fixed: agent kits filtered by accessible clients; owner or creator only for changes |
| Low | Studio's original-file route skipped `media.download_originals`; 6-hour links | Fixed: permission required for staff; 1-hour links |
| Low | Upload actions required only `media.upload`, not the Media area | Fixed |
| Low | Export idempotency token not tied to project/user | Fixed |
| Low | Size/memory: 48 MB JSON cap, no precheck on versions POST, unlimited checkpoints/conflict copies | Fixed: 24 MB cap, Content-Length precheck, 100 named checkpoints, 20 copies per automatic kind |
| Low | Offline copies survived sign-out on shared computers | Fixed: sign-out marker cookie → caches deleted and worker unregistered (browser-verified) |
| Low | Studio bucket not counted toward storage limits; unused brand images not cleaned up | Open (documented in KNOWN_LIMITATIONS.md) |
| Info | Version label header could 500; restore didn't catch bad documents; export history showed out-of-scope project names | Fixed |
| Info | Previews have Studio on and share the production database | Open: protect previews or set `STUDIO_DISABLED=1` for Preview |

Checked and fine per the review: rollout gate on every route and page; tenant client on every query; signed URLs only after access checks; brand images by magic bytes (no SVG); gzip bombs capped; zod enums; the upload client's completion endpoint limited to same-origin `/api/` paths; dev routes 404 in production; no `dangerouslySetInnerHTML`; no secrets in client code or the built engine.

No known critical issues remain on this branch. The high-severity storage-key weakness is **live on main** (existing upload route) and should be fixed there independently of Studio.

## Performance

See [PERFORMANCE_BENCHMARKS.md](PERFORMANCE_BENCHMARKS.md): Apple M1 Pro, Chromium 156, synthetic footage. Editor opens in ≈1.6 s (warm cache); analysis of 11 clips ≈10 s; generation ≈15 s; stabilization 106 frames in 1.27 s; a 31 s 1080×1920 render ≈6–12 s.

## Music

20 tracks, all CC0 1.0, verified 2026-12-07 with archived source pages and checksums ([MUSIC_LICENSES.md](MUSIC_LICENSES.md)). No unresolved rights.

## Database and environment

- New migration: `supabase/migration-v153-studio.sql` (6 tables, triggers, private bucket). Tested only in an isolated throwaway Postgres; **not applied** to staging or production.
- Environment: none required. Optional `STUDIO_BETA_BUSINESS_IDS`, `STUDIO_ENABLED`, `STUDIO_DISABLED`, `STUDIO_ENGINE_SKIP` ([DEPLOYMENT.md](DEPLOYMENT.md)).
- Studio is on in previews by default; previews share the production database in this project.

## Manual test plan (preview + staging database)

1. **Open the preview**: the branch preview URL (Vercel → swift-portal → branch `feature/shootportal-studio`), signed in as a test business owner. The database it points at must have v153 applied (staging recommended).
2. **Enable Studio**: on previews it is already on. In production: add the business id to `STUDIO_BETA_BUSINESS_IDS` and redeploy.
3. **First automatic video**: Studio → Create video → Quick Edit → link a project → From ShootPortal: pick 8–15 clips → Analyze → fix any wrong labels → Continue → pick a type, length, music → Generate. Play it; change a clip, a title and the music.
4. **Template**: Templates tab → Luxury Estate → Use template → footage → Generate. Then Save as template, and start a new video from it under *Your business templates*.
5. **Advanced editor**: Create video → Advanced editor → drag clips in, trim, add a title, a transition, keyframes.
6. **Real 4K DJI footage**: import a 4K/60 H.264 clip and a 10-bit HEVC (D-Log M or HLG) clip from your computer. Note any capability warnings; play, scrub and export.
7. **Stabilization**: select a shaky clip → Stabilize → Auto stabilize; compare before/after; change Strength and Max crop.
8. **Speed ramp**: select a clip → Speed ramp → *Slow to fast*; play it; then the custom curve.
9. **Boundary tracking**: aerial clip → Boundary → draw the lot outline → close → Track; check flagged frames; add a label that follows it.
10. **Color**: Color tools → Camera profile DJI D-Log (or import DJI's D-Log M LUT) → a grading look → copy and paste to other clips; open scopes.
11. **Music**: Music tab → preview, favorite, add a track; import your own MP3.
12. **Each export destination**: Export video → after render: (a) Save to project, Hidden from client → check the project as admin and as the client (not visible); (b) Visible to client → client sees it and gets no email or notification from Studio; (c) Save to Media Library; (d) Download (check no upload in storage).
13. **Branded/unbranded**: Export → Export versions… → Vertical + 15 s teaser, Both → check the branding review → Create and render → deliver from Render queue → Exports; confirm the unbranded files have no agent card/logo.
14. **Offline and recovery**: while editing, turn off Wi-Fi: status shows Offline, keep editing, turn Wi-Fi on: it syncs. Close the tab mid-edit and reopen: nothing lost. Open the same project in a second browser and edit both: the conflict prompt appears. Optional: Studio → Storage → *Open Studio without internet*, open a project, go offline, reload.
15. **Install the PWA**: in Chrome/Edge, Studio page → *Install* (or the browser's install icon); open Studio from the installed app.

Also as a **staff** member with limited projects: confirm you only see Studio projects for your projects, cannot save to the general library, and cannot open another project's Studio URL.

## Release assessment

**Ready for manual review and internal beta testing on a preview with a staging database. Not production-ready**: the migration is unapplied, the real API has not been exercised end to end against a database, and real DJI footage and non-Mac hardware are unvalidated. Security review findings are fixed except the storage-quota accounting for the Studio bucket.
