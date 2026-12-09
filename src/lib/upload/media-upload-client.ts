// tus-js-client loads on first upload, not with every admin page (the upload manager lives in
// the admin shell, so a static import put it in every admin bundle). Dynamic imports are cached
// by the module system after the first load.
type TusModule = typeof import("tus-js-client");
const loadTus = (): Promise<TusModule> => import("tus-js-client");
import { createClient } from "@/lib/supabase/client";
import {
  TUS_MAX_STALL_RESUMES,
  TUS_RETRY_DELAYS_MS,
  TUS_STALL_TIMEOUT_MS,
  TUS_SUCCESS_FALLBACK_MS,
  TUS_TOKEN_REFRESH_MARGIN_MS,
  UPLOAD_CHUNK_SIZE_BYTES,
  shouldUseTusUpload,
  type UploadPhase,
} from "./constants";
import { UPLOAD_DIAGNOSTIC_MODE } from "./diagnostic";
import { normalizeUploadFailure } from "./errors";
import {
  dumpUploadTimeline,
  logUploadBinaryTiming,
  logUploadFailure,
  logUploadStep,
  logUploadTimeline,
  resetUploadTimeline,
} from "./logger";
import {
  UploadBinaryError,
  UploadSaveError,
  classifyUploadFailure,
  isTransientUploadFailure,
  parseTusClientError,
  type UploadFailureKind,
  type UploadTechnicalDetails,
} from "./upload-errors";
import type { PendingSavePayload } from "./pending-save";
import { getTusUploadEndpoint, getTusUploadHeaders } from "./tus-config";
import { validateMediaFileBeforeUpload } from "./validation";
import { uploadPhotoThumbnail } from "./photo-thumbnail";
import { storageContentTypeFor } from "@/lib/raw-photo";
import {
  buildThumbnailStoragePath,
  captureVideoPosterAndDuration,
  uploadVideoPosterBlob,
} from "./video-thumbnail";

export interface UploadProgressUpdate {
  phase: UploadPhase;
  progress: number;
  bytesLoaded?: number;
  bytesTotal?: number;
  /** True when a prior incomplete TUS upload is being resumed. */
  resuming?: boolean;
}

export interface UploadMediaMetadata {
  title?: string;
  description?: string;
  tags?: string[];
}

export interface UploadMediaOptions {
  projectId: string | null;
  file: File;
  mediaType: "photo" | "video" | "document";
  onProgress: (update: UploadProgressUpdate) => void;
  signal?: AbortSignal;
  metadata?: UploadMediaMetadata;
  /**
   * Storage path from an earlier failed TUS attempt of this same file. Reusing it lets
   * the retry resume from the bytes storage already has instead of starting over.
   */
  resumeFilePath?: string;
  /** See PendingSavePayload.completeEndpoint. */
  completeEndpoint?: string;
  completeExtra?: Record<string, unknown>;
}

export interface UploadMediaResult {
  asset: Record<string, unknown>;
}

interface SignResponse {
  signedUrl?: string;
  token?: string;
  filePath: string;
  bucket: string;
  displayOrder: number;
  mimeType: string;
  resumable?: boolean;
  error?: string;
}

interface CompleteApiResponse {
  success?: boolean;
  media?: Record<string, unknown>;
  error?: string;
  step?: string;
  details?: unknown;
}

function uploadLogContext(
  file: File,
  mimeType: string,
  projectId: string | null | undefined,
  filePath?: string,
  extra?: Partial<UploadTechnicalDetails>
) {
  return {
    fileName: file.name,
    fileSize: file.size,
    fileType: mimeType,
    projectId: projectId ?? null,
    filePath,
    ...extra,
  };
}

function binaryUploadProgressPct(bytesLoaded: number, bytesTotal: number): number {
  if (bytesTotal <= 0) return 5;
  // Reserve 90% of the bar for binary transfer; post-upload steps use 92–100.
  return Math.min(90, Math.max(5, Math.round((bytesLoaded / bytesTotal) * 90)));
}

