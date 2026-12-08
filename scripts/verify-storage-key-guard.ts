/**
 * Storage key guard (src/lib/media-upload.ts): keys go into Storage URLs, where dot
 * segments collapse, so `A/../B/x` must never pass a tenant-prefix check for A.
 * Run: npx tsx scripts/verify-storage-key-guard.ts
 */
import assert from "node:assert/strict";
import {
  buildStoragePath,
  buildThumbnailStoragePath,
  isSafeStorageKey,
  isScopedUploadStoragePath,
  isTenantPrefixedStoragePath,
} from "../src/lib/media-upload";

const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";
const P = "33333333-3333-4333-8333-333333333333";

// Keys the app generates are accepted.
for (const name of ["DJI_0001.MP4", "Lake House - Vertical 9:16 · Unbranded.mp4", "../../etc/passwd", "a..b.mov", ".hidden", "%2e%2e.mp4"]) {
  const key = buildStoragePath({ businessId: A, projectId: P, fileName: name });
  assert.ok(isTenantPrefixedStoragePath(key, A), `generated key rejected: ${key}`);
  const lib = buildStoragePath({ businessId: A, fileName: name });
  assert.ok(isTenantPrefixedStoragePath(lib, A), `generated library key rejected: ${lib}`);
}

// Traversal and URL tricks are rejected.
const bad = [
  `${A}/../${B}/${P}/x.mp4`,
  `${A}/./${P}/x.mp4`,
  `${A}//${P}/x.mp4`,
  `${A}/${P}/..`,
  `${A}\\..\\${B}/x.mp4`,
  `${A}/%2e%2e/${B}/x.mp4`,
  `${A}/${P}/x.mp4?download=1`,
  `${A}/${P}/x.mp4#frag`,
  `${A}/${P}/x\u0000.mp4`,
  `${A}/`,
  `${B}/${P}/x.mp4`,
  "",
];
for (const key of bad) assert.equal(isTenantPrefixedStoragePath(key, A), false, `accepted: ${JSON.stringify(key)}`);
assert.equal(isTenantPrefixedStoragePath(`${A}/${P}/x.mp4`, ""), false);
assert.equal(isSafeStorageKey("x".repeat(1025)), false);

// Upload routes also pin the project/library folder that buildStoragePath uses.
const P2 = "44444444-4444-4444-8444-444444444444";
const projKey = buildStoragePath({ businessId: A, projectId: P, fileName: "a.mp4" });
const libKey = buildStoragePath({ businessId: A, fileName: "a.mp4" });
assert.ok(isScopedUploadStoragePath(projKey, A, P));
assert.ok(isScopedUploadStoragePath(buildThumbnailStoragePath(projKey), A, P));
assert.ok(isScopedUploadStoragePath(libKey, A, null));
assert.ok(isScopedUploadStoragePath(buildThumbnailStoragePath(libKey, "webp"), A, undefined));
assert.equal(isScopedUploadStoragePath(projKey, A, P2), false);
assert.equal(isScopedUploadStoragePath(projKey, A, null), false);
assert.equal(isScopedUploadStoragePath(libKey, A, P), false);
assert.equal(isScopedUploadStoragePath(projKey, B, P), false);
assert.equal(isScopedUploadStoragePath(`${A}/${P}/../${P2}/x.mp4`, A, P), false);
assert.equal(isScopedUploadStoragePath(`${A}/${P}/x.mp4`, A, `${P}/..`), false);
assert.equal(isScopedUploadStoragePath(`${A}/${P}x/x.mp4`, A, P), false);

// What a URL parser does with the attack, for the record.
assert.equal(new URL(`https://s.test/object/sign/project-media/${A}/../${B}/f.mp4`).pathname, `/object/sign/project-media/${B}/f.mp4`);

console.log("storage-key-guard: all checks passed");
