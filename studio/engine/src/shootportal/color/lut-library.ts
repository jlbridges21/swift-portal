/**
 * The business's imported LUTs on this computer (e.g. DJI's official D-Log M → Rec.709
 * .cube, which DJI does not allow third parties to redistribute). Parsed with FreeCut's
 * .cube parser, resampled for embedding, and kept in the business's private OPFS
 * workspace so the user imports each LUT once per computer.
 */

import { getWorkspaceRoot } from '@/infrastructure/storage/workspace-fs/root'
import { encodeLutData, parseCubeLut, resampleCubeLut } from '@/infrastructure/gpu-effects/lut/cube-lut'

export interface StoredLut {
  key: string
  name: string
  size: number
  /** base64 rgba8 (FreeCut gpu-lut `lutData`) */
  data: string
  importedAt: number
}

const DIR = 'sp-luts'
/** Embedded LUT size: DJI ships 33³; 25³ keeps per-clip project data small with negligible error. */
const EMBED_SIZE = 25

async function lutDir(): Promise<FileSystemDirectoryHandle> {
  const root = getWorkspaceRoot()
  if (!root) throw new Error('Studio storage is not ready.')
  return root.getDirectoryHandle(DIR, { create: true })
}

export async function importLutFile(file: File, key: string): Promise<StoredLut> {
  if (!/\.cube$/i.test(file.name)) throw new Error('Choose a .cube LUT file.')
  if (file.size > 20 * 1024 * 1024) throw new Error('That LUT file is unusually large.')
  const parsed = parseCubeLut(await file.text())
  const sized = parsed.size > EMBED_SIZE ? resampleCubeLut(parsed, EMBED_SIZE) : parsed
  const stored: StoredLut = {
    key,
    name: parsed.title?.slice(0, 80) || file.name.replace(/\.cube$/i, ''),
    size: sized.size,
    data: encodeLutData(sized.data),
    importedAt: Date.now(),
  }
  const dir = await lutDir()
  const handle = await dir.getFileHandle(`${key.replace(/[^a-z0-9-]/gi, '_')}.json`, { create: true })
  const writable = await handle.createWritable()
  await writable.write(JSON.stringify(stored))
  await writable.close()
  return stored
}

export async function getImportedLut(key: string): Promise<StoredLut | null> {
  try {
    const dir = await lutDir()
    const handle = await dir.getFileHandle(`${key.replace(/[^a-z0-9-]/gi, '_')}.json`)
    return JSON.parse(await (await handle.getFile()).text()) as StoredLut
  } catch {
    return null
  }
}

export async function listImportedLuts(): Promise<StoredLut[]> {
  const out: StoredLut[] = []
  try {
    const dir = await lutDir()
    for await (const [, entry] of dir.entries()) {
      if (entry.kind !== 'file') continue
      try {
        out.push(JSON.parse(await (await (entry as FileSystemFileHandle).getFile()).text()) as StoredLut)
      } catch {
        /* skip corrupt entry */
      }
    }
  } catch {
    /* no LUTs yet */
  }
  return out.sort((a, b) => b.importedAt - a.importedAt)
}

export const DJI_LUT_DOWNLOAD_URL = 'https://www.dji.com/lut'
