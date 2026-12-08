/**
 * ShootPortal host configuration for the embedded Studio engine.
 *
 * The Next.js page `/admin/studio/edit/[id]` mounts the engine bundle into a
 * <div> on the same origin (no iframe) and passes this config. Everything the
 * engine needs from ShootPortal (tenant, API routes, brand, the cloud copy of
 * the editing project) arrives here; nothing is read from globals elsewhere.
 */

export interface StudioBrandKitSummary {
  id: string
  name: string
  kind: 'business' | 'client'
}

export interface StudioHostBrand {
  businessName: string
  logoUrl: string | null
  primaryColor: string
  accentColor: string | null
  website: string | null
  phone: string | null
  email: string | null
}

/** Cloud copy of an editing project, as returned by GET /api/admin/studio/projects/[id]. */
export interface StudioCloudProject {
  id: string
  name: string
  status: 'draft' | 'finished' | 'archived'
  revision: number
  /** FreeCut project JSON (schema-versioned by FreeCut) — null for a brand-new project. */
  document: Record<string, unknown> | null
  /** mediaId → portable media record + source (see media-manifest.ts). Validated on read. */
  mediaManifest: Record<string, unknown>
  width: number
  height: number
  fps: number
  shootportalProjectId: string | null
  shootportalProjectName: string | null
  brandKitId: string | null
  /** How the project was started; drives the first-run setup wizard. */
  creationMode: 'quick' | 'template' | 'blank'
  templateId: string | null
  updatedAt: string
}

export type StudioMediaSource =
  | {
      kind: 'library'
      /** ShootPortal media_assets.id */
      assetId: string
      fileName: string
      fileSize: number
    }
  | {
      kind: 'local'
      fileName: string
      fileSize: number
      lastModified?: number
      /** Set once the user backs the file up to ShootPortal. */
      backupAssetId?: string
    }
  | {
      kind: 'music'
      trackId: string
      fileName: string
    }
  | {
      kind: 'brand'
      /** Brand kit asset (logo/headshot) public URL path served by ShootPortal. */
      url: string
      fileName: string
    }

export interface StudioHostConfig {
  projectId: string
  businessId: string
  userId: string
  userName: string
  /** e.g. "/api/admin/studio" */
  apiBase: string
  /** Where "Back" goes, e.g. "/admin/studio" */
  exitUrl: string
  brand: StudioHostBrand
  project: StudioCloudProject
  /** Feature switches resolved server-side. */
  features: {
    cloudBackup: boolean
    clientFeedback: boolean
  }
  /** What this user may do with finished videos (server re-checks on every call). */
  permissions: {
    saveToProject: boolean
    saveToLibrary: boolean
  }
  /** Optional deep link actions. */
  initialAction?: 'save-template' | null
  /** Optional deep link: open at this timeline second (client feedback). */
  seekSeconds?: number
  /** Functions implemented by the ShootPortal page (existing upload pipeline). */
  bridge: StudioHostBridge
  /** Dev harness only: expose window.__spStudioDebug for automated checks. */
  debug?: boolean
}

export interface UploadProgress {
  phase: string
  progress: number
  bytesLoaded?: number
  bytesTotal?: number
}

export interface StudioHostBridge {
  /**
   * Upload a finished video with ShootPortal's resumable uploader and record it as a
   * Studio export (media row created with the chosen visibility in one step).
   */
  uploadExport(input: {
    file: File
    studioProjectId: string
    destination: 'project' | 'library'
    projectId: string | null
    visibility: 'client' | 'admin'
    clientToken: string
    title: string
    variantLabel: string | null
    projectRevision: number | null
    width: number
    height: number
    fps: number
    durationSeconds: number
    settings: Record<string, unknown>
    onProgress: (update: UploadProgress) => void
    signal?: AbortSignal
  }): Promise<{ mediaAssetId: string; exportId: string | null }>
  /** Optional cloud backup of local footage into the media library (or a project). */
  uploadFootage(input: {
    file: File
    projectId: string | null
    onProgress: (update: UploadProgress) => void
    signal?: AbortSignal
  }): Promise<{ mediaAssetId: string }>
  /** Current storage use vs. plan allowance (bytes), for upload previews. */
  storageSummary(): Promise<{ usedBytes: number; limitBytes: number | null } | null>
}

let activeConfig: StudioHostConfig | null = null

export function setHostConfig(config: StudioHostConfig | null): void {
  activeConfig = config
}

export function getHostConfig(): StudioHostConfig {
  if (!activeConfig) {
    throw new Error('ShootPortal Studio host config is not set')
  }
  return activeConfig
}

export function maybeHostConfig(): StudioHostConfig | null {
  return activeConfig
}

/** fetch() against the ShootPortal Studio API with JSON in/out and readable errors. */
export async function hostApi<T>(
  path: string,
  init?: RequestInit & { json?: unknown },
): Promise<T> {
  const config = getHostConfig()
  const headers = new Headers(init?.headers)
  let body = init?.body
  if (init && 'json' in init && init.json !== undefined) {
    headers.set('content-type', 'application/json')
    body = JSON.stringify(init.json)
  }
  const response = await fetch(`${config.apiBase}${path}`, {
    ...init,
    headers,
    body,
    credentials: 'same-origin',
    cache: 'no-store',
  })
  const text = await response.text()
  let data: unknown = null
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = null
  }
  if (!response.ok) {
    const message =
      (data && typeof data === 'object' && 'error' in data && typeof data.error === 'string'
        ? data.error
        : null) ?? `Request failed (${response.status})`
    const error = new HostApiError(message, response.status, data)
    throw error
  }
  return data as T
}

export class HostApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body: unknown,
  ) {
    super(message)
    this.name = 'HostApiError'
  }
}