function binaryError(
  message: string,
  ctx: ReturnType<typeof uploadLogContext> & {
    step: string;
    uploadMethod: "tus" | "signed_put";
    bucket?: string;
    statusCode?: number;
    rawDetails?: unknown;
    failurePhase?: UploadTechnicalDetails["failurePhase"];
    failureKind?: UploadFailureKind;
    bytesUploaded?: number;
    /** Override the kind-based default (e.g. signed out = never retry). */
    retryable?: boolean;
  }
): UploadBinaryError {
  const failurePhase = ctx.failurePhase ?? "during_binary";
  const failureKind =
    ctx.failureKind ?? (failurePhase === "during_binary" ? classifyUploadFailure(ctx.statusCode, message) : undefined);
  const technical: UploadTechnicalDetails = {
    step: ctx.step,
    error: message,
    statusCode: ctx.statusCode,
    uploadMethod: ctx.uploadMethod,
    bucket: ctx.bucket,
    filePath: ctx.filePath,
    projectId: ctx.projectId,
    fileName: ctx.fileName,
    fileSize: ctx.fileSize,
    fileType: ctx.fileType,
    failurePhase,
    failureKind,
    bytesUploaded: ctx.bytesUploaded,
    retryable: ctx.retryable ?? (failurePhase !== "before_binary" && isTransientUploadFailure(failureKind)),
    rawDetails: ctx.rawDetails,
  };
  return new UploadBinaryError(message, technical);
}

async function fetchSign(
  projectId: string | null,
  file: File,
  mediaType: string,
  mimeType: string,
  resumeFilePath?: string
): Promise<SignResponse> {
  logUploadTimeline("sign_request");
  logUploadStep("info", {
    step: "sign_request",
    ...uploadLogContext(file, mimeType, projectId, resumeFilePath),
  });

  let res: Response;
  let data: SignResponse & CompleteApiResponse;
  try {
    res = await fetch("/api/media/upload/sign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        projectId: projectId ?? undefined,
        fileName: file.name,
        mimeType,
        fileSize: file.size,
        mediaType,
        resumeFilePath: resumeFilePath || undefined,
      }),
    });
    data = (await res.json()) as SignResponse & CompleteApiResponse;
  } catch (err) {
    // Connection blip before any bytes moved — safe to retry.
    throw binaryError(err instanceof Error ? err.message : "Could not reach server to prepare upload", {
      ...uploadLogContext(file, mimeType, projectId, resumeFilePath),
      step: "sign_request",
      uploadMethod: "tus",
      failurePhase: "before_binary",
      failureKind: "network",
      retryable: true,
    });
  }
  if (!res.ok) {
    logUploadStep("error", {
      step: "sign_request",
      ...uploadLogContext(file, mimeType, projectId, resumeFilePath),
      statusCode: res.status,
      providerMessage: data.error,
    });
    throw binaryError(data.error || "Failed to prepare upload", {
      ...uploadLogContext(file, mimeType, projectId, resumeFilePath),
      step: "sign_request",
      uploadMethod: "tus",
      statusCode: res.status,
      failurePhase: "before_binary",
      retryable: res.status >= 500 || res.status === 429,
    });
  }

  logUploadTimeline("sign_response", `${data.bucket} resumable=${data.resumable}`);
  logUploadStep("info", {
    step: "sign_response",
    ...uploadLogContext(file, mimeType, projectId, data.filePath),
    uploadMethod: data.resumable ? "tus" : "signed_put",
    bucket: data.bucket,
    details: { resumable: data.resumable, resumedPath: !!resumeFilePath },
  });

  return data;
}

