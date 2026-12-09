# Testing

## Automated

| Command | What it checks | Result (2026-12-08) |
|---|---|---|
| `npm run test:studio-engine` | 64 engine unit tests: automatic proxy rule, progress-bar fill animation, shot-type guesses (drone clay lot, sunset, interior, aerial vs. exterior, camera makes), listing details always placed, photo hold and beat montage, stabilization on synthetic shake (>75% jitter reduction, pan preserved), planar tracking under perspective (<1.5 px), RANSAC, Lucas–Kanade, horizon (±0.5°), D-Log reference code values, beat tempo/phase (±3 BPM, 40 ms), template composition rules, saved-template slot filling, output versions (unbranded, reframing, boundary mapping, teaser cuts, branding review, presets), sync reconcile, ramps, template sanitizer, media manifest, performance presets | 64 passed |
| `npm run test:studio-sw` | The real offline worker against mocked caches/fetch: network-first, offline copies, offline list (escaped), sign-in redirects/404 forget copies, static code, never intercepting API/media/other pages/POSTs, user switch, pruning, clear | 10 passed |
| `npm run test:storage-key-guard` | Storage key guard: generated keys accepted; traversal, `//`, `%`, `?`, `#`, backslashes and other businesses rejected | Passed |
| `npm run test:studio-migration` | Migration v153 in a throwaway local Postgres 17: re-runnable, tenant-integrity triggers, anon/authenticated refused, idempotency tokens, checks, cascades, private bucket | All checks passed |
| `npx tsc --noEmit` (root) and `npm run studio:engine` (engine typecheck + build) | Types | Clean |
| `npx eslint` on all changed app files | Lint | Clean (the repo-wide lint has a pre-existing error in `src/components/admin/sites/seo/seo-dashboard.tsx` from main) |
| `npx tsx scripts/tenant-lint.ts` | Tenant scoping heuristics | No Studio findings (179 pre-existing elsewhere) |

## Browser tests performed (dev harness, Chromium 156, M1 Pro)

The dev harness (`/dev/studio-harness`) mounts the real landing page and the real engine against an in-browser mock of `/api/admin/studio` (documents in localStorage, simulated uploads). Performed and passed:

1. Landing: create modal, template gallery (built-in and saved templates), search/filter, storage panel measurements matching the on-disk walk.
2. Import 11 library fixtures (4K H.264, 4K 10-bit HEVC, shaky, interiors/exteriors/details); analysis; role review.
3. Quick Edit: 31 s editable timeline (10 clips, grades, music starting on the first downbeat, titles, transitions); playback.
4. Autosave to the mock cloud; reload recovers from OPFS/cloud; keyframes added during an in-flight save are kept.
5. Stabilization on the shaky clip (numbers in PERFORMANCE_BENCHMARKS.md); horizon; speed ramps; color tools.
6. Boundary tracking against ground truth; boundary keyframes persisted.
7. Export versions: vertical 9:16 + 15 s teaser × branded/unbranded with the Website preset → 4 renders, one at a time. Frames from the rendered files confirm 1080×1920 cover framing, address title kept in both, agent card only in the branded version. Version tabs saved in the cloud document.
8. Deliver from Render queue → Exports: Save to a project defaulted to *Hidden from client* and recorded `visibility: admin`; file name uses the version name.
9. Save as template → starting a new video from that saved template → output matches the saved structure (10 slots, same lengths, transitions in the same slots, saved looks, template music, filled titles, boundaries excluded); create modal sends `custom:<uuid>`.
10. Regenerate: current edit saved to Version history, setup reopened with the same footage, different variation produced.
11. Performance preset applied at boot (Automatic → Best quality on this Mac).
12. Offline toggle registers `/studio-sw.js` at scope `/admin/studio`; an unauthenticated visit to `/admin/studio` still redirects to `/login` through the worker, and nothing is cached.
13. Dialogs, menus and tooltips render above the editor (z-index fix found in this testing).
14. No ML features are offered: media card menu shows only Proxy/Delete, text clip menu has no text-to-speech, no scene-search view, no AI settings (these were visible and non-functional before; fixed).
15. Signing out clears Studio's offline copies and unregisters the worker (marker cookie → next page load).

## Not yet tested (needs a signed-in browser against a database with v153 applied)

- The real API routes end to end (only typechecked, linted and reviewed; the harness mocks them).
- Delivery into a real project (upload, media row, client visibility, and that no client email is sent) and the review page's **Open in Studio** button with `?t=` seeking.
- Cross-device open with library re-download and relink of local footage on a second computer.
- Conflict flow between two browsers on the real API (logic is unit-tested and exercised with the mock).
- Offline cold start of `/admin/studio/edit/<id>` with the worker controlling a real signed-in page.
- Staff accounts with restricted project scope.
- Safari, Firefox, Windows, low-memory machines, long projects.

See [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md) for the manual test plan to run on a Vercel preview with a staging database.
