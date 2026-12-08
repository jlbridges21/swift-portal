export interface PendingSavePayload {
  projectId: string | null;
  filePath: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  mediaType: "photo" | "video" | "document";
  displayOrder: number;
  title?: string;
  description?: string;
  tags?: string[];
  thumbnailPath?: string | null;
  binaryUploaded?: boolean;
  /** @deprecated Ignored — complete always verifies storage server-side. */
  skipStorageVerify?: boolean;
  failedStep?: string;
  /**
   * Optional same-origin API route that finalizes this upload instead of
   * /api/media/upload/complete (Studio exports insert the row with the chosen
   * client visibility in one step). Must start with "/api/".
   */
  completeEndpoint?: string;
  /** Extra JSON fields sent to `completeEndpoint`. */
  completeExtra?: Record<string, unknown>;
}

export { UploadSaveError, UploadBinaryError, type UploadTechnicalDetails } from "./upload-errors";
