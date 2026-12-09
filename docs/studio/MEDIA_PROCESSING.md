# Media processing

Everything here runs in the user's browser. No footage, frame or audio is sent to an AI service or a render server.

## Import

**From ShootPortal** (Library panel, setup wizard): browse by project, search, filter by type, multi-select. For each asset the server checks access (`canAccessMediaAsset`, staff project scope) and returns a 6-hour signed URL; the engine streams it into OPFS (`sp-cache/asset/<id>`, written to a `.part` file and renamed when complete) and links it into the project. The media is tagged `sp-asset:<id>`, so importing the same asset again reuses the copy instead of duplicating it. Nothing is copied in ShootPortal storage.

**From this computer**: file picker, drag and drop (files or whole folders, SD cards and external drives). Studio keeps a link to the original file (File System Access handle) and does not copy it into browser storage (`shouldMirrorLinkedSources()` is false). Originals never leave the computer unless the user explicitly chooses **Back up to ShootPortal** for a clip, which shows the size and the account's storage use before uploading.

**Built-in music and brand images** are fetched from ShootPortal and cached in OPFS like library media.

**On another computer** the media manifest saved with the project re-downloads library, music and brand media under the same ids. Local-only footage shows as missing (red clips) and the user reconnects it with FreeCut's **Relink** (pick the file again).

## Capability check and unsupported media

On open, `capabilities.ts` probes the real browser: `VideoDecoder.isConfigSupported` for H.264 and 8/10-bit HEVC at 1080p and 4K, `VideoEncoder` for H.264/HEVC 1080p/4K, a WebGPU adapter request, OPFS, File System Access, cores and device memory.
- Blocked (editor does not open, with an explanation): no WebCodecs, no OPFS, no H.264 encoder, or a phone/tablet-sized touch screen.
- Warnings: no WebGPU (slower effects), no persistent file links (local footage must be re-selected after reload), HEVC or 10-bit HEVC not decodable (convert to H.264 first, or use a computer that supports it), 4K H.264 encode unavailable (exports limited to 1440p).
- FreeCut reports per-file decode problems at import ("format not supported by this browser").

## Proxies and performance

FreeCut generates lightweight proxy files in a worker and plays them back instead of the originals when **proxy playback** is on; exports always use the originals. Studio's performance presets (Studio on this computer → Playback performance) set proxy playback, preview resolution and undo depth: *Best performance* (proxies, half-size preview), *Balanced* (proxies, full preview up to 1080p canvases), *Best quality* (proxies, full preview); *Automatic* picks from cores, memory, WebGPU and 4K H.264 encode support. Proxies stay on in every preset because 4K/H.265 drone originals stall or flash black at transitions in the browser even on fast Macs. Studio also creates proxies automatically, in the background, for every video above 720p or in H.265/ProRes (`auto-proxies.ts`); the ⚡ button in the This video tab shows how many are missing and makes them on demand. A preset is applied when it changes, so manual toggles in the editor stick.

## Footage analysis (Quick Edit and templates)

Per clip, `analysis/sample-footage.ts` decodes about two 160×90 frames per second (6–90 samples) with mediabunny (hardware decode where available; the container is read by range, never loaded whole). `analysis/metrics.ts` computes per frame: exposure (mean luma, clipped highlights/shadows), sharpness (edge energy), colourfulness, green/warm/sky-at-top ratios, a 48-bin histogram, a difference hash, and frame-to-frame shift (motion) and its jitter (shake). Per clip: a role guess (aerial, aerial detail, exterior, interior, detail, FPV, neighborhood, construction, people, other — filename hints such as `DJI_` count), scene cuts, per-sample usefulness scores and warnings (overexposed, too dark, soft focus, shaky, low resolution, vertical). Users can correct any role, exclude clips and pin must-haves.

The composer (`generator/compose.ts`) fills template sections with the best windows of matching clips (never across a scene cut, skipping the first/last moments), avoids near-duplicates (hash + histogram), keeps interiors in shooting order, snaps cuts to beats when the music has a steady pulse, and is seeded: the same inputs give the same edit; Regenerate uses a new seed. Saved business templates use `generator/compose-custom.ts`: each saved slot keeps its length, speed, transition, look and camera move and gets the best clip of the same role (then a related role, then any clip, slowing a short clip to fill rather than using the wrong kind of shot).

## Stabilization (`cv/stabilize.ts`, `tools/stabilize-tool.ts`)

