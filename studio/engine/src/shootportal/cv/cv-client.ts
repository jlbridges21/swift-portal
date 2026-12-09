/** Promise wrapper around the CV worker with progress and cancellation. */

import type { CvRequest, CvResponse } from './cv-worker'

let worker: Worker | null = null
let nextId = 1
const pending = new Map<number, { resolve: (r: CvResponse) => void; reject: (e: Error) => void; onProgress?: (done: number, total: number) => void }>()

function getWorker(): Worker {
  if (!worker) {
    worker = new Worker(new URL('./cv-worker.ts', import.meta.url), { type: 'module', name: 'studio-cv' })
    worker.onmessage = (event: MessageEvent<CvResponse>) => {
      const msg = event.data
      const entry = pending.get(msg.id)
      if (!entry) return
      if (msg.type === 'progress') {
        entry.onProgress?.(msg.done, msg.total)
        return
      }
      pending.delete(msg.id)
      if (msg.type === 'error') entry.reject(new Error(msg.message))
      else entry.resolve(msg)
    }
    worker.onerror = (event) => {
      for (const [, entry] of pending) entry.reject(new Error(event.message || 'Analysis worker crashed'))
      pending.clear()
      worker?.terminate()
      worker = null
    }
  }
  return worker
}

type WithoutId<T> = T extends { id: number } ? Omit<T, 'id'> : never

export function runCv<T extends CvResponse>(
  request: WithoutId<Exclude<CvRequest, { type: 'cancel' }>>,
  options?: { onProgress?: (done: number, total: number) => void; signal?: AbortSignal },
): Promise<T> {
  const id = nextId++
  const w = getWorker()
  return new Promise<T>((resolve, reject) => {
    pending.set(id, { resolve: resolve as (r: CvResponse) => void, reject, onProgress: options?.onProgress })
    options?.signal?.addEventListener('abort', () => {
      w.postMessage({ id, type: 'cancel' } satisfies CvRequest)
      pending.delete(id)
      reject(new DOMException('Cancelled', 'AbortError'))
    })
    w.postMessage({ ...request, id } as CvRequest)
  })
}
