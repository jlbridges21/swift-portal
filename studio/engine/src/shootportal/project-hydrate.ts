/**
 * Opening a Studio project on this device: reconcile the local OPFS copy with
 * the cloud copy, then make sure every media record the timeline references
 * exists locally (recreating missing ones from the cloud media manifest).
 */

import {
  associateMediaWithProject,
  createMedia,
  createProject,
  getMedia,
  getMediaForProject,
  getProject,
  getProjectMediaIds,
  updateProject,
} from '@/infrastructure/storage'
import { createProjectObject } from '@/features/projects/utils/project-helpers'
import type { Project } from '@/types/project'
import type { MediaMetadata } from '@/types/storage'
import { type StudioCloudProject } from './host'
import { getDocument, postSnapshot } from './document-transport'
import { buildManifest, isManifestEntry, referencedMediaIds, type ManifestEntry } from './media-manifest'
import { hashDocument, readSyncState, reconcile, writeSyncState } from './sync-state'
import { documentDurationSeconds, readLocalDocument } from './cloud-sync'

export interface HydrateResult {
  /** Media that must come back from ShootPortal (library/music/brand) — downloaded in the background. */
  downloads: Array<{ mediaId: string; entry: ManifestEntry }>
  /** Media that only ever existed on another computer and must be relinked by the user. */
  missingLocal: Array<{ mediaId: string; entry: ManifestEntry }>
  /** True when a newer cloud copy replaced local edits that were then kept as a version. */
  preservedLocalConflict: boolean
  isNewProject: boolean
}

function asProject(document: Record<string, unknown>, cloud: StudioCloudProject): Project {
  const project = document as unknown as Project
  return {
    ...project,
    id: cloud.id,
    name: cloud.name || project.name || 'Untitled video',
    description: project.description ?? '',
    createdAt: Number(project.createdAt) || Date.now(),
    updatedAt: Number(project.updatedAt) || Date.now(),
    duration: Number(project.duration) || 0,
    metadata: project.metadata ?? { width: cloud.width, height: cloud.height, fps: cloud.fps },
  }
}

async function writeLocal(project: Project, exists: boolean): Promise<void> {
  if (exists) {
    const { id, ...updates } = project
    await updateProject(id, updates)
  } else {
    await createProject(project)
  }
}

export async function hydrateProject(cloudMeta: StudioCloudProject): Promise<HydrateResult> {
  // The page passes metadata only; the (possibly multi-MB) document is fetched here.
  let cloud = cloudMeta
  if (cloudMeta.revision > 0) {
    const { payload, revision } = await getDocument(cloudMeta.id)
    cloud = {
      ...cloudMeta,
      revision,
      document: payload?.document ?? null,
      mediaManifest: payload?.mediaManifest ?? {},
    }
  }
  const local = await getProject(cloud.id).catch(() => undefined)
  const state = readSyncState(cloud.id)
  const decision = reconcile({
    hasLocal: !!local,
    localUpdatedAt: local?.updatedAt ?? 0,
    cloudRevision: cloud.revision,
    cloudHasDocument: !!cloud.document,
    state,
  })

  let preservedLocalConflict = false
  let isNewProject = false

  if (decision.action === 'conflict' && local) {
    // Keep both: upload the local copy as a named version, then open the cloud copy.
    const localDoc = await readLocalDocument(cloud.id)
    if (localDoc) {
      const media = await getMediaForProject(cloud.id).catch(() => [])
      await postSnapshot(
        cloud.id,
        { document: localDoc, mediaManifest: buildManifest(media) as Record<string, unknown>, durationSeconds: documentDurationSeconds(localDoc) },
        { kind: 'conflict', label: `Unsynced changes from this computer (${new Date(local.updatedAt).toLocaleString()})` },
      ).catch(() => undefined)
      preservedLocalConflict = true
    }
  }

  if (decision.action === 'use-cloud' || decision.action === 'conflict') {
    let project: Project
    if (cloud.document) {
      project = asProject(cloud.document, cloud)
    } else {
      isNewProject = true
      project = createProjectObject(
        { name: cloud.name || 'Untitled video', width: cloud.width, height: cloud.height, fps: cloud.fps },
        cloud.id,
      )
    }
    await writeLocal(project, !!local)
    const written = await readLocalDocument(cloud.id)
    writeSyncState(cloud.id, {
      syncedRevision: cloud.revision,
      syncedLocalUpdatedAt: Number(written?.updatedAt) || Date.now(),
      syncedHash: written ? hashDocument(JSON.stringify(written)) : undefined,
    })
  } else if (!cloud.document) {
    isNewProject = !local?.timeline?.items?.length
  }

  // Recreate media records the document references but this device doesn't have.
  const document = await readLocalDocument(cloud.id)
  const manifest = cloud.mediaManifest ?? {}
  const downloads: HydrateResult['downloads'] = []
  const missingLocal: HydrateResult['missingLocal'] = []
  const projectMediaIds = new Set(await getProjectMediaIds(cloud.id).catch(() => [] as string[]))

  for (const mediaId of referencedMediaIds(document)) {
    const existing = await getMedia(mediaId).catch(() => undefined)
    const raw = manifest[mediaId]
    if (existing) {
      if (!projectMediaIds.has(mediaId)) await associateMediaWithProject(cloud.id, mediaId)
      continue
    }
    if (!isManifestEntry(raw)) continue
    const entry = raw
    const record: MediaMetadata = {
      ...(entry.meta as MediaMetadata),
      id: mediaId,
      storageType: 'handle',
      fileHandle: undefined,
      tags: entry.meta.tags ?? [],
      createdAt: entry.meta.createdAt ?? Date.now(),
      updatedAt: Date.now(),
    }
    await createMedia(record)
    await associateMediaWithProject(cloud.id, mediaId)
    if (entry.source.kind === 'local' && !entry.source.backupAssetId) {
      missingLocal.push({ mediaId, entry })
    } else {
      downloads.push({ mediaId, entry })
    }
  }

  return { downloads, missingLocal, preservedLocalConflict, isNewProject }
}
