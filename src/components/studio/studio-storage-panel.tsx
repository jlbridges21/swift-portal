"use client";

import { useCallback, useEffect, useState } from "react";
import { HardDrive, Loader2, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

/**
 * "Storage on this computer": what Studio keeps in this browser (origin private
 * file system + offline copies), what can be cleared safely, and the opt-in
 * offline mode. Nothing here touches ShootPortal's cloud copies.
 */

const SW_URL = "/studio-sw.js";
const SW_SCOPE = "/admin/studio";
const WORKSPACE_ROOT = "shootportal-studio";
const PREVIEW_DIRS = ["proxies", "filmstrips", "waveforms"];

type Category = "projects" | "renders" | "library" | "previews" | "offline";

interface Usage {
  projects: number;
  renders: number;
  library: number;
  previews: number;
  offline: number;
  usage: number | null;
  quota: number | null;
  persisted: boolean | null;
}

type DirHandle = FileSystemDirectoryHandle & { entries(): AsyncIterableIterator<[string, FileSystemHandle]> };

async function dirSize(dir: DirHandle, skip?: (name: string) => boolean): Promise<number> {
  let total = 0;
  for await (const [name, handle] of dir.entries()) {
    if (skip?.(name)) continue;
    if (handle.kind === "file") total += (await (handle as FileSystemFileHandle).getFile()).size;
    else total += await dirSize(handle as DirHandle);
  }
  return total;
}

async function child(dir: FileSystemDirectoryHandle, name: string): Promise<DirHandle | null> {
  try {
    return (await dir.getDirectoryHandle(name)) as DirHandle;
  } catch {
    return null;
  }
}

async function workspace(businessId: string): Promise<DirHandle | null> {
  if (!navigator.storage?.getDirectory) return null;
  const root = await navigator.storage.getDirectory();
  const base = await child(root, WORKSPACE_ROOT);
  return base ? child(base, businessId) : null;
}

async function cacheSize(): Promise<number> {
  if (!("caches" in window)) return 0;
  let total = 0;
  for (const name of await caches.keys()) {
    if (!name.startsWith("sp-studio-")) continue;
    const cache = await caches.open(name);
    for (const request of await cache.keys()) {
      const res = await cache.match(request);
      if (res) total += Number(res.headers.get("content-length")) || (await res.clone().blob()).size;
    }
  }
  return total;
}

async function measure(businessId: string): Promise<Usage> {
  const ws = await workspace(businessId);
  let projects = 0;
  let renders = 0;
  if (ws) {
    const projectsDir = await child(ws, "projects");
    if (projectsDir) {
      for await (const [, handle] of projectsDir.entries()) {
        if (handle.kind !== "directory") continue;
        const dir = handle as DirHandle;
        projects += await dirSize(dir, (name) => name === "exports");
        const exportsDir = await child(dir, "exports");
        if (exportsDir) renders += await dirSize(exportsDir);
      }
    }
    const media = await child(ws, "media");
    if (media) projects += await dirSize(media);
  }
  const library = ws ? await child(ws, "sp-cache").then((d) => (d ? dirSize(d) : 0)) : 0;
  let previews = 0;
  if (navigator.storage?.getDirectory) {
    const root = await navigator.storage.getDirectory();
    for (const name of PREVIEW_DIRS) {
      const d = await child(root, name);
      if (d) previews += await dirSize(d);
    }
  }
  const offline = await cacheSize();
  const estimate = await navigator.storage?.estimate?.().catch(() => null);
  const persisted = (await navigator.storage?.persisted?.().catch(() => null)) ?? null;
  return { projects, renders, library, previews, offline, usage: estimate?.usage ?? null, quota: estimate?.quota ?? null, persisted };
}

async function clearCategory(businessId: string, category: Category): Promise<void> {
  if (category === "offline") {
    for (const name of await caches.keys()) if (name.startsWith("sp-studio-")) await caches.delete(name);
    return;
  }
  const root = await navigator.storage.getDirectory();
  const ws = await workspace(businessId);
  if (category === "library" && ws) {
    await ws.removeEntry("sp-cache", { recursive: true }).catch(() => undefined);
  } else if (category === "previews") {
    for (const name of PREVIEW_DIRS) {
      const d = await child(root, name);
      if (!d) continue;
      for await (const [entry] of d.entries()) await d.removeEntry(entry, { recursive: true }).catch(() => undefined);
    }
  } else if (category === "renders" && ws) {
    const projectsDir = await child(ws, "projects");
    if (!projectsDir) return;
    for await (const [, handle] of projectsDir.entries()) {
      if (handle.kind === "directory") await (handle as FileSystemDirectoryHandle).removeEntry("exports", { recursive: true }).catch(() => undefined);
    }
  }
}

function formatBytes(bytes: number | null): string {
  if (bytes == null) return "—";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(bytes < 10 * 1024 ** 2 ? 1 : 0)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(1)} GB`;
}

async function offlineRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (!("serviceWorker" in navigator)) return null;
  const reg = await navigator.serviceWorker.getRegistration(SW_SCOPE + "/edit/").catch(() => undefined);
  const script = reg?.active?.scriptURL ?? reg?.installing?.scriptURL ?? reg?.waiting?.scriptURL ?? "";
  return reg && script.endsWith(SW_URL) ? reg : null;
}

/** Tell the offline worker who is signed in, so another person's cached pages are dropped. */
export function useStudioOfflineIdentity(userId: string | null) {
  useEffect(() => {
    if (!userId || !("serviceWorker" in navigator)) return;
    void offlineRegistration().then((reg) => reg?.active?.postMessage({ type: "sp-studio-user", userId }));
  }, [userId]);
}

const ROWS: Array<{ key: Category; label: string; help: string; clear: string | null }> = [
  { key: "projects", label: "Editing projects", help: "Your timelines and media details. Also saved in ShootPortal.", clear: null },
  { key: "renders", label: "Finished renders", help: "Videos rendered on this computer. Deliver or download them before clearing.", clear: "Delete renders" },
  { key: "library", label: "Downloaded library footage", help: "Copies of ShootPortal media for editing. Downloaded again when a project needs them.", clear: "Clear copies" },
  { key: "previews", label: "Preview files", help: "Proxies, filmstrips and waveforms. Rebuilt automatically.", clear: "Clear previews" },
  { key: "offline", label: "Offline copies of Studio", help: "Lets projects you opened before open without internet.", clear: "Clear" },
];

export function StudioStoragePanel({ businessId, userId }: { businessId: string; userId: string | null }) {
  const [open, setOpen] = useState(false);
  const [usage, setUsage] = useState<Usage | null>(null);
  const [loading, setLoading] = useState(false);
  const [offline, setOffline] = useState<boolean | null>(null);
  const [confirm, setConfirm] = useState<Category | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [performance, setPerformance] = useState<string>("auto");
  const supported = typeof window !== "undefined" && !!navigator.storage?.getDirectory;
  useStudioOfflineIdentity(userId);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setUsage(await measure(businessId));
      setOffline(!!(await offlineRegistration()));
    } catch {
      setMessage("Could not read storage in this browser.");
    } finally {
      setLoading(false);
    }
  }, [businessId]);

  useEffect(() => {
    if (open) void refresh();
  }, [open, refresh]);

  useEffect(() => {
    if (!open) return;
    void fetch("/api/admin/studio/preferences", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { prefs?: { performance?: string } } | null) => setPerformance(data?.prefs?.performance ?? "auto"))
      .catch(() => undefined);
  }, [open]);

  const savePerformance = async (value: string) => {
    setPerformance(value);
    const res = await fetch("/api/admin/studio/preferences", {
      method: "PATCH",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ performance: value }),
    }).catch(() => null);
    setMessage(res?.ok ? "Saved. It applies the next time you open a project." : "Could not save the performance setting.");
  };

  const toggleOffline = async (next: boolean) => {
    setBusy(true);
    setMessage(null);
    try {
      if (next) {
        const reg = await navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE });
        // `serviceWorker.ready` only settles for pages inside the scope; wait for activation instead.
        const worker = reg.active ?? reg.waiting ?? reg.installing;
        if (worker && worker.state !== "activated") {
          await new Promise<void>((resolve) => {
            const timer = window.setTimeout(resolve, 5000);
            worker.addEventListener("statechange", () => {
              if (worker.state === "activated") {
                window.clearTimeout(timer);
                resolve();
              }
            });
          });
        }
        (reg.active ?? worker)?.postMessage({ type: "sp-studio-user", userId });
        if (!(await navigator.storage.persisted?.())) await navigator.storage.persist?.().catch(() => false);
        setMessage("On. Open each project once while online to make it available offline.");
      } else {
        const reg = await offlineRegistration();
        reg?.active?.postMessage({ type: "sp-studio-clear" });
        await reg?.unregister();
        for (const name of await caches.keys()) if (name.startsWith("sp-studio-")) await caches.delete(name);
        setMessage("Off. Offline copies were removed.");
      }
    } catch {
      setMessage("This browser didn't allow offline mode.");
    } finally {
      setBusy(false);
      void refresh();
    }
  };

  const doClear = async () => {
    if (!confirm) return;
    setBusy(true);
    try {
      await clearCategory(businessId, confirm);
      setMessage("Cleared.");
    } catch {
      setMessage("Some files could not be removed. Close Studio in other tabs and try again.");
    } finally {
      setBusy(false);
      setConfirm(null);
      void refresh();
    }
  };

  if (!supported) return null;
  const quotaShare = usage?.usage != null && usage.quota ? Math.min(100, (usage.usage / usage.quota) * 100) : null;
  const confirmRow = ROWS.find((r) => r.key === confirm);

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)} title="Studio files kept in this browser">
        <HardDrive className="h-4 w-4" /> Storage
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Studio on this computer">
        <div className="space-y-4 text-sm">
          <p className="text-muted">
            Studio keeps working files in this browser so editing is fast and works offline. Your projects are also saved in ShootPortal, and footage from your computer stays where it is.
          </p>
          {loading && !usage ? (
            <div className="flex items-center gap-2 py-6 text-muted">
              <Loader2 className="h-4 w-4 animate-spin" /> Measuring…
            </div>
          ) : usage ? (
            <>
              <div>
                <div className="mb-1 flex justify-between text-xs text-muted">
                  <span>This browser uses {formatBytes(usage.usage)}</span>
                  <span>{usage.quota ? `${formatBytes(usage.quota)} available to it` : ""}</span>
                </div>
                {quotaShare != null && (
                  <div className="h-2 overflow-hidden rounded-full bg-subtle" role="progressbar" aria-valuenow={Math.round(quotaShare)} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(1, quotaShare)}%` }} />
                  </div>
                )}
                {usage.persisted === false && (
                  <p className="mt-1 text-xs text-muted">The browser may clear these files if your disk runs low. Turning on offline mode asks it to keep them.</p>
                )}
              </div>
              <ul className="divide-y divide-border rounded-xl border border-border">
                {ROWS.map((row) => (
                  <li key={row.key} className="flex items-center gap-3 px-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-heading">{row.label}</div>
                      <div className="text-xs text-muted">{row.help}</div>
                    </div>
                    <span className="shrink-0 tabular-nums text-xs text-muted">{formatBytes(usage[row.key])}</span>
                    {row.clear && (
                      <Button variant="outline" size="sm" disabled={busy || usage[row.key] === 0} onClick={() => setConfirm(row.key)}>
                        {row.clear}
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <label className="block rounded-xl border border-border p-3">
            <span className="font-medium text-heading">Playback performance</span>
            <span className="block text-xs text-muted">How hard Studio works your computer while you edit. Exports are always full quality.</span>
            <select
              className="mt-2 h-9 w-full rounded-lg border border-border bg-background px-2 text-sm"
              value={performance}
              onChange={(e) => void savePerformance(e.target.value)}
            >
              <option value="auto">Automatic (picked for this computer)</option>
              <option value="best-performance">Best performance: half-size preview, proxies on</option>
              <option value="balanced">Balanced: proxies on, full preview up to 1080p</option>
              <option value="best-quality">Best quality: full-size preview, original files</option>
            </select>
          </label>
          <label className="flex items-start gap-3 rounded-xl border border-border p-3">
            <input type="checkbox" className="mt-1" checked={!!offline} disabled={busy || offline === null || !("serviceWorker" in navigator)} onChange={(e) => void toggleOffline(e.target.checked)} />
            <span>
              <span className="flex items-center gap-1.5 font-medium text-heading">
                <WifiOff className="h-4 w-4" /> Open Studio without internet
              </span>
              <span className="block text-xs text-muted">
                Keeps a copy of Studio and of projects you open, so they still open when you lose connection. Edits are saved here and sync when you&rsquo;re back online. Leave this off on a shared computer.
              </span>
            </span>
          </label>
          {message && <p className="text-xs text-muted" role="status">{message}</p>}
        </div>
      </Modal>
      <ConfirmDialog
        open={!!confirm}
        onClose={() => setConfirm(null)}
        onConfirm={() => void doClear()}
        title={confirmRow ? `${confirmRow.clear}?` : ""}
        confirmLabel={confirmRow?.clear ?? "Clear"}
        destructive={confirm === "renders"}
        busy={busy}
      >
        <p className="text-sm text-muted">
          {confirm === "renders"
            ? "Rendered videos on this computer will be deleted. Videos you already saved to ShootPortal or downloaded are not affected. This can't be undone."
            : confirm === "library"
              ? "Studio downloads footage again the next time you open a project that uses it. Close Studio in other tabs first."
              : confirm === "previews"
                ? "Studio rebuilds previews when you open a project. Close Studio in other tabs first."
                : "Projects will need internet the next time you open them."}
        </p>
      </ConfirmDialog>
    </>
  );
}
