"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Loader2, MonitorSmartphone } from "lucide-react";
import { uploadMediaFile, type UploadProgressUpdate } from "@/lib/upload/media-upload-client";
import { useStudioOfflineIdentity } from "./studio-storage-panel";

/** Config passed to the engine (mirrors studio/engine/src/shootportal/host.ts, minus the bridge). */
export interface StudioEditorHostConfig {
  projectId: string;
  businessId: string;
  userId: string;
  userName: string;
  apiBase: string;
  exitUrl: string;
  brand: {
    businessName: string;
    logoUrl: string | null;
    primaryColor: string;
    accentColor: string | null;
    website: string | null;
    phone: string | null;
    email: string | null;
  };
  project: {
    id: string;
    name: string;
    status: "draft" | "finished";
    revision: number;
    document: null;
    mediaManifest: Record<string, never>;
    width: number;
    height: number;
    fps: number;
    shootportalProjectId: string | null;
    shootportalProjectName: string | null;
    brandKitId: string | null;
    creationMode: "quick" | "template" | "blank";
    templateId: string | null;
    updatedAt: string;
  };
  features: { cloudBackup: boolean; clientFeedback: boolean };
  permissions: { saveToProject: boolean; saveToLibrary: boolean };
  initialAction: "save-template" | null;
  seekSeconds?: number;
}

interface EngineManifest {
  entry: string;
  css: string[];
  version: string;
}

type EngineGlobal = {
  version: string;
  mount: (el: HTMLElement, config: unknown) => Promise<() => void>;
  unmount: () => void;
};

declare global {
  interface Window {
    ShootPortalStudio?: EngineGlobal;
  }
}

function isPhoneSized(): boolean {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return coarse && Math.min(window.screen.width, window.screen.height) < 700;
}

function progressOut(u: UploadProgressUpdate) {
  return { phase: u.phase, progress: u.progress, bytesLoaded: u.bytesLoaded, bytesTotal: u.bytesTotal };
}

/** Upload pipeline the engine uses for exports and footage backups (ShootPortal's resumable uploader). */
function createBridge(config: StudioEditorHostConfig) {
  return {
    async uploadExport(input: {
      file: File;
      studioProjectId: string;
      destination: "project" | "library";
      projectId: string | null;
      visibility: "client" | "admin";
      clientToken: string;
      title: string;
      variantLabel: string | null;
      projectRevision: number | null;
      width: number;
      height: number;
      fps: number;
      durationSeconds: number;
      settings: Record<string, unknown>;
      onProgress: (u: ReturnType<typeof progressOut>) => void;
      signal?: AbortSignal;
    }) {
      const result = await uploadMediaFile({
        projectId: input.destination === "project" ? input.projectId : null,
        file: input.file,
        mediaType: "video",
        signal: input.signal,
        metadata: { title: input.title },
        onProgress: (u) => input.onProgress(progressOut(u)),
        completeEndpoint: `${config.apiBase}/exports/complete`,
        completeExtra: {
          studioProjectId: input.studioProjectId,
          destination: input.destination,
          visibility: input.visibility,
          clientToken: input.clientToken,
          variantLabel: input.variantLabel,
          projectRevision: input.projectRevision,
          width: input.width,
          height: input.height,
          fps: input.fps,
          durationSeconds: input.durationSeconds,
          settings: input.settings,
        },
      });
      const asset = result.asset as { id?: string };
      if (!asset.id) throw new Error("The video was uploaded but could not be recorded. Try again.");
      return { mediaAssetId: asset.id, exportId: null };
    },
    async uploadFootage(input: { file: File; projectId: string | null; onProgress: (u: ReturnType<typeof progressOut>) => void; signal?: AbortSignal }) {
      const mediaType = input.file.type.startsWith("image/") ? "photo" : "video";
      const result = await uploadMediaFile({
        projectId: input.projectId,
        file: input.file,
        mediaType,
        signal: input.signal,
        metadata: { title: input.file.name, tags: ["studio-backup"] },
        onProgress: (u) => input.onProgress(progressOut(u)),
      });
      const asset = result.asset as { id?: string };
      if (!asset.id) throw new Error("Backup finished but could not be recorded.");
      return { mediaAssetId: asset.id };
    },
    async storageSummary() {
      const res = await fetch(`${config.apiBase}/storage`, { credentials: "same-origin" });
      if (!res.ok) return null;
      const data = (await res.json()) as { usage: { usedBytes: number; limitBytes: number | null } | null };
      return data.usage;
    },
  };
}

