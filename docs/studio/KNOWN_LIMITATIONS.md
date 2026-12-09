# Known limitations

## Release blockers (must be done before customers use Studio)

- **Migration v153 is not applied** to any Supabase project. Apply to staging, run the manual test plan, then production ([DEPLOYMENT.md](DEPLOYMENT.md)).
- **Real API routes are not browser-tested end to end.** All browser testing used the dev harness with a mocked API. Delivery into real projects, client visibility, the review page's *Open in Studio*, cross-device relink, staff scoping and the conflict dialog against the real server still need a signed-in run on a preview with a staging database.
- **Vercel previews share the production database** in this project. Studio is on in previews by default; once v153 is in production, signing in to a preview can create real Studio data. Consider `STUDIO_DISABLED=1` for Preview.

## Browsers and devices

- Desktop Chrome or Edge (Chromium) is the supported browser. It needs WebCodecs, OPFS and an H.264 encoder; Safari and Firefox were not tested and lack parts of WebCodecs / File System Access, so editing may be blocked or degraded there (the capability check explains why).
- Phones and small touch screens cannot edit; they get an explanation and links back to ShootPortal. Tablets with a keyboard and pointer may work but were not tested.
- Without the File System Access API, links to local footage do not survive a reload; files must be re-selected.
- HEVC and 10-bit HEVC (D-Log M, HLG) only decode where the browser/OS supports them. There is no built-in conversion; users must convert to H.264 first or use a supported computer.
- 4K export requires a 4K-capable H.264 encoder (otherwise capped at 1440p).

## Editing features

- **Playback** of 4K / H.265 drone footage depends on proxies. Studio creates them automatically and plays them, but until a clip's proxy is ready (minutes for long 4K clips, and creating them competes with playback for the CPU) playback can stall at transitions. Measured in the harness on an M1 Pro: with proxies the playhead kept real time except a ~0.3 s slowdown at the first dissolve; with proxies off it froze for about 1 s at the first transition. Not yet measured with a 26-clip real DJI project.
- **Simple color → Import .cube** uses the browser file picker and was not exercised in automated browser tests (the same LUT import code is used by the D-Log M step, which was).

- **Quick Edit does not ramp.** The engine has no variable-speed clips, so a ramp means slicing a shot into many short pieces. Quick Edit keeps one clip per shot and uses the template ramp's overall pace as a constant speed. Ramps are still available per clip under Speed & ramps.
- **Speed ramps** are made of constant-speed segments (4–48 per ramp). They play and export identically, but there is no optical-flow frame interpolation; slow segments repeat frames unless the footage was shot at a high frame rate, and Studio does not warn about it.
- **Stabilization** is 2D (similarity: position, rotation, scale) with a crop. It does not correct rolling shutter or parallax-heavy motion, and very fast or textureless shots (sky, water, white walls) track poorly (low confidence is reported).
- **Boundary tracking** assumes the outline lies on a plane (the ground). Large height differences, heavy occlusion or shots that leave the area lose accuracy; frames with low confidence are flagged for review. Boundaries are annotations drawn by the user, not surveys.
- **Horizon leveling** needs a visible horizon or strong horizontal lines.
- **Lens correction** is not included. Drone lens profiles vary by model and mode and could not be verified reliably, so it was left out rather than shipped inaccurate.
- **Noise reduction** is not included.
- **DJI D-Log M** conversion needs the user to import DJI's official LUT once; DJI does not publish the formula and its LUT is not redistributed. **HLG** relies on the browser's HLG→SDR mapping plus a restore grade; it is not a true HDR pipeline, and HDR export is not offered.
- Quick Edit analysis uses the camera recorded in the file (DJI, phone and camera makes from the container metadata or EXIF), the file name, and image statistics (sky, vegetation, bare earth, warm light, focus, motion). It does not recognise objects, so shot types are a best guess: a beige interior can look like bare earth, a bright ceiling like sky, and neighborhood or people shots are never guessed. Users correct labels in the review step (thumbnails and "Not sure" markers help). The rules were tuned on synthetic frames and the fixture clips, not on a labelled set of real shoots.
- **Saved business templates** keep clip slots, timing, speed, transitions, effects, titles and music. They do not keep camera moves, tracked boundaries/paths, brand images or speed-ramp curves (a ramped slot becomes one slot at its average timing).
- **Branding review** finds tagged brand layers and text/images that look like contact details or logos. Branding filmed into the footage (yard signs, logos on cars) cannot be detected; the review says so.
- **Teasers** take the opening of the edit and end on the nearest cut; branded teasers move the closing agent card / logo / call to action to the end. They are not a separate highlight selection.
- **Reframing** for vertical/square/portrait versions keeps the centre of each shot; the user adjusts framing per clip in the version's tab.
- Regenerate replaces the Main timeline; earlier output-version tabs are not rebuilt (the previous edit is in Version history).

## Storage, sync and offline

- Projects (timeline JSON) sync to ShootPortal; footage from the user's computer does not unless backed up. Opening on another computer requires relinking local-only clips.
- Browser storage can be evicted under disk pressure unless the browser grants persistent storage (requested when offline mode is turned on; Chromium decides).
- Offline mode opens projects that were opened on this computer before, with the project data cached at that time. It cannot open new projects or fetch library media while offline. Cold-start offline was verified only with an automated test of the worker, not with a real signed-in page.
- Cloud documents are limited to 4 MB gzipped (24 MB uncompressed) per save; 100 named checkpoints per project.
- Files in the private `studio-documents` bucket (project documents, versions, thumbnails, brand images) are not yet counted toward a business's storage limit, and brand images uploaded but never saved in a kit are not cleaned up automatically.

## Performance

- Benchmarks are from one Apple M1 Pro with synthetic footage ([PERFORMANCE_BENCHMARKS.md](PERFORMANCE_BENCHMARKS.md)). Long timelines, many 4K/5K clips, low-end machines and Windows GPUs were not measured.
- Renders run in the browser tab; closing or sleeping the tab stops them. The render queue does one job at a time.

## Repository

- `public/studio-music/` adds 52 MB of MP3s to the repository.
- The engine is a separate npm project; its dependencies install during the build (Vercel cache keeps this fast).
- Repo-wide guards with pre-existing failures on main (`eslint` on `seo-dashboard.tsx`, `verify-staff-scope-endpoints.ts`, 179 tenant-lint findings) are unchanged by Studio; Studio adds none.
- **Closing a gap** moves only the clips on that track (and clips linked to them). Titles, music and other tracks keep their times, so they can end up out of step with the video after a gap is closed.
- **Making room for a transition** shortens the timeline by the frames it trims. Titles on other tracks don't move with the clips.
- **Each web address has its own local copies.** Browsers keep Studio's working files separately per address, and every Vercel preview deploy has a new address. Opening a video on a new address (or a new computer or browser) re-downloads its ShootPortal library media, music and brand images automatically; files added from a computer can't be re-downloaded and must be relinked. On the production domain this only happens on a new computer or browser.
