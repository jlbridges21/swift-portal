"use client";

import { useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import type { PhotoEditorPhoto } from "@/lib/photo-editor/shared";
import { hdrFileName } from "./hdr-merge-client";

export type HdrMergeState =
  | { status: "idle" }
  | { status: "running"; label: string; fraction: number }
  | { status: "error"; message: string };

export function HdrMergeDialog({
  open,
  photos,
  hasRaw,
  destination,
  state,
  previewOf,
  onMerge,
  onCancel,
}: {
  open: boolean;
  photos: PhotoEditorPhoto[];
  hasRaw: boolean;
  /** Where the merged photo is added, e.g. "Kitchen" or "this project". */
  destination: string;
  state: HdrMergeState;
  previewOf: (id: string) => string | null;
  onMerge: (options: { align: boolean; deghost: boolean }) => void;
  onCancel: () => void;
}) {
  const [align, setAlign] = useState(true);
  const [deghost, setDeghost] = useState(true);
  const running = state.status === "running";
  const name = photos[0] ? hdrFileName(photos[0].name) : "";

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title="HDR Merge"
      overlayClassName="z-[260]"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onCancel} className="min-h-11 sm:min-h-10">
            Cancel
          </Button>
          <Button
            variant="accent"
            onClick={() => onMerge({ align, deghost })}
            disabled={running || photos.length < 2}
            className="min-h-11 sm:min-h-10"
          >
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {state.status === "error" ? "Try again" : `Merge ${photos.length} photos in background`}
          </Button>
        </div>
      }
    >
      <div className="space-y-4 text-sm text-foreground">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {photos.map((p) => {
            const src = previewOf(p.id) ?? p.thumbUrl;
            return (
              <div key={p.id} className="w-24 shrink-0">
                <div className="h-16 w-24 overflow-hidden rounded-md bg-subtle">
                  {src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt="" className="h-full w-full object-cover" draggable={false} />
                  ) : null}
                </div>
                <p className="mt-1 truncate text-[11px] text-muted" title={p.name}>
                  {p.name}
                </p>
              </div>
            );
          })}
        </div>

        <label className="flex items-start gap-2.5">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
            checked={align}
            disabled={running}
            onChange={(e) => setAlign(e.target.checked)}
          />
          <span>
            <span className="block font-medium">Auto-align</span>
            <span className="block text-xs text-muted">
              Lines up frames shot handheld or from a drone. Turn off for tripod brackets.
            </span>
          </span>
        </label>

        <label className="flex items-start gap-2.5">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
            checked={deghost}
            disabled={running}
            onChange={(e) => setDeghost(e.target.checked)}
          />
          <span>
            <span className="block font-medium">Deghost</span>
            <span className="block text-xs text-muted">
              Removes doubled edges from things that moved between frames (people, trees, a handheld camera).
            </span>
          </span>
        </label>

        <p className="text-xs text-muted">
          Creates a new full-resolution photo, <span className="font-medium text-foreground">{name}</span>, in{" "}
          {destination}, next to its brackets. The merge runs in the background, so you can keep editing or leave the
          editor; you&apos;ll be notified when it&apos;s ready. The original brackets aren&apos;t changed.
          {hasRaw ? " DNG brackets are developed from their full sensor data; other RAW files use the full-size JPEG the camera saved inside." : ""}
        </p>

        {state.status === "running" ? (
          <div>
            <div className="mb-1 flex justify-between text-xs text-muted">
              <span>{state.label}</span>
              <span>{Math.round(state.fraction * 100)}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-subtle">
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: `${Math.round(state.fraction * 100)}%` }}
              />
            </div>
          </div>
        ) : state.status === "error" ? (
          <p className="flex items-start gap-2 text-xs text-red-600">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            {state.message}
          </p>
        ) : null}
      </div>
    </Modal>
  );
}