export async function completeUpload(payload: PendingSavePayload): Promise<Record<string, unknown>> {
  logUploadTimeline("metadata_save_started");
  logUploadStep("info", {
    step: "saving_metadata",
    projectId: payload.projectId,
    fileName: payload.fileName,
    fileSize: payload.fileSize,
    fileType: payload.mimeType,
    filePath: payload.filePath,
    details: { diagnostic: UPLOAD_DIAGNOSTIC_MODE },
  });

  // Never send skipStorageVerify — server always verifies the object exists.
  const { completeEndpoint, completeExtra, ...rest } = payload;
  const body: Record<string, unknown> = { ...rest, ...(completeExtra ?? {}) };
  delete body.skipStorageVerify;
  const endpoint =
    typeof completeEndpoint === "string" && /^\/api\/[a-z0-9/_-]+$/i.test(completeEndpoint)
      ? completeEndpoint
      : "/api/media/upload/complete";

  let res: Response;
  try {
    res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
      signal: UPLOAD_DIAGNOSTIC_MODE ? undefined : AbortSignal.timeout(
        payload.mediaType === "video" ? 180_000 : 120_000
      ),
    });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    const cause =
      err instanceof Error && err.cause instanceof Error
        ? err.cause.message
        : err instanceof Error && typeof err.cause === "string"
          ? err.cause
          : undefined;
    const message = isAbort
      ? "Save request timed out while verifying storage / writing metadata. Retry save."
      : cause
        ? `Save request failed: ${cause}`
        : err instanceof Error && err.message && err.message !== "Failed to fetch"
          ? `Save request failed: ${err.message}`
          : "Save request failed (network error or server unreachable). Check connection and retry.";
    logUploadStep("error", {
      step: "saving_metadata",
      projectId: payload.projectId,
      fileName: payload.fileName,
      filePath: payload.filePath,
      providerMessage: message,
      details: { name: err instanceof Error ? err.name : typeof err, cause },
    });
    throw new UploadSaveError(message, payload, { step: "saving_metadata", rawDetails: err });
  }

  let data: CompleteApiResponse = {};
  try {
    data = (await res.json()) as CompleteApiResponse;
  } catch {
    throw new UploadSaveError(
      `Invalid server response while saving upload (HTTP ${res.status}).`,
      payload,
      {
        step: "saving_metadata",
        statusCode: res.status,
      }
    );
  }

  if (!res.ok || data.success === false) {
    throw new UploadSaveError(
      data.error || `Failed to save upload (HTTP ${res.status})`,
      payload,
      { step: data.step, statusCode: res.status, rawDetails: data.details }
    );
  }

  const media = data.media ?? data;
  logUploadTimeline("metadata_save_finished");
  logUploadStep("info", {
    step: "save_complete",
    projectId: payload.projectId,
    fileName: payload.fileName,
    filePath: payload.filePath,
    details: { assetId: (media as { id?: string }).id },
  });

  return media as Record<string, unknown>;
}

function uploadViaSignedPut(
  signedUrl: string,
  file: File,
  mimeType: string,
  projectId: string | null,
  bucket: string,
  filePath: string,
  onProgress: (pct: number, loaded: number, total: number) => void,
  onBinaryComplete: () => void,
  signal?: AbortSignal
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    let binaryCompleteFired = false;

    const onAbort = () => {
      xhr.abort();
      reject(new Error("Upload cancelled"));
    };
    signal?.addEventListener("abort", onAbort);

    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable) {
        const pct = binaryUploadProgressPct(e.loaded, e.total);
        onProgress(pct, e.loaded, e.total);
        if (e.loaded >= e.total && !binaryCompleteFired) {
          binaryCompleteFired = true;
          onBinaryComplete();
        }
      }
    });
    xhr.addEventListener("load", () => {
      signal?.removeEventListener("abort", onAbort);
      if (xhr.status >= 200 && xhr.status < 300) {
        logUploadTimeline("storage_upload_finished", "signed_put");
        if (!binaryCompleteFired) onBinaryComplete();
        resolve();
      } else {
        reject(
          binaryError(`Storage rejected upload (HTTP ${xhr.status})`, {
            ...uploadLogContext(file, mimeType, projectId, filePath),
            step: "uploading_binary",
            uploadMethod: "signed_put",
            bucket,
            statusCode: xhr.status,
          })
        );
      }
    });
    xhr.addEventListener("error", () => {
      signal?.removeEventListener("abort", onAbort);
      reject(
        binaryError("Network error during signed PUT upload", {
          ...uploadLogContext(file, mimeType, projectId, filePath),
          step: "uploading_binary",
          uploadMethod: "signed_put",
          bucket,
        })
      );
    });
    xhr.open("PUT", signedUrl);
    xhr.setRequestHeader("Content-Type", storageContentTypeFor(mimeType));
    xhr.send(file);
  });
}

/**
 * Current Supabase access token, refreshed first when it is close to expiry (or when
 * storage just rejected it). Called before every TUS request so a long upload never
 * sends a token that expired after the upload started.
 */
async function getUploadAccessToken(forceRefresh: boolean): Promise<string | null> {
  const supabase = createClient();
  const { data } = await supabase.auth.getSession();
  let session = data.session;
  const expiresAtMs = session?.expires_at ? session.expires_at * 1000 : 0;
  if (session && (forceRefresh || expiresAtMs - Date.now() < TUS_TOKEN_REFRESH_MARGIN_MS)) {
    const { data: refreshed } = await supabase.auth.refreshSession();
    if (refreshed.session) session = refreshed.session;
  }
  return session?.access_token ?? null;
}

function tusErrorKind(err: unknown): UploadFailureKind {
  const parsed = parseTusClientError(err);
  return classifyUploadFailure(parsed.statusCode, parsed.body ?? parsed.message);
}

