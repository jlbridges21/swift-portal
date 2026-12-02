/**
 * Web Worker: decodes the bracket frames, runs the HDR merge and encodes a JPEG, off the main
 * thread so the editor stays responsive. See src/lib/photo-editor/hdr-merge-core.ts.
 */
import { HdrMergeError, mergeExposures, type RgbaImage } from "@/lib/photo-editor/hdr-merge-core";

export type HdrWorkerRequest = { frames: ImageBitmap[]; align: boolean; deghost: boolean; quality: number };
export type HdrWorkerMessage =
  | { type: "progress"; step: "reading" | "aligning" | "blending" | "composing" | "encoding"; fraction: number }
  | { type: "done"; blob: Blob; width: number; height: number; shifts: { dx: number; dy: number }[] }
  | { type: "error"; message: string };

/** The DOM lib (not "webworker") is in tsconfig, so describe just what we use. */
const scope = self as unknown as {
  postMessage: (message: HdrWorkerMessage) => void;
  onmessage: ((event: MessageEvent<HdrWorkerRequest>) => void) | null;
};
const post = (m: HdrWorkerMessage) => scope.postMessage(m);

function readPixels(bitmap: ImageBitmap, width: number, height: number): RgbaImage {
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new HdrMergeError("This browser can't merge photos. Try an up-to-date Chrome, Edge, Firefox or Safari.");
  ctx.drawImage(bitmap, 0, 0, width, height);
  return { width, height, data: ctx.getImageData(0, 0, width, height).data };
}

scope.onmessage = async (event: MessageEvent<HdrWorkerRequest>) => {
  const { frames: bitmaps, align, deghost, quality } = event.data;
  try {
    const W = bitmaps[0].width;
    const H = bitmaps[0].height;
    const frames: RgbaImage[] = [];
    for (let i = 0; i < bitmaps.length; i++) {
      const b = bitmaps[i];
      // Same framing at a slightly different pixel size (rare) is scaled to the first frame.
      const sameShape = Math.abs(b.width / b.height - W / H) < 0.01;
      if (!sameShape) throw new HdrMergeError("These photos aren't the same shape, so they can't be merged. Choose frames from one bracket.");
      frames.push(readPixels(b, W, H));
      b.close();
      post({ type: "progress", step: "reading", fraction: (i + 1) / bitmaps.length });
    }

    const result = mergeExposures(frames, {
      align,
      deghost,
      onProgress: (step, fraction) => post({ type: "progress", step, fraction }),
    });
    frames.length = 0;

    post({ type: "progress", step: "encoding", fraction: 0 });
    const canvas = new OffscreenCanvas(result.width, result.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new HdrMergeError("This browser can't merge photos.");
    ctx.putImageData(new ImageData(result.data as Uint8ClampedArray<ArrayBuffer>, result.width, result.height), 0, 0);
    const blob = await canvas.convertToBlob({ type: "image/jpeg", quality });
    post({ type: "done", blob, width: result.width, height: result.height, shifts: result.shifts });
  } catch (err) {
    for (const b of bitmaps) {
      try {
        b.close();
      } catch {
        /* already closed */
      }
    }
    const message =
      err instanceof HdrMergeError
        ? err.message
        : err instanceof RangeError
          ? "These photos are too large to merge in this browser. Try fewer frames."
          : "The photos couldn't be merged. Please try again.";
    post({ type: "error", message });
  }
};
