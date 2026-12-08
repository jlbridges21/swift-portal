import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export interface StudioEngineManifest {
  upstream: string;
  version: string;
  entry: string;
  css: string[];
  builtAt: string;
}

let cached: StudioEngineManifest | null | undefined;

/**
 * The engine bundle's hashed entry/CSS paths, written by scripts/studio/build-engine.mjs
 * (runs before `next dev` / `next build`). Null when the engine was not built
 * (STUDIO_ENGINE_SKIP=1) — the editor page then shows a setup notice.
 */
export function readStudioEngineManifest(): StudioEngineManifest | null {
  if (cached !== undefined && process.env.NODE_ENV === "production") return cached;
  try {
    const raw = readFileSync(join(process.cwd(), "src", "lib", "studio", "engine-manifest.generated.json"), "utf8");
    const parsed = JSON.parse(raw) as StudioEngineManifest;
    cached = typeof parsed.entry === "string" && parsed.entry.startsWith("/studio-engine/") ? parsed : null;
  } catch {
    cached = null;
  }
  return cached;
}
