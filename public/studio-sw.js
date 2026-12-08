/*
 * ShootPortal Studio offline worker.
 *
 * Opt-in ("Open Studio without internet" in Studio's Storage panel) and scoped
 * to /admin/studio, so every other page keeps the app-wide push worker at "/".
 *
 * Network first, always: while online nothing changes (requests go to the
 * network and the HTTP cache exactly as before). A copy of Studio pages and
 * their static code is kept so that when the network fails, a Studio project
 * already opened on this computer still opens; edits stay on this computer
 * and sync when the connection is back. API calls, media and signed URLs are
 * never cached here.
 */

const PAGES = "sp-studio-pages-v1";
const STATIC = "sp-studio-static-v1";
const KEEP = new Set([PAGES, STATIC]);
const STATIC_MAX_AGE_MS = 45 * 24 * 60 * 60 * 1000;
const INDEX_KEY = "/__sp_studio/index";
const USER_KEY = "/__sp_studio/user";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.startsWith("sp-studio-") && !KEEP.has(n)).map((n) => caches.delete(n)));
      await pruneStatic();
      await self.clients.claim();
    })()
  );
});

function isStudioPage(url) {
  return url.pathname === "/admin/studio" || url.pathname.startsWith("/admin/studio/");
}

function isStaticAsset(url) {
  return url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/studio-engine/assets/");
}

function pageKey(url) {
  // ?t= / ?action= are per-visit; the page itself is the same.
  return url.origin + url.pathname;
}

async function readJson(cache, key, fallback) {
  const res = await cache.match(key);
  if (!res) return fallback;
  try {
    return await res.json();
  } catch {
    return fallback;
  }
}

async function writeJson(cache, key, value) {
  await cache.put(key, new Response(JSON.stringify(value), { headers: { "content-type": "application/json" } }));
}

async function rememberPage(url, response) {
  const cache = await caches.open(PAGES);
  const key = pageKey(url);
  await cache.put(key, response.clone());
  if (!url.pathname.startsWith("/admin/studio/edit/")) return;
  let title = "Studio project";
  try {
    const html = await response.clone().text();
    const m = /<title>([^<]{1,200})<\/title>/i.exec(html);
    if (m) title = m[1].replace(/\s*[|·–-]\s*ShootPortal.*$/i, "").trim() || title;
  } catch {
    /* keep default */
  }
  const index = await readJson(cache, INDEX_KEY, {});
  index[key] = { title, savedAt: Date.now() };
  await writeJson(cache, INDEX_KEY, index);
}

async function forgetPage(url) {
  const cache = await caches.open(PAGES);
  const key = pageKey(url);
  await cache.delete(key);
  const index = await readJson(cache, INDEX_KEY, {});
  if (index[key]) {
    delete index[key];
    await writeJson(cache, INDEX_KEY, index);
  }
}

async function pruneStatic() {
  const cache = await caches.open(STATIC);
  const now = Date.now();
  for (const request of await cache.keys()) {
    const res = await cache.match(request);
    const at = Number(res && res.headers.get("x-sp-cached-at")) || 0;
    if (now - at > STATIC_MAX_AGE_MS) await cache.delete(request);
  }
}

async function storeStatic(request, response) {
  const cache = await caches.open(STATIC);
  if (await cache.match(request)) return;
  const headers = new Headers(response.headers);
  headers.set("x-sp-cached-at", String(Date.now()));
  const body = await response.blob();
  await cache.put(request, new Response(body, { status: response.status, statusText: response.statusText, headers }));
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

async function offlinePage() {
  const cache = await caches.open(PAGES);
  const index = await readJson(cache, INDEX_KEY, {});
  const rows = Object.entries(index)
    .sort((a, b) => b[1].savedAt - a[1].savedAt)
    .slice(0, 30)
    .map(([href, v]) => `<li><a href="${escapeHtml(new URL(href).pathname)}">${escapeHtml(v.title)}</a></li>`)
    .join("");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Studio is offline</title><style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#171717;color:#e5e5e5;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:440px;padding:24px}h1{font-size:20px;margin:0 0 8px}p{color:#a3a3a3;margin:0 0 16px}
ul{list-style:none;padding:0;margin:0 0 20px}li{margin:0 0 8px}a{color:#93c5fd}
button{appearance:none;border:0;border-radius:999px;padding:10px 20px;font-weight:600;background:#3b82f6;color:#fff}
</style></head><body><main>
<h1>You're offline</h1>
<p>${rows ? "These projects were opened on this computer before and can be edited offline. Changes sync when you're back online." : "This page hasn't been opened on this computer before, so it isn't available offline."}</p>
${rows ? `<ul>${rows}</ul>` : ""}
<button type="button" onclick="location.reload()">Try again</button>
</main><script>addEventListener("online",function(){location.reload()})</script></body></html>`;
  return new Response(html, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "sp-studio-user" && typeof data.userId === "string") {
    // A different person signed in on this browser: drop the previous person's pages.
    event.waitUntil(
      (async () => {
        const cache = await caches.open(PAGES);
        const current = await readJson(cache, USER_KEY, null);
        if (current && current.userId !== data.userId) {
          await caches.delete(PAGES);
          await writeJson(await caches.open(PAGES), USER_KEY, { userId: data.userId });
        } else if (!current) {
          await writeJson(cache, USER_KEY, { userId: data.userId });
        }
      })()
    );
  } else if (data.type === "sp-studio-clear") {
    event.waitUntil(Promise.all([caches.delete(PAGES), caches.delete(STATIC)]));
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate" && isStudioPage(url)) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          const type = response.headers.get("content-type") || "";
          if (response.ok && !response.redirected && type.includes("text/html")) {
            event.waitUntil(rememberPage(url, response.clone()).catch(() => undefined));
          } else if (response.type === "opaqueredirect" || response.redirected || response.status === 401 || response.status === 403 || response.status === 404) {
            // Signed out, no access or deleted: never show an old copy of it.
            event.waitUntil(forgetPage(url).catch(() => undefined));
          }
          return response;
        } catch {
          const cached = await (await caches.open(PAGES)).match(pageKey(url));
          return cached || offlinePage();
        }
      })()
    );
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok && response.type === "basic") event.waitUntil(storeStatic(request, response.clone()).catch(() => undefined));
          return response;
        } catch (error) {
          const cached = await (await caches.open(STATIC)).match(request);
          if (cached) return cached;
          throw error;
        }
      })()
    );
  }
});
