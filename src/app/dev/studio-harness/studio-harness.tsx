"use client";

import { useEffect, useState } from "react";
import { StudioHome } from "@/components/studio/studio-home";
import { StudioEditorHost, type StudioEditorHostConfig } from "@/components/studio/studio-editor-host";
import { MUSIC_TRACKS } from "@/lib/studio/catalog/music";
import { sanitizeCustomTemplateDefinition } from "@/lib/studio/catalog/custom-template";
import type { StudioProjectSummary } from "@/lib/studio/shared";
import type { StudioEngineManifest } from "@/lib/studio/engine-manifest";

/**
 * In-browser mock of /api/admin/studio for the dev harness. Cloud documents are kept in
 * localStorage (base64 gzip) so reload/recovery can be exercised. Uploads are simulated.
 */
const API = "/api/admin/studio";
const SP_PROJECT = { id: "00000000-0000-4000-8000-0000000000b1", name: "42 Harbor View Lane", address: "42 Harbor View Lane, Seaside", clientName: "Alex Rivera", status: "editing", shootDate: null, createdAt: new Date().toISOString(), clientId: null };
const LS = "sp-harness:";
// Fixed reference time for the sample project list (render must stay pure).
const SAMPLE_NOW = Date.parse("2026-12-08T12:00:00Z");

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });
}

async function gunzipToText(blob: Blob): Promise<string> {
  return new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).text();
}

