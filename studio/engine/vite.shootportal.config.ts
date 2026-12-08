/**
 * ShootPortal build of the FreeCut engine.
 *
 * Differences from the upstream app build (vite.config.ts):
 * - Single JS entry (src/shootportal/entry.tsx) that registers
 *   `window.ShootPortalStudio`; no index.html, routes are driven in memory.
 * - Served from `/studio-engine/` on the ShootPortal origin; written to
 *   `../../public/studio-engine/` with a manifest the Next.js page reads.
 * - No upstream service worker, PWA manifest or public/ assets.
 * - Local-AI packages are replaced by a stub (see src/shootportal/stubs/).
 * - Upstream's chunking rules are reused so lazy editor chunks stay split.
 */
import { defineConfig } from 'vite-plus'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import upstream from './vite.config'

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string
}
const stub = fileURLToPath(new URL('./src/shootportal/stubs/disabled-ai.ts', import.meta.url))
const outDir = fileURLToPath(new URL('../../public/studio-engine', import.meta.url))

type OutputWithChunks = { manualChunks?: (id: string) => string | undefined }
const upstreamOutput = (upstream.build?.rollupOptions?.output ?? {}) as OutputWithChunks

export default defineConfig({
  base: '/studio-engine/',
  publicDir: false,
  plugins: [react(), tailwindcss()],
  define: {
    __SP_STUDIO_ENGINE_VERSION__: JSON.stringify(
      `${pkg.version}+freecut.5ceeeb38+${process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? 'local'}`,
    ),
  },
  resolve: {
    alias: [
      { find: /^@sp-catalog\//, replacement: `${fileURLToPath(new URL('../../src/lib/studio/catalog', import.meta.url))}/` },
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      { find: /^@huggingface\/transformers$/, replacement: stub },
      { find: /^onnxruntime-web(\/.*)?$/, replacement: stub },
      { find: /^kokoro-js$/, replacement: stub },
    ],
    dedupe: ['react', 'react-dom'],
  },
  worker: {
    format: 'es',
  },
  test: {
    // ShootPortal-only unit tests (pure logic: analysis, composition, CV, sync).
    include: ['src/shootportal/**/*.test.ts'],
    environment: 'node',
    globals: true,
  },
  build: {
    target: 'esnext',
    outDir,
    // Cleaned by scripts/studio/build-engine.mjs (retries for iCloud-synced folders).
    emptyOutDir: false,
    manifest: true,
    sourcemap: false,
    chunkSizeWarningLimit: 2500,
    rollupOptions: {
      input: { 'studio-entry': fileURLToPath(new URL('./src/shootportal/entry.tsx', import.meta.url)) },
      output: {
        manualChunks: upstreamOutput.manualChunks,
      },
    },
  },
})
