"use client";

/**
 * Background HDR merges.
 *
 * A merge can take a minute (large RAW brackets), so it runs here, outside any React component:
 * the module lives for the whole browser session, so a merge keeps going while the user keeps
 * editing other photos or moves anywhere else in ShootPortal (client-side navigation). Progress
 * shows in a toast; when the merged photo is ready the toast offers to open it.
 *
 * Merges run one at a time (each holds several full-size frames in memory).
 */
import { toast } from "sonner";
import type { PhotoEditorPhoto } from "@/lib/photo-editor/shared";
import { uploadMediaFile } from "@/lib/upload/media-upload-client";
import { fetchOriginalBytes, toEditSource } from "./edit-source";
import { hdrFileName, mergeBracketsInWorker, type HdrMergeProgress } from "./hdr-merge-client";

export type HdrJobStatus = "queued" | "running" | "done" | "failed" | "cancelled";

export interface HdrJob {
  id: string;
  sessionId: string;
  frames: PhotoEditorPhoto[];
  name: string;
  status: HdrJobStatus;
  label: string;
  fraction: number;
  error?: string;
  resultMediaId?: string;
  width?: number;
  height?: number;
  bytes?: number;
}

type Listener = (jobs: HdrJob[]) => void;

const STEP_LABELS: Record<HdrMergeProgress["step"], string> = {
  reading: "Reading photos…",
  aligning: "Aligning frames…",
  blending: "Blending exposures…",
  composing: "Building the full-size photo…",
  encoding: "Finishing…",
};

let jobs: HdrJob[] = [];
const listeners = new Set<Listener>();
const controllers = new Map<string, AbortController>();
let running = false;
let unloadGuard = false;

function emit() {
  const snapshot = jobs.map((j) => ({ ...j }));
  for (const l of listeners) l(snapshot);
  const active = jobs.some((j) => j.status === "queued" || j.status === "running");
  if (active && !unloadGuard) {
    window.addEventListener("beforeunload", onBeforeUnload);
    unloadGuard = true;
  } else if (!active && unloadGuard) {
    window.removeEventListener("beforeunload", onBeforeUnload);
    unloadGuard = false;
  }
}

function onBeforeUnload(e: BeforeUnloadEvent) {
  e.preventDefault();
  e.returnValue = "";
}

function patch(id: string, p: Partial<HdrJob>) {
  jobs = jobs.map((j) => (j.id === id ? { ...j, ...p } : j));
  emit();
}

export function subscribeHdrJobs(listener: Listener): () => void {
  listeners.add(listener);
  listener(jobs.map((j) => ({ ...j })));
  return () => {
    listeners.delete(listener);
  };
}

export function getHdrJobs(): HdrJob[] {
  return jobs.map((j) => ({ ...j }));
}

export function cancelHdrJob(id: string) {
  const job = jobs.find((j) => j.id === id);
  if (!job) return;
  if (job.status === "queued") patch(id, { status: "cancelled" });
  controllers.get(id)?.abort();
  toast.dismiss(`hdr-${id}`);
}

/** Queue one merge. Returns the job id. */
export function startHdrMerge(input: {
  sessionId: string;
  frames: PhotoEditorPhoto[];
  options: { align: boolean; deghost: boolean };
  /** Where the merged photo goes, for messages ("Kitchen", "the project"). */
  destination: string;
}): string {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  const job: HdrJob = {
    id,
    sessionId: input.sessionId,
    frames: input.frames,
    name: hdrFileName(input.frames[0]?.name ?? "Photo"),
    status: "queued",
    label: "Waiting for the merge before it…",
    fraction: 0,
  };
  jobs = [...jobs, job];
  pending.set(id, input);
  emit();
  showProgressToast(job);
  void pump();
  return id;
}

const pending = new Map<string, Parameters<typeof startHdrMerge>[0]>();

function showProgressToast(job: HdrJob) {
  const pct = Math.round(job.fraction * 100);
  toast.loading(`HDR merge: ${job.name}`, {
    id: `hdr-${job.id}`,
    description: job.status === "queued" ? "Queued: starts when the current merge finishes." : `${job.label} ${pct}%`,
    duration: Infinity,
    action: { label: "Cancel", onClick: () => cancelHdrJob(job.id) },
  });
}

async function pump() {
  if (running) return;
  const next = jobs.find((j) => j.status === "queued");
  if (!next) return;
  running = true;
  try {
    await runJob(next.id);
  } finally {
    running = false;
    void pump();
  }
}

