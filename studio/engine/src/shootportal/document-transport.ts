/**
 * Wire format for project documents: `{ document, mediaManifest, durationSeconds }`
 * gzipped in the browser (CompressionStream) so multi-MB timelines with per-frame
 * stabilization/tracking keyframes stay well under the server's 4 MB body limit.
 */

import { getHostConfig, HostApiError } from './host'

export interface DocumentPayload {
  document: Record<string, unknown>
  mediaManifest: Record<string, unknown>
  durationSeconds: number
}

export async function gzipJson(value: unknown): Promise<Blob> {
  const json = JSON.stringify(value)
  const stream = new Blob([json], { type: 'application/json' })
    .stream()
    .pipeThrough(new CompressionStream('gzip'))
  return new Response(stream).blob().then((blob) => new Blob([blob], { type: 'application/gzip' }))
}

async function readError(response: Response): Promise<HostApiError> {
  let body: unknown = null
  try {
    body = await response.json()
  } catch {
    body = null
  }
  const message =
    body && typeof body === 'object' && 'error' in body && typeof body.error === 'string'
      ? body.error
      : `Request failed (${response.status})`
  return new HostApiError(message, response.status, body)
}

export async function putDocument(
  projectId: string,
  payload: DocumentPayload,
  options: { baseRevision: number; force?: boolean },
): Promise<{ revision: number; updatedAt: string }> {
  const config = getHostConfig()
  const body = await gzipJson(payload)
  const response = await fetch(`${config.apiBase}/projects/${projectId}/document`, {
    method: 'PUT',
    credentials: 'same-origin',
    headers: {
      'content-type': 'application/gzip',
      'x-studio-base-revision': String(options.baseRevision),
      ...(options.force ? { 'x-studio-force': '1' } : {}),
    },
    body,
  })
  if (!response.ok) throw await readError(response)
  return (await response.json()) as { revision: number; updatedAt: string }
}

/** Fetch the stored document (the browser inflates the gzip). null when nothing was saved yet. */
export async function getDocument(
  projectId: string,
): Promise<{ payload: DocumentPayload | null; revision: number }> {
  const config = getHostConfig()
  const response = await fetch(`${config.apiBase}/projects/${projectId}/document`, {
    credentials: 'same-origin',
    cache: 'no-store',
  })
  const revision = Number(response.headers.get('x-studio-revision') ?? 0)
  if (response.status === 204) return { payload: null, revision }
  if (!response.ok) throw await readError(response)
  return { payload: (await response.json()) as DocumentPayload, revision }
}

export async function postSnapshot(
  projectId: string,
  payload: DocumentPayload,
  options: { kind: 'named' | 'conflict'; label: string },
): Promise<void> {
  const config = getHostConfig()
  const response = await fetch(`${config.apiBase}/projects/${projectId}/versions`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'content-type': 'application/gzip',
      'x-studio-kind': options.kind,
      'x-studio-label': encodeURIComponent(options.label.slice(0, 150)),
    },
    body: await gzipJson(payload),
  })
  if (!response.ok) throw await readError(response)
}

export async function putThumbnail(projectId: string, blob: Blob): Promise<void> {
  const config = getHostConfig()
  await fetch(`${config.apiBase}/projects/${projectId}/thumbnail`, {
    method: 'PUT',
    credentials: 'same-origin',
    headers: { 'content-type': blob.type || 'image/jpeg' },
    body: blob,
  })
}