function b64(buf: ArrayBuffer): string {
  let s = "";
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

function unb64(text: string): Uint8Array {
  const bin = atob(text);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

function installMock(fixtures: string[]) {
  const w = window as Window & { __spHarnessFetch?: typeof fetch; __spHarnessLog?: Array<{ method: string; path: string; status: number }> };
  if (w.__spHarnessFetch) return;
  const original = window.fetch.bind(window);
  w.__spHarnessFetch = original;
  w.__spHarnessLog = [];
  const exportsStore: Array<Record<string, unknown>> = JSON.parse(localStorage.getItem(LS + "exports") ?? "[]");
  const prefs: Record<string, unknown> = JSON.parse(localStorage.getItem(LS + "prefs") ?? "{}");

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url, window.location.origin);
    if (!url.pathname.startsWith(API)) return original(input, init);
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    const path = url.pathname.slice(API.length);
    const res = await handle(method, path, url, init);
    w.__spHarnessLog!.push({ method, path, status: res.status });
    return res;
  };

  async function handle(method: string, path: string, url: URL, init?: RequestInit): Promise<Response> {
    let m: RegExpMatchArray | null;
    if ((m = path.match(/^\/projects\/([^/]+)\/document$/))) {
      const id = m[1]!;
      const revKey = LS + "rev:" + id;
      const docKey = LS + "doc:" + id;
      const rev = Number(localStorage.getItem(revKey) ?? 0);
      if (method === "GET") {
        const stored = localStorage.getItem(docKey);
        if (!stored) return new Response(null, { status: 204, headers: { "x-studio-revision": String(rev) } });
        const text = await gunzipToText(new Blob([unb64(stored) as BlobPart]));
        return new Response(text, { status: 200, headers: { "content-type": "application/json", "x-studio-revision": String(rev) } });
      }
      if (method === "PUT") {
        const base = Number(new Headers(init?.headers).get("x-studio-base-revision"));
        const force = new Headers(init?.headers).get("x-studio-force") === "1";
        if (!force && base !== rev) return json({ error: "This project was saved from another window or computer.", currentRevision: rev }, 409);
        const body = init?.body as Blob;
        const buf = await body.arrayBuffer();
        JSON.parse(await gunzipToText(new Blob([buf]))); // validate like the server
        localStorage.setItem(docKey, b64(buf));
        localStorage.setItem(revKey, String(rev + 1));
        return json({ revision: rev + 1, updatedAt: new Date().toISOString() });
      }
    }
    if ((m = path.match(/^\/projects\/([^/]+)\/versions$/))) return method === "GET" ? json({ versions: [], currentRevision: 0 }) : json({ version: { id: crypto.randomUUID() } }, 201);
    if (path.match(/^\/projects\/[^/]+\/thumbnail$/)) return json({ ok: true });
    if ((m = path.match(/^\/projects\/([^/]+)\/exports$/))) return json({ exports: exportsStore });
    if (path.match(/^\/projects\/[^/]+$/)) return json({ project: {} });
    if (path === "/projects") return json({ projects: [] });
    if (path === "/shootportal-projects") return json({ projects: [SP_PROJECT] });
    if (path === "/media") {
      const type = url.searchParams.get("type");
      const assets = fixtures
        .map((name, i) => ({
          id: "00000000-0000-4000-8000-" + String(i + 1).padStart(12, "0"),
          kind: /\.(jpg|png)$/i.test(name) ? "photo" : "video",
          title: name,
          fileName: name,
          mimeType: /\.(jpg|png)$/i.test(name) ? "image/jpeg" : "video/mp4",
          fileSize: null,
          width: null,
          height: null,
          durationSeconds: null,
          projectId: SP_PROJECT.id,
          projectName: SP_PROJECT.name,
          propertyAddress: SP_PROJECT.address,
          createdAt: new Date().toISOString(),
          visibility: "admin",
          thumbnailUrl: null,
        }))
        .filter((a) => type === "all" || !type || a.kind === type);
      return json({ assets, total: assets.length, page: 1, pages: 1 });
    }
    if ((m = path.match(/^\/media\/([^/]+)\/source$/))) {
      const idx = Number(m[1]!.split("-").pop()) - 1;
      const name = fixtures[idx];
      if (!name) return json({ error: "Not found." }, 404);
      return json({ url: "/dev/studio-fixtures/" + name, fileName: name, fileSize: null, mimeType: null });
    }
    if (path === "/templates") {
      const list: Array<Record<string, unknown>> = JSON.parse(localStorage.getItem(LS + "templates") ?? "[]");
      if (method === "POST") {
        const body = JSON.parse(String(init?.body ?? "{}")) as { name: string; description?: string; aspect: string; durationSeconds?: number; definition: unknown };
        const definition = sanitizeCustomTemplateDefinition(body.definition);
        if (!definition) return json({ error: "This project has no shots to turn into a template." }, 400);
        const row = { id: crypto.randomUUID(), name: body.name, description: body.description ?? null, aspect: body.aspect, durationSeconds: body.durationSeconds ?? null, thumbnailUrl: null, updatedAt: new Date().toISOString(), definition };
        localStorage.setItem(LS + "templates", JSON.stringify([row, ...list]));
        return json({ template: { id: row.id, name: row.name } }, 201);
      }
      return json({ templates: list.map(({ definition: _d, ...rest }) => rest) });
    }
    if ((m = path.match(/^\/templates\/([^/]+)$/))) {
      const list: Array<Record<string, unknown>> = JSON.parse(localStorage.getItem(LS + "templates") ?? "[]");
      const row = list.find((t) => t.id === m![1]);
      return row ? json({ template: { id: row.id, name: row.name, description: row.description, aspect: row.aspect, duration_seconds: row.durationSeconds, definition: row.definition } }) : json({ error: "Not found." }, 404);
    }
    if (path === "/music") return json({ tracks: MUSIC_TRACKS });
    if ((m = path.match(/^\/music\/(.+)$/))) {
      const t = MUSIC_TRACKS.find((x) => x.id === m![1]);
      return t ? json({ url: t.url, fileName: t.title + ".mp3", fileSize: t.fileBytes }) : json({ error: "Track not found." }, 404);
    }
    if (path === "/preferences") {
      if (method === "PATCH") {
        Object.assign(prefs, JSON.parse(String(init?.body ?? "{}")));
        localStorage.setItem(LS + "prefs", JSON.stringify(prefs));
      }
      return json({ prefs });
    }
    if (path === "/brand-kits") {
      return json({ business: { kit: { businessName: "Coastal Light Media", primaryColor: "#1d4ed8", phone: "(555) 010-2020", website: "coastallight.example" }, logoUrl: null }, kits: [] });
    }
    if (path === "/property-info") {
      return json({ info: { address: "42 Harbor View Lane", locality: "Seaside, CA 93955", price: "$1,250,000", beds: "4", baths: "3", sqft: "2,850", lotSize: "0.4 acres", status: "for_sale", agent: { name: "Alex Rivera", phone: "(555) 010-2020", email: "alex@example.com", website: "", brokerage: "Harbor Realty", headshotUrl: null, brokerageLogoUrl: null }, clientId: null } });
    }
    if (path === "/storage") return json({ usage: { usedBytes: 12.4e9, limitBytes: 100 * 1024 ** 3 } });
    if (path === "/exports/download") {
      const body = JSON.parse(String(init?.body ?? "{}"));
      exportsStore.unshift({ id: crypto.randomUUID(), destination: "download", visibility: null, projectId: null, projectName: null, mediaAssetId: null, variantLabel: body.variantLabel, fileName: body.fileName, fileSize: body.fileSize, width: body.width, height: body.height, durationSeconds: body.durationSeconds, status: "completed", createdAt: new Date().toISOString(), projectRevision: body.projectRevision });
      localStorage.setItem(LS + "exports", JSON.stringify(exportsStore));
      return json({ exportId: exportsStore[0]!.id }, 201);
    }
    return json({ error: "Harness: no mock for " + method + " " + path }, 501);
  }
}

