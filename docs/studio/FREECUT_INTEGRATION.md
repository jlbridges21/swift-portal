# FreeCut integration

## Upstream

- Project: FreeCut — <https://github.com/walterlow/freecut>
- Pinned commit: `5ceeeb388eef5423640b7db157706274bf1b8165`
- Licence: MIT (`studio/engine/LICENSE`, kept). MIT allows commercial use, modification and redistribution with the copyright notice. Third-party packages keep their own licences (see `studio/engine/package-lock.json`); the AI packages that were removed are listed below.
- Vendored unmodified in commit `6005a83`; every later change is a separate commit, so `git diff 6005a83 -- studio/engine` shows all ShootPortal changes.

## Removed from the vendored copy

| Removed | Why |
|---|---|
| `.claude`, `.codex`, `.github`, `.impeccable`, `.vite-hooks`, `CLAUDE.md`, `vercel.json` | Upstream tooling and hosting config, not used |
| `public/assets/landing`, `public/moss-tts` | Marketing site assets and an on-device TTS model (large, unused) |
| `@huggingface/transformers`, `kokoro-js`, `onnxruntime-web` (dependencies) | On-device ML features: transcription/captions, AI scene captions and scene search, text-to-speech, filler-word removal, upscaling, frame interpolation, AI tagging. These would also download runtimes and models from third-party CDNs (jsDelivr, unpkg, Hugging Face). Studio uses no AI: the packages are aliased to `src/shootportal/stubs/disabled-ai.ts` and every UI entry point is hidden when running inside ShootPortal (see the patches below). Their worker chunks are still emitted by the build but are never loaded |
| `prepare` npm script | Git hooks for upstream contributors |

## Build integration (new files)

- `vite.shootportal.config.ts` — library-style build to `../../public/studio-engine/` (base `/studio-engine/`, hashed names, manifest, no source maps), aliases `@sp-catalog/*` to `src/lib/studio/catalog` (shared with the Next app), AI packages to stubs, `__SP_STUDIO_ENGINE_VERSION__` define, reuses upstream chunking. Also configures the engine unit tests (`src/shootportal/**/*.test.ts`).
- `tsconfig.shootportal.json` — strict typecheck of the engine plus the shared catalog.
- `package.json` scripts: `build:shootportal`, `typecheck:shootportal`, `test:shootportal`.

## Patches to upstream files (small, marked with comments)

| File | Change |
|---|---|
| `features/media-library/services/media-library-service.ts` | Do not mirror linked local files into the workspace when Studio disables mirroring (local originals stay on disk) |
| `infrastructure/storage/workspace-fs/projects.ts` | Emit a "project persisted" event after `updateProject` (drives cloud sync) |
| `features/export/components/export-complete-view.tsx` | Optional `deliver` slot under the finished render |
| `features/export/components/export-dialog.tsx` | Render `DeliverPanel` in that slot when running inside ShootPortal |
| `features/export/components/exports-dialog.tsx` | Deliver button per saved render; Studio wording for where files live |
| `features/editor/components/media-sidebar.tsx` | ShootPortal categories (Library, Media, Music, Text, Shapes, Effects, Transitions, Brand); lazy panels; hides Lottie/transcript/AI |
| `config/editor-workspaces.ts` | Sidebar tab ids `library`, `music`, `brand` |
| `features/editor/components/toolbar.tsx` | Studio toolbar extras (cloud status, versions, Save as template, Regenerate), "Export versions…" menu item, "Back to Studio"; hides GitHub/Discord/docs/what's-new/language/local-inference items |
| `features/editor/components/properties-sidebar/index.tsx` | Studio clip tools (stabilize, level horizon, speed ramps, color, tracking) above the clip panel |
| `types/timeline.ts`, `runtime/renderer/canvas-shapes.ts`, `.../gpu-shape-support-policy.ts`, `.../shape-content-props.ts` | Dashed strokes for shapes (property boundaries); dashed shapes fall back to the canvas renderer |
| `vite-env.d.ts` | Declares `__SP_STUDIO_ENGINE_VERSION__` |
| `features/media-library/components/media-card.tsx` | Hides Transcribe, AI tagging, Upscale and Interpolate frames in the media card menu |
| `features/timeline/components/timeline-item/item-context-menu.tsx` | Hides text-to-speech, filler-word removal, captions and AI scene verification in the clip menu (histogram scene detection stays) |
| `features/media-library/components/media-library.tsx`, `features/editor/hooks/use-editor-hotkeys.ts` | Hides the AI scene-search view and its shortcut |
| `features/editor/components/settings-dialog.tsx` | Hides the AI settings section |

All other ShootPortal code lives under `studio/engine/src/shootportal/` (entry, host bridge, workspace, sync, hydrate, media import, wizard, generator, analysis, CV, color, audio, panels, export versions/deliver, performance presets, tests).

## Updating FreeCut

1. In a scratch clone, check out the new upstream commit and diff it against `5ceeeb38` to read what changed (especially storage, router, export and timeline store APIs that `src/shootportal/` uses: `applyOp`, `hydrateTimelineStoresFromProject`, `buildTimelineFromStores`, `buildRenderJob`, `useRenderQueueStore`, `useCompositionsStore`, `useSequencesStore`, `execute`).
2. Replace `studio/engine/` except `src/shootportal/`, the files in the tables above, `vite.shootportal.config.ts` and `tsconfig.shootportal.json`; re-apply the patches (each is a few lines).
3. `npm run studio:engine` (install, typecheck, build), `npm run test:studio-engine`, then the browser checks in [TESTING.md](TESTING.md).
4. Update the pinned commit here and in `scripts/studio/build-engine.mjs` (`upstream`, written into the generated engine manifest).