/**
 * Loads the Studio engine (built from studio/engine into /studio-engine) into this page —
 * same document, origin and session, no iframe — and hands it the project config plus
 * the upload bridge. Engine styles are removed again when leaving, so they never leak
 * into the rest of ShootPortal.
 */
export function StudioEditorHost({
  config,
  engine,
  bridgeOverride,
}: {
  config: StudioEditorHostConfig;
  engine: EngineManifest | null;
  /** Dev harness only: simulated uploads. */
  bridgeOverride?: unknown;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "phone" | "error">("loading");
  useStudioOfflineIdentity(config.userId);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!engine) return;
    if (isPhoneSized()) {
      setState("phone");
      return;
    }
    let disposed = false;
    let unmount: (() => void) | null = null;
    const links: HTMLLinkElement[] = [];
    const engineStyleNodes = new Set<Node>();
    // Lazy engine chunks inject their own <link rel=stylesheet>; track them for cleanup.
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLLinkElement && node.href.includes("/studio-engine/")) engineStyleNodes.add(node);
        });
      }
    });
    observer.observe(document.head, { childList: true });

    (async () => {
      for (const href of engine.css) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.dataset.studioEngine = "1";
        document.head.appendChild(link);
        links.push(link);
      }
      await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ engine.entry);
      if (disposed) return;
      const api = window.ShootPortalStudio;
      if (!api || !rootRef.current) throw new Error("The Studio editor did not load.");
      unmount = await api.mount(rootRef.current, { ...config, bridge: bridgeOverride ?? createBridge(config) });
      setState("ready");
      void fetch(`${config.apiBase}/projects/${config.projectId}`, {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ opened: true }),
      }).catch(() => undefined);
    })().catch((err: unknown) => {
      if (disposed) return;
      setError(err instanceof Error ? err.message : "The Studio editor could not load.");
      setState("error");
    });

    return () => {
      disposed = true;
      observer.disconnect();
      try {
        unmount?.();
      } catch {
        /* ignore */
      }
      for (const link of links) link.remove();
      engineStyleNodes.forEach((node) => node.parentNode?.removeChild(node));
      document.documentElement.classList.remove("dark", "sp-studio-engine");
    };
    // bridgeOverride is a dev-harness constant; config identity drives remounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config, engine]);

  if (!engine) {
    return (
      <FullScreenNotice
        icon={<AlertTriangle className="h-6 w-6 text-amber-500" />}
        title="The Studio editor isn't installed in this build"
        body="Run npm run studio:engine (or a normal npm run dev / build), then reload."
      />
    );
  }
  if (state === "phone") {
    return (
      <FullScreenNotice
        icon={<MonitorSmartphone className="h-6 w-6 text-sky-500" />}
        title="Open this video on a computer to edit"
        body="Timeline editing needs a larger screen and a mouse or trackpad. From your phone you can still browse Studio projects, see exports and read client feedback."
      />
    );
  }
  if (state === "error") {
    return (
      <FullScreenNotice
        icon={<AlertTriangle className="h-6 w-6 text-red-500" />}
        title="The editor could not start"
        body={error ?? "Please reload the page."}
        retry
      />
    );
  }
  return (
    <>
      <div id="sp-studio-root" ref={rootRef} />
      {state === "loading" && (
        <div className="fixed inset-0 z-[151] flex items-center justify-center bg-[#262626] text-sm text-neutral-300">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Opening Studio…
        </div>
      )}
    </>
  );
}

function FullScreenNotice({ icon, title, body, retry = false }: { icon: React.ReactNode; title: string; body: string; retry?: boolean }) {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-lg">
        <div className="mb-3 flex items-center gap-3">
          {icon}
          <h1 className="text-lg font-semibold text-heading">{title}</h1>
        </div>
        <p className="text-sm text-muted">{body}</p>
        <div className="mt-6 flex gap-2">
          <Link href="/admin/studio" className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-subtle">
            <ArrowLeft className="h-4 w-4" /> Back to Studio
          </Link>
          {retry && (
            <button type="button" onClick={() => window.location.reload()} className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