1. Decode the clip's used range at analysis resolution in a Web Worker.
2. Shi-Tomasi corners; pyramidal Lucas–Kanade (Bouguet) tracking to the next frame; RANSAC fit of a similarity transform (translation, rotation, scale) per frame pair; failed pairs fall back to the previous motion with low confidence.
3. Accumulate the camera path and smooth it with a Gaussian (edge frames use point reflection so a deliberate pan is preserved at the ends).
4. The correction (smoothed − raw) becomes per-frame keyframes on the clip's position, rotation and size, with the minimum crop that keeps the frame covered, capped by the chosen strength. Because they are ordinary keyframes, preview and export match exactly, and the user can edit or remove them.

Measured on a real shaky test clip: 106 frames analysed in 1.27 s; frame-to-frame jitter 15.58 px → 1.56 px (−90%); crop zoom 1.079; mean confidence 0.98. Unit tests check >75% jitter reduction on synthetic shake with the intended pan preserved.

## Horizon leveling (`cv/horizon.ts`)

Edge detection plus a Hough transform finds the dominant near-horizontal line on sampled frames; confidence comes from how much of the frame supports it. The correction is a rotation plus the zoom needed to hide the corners, applied as keyframes. Synthetic tests: within ±0.5°. Low-confidence results are reported instead of applied.

## Property boundaries and motion tracking (`cv/track.ts`, `tools/boundary-tool.ts`)

Users draw a polygon (boundary, lot line) or place pins and labels on a frame. The tracker follows the ground plane: features inside the region are tracked with LK and a RANSAC homography (normalized DLT) is estimated from the reference frame to each frame; the polygon's vertices are mapped through it. Confidence is smoothed over 7 frames; spans of 6+ low-confidence frames are flagged for review. Tracking maps through the clip's own animated transform, so it stays correct on stabilized or zoomed clips. Results are path-vertex keyframes (dashed strokes supported) on a free track above the footage. Measured against a synthetic ground truth: 82/82 frames tracked, 1.91 px RMS error against 37 px of true motion (5.1%). Boundaries are drawn annotations, not surveys; the UI says so.

## Speed ramps

Nine presets (slow motion, smooth speed-up, slow→fast, fast→slow, fast–slow–fast, cinematic reveal, orbit, flythrough, impact) plus a custom curve editor. A ramp becomes 4–48 constant-speed segments of the same clip (0.25×–4×), continuous in source time and grouped so they move together. Preview and export use the same segments, so timing is identical. There is no optical-flow frame synthesis: when a slow segment needs more frames than the source has, frames repeat, so smooth slow motion needs high-frame-rate footage. Studio does not currently warn about this.

## Color

- **Source profiles** (setup wizard and Color tools): Standard; **DJI D-Log** → Rec.709 computed from DJI's published D-Log/D-Gamut formulas into a 17³ 3D LUT (full/limited range option; reference code values reproduce exactly in tests); **DJI D-Log M** uses DJI's official LUT, which the user imports once (DJI does not publish the math, and its LUT is not redistributed); **DJI HLG**: the browser already maps HLG to SDR, Studio applies a contrast/colour restore.
- **Grading presets** (10): natural real estate, luxury neutral, warm cinematic, clean architectural, golden hour, coastal, vibrant aerial, soft interior, moody commercial, high contrast. Each is ordinary color-wheel/vignette/sharpen effects, editable per clip.
- **LUT import** (`.cube`) stored in OPFS and applied with FreeCut's GPU LUT effect; **copy/paste grade** between clips; FreeCut's **scopes** (waveform, vectorscope, histogram) in the preview.

## Audio and beats

FreeCut provides volume, fades, EQ, ducking, voiceover recording and waveforms. Studio adds the 20-track CC0 library (preview, favorites, recommended by template mood) and user audio import. Beat detection (`audio/beats.ts`): spectral-flux onsets, autocorrelation tempo with parabolic peak interpolation and octave correction, dynamic-programming beat tracking, downbeats, and an onset-latency correction (86.9 ms). Synthetic tests: within ±3 BPM and 40 ms. Music with low beat confidence (<0.25) is not used for cut snapping, and the user is told.

## Export

FreeCut's WebCodecs renderer (mediabunny muxing): MP4/MOV/WebM/MKV, H.264/H.265/VP9/AV1 where the browser can encode them (automatic fallback), quality presets or custom bitrate, resolution, frame range, audio-only export, cancel and retry. Studio quality presets: Recommended, High quality, Maximum (≈0.35 bits/pixel), Social media and Website (1080p), MLS (unbranded, 1080p). Renders are written to OPFS (`projects/<id>/exports/`), then delivered (upload, library, or download) without rendering again.
