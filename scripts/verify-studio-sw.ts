/**
 * Studio offline worker (public/studio-sw.js): runs the real file against
 * mocked caches/fetch and checks every request path it handles.
 * No network, no database.
 * Run: npx tsx scripts/verify-studio-sw.ts
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";

const ORIGIN = "https://app.test";
type Handler = (event: unknown) => void;

class MockCache {
  entries = new Map<string, Response>();
  private key(req: string | { url: string }) {
    return typeof req === "string" ? new URL(req, ORIGIN).href : req.url;
  }
  async put(req: string | { url: string }, res: Response) {
    this.entries.set(this.key(req), res);
  }
  async match(req: string | { url: string }) {
    const res = this.entries.get(this.key(req));
    return res ? res.clone() : undefined;
  }
  async delete(req: string | { url: string }) {
    return this.entries.delete(this.key(req));
  }
  async keys() {
    return [...this.entries.keys()].map((url) => ({ url }));
  }
}

function setup() {
  const stores = new Map<string, MockCache>();
  const handlers = new Map<string, Handler>();
  let network: (req: { url: string }) => Promise<Response | Record<string, unknown>> = async () => {
    throw new TypeError("offline");
  };
  const caches = {
    async open(name: string) {
      if (!stores.has(name)) stores.set(name, new MockCache());
      return stores.get(name)!;
    },
    async keys() {
      return [...stores.keys()];
    },
    async delete(name: string) {
      return stores.delete(name);
    },
  };
  const self = {
    location: { origin: ORIGIN },
    addEventListener: (type: string, fn: Handler) => handlers.set(type, fn),
    skipWaiting: () => undefined,
    clients: { claim: async () => undefined },
  };
  const context = vm.createContext({
    self,
    caches,
    fetch: (req: { url: string }) => network(req),
    Response,
    Headers,
    URL,
    Date,
    Promise,
    String,
    Number,
    Object,
    JSON,
    TypeError,
  });
  vm.runInContext(readFileSync(join(process.cwd(), "public/studio-sw.js"), "utf8"), context);

  async function dispatchFetch(request: { url: string; method?: string; mode?: string }) {
    const pending: Promise<unknown>[] = [];
    let responded: Promise<Response> | null = null;
    const event = {
      request: { method: "GET", mode: "cors", ...request },
      respondWith: (p: Promise<Response>) => {
        responded = p;
      },
      waitUntil: (p: Promise<unknown>) => pending.push(p),
    };
    handlers.get("fetch")!(event);
    const response = responded ? await responded : null;
    await Promise.all(pending);
    // waitUntil may register more work while settling.
    await Promise.all(pending);
    return response;
  }
  async function dispatch(type: string, data?: unknown) {
    const pending: Promise<unknown>[] = [];
    handlers.get(type)!({ data, waitUntil: (p: Promise<unknown>) => pending.push(p) });
    await Promise.all(pending);
  }
  return {
    stores,
    caches,
    dispatchFetch,
    dispatch,
    setNetwork: (fn: typeof network) => {
      network = fn;
    },
  };
}

const page = (title: string) =>
  new Response(`<!doctype html><html><head><title>${title} | ShootPortal</title></head><body>editor</body></html>`, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
const nav = (path: string) => ({ url: ORIGIN + path, mode: "navigate" });

async function main() {
  let passed = 0;
  const ok = (name: string) => {
    passed += 1;
    console.log(`  ✓ ${name}`);
  };
  const sw = setup();
  await sw.dispatch("activate");

  // Online: a Studio page is served from the network and remembered.
  sw.setNetwork(async () => page("Lake House listing"));
  const online = await sw.dispatchFetch(nav("/admin/studio/edit/p1?t=12.5"));
  assert.ok(online && (await online.text()).includes("editor"));
  const pages = await sw.caches.open("sp-studio-pages-v1");
  assert.ok(await pages.match(ORIGIN + "/admin/studio/edit/p1"), "page cached without query");
  const index = await (await pages.match("/__sp_studio/index"))!.json();
  assert.equal(index[ORIGIN + "/admin/studio/edit/p1"].title, "Lake House listing");
  ok("online navigation goes to the network and keeps a copy");

  // Offline: the remembered page opens.
  sw.setNetwork(async () => {
    throw new TypeError("offline");
  });
  const cached = await sw.dispatchFetch(nav("/admin/studio/edit/p1"));
  assert.ok(cached && (await cached.text()).includes("editor"));
  ok("offline navigation to a project opened before uses the copy");

  // Offline, never opened: offline page lists what is available.
  const fallback = await sw.dispatchFetch(nav("/admin/studio/edit/p2"));
  assert.equal(fallback?.status, 503);
  const html = await fallback!.text();
  assert.ok(html.includes('href="/admin/studio/edit/p1"') && html.includes("Lake House listing"));
  ok("offline navigation to an unknown project shows the offline list");

  // Titles are escaped in the offline page.
  sw.setNetwork(async () => page(`<img src=x onerror=alert(1)>`));
  await sw.dispatchFetch(nav("/admin/studio/edit/p3"));
  sw.setNetwork(async () => {
    throw new TypeError("offline");
  });
  const escaped = await (await sw.dispatchFetch(nav("/admin/studio/edit/p9")))!.text();
  assert.ok(!escaped.includes("<img src=x"), "title must be escaped");
  ok("offline list escapes page titles");

  // Signed out / no access: the old copy is dropped and never shown again.
  sw.setNetwork(async () => ({ type: "opaqueredirect", ok: false, status: 0, redirected: false, headers: new Headers() }));
  const redirect = await sw.dispatchFetch(nav("/admin/studio/edit/p1"));
  assert.equal((redirect as unknown as { type: string }).type, "opaqueredirect");
  assert.equal(await pages.match(ORIGIN + "/admin/studio/edit/p1"), undefined);
  sw.setNetwork(async () => new Response("gone", { status: 404, headers: { "content-type": "text/html" } }));
  await sw.dispatchFetch(nav("/admin/studio/edit/p3"));
  assert.equal(await pages.match(ORIGIN + "/admin/studio/edit/p3"), undefined);
  ok("redirects (sign-in) and 404s pass through and forget the copy");

  // Static code: network first, copy used only offline.
  // Browsers report same-origin responses as type "basic"; Node's Response says "default".
  const basic = (res: Response) => Object.defineProperty(res, "type", { value: "basic" });
  sw.setNetwork(async () => basic(new Response("console.log(1)", { headers: { "content-type": "text/javascript" } })));
  const asset = { url: ORIGIN + "/studio-engine/assets/index-abc123.js" };
  assert.equal(await (await sw.dispatchFetch(asset))!.text(), "console.log(1)");
  const staticCache = await sw.caches.open("sp-studio-static-v1");
  const stored = await staticCache.match(asset);
  assert.ok(stored && Number(stored.headers.get("x-sp-cached-at")) > 0);
  sw.setNetwork(async () => {
    throw new TypeError("offline");
  });
  assert.equal(await (await sw.dispatchFetch(asset))!.text(), "console.log(1)");
  await assert.rejects(sw.dispatchFetch({ url: ORIGIN + "/_next/static/chunks/never-seen.js" }));
  ok("static code is network-first with an offline copy");

  // Not handled: API, media, other pages, other origins, writes.
  for (const req of [
    { url: ORIGIN + "/api/admin/studio/projects" },
    { url: ORIGIN + "/api/admin/studio/media/a1/source" },
    { ...nav("/admin/projects/123") },
    { url: "https://cdn.example.com/studio-engine/assets/x.js" },
    { url: ORIGIN + "/admin/studio/edit/p1", mode: "navigate", method: "POST" },
  ]) {
    assert.equal(await sw.dispatchFetch(req), null, `${req.url} must not be intercepted`);
  }
  ok("API calls, media, other pages, other origins and POSTs are never intercepted");

  // A different person signs in on this browser: the previous person's pages are dropped.
  sw.setNetwork(async () => page("Owner project"));
  await sw.dispatch("message", { type: "sp-studio-user", userId: "user-a" });
  await sw.dispatchFetch(nav("/admin/studio/edit/a1"));
  await sw.dispatch("message", { type: "sp-studio-user", userId: "user-a" });
  assert.ok(await (await sw.caches.open("sp-studio-pages-v1")).match(ORIGIN + "/admin/studio/edit/a1"));
  await sw.dispatch("message", { type: "sp-studio-user", userId: "user-b" });
  assert.equal(await (await sw.caches.open("sp-studio-pages-v1")).match(ORIGIN + "/admin/studio/edit/a1"), undefined);
  ok("switching users clears the previous user's pages");

  // Activation removes old cache versions and stale static copies.
  const old = await sw.caches.open("sp-studio-pages-v0");
  await old.put("/x", new Response("x"));
  await staticCache.put({ url: ORIGIN + "/_next/static/old.js" }, new Response("old", { headers: { "x-sp-cached-at": String(Date.now() - 60 * 864e5) } }));
  await sw.dispatch("activate");
  assert.ok(!(await sw.caches.keys()).includes("sp-studio-pages-v0"));
  assert.equal(await staticCache.match({ url: ORIGIN + "/_next/static/old.js" }), undefined);
  assert.ok(await staticCache.match(asset), "recent copies are kept");
  ok("activation removes old versions and copies older than 45 days");

  await sw.dispatch("message", { type: "sp-studio-clear" });
  assert.deepEqual(await sw.caches.keys(), []);
  ok("turning offline mode off clears every Studio copy");

  console.log(`\nstudio-sw: ${passed} checks passed`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