interface TusUploadArgs {
  file: File;
  bucket: string;
  filePath: string;
  mimeType: string;
  projectId: string | null;
  onProgress: (pct: number, loaded: number, total: number, resuming?: boolean) => void;
  onBinaryComplete: () => void;
  signal?: AbortSignal;
  /**
   * True when re-uploading to a path from an earlier attempt: if that attempt actually
   * finished, storage answers 409 "already exists" — treat it as done (complete verifies).
   */
  allowExistingObject?: boolean;
}

function uploadViaTus({
  file,
  bucket,
  filePath,
  mimeType,
  projectId,
  onProgress,
  onBinaryComplete,
  signal,
  allowExistingObject,
}: TusUploadArgs): Promise<{ resumed: boolean }> {
  return new Promise(async (resolve, reject) => {
    const token = await getUploadAccessToken(false).catch(() => null);
    if (!token) {
      reject(
        binaryError("Session expired. Refresh and sign in again.", {
          ...uploadLogContext(file, mimeType, projectId, filePath),
          step: "uploading_binary",
          uploadMethod: "tus",
          bucket,
          statusCode: 401,
          failureKind: "auth",
          retryable: false,
        })
      );
      return;
    }

    let endpoint: string;
    let tusHeaders: Record<string, string>;
    try {
      endpoint = getTusUploadEndpoint();
      tusHeaders = getTusUploadHeaders();
    } catch (configErr) {
      reject(
        binaryError(configErr instanceof Error ? configErr.message : "TUS configuration error", {
          ...uploadLogContext(file, mimeType, projectId, filePath),
          step: "uploading_binary",
          uploadMethod: "tus",
          bucket,
          failureKind: "rejected",
        })
      );
      return;
    }

    let settled = false;
    let binaryCompleteFired = false;
    let waitLogInterval: ReturnType<typeof setInterval> | null = null;
    let successFallbackTimer: ReturnType<typeof setTimeout> | null = null;
    let stallWatchdog: ReturnType<typeof setInterval> | null = null;
    let resumed = false;
    let forceTokenRefresh = false;
    let currentToken = token;
    let authRetries = 0;
    let lastBytesUploaded = 0;
    let maxBytesUploaded = 0;
    let lastProgressAt = Date.now();
    let stallResumes = 0;
    const uploadStartedAt = Date.now();

    const clearTimers = () => {
      if (waitLogInterval) clearInterval(waitLogInterval);
      if (stallWatchdog) clearInterval(stallWatchdog);
      if (successFallbackTimer) {
        clearTimeout(successFallbackTimer);
        successFallbackTimer = null;
      }
    };

    const finish = (via: "onSuccess" | "onProgress" | "success_fallback" | "already_exists") => {
      if (settled) return;
      settled = true;
      clearTimers();
      signal?.removeEventListener("abort", onAbort);
      logUploadTimeline("storage_upload_finished", `tus via=${via}`);
      logUploadStep("info", {
        step: "binary_upload_complete",
        ...uploadLogContext(file, mimeType, projectId, filePath),
        uploadMethod: "tus",
        bucket,
        details: { via, elapsedMs: Date.now() - uploadStartedAt, resumed, stallResumes },
      });
      if (!binaryCompleteFired) onBinaryComplete();
      resolve({ resumed });
    };

    const fail = (error: unknown, kindOverride?: UploadFailureKind) => {
      if (settled) return;
      const parsed = parseTusClientError(error);
      const failureKind = kindOverride ?? classifyUploadFailure(parsed.statusCode, parsed.body ?? parsed.message);
      if (failureKind === "already_exists" && allowExistingObject) {
        finish("already_exists");
        return;
      }
      settled = true;
      clearTimers();
      signal?.removeEventListener("abort", onAbort);
      logUploadStep("error", {
        step: "uploading_binary",
        ...uploadLogContext(file, mimeType, projectId, filePath),
        uploadMethod: "tus",
        bucket,
        statusCode: parsed.statusCode,
        providerMessage: parsed.message,
        details: {
          endpoint,
          failureKind,
          bytesUploaded: lastBytesUploaded,
          elapsedMs: Date.now() - uploadStartedAt,
          stallResumes,
          authRetries,
          body: parsed.body?.slice(0, 300),
        },
      });
      reject(
        binaryError(parsed.message, {
          ...uploadLogContext(file, mimeType, projectId, filePath),
          step: "uploading_binary",
          uploadMethod: "tus",
          bucket,
          statusCode: parsed.statusCode,
          failureKind,
          bytesUploaded: lastBytesUploaded,
          rawDetails: { endpoint, body: parsed.body },
        })
      );
    };

    let tus: TusModule;
    try {
      tus = await loadTus();
    } catch (err) {
      reject(
        binaryError("Upload could not start. Check your connection and try again.", {
          ...uploadLogContext(file, mimeType, projectId, filePath),
          step: "uploading_binary",
          uploadMethod: "tus",
          bucket,
          failurePhase: "before_binary",
          failureKind: "network",
          retryable: true,
          rawDetails: { detail: err instanceof Error ? err.message : String(err) },
        })
      );
      return;
    }

    const upload = new tus.Upload(file, {
      endpoint,
      retryDelays: [...TUS_RETRY_DELAYS_MS],
      chunkSize: UPLOAD_CHUNK_SIZE_BYTES,
      headers: tusHeaders,
      uploadDataDuringCreation: true,
      removeFingerprintOnSuccess: true,
      metadata: {
        bucketName: bucket,
        objectName: filePath,
        contentType: storageContentTypeFor(mimeType),
        cacheControl: "3600",
      },
      // Fresh token on every request: the access token from upload start can expire
      // mid-file (long videos, or many files sharing bandwidth).
      // Must be the ONLY place authorization is set (see getTusUploadHeaders).
      onBeforeRequest: async (req) => {
        const refresh = forceTokenRefresh;
        forceTokenRefresh = false;
        const fresh = await getUploadAccessToken(refresh).catch(() => null);
        if (fresh) currentToken = fresh;
        req.setHeader("authorization", `Bearer ${currentToken}`);
      },
      onShouldRetry: (err) => {
        const kind = tusErrorKind(err);
        if (kind === "auth") {
          // Expired/rejected token — refresh and retry the same chunk a couple of times.
          forceTokenRefresh = true;
          authRetries += 1;
          return authRetries <= 2;
        }
        return kind === "network" || kind === "server" || kind === "stalled" || kind === "unknown";
      },
      onError: (err) => fail(err),
      onProgress: (bytesUploaded, bytesTotal) => {
        // After a resume tus restarts from the server's offset, which can be below the
        // bytes previously sent — any movement counts as progress for the watchdog.
        if (bytesUploaded !== lastBytesUploaded) lastProgressAt = Date.now();
        if (bytesUploaded > maxBytesUploaded) {
          maxBytesUploaded = bytesUploaded;
          stallResumes = 0;
          authRetries = 0;
        }
        lastBytesUploaded = bytesUploaded;
        const pct = binaryUploadProgressPct(bytesUploaded, bytesTotal);
        onProgress(pct, bytesUploaded, bytesTotal, resumed);

        if (bytesTotal > 0 && bytesUploaded >= bytesTotal && !binaryCompleteFired) {
          binaryCompleteFired = true;
          onBinaryComplete();
          logUploadTimeline("storage_upload_bytes_complete", "awaiting TUS onSuccess");

          successFallbackTimer = setTimeout(() => {
            logUploadTimeline("tus_success_fallback");
            logUploadStep("warn", {
              step: "uploading_binary",
              ...uploadLogContext(file, mimeType, projectId, filePath),
              uploadMethod: "tus",
              bucket,
              details: {
                waitingFor: "onSuccess",
                elapsedMs: Date.now() - uploadStartedAt,
                fallbackMs: TUS_SUCCESS_FALLBACK_MS,
              },
            });
            finish("success_fallback");
          }, TUS_SUCCESS_FALLBACK_MS);

          if (UPLOAD_DIAGNOSTIC_MODE) {
            waitLogInterval = setInterval(() => {
              logUploadStep("warn", {
                step: "uploading_binary",
                ...uploadLogContext(file, mimeType, projectId, filePath),
                uploadMethod: "tus",
                bucket,
                details: {
                  waitingFor: "onSuccess",
                  elapsedMs: Date.now() - uploadStartedAt,
                },
              });
            }, 15_000);
          }
        }
      },
      onSuccess: () => finish("onSuccess"),
    });

    const onAbort = () => {
      if (settled) return;
      settled = true;
      clearTimers();
      void upload.abort(true);
      reject(new Error("Upload cancelled"));
    };
    signal?.addEventListener("abort", onAbort);

    // tus-js has no request timeout: a PATCH whose connection silently stalls would hang
    // forever. Abort the stuck request and resume from the server's offset instead.
    stallWatchdog = setInterval(() => {
      if (settled || binaryCompleteFired) return;
      if (Date.now() - lastProgressAt < TUS_STALL_TIMEOUT_MS) return;
      stallResumes += 1;
      lastProgressAt = Date.now();
      logUploadStep("warn", {
        step: "uploading_binary",
        ...uploadLogContext(file, mimeType, projectId, filePath),
        uploadMethod: "tus",
        bucket,
        details: { stalled: true, stallResumes, bytesUploaded: lastBytesUploaded },
      });
      if (stallResumes > TUS_MAX_STALL_RESUMES) {
        void upload.abort(false);
        fail(
          new Error(`Upload stalled: no data acknowledged for ${TUS_STALL_TIMEOUT_MS / 1000}s`),
          "stalled"
        );
        return;
      }
      void upload.abort(false).then(() => {
        if (!settled) upload.start();
      });
    }, 5_000);

    logUploadTimeline("storage_upload_started", `tus endpoint=${endpoint}`);
    logUploadStep("info", {
      step: "uploading_binary",
      ...uploadLogContext(file, mimeType, projectId, filePath),
      uploadMethod: "tus",
      bucket,
      details: { endpoint, chunkSize: UPLOAD_CHUNK_SIZE_BYTES, diagnostic: UPLOAD_DIAGNOSTIC_MODE },
    });

    try {
      // Only resume an upload aimed at this exact object. The tus fingerprint is just
      // name/size/mtime, so an older attempt at a different storage path would match too
      // and the bytes would land somewhere `complete` never looks.
      const previous = (await upload.findPreviousUploads()).find(
        (p) => p.metadata?.objectName === filePath && p.metadata?.bucketName === bucket
      );
      if (previous) {
        resumed = true;
        logUploadTimeline("tus_resume_previous");
        onProgress(5, 0, file.size, true);
        upload.resumeFromPreviousUpload(previous);
      }
      upload.start();
    } catch (err) {
      fail(err);
    }
  });
}

