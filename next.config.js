/**
 * hls.js powers adaptive video streaming (<SmartVideo>, VIDEO_STREAMING_ENABLED). Until `npm install`
 * has fetched it, alias it to a null stub so builds still work and players fall back to the original
 * file (or native HLS on Safari).
 */
let hlsInstalled = true;
try {
  require.resolve("hls.js");
} catch {
  hlsInstalled = false;
}
const hlsFallback = hlsInstalled
  ? {}
  : {
      webpack(config) {
        config.resolve.alias = { ...(config.resolve.alias || {}), "hls.js": false };
        return config;
      },
      turbopack: { resolveAlias: { "hls.js": "./src/lib/video-stream/hls-unavailable.ts" } },
    };

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...hlsFallback,
  // Marketing Kit exports render with the same font files the live preview loads
  // (public/marketing-fonts). Make sure they ship with the export function.
  // Server code reads fonts/icons from public/ via dynamic paths, so the tracer would bundle all of
  // public/ into functions. Only public/icons, public/fonts and public/marketing-fonts are read on
  // the server; everything below is browser-only (served statically) and must stay out of functions.
  outputFileTracingExcludes: {
    "*": [
      "./public/solutions/**/*",
      "./public/lightcraft/**/*", // photo editor engine (browser WASM), ~37 MB
      "./public/studio-engine/**/*", // Studio video engine (browser bundle), ~20 MB
      "./public/studio-music/**/*", // Studio CC0 music library, ~60 MB
      "./public/geo/**/*", // map tiles, ~19 MB
      "./public/blog/**/*",
      "./public/academy/**/*",
      "./public/resources/**/*",
      "./public/email/**/*",
      "./public/partner-kit/**/*", // share-graphic background photos (browser only)
    ],
    // Raw Census file is only the input to scripts/geo/build-places-index.ts.
    "/api/admin/website/service-areas/search": ["./data/us-places-centroids-*.txt"],
  },
  outputFileTracingIncludes: {
    // Hashed entry/CSS paths of the Studio engine bundle (scripts/studio/build-engine.mjs).
    "/admin/studio/edit/[id]": ["./src/lib/studio/engine-manifest.generated.json"],
    "/api/marketing/[projectId]/export": ["./public/marketing-fonts/**/*"],
    // Official proposal PDFs render on the server with the same Inter files the editor preview loads.
    "/api/quotes": ["./public/fonts/Inter-*.ttf"],
    "/api/quotes/[id]/pdf": ["./public/fonts/Inter-*.ttf"],
    // Service Areas city search reads the shared Census reference files (server only).
    "/api/admin/website/service-areas/search": ["./data/geo/us-places-2026.tsv", "./data/us-zcta-centroids-2026.csv"],
    // Verified local context on city pages (shared Census-derived facts, server only).
    "/api/admin/website/service-areas/facts": ["./data/geo/us-place-facts-2026.tsv"],
    "/site/service-areas/[slug]": ["./data/geo/us-place-facts-2026.tsv"],
    "/api/cron/search-discovery": ["./data/geo/us-place-facts-2026.tsv"],
    "/sitemap.xml": ["./data/geo/us-place-facts-2026.tsv"],
  },
  /**
   * Experiment only (off by default = Next's 0s): client router cache for dynamic pages.
   * Enable for a measurement build with EXPERIMENT_STALE_TIMES_DYNAMIC=30. Kept off unless its
   * benefit is material and freshness tests pass (see scripts/perf/).
   */
  ...(process.env.EXPERIMENT_STALE_TIMES_DYNAMIC
    ? { experimental: { staleTimes: { dynamic: Number(process.env.EXPERIMENT_STALE_TIMES_DYNAMIC) } } }
    : {}),
  images: {
    // 75 is the default; 90 keeps UI text sharp in marketing product screenshots (ShowcaseImage).
    qualities: [75, 90],
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      // Custom Supabase Auth/Storage domain (prod NEXT_PUBLIC_SUPABASE_URL).
      // Without this, next/image returns 400 INVALID_IMAGE_OPTIMIZE_REQUEST for
      // client gallery thumbs/previews while plain <img> (admin grid) still works.
      { protocol: "https", hostname: "auth.shootportal.app" },
      { protocol: "https", hostname: "assets.cdn.filesafe.space" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  /**
   * Canonical host is www.shootportal.app (Vercel already 308s apex → www).
   * Keep production NEXT_PUBLIC_APP_URL=https://www.shootportal.app so metadata matches.
   */
  async rewrites() {
    return {
      beforeFiles: [
        // IndexNow key files for Business Websites (served per hostname, see docs/SEARCH-DISCOVERY.md).
        { source: "/:key([a-f0-9]{32}).txt", destination: "/api/public/website/indexnow/:key" },
      ],
      afterFiles: [
        { source: "/favicon.ico", destination: "/icons/icon-48.png" },
        { source: "/icon.png", destination: "/icons/icon-48.png" },
      ],
      fallback: [],
    };
  },
  async headers() {
    const staticAssetCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];

    return [
      // Photo Editor engine (LightCraft, installed by scripts/lightcraft/install.mjs).
      // File names don't change between versions → revalidate instead of immutable.
      // Framable only by ShootPortal itself; never indexed.
      {
        source: "/lightcraft/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Robots-Tag", value: "noindex" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
      {
        source: "/lightcraft/:path*.wasm",
        headers: [{ key: "Content-Type", value: "application/wasm" }],
      },
      // Studio video engine (scripts/studio/build-engine.mjs): content-hashed file names.
      {
        source: "/studio-engine/assets/:path*",
        headers: [
          ...staticAssetCache,
          { key: "X-Robots-Tag", value: "noindex" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
      // Studio's opt-in offline worker: always revalidate so fixes reach browsers quickly.
      {
        source: "/studio-sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      // Studio's built-in CC0 music (public/studio-music). Stable names → revalidate daily.
      {
        source: "/studio-music/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      {
        source: "/studio-engine/:path*.wasm",
        headers: [{ key: "Content-Type", value: "application/wasm" }],
      },
      // Service Areas map outlines (Census boundaries). Requested with ?v=<STATE_SHAPE_VERSION>,
      // so a data rebuild gets new URLs and these can be cached for good.
      {
        source: "/geo/:path*",
        headers: [...staticAssetCache, { key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/icons/:path*",
        headers: staticAssetCache,
      },
      {
        source: "/icon.png",
        headers: staticAssetCache,
      },
      {
        source: "/apple-icon.png",
        headers: staticAssetCache,
      },
      {
        source: "/manifest.webmanifest",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
