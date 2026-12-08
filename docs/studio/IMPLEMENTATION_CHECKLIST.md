# ShootPortal Studio — implementation checklist

Branch: `feature/shootportal-studio` (worktree `../swift-portal-studio`). Upstream engine: FreeCut `5ceeeb388eef5423640b7db157706274bf1b8165` vendored in `studio/engine/`.

Status keys: `[x]` done and verified · `[~]` done, validation limited (usually: verified in the dev harness with the API mocked, not yet against a real database) · `[-]` partial · `[ ]` not started · `[!]` blocked

Recovery note for a new context: read this file, [ARCHITECTURE.md](ARCHITECTURE.md), then `git log --oneline origin/main..HEAD`.

## Phase 1 — Discovery and foundation
- [x] Inspect ShootPortal (admin shell, media, uploads, tenancy) and FreeCut (storage, router, media, export)
- [x] Worktree + branch; existing uncommitted work in the main checkout untouched
- [x] Vendor FreeCut @5ceeeb38 unmodified (commit `6005a83`)
- [x] Engine adapter entry (OPFS workspace per business, memory router, host bridge), no iframe
- [x] Engine build script → `public/studio-engine` + generated manifest; works under Vercel's `NODE_ENV=production` (preview build green)

## Phase 2 — Core integration
- [~] Studio nav item (sidebar, mobile PWA nav full-screen handling, staff Media area)
- [x] Server-authoritative rollout gate (dev/preview on, production off unless enabled or beta-listed, kill switch) on every page and API
- [x] Migration v153 written and verified in a throwaway Postgres (not applied to Supabase)
- [~] Project CRUD APIs with revision conflict detection, duplicate, archive/restore, hard delete with storage cleanup
- [~] Landing page: create methods, recent/drafts/finished/archived/templates tabs, search, sort, filter by ShootPortal project, rename, duplicate, delete with confirmation, archive/restore, associate project, save as template, export history

## Phase 3 — Media and performance
- [~] ShootPortal library browser (by project, search, type filter, multi-select) → streamed into OPFS, no duplication
- [~] Local import (picker, drag-drop, folders); originals stay on disk
- [~] Optional cloud backup of local footage with storage impact shown
- [~] Proxies (FreeCut), performance presets (Automatic from capability check), capability detection, unsupported media messaging
- [~] Cross-device media manifest + relink of local-only media

## Phase 4 — Pro tools
- [x] Stabilization (features → LK → RANSAC similarity → smoothed path → crop-aware keyframes)
- [x] Speed ramp presets (9) + custom curve, identical in preview and export
- [x] DJI source profiles (D-Log math, D-Log M via user-imported LUT, HLG restore) + 10 grading presets; [~] LUT import, copy/paste grade
- [x] Property boundary drawing + homography tracking → path-vertex keyframes; [~] tracked pins/labels
- [x] Horizon leveling; quality warnings in analysis

## Phase 5 — Automated editing and templates
- [x] Footage analysis (exposure, sharpness, motion, shake, scene cuts, color/sky heuristics, role guess, perceptual hash)
- [x] Composition engine (seeded, deterministic)
- [x] Quick Edit wizard (type, style, length incl. auto/custom, aspect, music, property/agent info, camera profile)
- [x] 15 templates with distinct rules (unit-tested); [~] browser-tested for a subset
- [x] Custom business templates: save (structure only) and start a new video from one
- [x] Regenerate (new variation; previous edit to Version history)

## Phase 6 — Audio and branding
- [x] Music library: 20 CC0 tracks with provenance and checksums, recommendations by mood; [~] favorites, preview
- [~] User audio import (FreeCut)
- [x] Beat detection + sync (cuts on beats, music starts on downbeat)
- [~] Business brand kit + client/agent brand kits (API + Brand panel)

## Phase 7 — Export and delivery
- [x] Export settings (FreeCut) + Studio quality presets
- [~] Destinations: project visible / project hidden (default) / media library / download — verified with the mocked bridge; real API untested
- [x] Multi-version export (vertical/square/portrait/teasers × branded/unbranded) with branding review, one-at-a-time render queue
- [~] Export history
- [~] Client timestamped feedback → *Open in Studio* at the comment's time

## Phase 8 — Persistence and offline
- [x] Local autosave + debounced cloud autosave + offline status + push when back online; edits during a save are not lost
- [x] Crash/reload recovery (OPFS vs cloud reconcile)
- [~] Version history: automatic, named checkpoints, restore with before-restore snapshot; conflict copies
- [~] Opt-in offline worker for cold start (logic unit-tested; not run against a signed-in page)
- [x] Storage panel: usage by category, safe clearing, persistent storage request

## Phase 9 — Security and quality
- [x] Tenant isolation: server-only tables, tenant client, same-business triggers (verified in Postgres), tenant-lint clean for Studio
- [x] No AI services, no paid processing, no third-party runtime downloads (ML entry points hidden)
- [x] Independent security review: high/medium/low findings fixed (storage quota accounting for the Studio bucket open) — see IMPLEMENTATION_REPORT.md
- [x] Unit tests (51), worker test (10), migration test, root + engine typecheck, lint on changed files

## Phase 10 — Docs and handoff
- [x] docs/studio/*
- [ ] Signed-in end-to-end run on a preview with a staging database (manual test plan in IMPLEMENTATION_REPORT.md)