/**
 * Retry metadata save after a successful (or claimed) binary upload.
 * Always verifies the object exists server-side before inserting a row.
 * If the object is missing and `file` is provided, re-uploads the binary first.
 * Never reports Complete unless save succeeded after verification.
 */
export async function retryMediaSave(
  pending: PendingSavePayload,
  onProgress?: (update: UploadProgressUpdate) => void,
  file?: File | null
): Promise<UploadMediaResult> {
  const cleanPending: PendingSavePayload = {
    ...pending,
    skipStorageVerify: undefined,
  };

  const trySave = async () => {
    onProgress?.({
      phase: "saving",
      progress: 96,
      bytesLoaded: cleanPending.fileSize,
      bytesTotal: cleanPending.fileSize,
    });
    return completeUpload(cleanPending);
  };

  try {
    const asset = await trySave();
    onProgress?.({
      phase: "uploaded",
      progress: 100,
      bytesLoaded: cleanPending.fileSize,
      bytesTotal: cleanPending.fileSize,
    });
    logUploadTimeline("ui_complete");
    return { asset };
  } catch (err) {
    const isMissingObject =
      err instanceof UploadSaveError &&
      (err.step === "storage_verify" ||
        /missing from storage|not readable yet|not visible yet/i.test(err.message));

    if (!isMissingObject) {
      throw err;
    }

    if (!file) {
      throw new UploadSaveError(
        "File is missing from storage and cannot be re-uploaded from this session. Upload the file again — Retry save will not create a gallery entry without the file.",
        cleanPending,
        { step: "storage_verify", statusCode: err instanceof UploadSaveError ? err.statusCode : 400 }
      );
    }

    // Object missing — re-upload binary to the same path, then save (server verifies again).
    onProgress?.({
      phase: "uploading",
      progress: 5,
      bytesLoaded: 0,
      bytesTotal: file.size,
    });

    const sign = await fetchSign(
      cleanPending.projectId,
      file,
      cleanPending.mediaType,
      cleanPending.mimeType,
      cleanPending.filePath
    );
    const useTus = shouldUseTusUpload(file.size);

    const onBinaryComplete = () => {
      cleanPending.binaryUploaded = true;
      onProgress?.({
        phase: "finalizing",
        progress: 92,
        bytesLoaded: file.size,
        bytesTotal: file.size,
      });
    };

    const report = (pct: number, loaded: number, total: number, resuming?: boolean) => {
      onProgress?.({
        phase: "uploading",
        progress: pct,
        bytesLoaded: loaded,
        bytesTotal: total,
        resuming,
      });
    };

    if (useTus) {
      await uploadViaTus({
        file,
        bucket: sign.bucket,
        filePath: cleanPending.filePath,
        mimeType: cleanPending.mimeType,
        projectId: cleanPending.projectId,
        onProgress: report,
        onBinaryComplete,
        allowExistingObject: true,
      });
    } else if (sign.signedUrl) {
      await uploadViaSignedPut(
        sign.signedUrl,
        file,
        cleanPending.mimeType,
        cleanPending.projectId,
        sign.bucket,
        cleanPending.filePath,
        report,
        onBinaryComplete
      );
    } else {
      throw binaryError("No upload URL returned for retry.", {
        ...uploadLogContext(file, cleanPending.mimeType, cleanPending.projectId, cleanPending.filePath),
        step: "sign_request",
        uploadMethod: "tus",
        bucket: sign.bucket,
        failurePhase: "during_binary",
      });
    }

    const asset = await trySave();
    onProgress?.({
      phase: "uploaded",
      progress: 100,
      bytesLoaded: cleanPending.fileSize,
      bytesTotal: cleanPending.fileSize,
    });
    logUploadTimeline("ui_complete");
    return { asset };
  }
}