function harnessBridge() {
  return {
    async uploadExport(input: { file: File; destination: string; projectId: string | null; visibility: string; onProgress: (u: { phase: string; progress: number; bytesLoaded?: number; bytesTotal?: number }) => void }) {
      // Simulated upload: reads the whole rendered file (proves it is complete) with progress.
      const total = input.file.size;
      let loaded = 0;
      const reader = input.file.stream().getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        loaded += value.byteLength;
        input.onProgress({ phase: "uploading", progress: Math.round((loaded / total) * 90), bytesLoaded: loaded, bytesTotal: total });
      }
      const store = JSON.parse(localStorage.getItem(LS + "exports") ?? "[]") as Array<Record<string, unknown>>;
      store.unshift({ id: crypto.randomUUID(), destination: input.destination, visibility: input.destination === "project" ? input.visibility : null, projectId: input.projectId, projectName: SP_PROJECT.name, mediaAssetId: crypto.randomUUID(), fileName: input.file.name, fileSize: total, status: "completed", createdAt: new Date().toISOString() });
      localStorage.setItem(LS + "exports", JSON.stringify(store));
      (window as Window & { __spHarnessUploads?: unknown[] }).__spHarnessUploads = [...((window as Window & { __spHarnessUploads?: unknown[] }).__spHarnessUploads ?? []), { name: input.file.name, size: total, type: input.file.type, destination: input.destination, visibility: input.visibility }];
      return { mediaAssetId: String(store[0]!.mediaAssetId), exportId: String(store[0]!.id) };
    },
    async uploadFootage(input: { file: File; onProgress: (u: { phase: string; progress: number }) => void }) {
      input.onProgress({ phase: "uploading", progress: 100 });
      return { mediaAssetId: crypto.randomUUID() };
    },
    async storageSummary() {
      return { usedBytes: 12.4e9, limitBytes: 100 * 1024 ** 3 };
    },
  };
}