async function runJob(id: string) {
  const input = pending.get(id);
  pending.delete(id);
  if (!input) return;
  const abort = new AbortController();
  controllers.set(id, abort);
  const report = (label: string, fraction: number) => {
    patch(id, { status: "running", label, fraction: Math.min(1, Math.max(0, fraction)) });
    const job = jobs.find((j) => j.id === id);
    if (job) showProgressToast(job);
  };
  const bitmaps: ImageBitmap[] = [];
  const { frames } = input;
  try {
    // 1. Full-resolution pixels of each frame (DNGs developed from sensor data).
    for (let i = 0; i < frames.length; i++) {
      const base = (i / frames.length) * 0.3;
      const span = 0.3 / frames.length;
      report(`Loading ${frames[i].name}…`, base);
      const bytes = await fetchOriginalBytes(frames[i].id, abort.signal);
      const source = await toEditSource(frames[i], bytes, {
        signal: abort.signal,
        onDevelopProgress: (f) => report(`Developing ${frames[i].name}…`, base + span * f),
      });
      if (abort.signal.aborted) throw new DOMException("cancelled", "AbortError");
      bitmaps.push(await createImageBitmap(new Blob([source.bytes], { type: source.mimeType }), { imageOrientation: "from-image" }));
    }
    // 2. Align + fuse in a worker.
    const merged = await mergeBracketsInWorker(bitmaps.splice(0), {
      ...input.options,
      signal: abort.signal,
      onProgress: (p) => {
        const span =
          p.step === "reading" ? [0.3, 0.34] : p.step === "aligning" ? [0.34, 0.48] : p.step === "blending" ? [0.48, 0.58] : p.step === "composing" ? [0.58, 0.8] : [0.8, 0.83];
        report(STEP_LABELS[p.step], span[0] + (span[1] - span[0]) * p.fraction);
      },
    });
    // 3. Add it to the project, next to its brackets.
    const first = frames[0];
    const file = new File([merged.blob], hdrFileName(first.name), { type: "image/jpeg" });
    const { asset } = await uploadMediaFile({
      projectId: first.projectId,
      file,
      mediaType: "photo",
      signal: abort.signal,
      onProgress: (u) => report("Saving to project…", 0.83 + 0.13 * (u.progress / 100)),
    });
    const newId = typeof asset.id === "string" ? asset.id : null;
    if (!newId) throw new Error("The merged photo couldn't be saved. Please try again.");
    if (first.folderId) {
      await fetch(`/api/media/${newId}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: newId, folder_id: first.folderId }),
      }).catch(() => undefined);
    }
    report("Adding to the editor…", 0.97);
    // Next to its brackets in the editing session (works whether or not the editor is open).
    await fetch(`/api/media/editor/sessions/${input.sessionId}`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ addMediaIds: [newId], afterMediaId: frames[frames.length - 1].id }),
    }).catch(() => undefined);
    patch(id, {
      status: "done",
      label: "Done",
      fraction: 1,
      resultMediaId: newId,
      width: merged.width,
      height: merged.height,
      bytes: merged.blob.size,
    });
    const mb = merged.blob.size / (1024 * 1024);
    toast.dismiss(`hdr-${id}`);
    toast.success(`HDR photo ready: ${file.name}`, {
      id: `hdr-done-${id}`,
      description: `${merged.width} × ${merged.height}, ${mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(merged.blob.size / 1024)} KB`}, added to ${input.destination}.`,
      duration: 12_000,
      action: {
        label: "Open",
        onClick: () => {
          const here = window.location.pathname === `/admin/photo-editor/${input.sessionId}`;
          if (here) window.dispatchEvent(new CustomEvent("sp:hdr-open", { detail: { mediaId: newId } }));
          else {
            void fetch(`/api/media/editor/sessions/${input.sessionId}`, {
              method: "PATCH",
              credentials: "include",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ activeMediaId: newId }),
            }).finally(() => window.location.assign(`/admin/photo-editor/${input.sessionId}`));
          }
        },
      },
    });
  } catch (err) {
    for (const b of bitmaps) b.close();
    if (err instanceof DOMException && err.name === "AbortError") {
      patch(id, { status: "cancelled" });
      toast.dismiss(`hdr-${id}`);
      toast.message(`HDR merge cancelled: ${hdrFileName(frames[0]?.name ?? "Photo")}`, { duration: 4000 });
      return;
    }
    const message = err instanceof Error ? err.message : "The photos couldn't be merged.";
    patch(id, { status: "failed", error: message });
    toast.dismiss(`hdr-${id}`);
    toast.error(`HDR merge failed: ${hdrFileName(frames[0]?.name ?? "Photo")}`, { description: message, duration: 15_000 });
  } finally {
    controllers.delete(id);
  }
}