/** Upload a media file directly to Supabase Storage with validation, progress, and finalize. */
export async function uploadMediaFile(options: UploadMediaOptions): Promise<UploadMediaResult> {
  const { projectId, file, mediaType, onProgress, signal, metadata, resumeFilePath, completeEndpoint, completeExtra } =
    options;

  resetUploadTimeline();
  logUploadTimeline("started", file.name);
  logUploadTimeline("validated");
  logUploadStep("info", { step: "validating", ...uploadLogContext(file, file.type, projectId) });
  onProgress({ phase: "validating", progress: 0, bytesTotal: file.size });

  const validation = validateMediaFileBeforeUpload(file, mediaType);
  if (!validation.ok) {
    logUploadFailure({
      step: "validating",
      error: validation.error,
      failurePhase: "before_binary",
      retryable: false,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      projectId,
    });
    throw new Error(validation.error);
  }

  const { mimeType } = validation;
  logUploadTimeline("upload_method_select", mimeType);
  onProgress({ phase: "queued", progress: 2, bytesTotal: file.size });

  const useTus = shouldUseTusUpload(file.size);
  const sign = await fetchSign(
    projectId,
    file,
    mediaType,
    mimeType,
    useTus ? resumeFilePath : undefined
  ).catch((err) => {
    if (err instanceof UploadBinaryError) {
      logUploadFailure(err.technical);
      throw err;
    }
    throw err;
  });
  logUploadTimeline("upload_method_selected", useTus ? "tus" : "signed_put");

  onProgress({ phase: "uploading", progress: 5, bytesLoaded: 0, bytesTotal: file.size });

  const pendingSave: PendingSavePayload = {
    projectId,
    filePath: sign.filePath,
    fileName: file.name,
    mimeType,
    fileSize: file.size,
    mediaType,
    displayOrder: sign.displayOrder,
    title: metadata?.title,
    description: metadata?.description,
    tags: metadata?.tags,
    binaryUploaded: false,
    completeEndpoint,
    completeExtra,
  };

  const onBinaryComplete = () => {
    pendingSave.binaryUploaded = true;
    onProgress({
      phase: "finalizing",
      progress: 92,
      bytesLoaded: file.size,
      bytesTotal: file.size,
    });
  };

  const binaryUploadStartedAt = Date.now();
  let tusResumed = false;

  try {
    const report = (pct: number, loaded: number, total: number, resuming?: boolean) => {
      if (resuming) tusResumed = true;
      onProgress({
        phase: "uploading",
        progress: pct,
        bytesLoaded: loaded,
        bytesTotal: total,
        resuming: resuming ?? tusResumed,
      });
    };

    if (useTus) {
      const tusResult = await uploadViaTus({
        file,
        bucket: sign.bucket,
        filePath: sign.filePath,
        mimeType,
        projectId,
        onProgress: report,
        onBinaryComplete,
        signal,
        allowExistingObject: !!resumeFilePath,
      });
      tusResumed = tusResult.resumed;
      logUploadBinaryTiming({
        fileName: file.name,
        fileSize: file.size,
        startedAtMs: binaryUploadStartedAt,
        uploadMethod: "tus",
        resumed: tusResumed,
      });
    } else if (sign.signedUrl) {
      await uploadViaSignedPut(
        sign.signedUrl,
        file,
        mimeType,
        projectId,
        sign.bucket,
        sign.filePath,
        report,
        onBinaryComplete,
        signal
      );
      logUploadBinaryTiming({
        fileName: file.name,
        fileSize: file.size,
        startedAtMs: binaryUploadStartedAt,
        uploadMethod: "signed_put",
      });
    } else {
      throw binaryError("No upload URL returned from server.", {
        ...uploadLogContext(file, mimeType, projectId, sign.filePath),
        step: "sign_request",
        uploadMethod: "tus",
        bucket: sign.bucket,
      });
    }
  } catch (err) {
    if (err instanceof UploadBinaryError) {
      logUploadFailure(err.technical);
      throw err;
    }
    if (err instanceof UploadSaveError) throw err;
    const wrapped = binaryError(err instanceof Error ? err.message : "Upload failed", {
      ...uploadLogContext(file, mimeType, projectId, sign.filePath),
      step: "uploading_binary",
      uploadMethod: useTus ? "tus" : "signed_put",
      bucket: sign.bucket,
    });
    logUploadFailure(wrapped.technical);
    throw wrapped;
  }

  // Derived thumbnails run after metadata save so they never block the next file
  // in the concurrent upload queue. Gallery can fall back to the original until then.
  onProgress({ phase: "saving", progress: 96, bytesLoaded: file.size, bytesTotal: file.size });

  try {
    const asset = await completeUpload(pendingSave);
    onProgress({ phase: "uploaded", progress: 100, bytesLoaded: file.size, bytesTotal: file.size });
    logUploadTimeline("ui_complete");
    dumpUploadTimeline();

    if (mediaType === "photo" || mediaType === "video") {
      const assetId = typeof (asset as { id?: unknown }).id === "string" ? (asset as { id: string }).id : null;
      if (assetId) {
        void attachDeferredThumbnail({
          assetId,
          mediaType,
          bucket: sign.bucket,
          filePath: sign.filePath,
          file,
          projectId,
        });
      }
    }

    return { asset };
  } catch (err) {
    if (err instanceof UploadSaveError) {
      logUploadFailure(err.technical);
      throw err;
    }
    const wrapped = new UploadSaveError(
      err instanceof Error ? err.message : "Save failed",
      pendingSave,
      { step: "saving_metadata" }
    );
    logUploadFailure(wrapped.technical);
    throw wrapped;
  }
}

