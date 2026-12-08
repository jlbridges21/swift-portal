# Performance benchmarks

Measured on one development machine with synthetic test footage. These are honest single-run numbers, not averages, and real drone footage (higher bitrate, more detail) will be slower. Nothing here was measured on Windows, Safari, Firefox, or a low-end computer.

## Environment

| | |
|---|---|
| Computer | Apple M1 Pro, 10 CPU cores, 16 GB RAM |
| OS | macOS 27.2 |
| Browser | Chromium 156 (the Claude desktop app's built-in browser), WebGPU available |
| Server | `next dev` (development build) on localhost, Studio dev harness (mocked API) |
| Footage | `scripts/studio/make-fixtures.sh`: synthetic clips including 4K H.264 30p, 4K 10-bit HEVC, a deliberately shaky clip, interiors/exteriors/details at 1080p, test patterns |

## Results

| What | Result | Notes |
|---|---|---|
| Engine bundle | 21 MB on disk, 341 files; opening the editor loads 62 files / 6.4 MB (decoded) | The rest (codecs, effects, Lottie, AC-3) loads on demand. Hashed file names, cached for a year |
| Open an existing project (warm HTTP cache) | Editor ready ≈ 1.6 s after navigation | Development server; includes capability probe and OPFS/cloud reconcile |
| Footage analysis, 11 clips (incl. 4K H.264 and 4K 10-bit HEVC) | ≈ 10 s | ~2 tiny frames per second of footage, hardware decode |
| Quick Edit generation after analysis (31 s edit, 10 clips, music import + beat analysis, titles) | ≈ 15 s | Includes downloading and beat-analysing the music track |
| Stabilization, 106 frames (real decode) | 1.27 s; jitter 15.58 → 1.56 px (−90%); zoom 1.079; JS heap ≈ 73 MB | Worker-based |
| Boundary tracking, 82 frames | All 82 tracked; 1.91 px RMS error vs 37 px true motion (5.1%) | Against synthetic ground truth |
| Render: 31 s vertical 1080×1920 H.264 (Website preset) | ≈ 6–12 s (≈ 2.5–5× faster than real time) | 4 versions queued back to back (2 × 31 s vertical, 2 × 14 s teaser) finished in ≈ 1 minute total |
| Clean engine build (CI conditions, `NODE_ENV=production`) | 4.0 s wall time, 1.7 GB peak memory | After `npm ci --include=dev` (367 packages, ~4 s) |

## Not measured (validation limitations)

- Long timelines (10+ minutes), many 4K clips, or 5.1K/6K drone footage.
- Proxy generation time for 4K HEVC (FreeCut feature; works in testing but not timed).
- Memory over a long editing session.
- Production build of the Next app (only the engine build was checked under CI conditions).
- Any non-Apple GPU, Windows, ChromeOS, Safari or Firefox.

To reproduce: run the dev harness, import the fixtures, and use the browser's Performance panel; the stabilization and tracking numbers come from the dev-only debug hooks (`studio/engine/src/shootportal/debug-hooks.ts`, enabled only when the host config sets `debug`).
