#!/usr/bin/env node
/**
 * Builds Studio's video engine (FreeCut, vendored in studio/engine) into
 * public/studio-engine/ and writes src/lib/studio/engine-manifest.generated.json,
 * which the /admin/studio editor page reads to load the hashed entry script.
 *
 * - Skips the build when nothing under studio/engine changed (content hash in
 *   public/studio-engine/.build-hash), so `npm run dev` stays fast.
 * - Installs the engine's own dependencies (separate package-lock; the engine
 *   pins different versions of React tooling than ShootPortal) when missing or
 *   when its lockfile changed.
 * - A failed build exits non-zero: never ship an editor page that cannot load.
 *
 * Usage: node scripts/studio/build-engine.mjs [--force]
 * Set STUDIO_ENGINE_SKIP=1 to skip entirely (the editor page then shows a setup notice).
 */
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const engine = join(root, "studio", "engine");
const outDir = join(root, "public", "studio-engine");
const hashFile = join(outDir, ".build-hash");
const depsHashFile = join(engine, "node_modules", ".sp-lock-hash");
const manifestOut = join(root, "src", "lib", "studio", "engine-manifest.generated.json");

const log = (msg) => console.log(`[studio-engine] ${msg}`);

function walk(dir, files) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist" || name.startsWith(".")) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function sourceHash() {
  const hash = createHash("sha256");
  const inputs = [
    ...walk(join(engine, "src"), []),
    ...walk(join(root, "src", "lib", "studio", "catalog"), []),
    join(engine, "package-lock.json"),
    join(engine, "package.json"),
    join(engine, "vite.config.ts"),
    join(engine, "vite.shootportal.config.ts"),
    join(engine, "tsconfig.json"),
    join(engine, "tsconfig.shootportal.json"),
  ].sort();
  for (const file of inputs) {
    hash.update(relative(engine, file));
    hash.update(readFileSync(file));
  }
  return hash.digest("hex");
}

function lockHash() {
  return createHash("sha256").update(readFileSync(join(engine, "package-lock.json"))).digest("hex");
}

function run(cmd, args, cwd) {
  const res = spawnSync(cmd, args, { cwd, stdio: "inherit", env: process.env, shell: process.platform === "win32" });
  if (res.status !== 0) throw new Error(`${cmd} ${args.join(" ")} failed (exit ${res.status})`);
}

function writeManifest() {
  const viteManifestPath = join(outDir, ".vite", "manifest.json");
  if (!existsSync(viteManifestPath)) throw new Error("engine build produced no manifest");
  const vite = JSON.parse(readFileSync(viteManifestPath, "utf8"));
  const entry = Object.values(vite).find((chunk) => chunk.isEntry);
  if (!entry) throw new Error("engine manifest has no entry chunk");
  const pkg = JSON.parse(readFileSync(join(engine, "package.json"), "utf8"));
  const manifest = {
    upstream: "freecut@5ceeeb388eef5423640b7db157706274bf1b8165",
    version: pkg.version,
    entry: `/studio-engine/${entry.file}`,
    css: (entry.css ?? []).map((file) => `/studio-engine/${file}`),
    builtAt: new Date().toISOString(),
  };
  mkdirSync(dirname(manifestOut), { recursive: true });
  writeFileSync(manifestOut, `${JSON.stringify(manifest, null, 2)}\n`);
}

function main() {
  if (process.env.STUDIO_ENGINE_SKIP === "1") return log("skipped (STUDIO_ENGINE_SKIP=1)");
  const force = process.argv.includes("--force");
  const hash = sourceHash();
  if (!force && existsSync(hashFile) && readFileSync(hashFile, "utf8").trim() === hash && existsSync(manifestOut)) {
    return log("up to date");
  }

  const needsInstall =
    !existsSync(join(engine, "node_modules", "vite-plus")) ||
    !existsSync(depsHashFile) ||
    readFileSync(depsHashFile, "utf8").trim() !== lockHash();
  if (needsInstall) {
    log("installing engine dependencies…");
    // The engine's build tools are devDependencies; CI (Vercel) runs with
    // NODE_ENV=production, which would skip them without --include=dev.
    run("npm", ["ci", "--include=dev", "--no-audit", "--no-fund", "--loglevel=error"], engine);
    writeFileSync(depsHashFile, `${lockHash()}\n`);
  }

  log("type-checking…");
  const started = Date.now();
  run("npx", ["tsc", "--noEmit", "-p", "tsconfig.shootportal.json"], engine);
  // Clean the output ourselves: on iCloud-synced folders Vite's emptyOutDir can race the
  // sync daemon (ENOTEMPTY); rmSync retries.
  rmSync(outDir, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 });
  log("building…");
  run("npx", ["vp", "build", "--config", "vite.shootportal.config.ts", "--logLevel", "error"], engine);
  writeManifest();
  writeFileSync(hashFile, `${hash}\n`);
  log(`built in ${((Date.now() - started) / 1000).toFixed(1)}s → public/studio-engine/`);
}

try {
  main();
} catch (err) {
  console.error(`[studio-engine] ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}