async function attachDeferredThumbnail(args: {
  assetId: string;
  mediaType: "photo" | "video";
  bucket: string;
  filePath: string;
  file: File;
  projectId: string | null;
}): Promise<void> {
  try {
    let thumbPath: string | null = null;
    let posterPath: string | null = null;
    let durationSeconds: number | null = null;

    if (args.mediaType === "photo") {
      thumbPath = await uploadPhotoThumbnail(args.bucket, args.filePath, args.file, {
        fileName: args.file.name,
        projectId: args.projectId,
        filePath: args.filePath,
      });
    } else {
      const {
        blob,
        posterBlob,
        durationSeconds: capturedDuration,
      } = await captureVideoPosterAndDuration(args.file);
      durationSeconds = capturedDuration;
      if (blob) {
        const ext: "webp" | "jpg" = blob.type === "image/webp" ? "webp" : "jpg";
        const builtPath = buildThumbnailStoragePath(args.filePath, ext);
        const supabase = createClient();
        const { error } = await supabase.storage.from(args.bucket).upload(builtPath, blob, {
          contentType: blob.type || "image/jpeg",
          upsert: true,
          cacheControl: "86400",
        });
        if (!error) thumbPath = builtPath;
      }
      // Large poster (up to 1920px) for full-width players. Best-effort, like the thumbnail.
      if (posterBlob) {
        posterPath = await uploadVideoPosterBlob(args.bucket, args.filePath, posterBlob, {
          fileName: args.file.name,
          projectId: args.projectId,
        });
      }
    }

    const patchBody: {
      id: string;
      thumbnail_url?: string;
      poster_path?: string;
      duration_seconds?: number;
    } = {
      id: args.assetId,
    };
    if (thumbPath) patchBody.thumbnail_url = thumbPath;
    if (posterPath) patchBody.poster_path = posterPath;
    if (durationSeconds != null) patchBody.duration_seconds = durationSeconds;

    if (!patchBody.thumbnail_url && !patchBody.poster_path && patchBody.duration_seconds == null) return;

    await fetch("/api/media/" + args.assetId, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(patchBody),
    });
  } catch {
    // Thumbnail/duration metadata is best-effort; original remains available for display.
  }
}

export {
  UploadSaveError,
  UploadBinaryError,
  type PendingSavePayload,
  type UploadTechnicalDetails,
} from "./pending-save";