export function StudioHarness(props: {
  view: "home" | "editor";
  mode: "quick" | "template" | "blank";
  templateId: string | null;
  aspect: "16:9" | "9:16" | "1:1";
  projectId: string;
  fixtures: string[];
  engine: StudioEngineManifest | null;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    installMock(props.fixtures);
    setReady(true);
  }, [props.fixtures]);
  if (!ready) return null;

  if (props.view === "home") {
    const now = SAMPLE_NOW;
    const sample: StudioProjectSummary[] = [
      { id: "p1", name: "42 Harbor View Lane — listing video", status: "draft", creationMode: "quick", templateId: "modern-showcase", shootportalProjectId: SP_PROJECT.id, shootportalProjectName: SP_PROJECT.name, shootportalProjectAddress: SP_PROJECT.address, brandKitId: null, width: 1920, height: 1080, fps: 30, durationSeconds: 62, revision: 14, mediaCount: 18, thumbnailUrl: null, archived: false, createdAt: new Date(now - 864e5).toISOString(), updatedAt: new Date(now - 36e5).toISOString(), lastOpenedAt: null, exportCount: 2, lastExportAt: new Date(now - 72e5).toISOString(), openFeedbackCount: 3 },
      { id: "p2", name: "Ridgecrest Ranch — 40 acres", status: "finished", creationMode: "template", templateId: "land-acreage", shootportalProjectId: null, shootportalProjectName: null, shootportalProjectAddress: null, brandKitId: null, width: 1920, height: 1080, fps: 30, durationSeconds: 48, revision: 7, mediaCount: 9, thumbnailUrl: null, archived: false, createdAt: new Date(now - 5 * 864e5).toISOString(), updatedAt: new Date(now - 3 * 864e5).toISOString(), lastOpenedAt: null, exportCount: 1, lastExportAt: null, openFeedbackCount: 0 },
      { id: "p3", name: "Sunset Reel", status: "draft", creationMode: "template", templateId: "social-reel", shootportalProjectId: null, shootportalProjectName: null, shootportalProjectAddress: null, brandKitId: null, width: 1080, height: 1920, fps: 30, durationSeconds: 24, revision: 3, mediaCount: 6, thumbnailUrl: null, archived: false, createdAt: new Date(now - 2 * 864e5).toISOString(), updatedAt: new Date(now - 6e5).toISOString(), lastOpenedAt: null, exportCount: 0, lastExportAt: null, openFeedbackCount: 0 },
    ];
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <StudioHome initialProjects={sample} schemaMissing={false} canSaveToLibrary canUpload businessId="00000000-0000-4000-8000-0000000000aa" userId="00000000-0000-4000-8000-0000000000c1" />
        </main>
      </div>
    );
  }

  const size = props.aspect === "9:16" ? { width: 1080, height: 1920 } : props.aspect === "1:1" ? { width: 1080, height: 1080 } : { width: 1920, height: 1080 };
  const rev = typeof window !== "undefined" ? Number(localStorage.getItem(LS + "rev:" + props.projectId) ?? 0) : 0;
  const config: StudioEditorHostConfig = {
    projectId: props.projectId,
    businessId: "00000000-0000-4000-8000-0000000000aa",
    userId: "00000000-0000-4000-8000-0000000000cc",
    userName: "Harness User",
    apiBase: API,
    exitUrl: "/dev/studio-harness?view=home",
    brand: { businessName: "Coastal Light Media", logoUrl: null, primaryColor: "#1d4ed8", accentColor: null, website: "coastallight.example", phone: "(555) 010-2020", email: null },
    project: {
      id: props.projectId,
      name: "Harness video",
      status: "draft",
      revision: rev,
      document: null,
      mediaManifest: {},
      ...size,
      fps: 30,
      shootportalProjectId: SP_PROJECT.id,
      shootportalProjectName: SP_PROJECT.name,
      brandKitId: null,
      creationMode: props.mode,
      templateId: props.templateId,
      updatedAt: new Date().toISOString(),
    },
    features: { cloudBackup: true, clientFeedback: true },
    permissions: { saveToProject: true, saveToLibrary: true },
    initialAction: null,
  };
  (config as StudioEditorHostConfig & { debug?: boolean }).debug = true;
  return <StudioEditorHost config={config} engine={props.engine} bridgeOverride={harnessBridge()} />;
}
