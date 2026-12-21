/**
 * Web Worker: develops a Bayer DNG's sensor data to a full-size JPEG (see
 * src/lib/photo-editor/dng-develop.ts), off the main thread.
 */
import { DngUnsupportedError, developDng } from "@/lib/photo-editor/dng-develop";

export type DngWorkerRequest = { bytes: ArrayBuffer; quality: number };
export type DngWorkerMessage =
  | { type: "progress"; fraction: number }
  | { type: "done"; blob: Blob; width: number; height: number }
  | { type: "unsupported"; message: string }
  | { type: "error"; message: string };

const scope = self as unknown as {
  postMessage: (message: DngWorkerMessage) => void;
  onmessage: ((event: MessageEvent<DngWorkerRequest>) => void) | null;
};
const post = (m: DngWorkerMessage) => scope.postMessage(m);

scope.onmessage = async (event: MessageEvent<DngWorkerRequest>) => {
  const { bytes, quality } = event.data;
  try {
    const img = developDng(bytes, (fraction) => post({ type: "progress", fraction: fraction * 0.85 }));
    const canvas = new OffscreenCanvas(img.width, img.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("This browser can't develop RAW photos.");
    ctx.putImageData(new ImageData(img.data as Uint8ClampedArray<ArrayBuffer>, img.width, img.height), 0, 0);
    post({ type: "progress", fraction: 0.9 });
    const blob = await canvas.convertToBlob({ type: "image/jpeg", quality });
    post({ type: "done", blob, width: img.width, height: img.height });
  } catch (err) {
    if (err instanceof DngUnsupportedError) post({ type: "unsupported", message: err.message });
    else
      post({
        type: "error",
        message: err instanceof RangeError ? "This RAW photo is too large to develop in this browser." : err instanceof Error ? err.message : "This RAW photo couldn't be developed.",
      });
  }
};
