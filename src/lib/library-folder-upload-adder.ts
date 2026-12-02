/**
 * Adds freshly uploaded media to a Media Library folder (by reference — files aren't moved).
 * Used by the Add Media modal so each file joins the open folder as soon as it's saved.
 */

/** Folder item key for an uploaded asset ("photo:<id>", "video:<id>", "document:<id>"). */
export function folderItemKey(a: { id: string; media_type?: string | null }): string {
  return `${a.media_type === "video" ? "video" : a.media_type === "document" ? "document" : "photo"}:${a.id}`;
}

/** Add freshly uploaded assets to a Media Library folder (chunks of 500, best effort). */
async function addUploadsToLibraryFolder(folderId: string, ids: string[]): Promise<number> {
  let added = 0;
  for (let i = 0; i < ids.length; i += 500) {
    const res = await fetch(`/api/library-folders/${folderId}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ items: ids.slice(i, i + 500) }),
    });
    if (!res.ok) throw new Error();
    const json = (await res.json().catch(() => ({}))) as { added?: number };
    added += json.added ?? 0;
  }
  return added;
}

/**
 * Collects uploaded assets and adds them to a folder in short bursts. settle() flushes what's
 * left, retries anything that failed once, and resolves with how many still couldn't be added.
 */
export function createFolderAdder(folderId: string, onAdded: (added: number) => void) {
  let queue: string[] = [];
  let timer: ReturnType<typeof setTimeout> | null = null;
  const failed = new Set<string>();
  const inFlight = new Set<Promise<void>>();

  const flush = () => {
    if (timer) clearTimeout(timer);
    timer = null;
    if (!queue.length) return;
    const keys = queue;
    queue = [];
    const p = addUploadsToLibraryFolder(folderId, keys)
      .then((added) => onAdded(added))
      .catch(() => keys.forEach((k) => failed.add(k)))
      .finally(() => inFlight.delete(p));
    inFlight.add(p);
  };

  return {
    add(key: string) {
      failed.delete(key);
      queue.push(key);
      if (!timer) timer = setTimeout(flush, 400);
    },
    async settle(): Promise<number> {
      flush();
      await Promise.all(Array.from(inFlight));
      if (failed.size) {
        queue = Array.from(failed);
        failed.clear();
        flush();
        await Promise.all(Array.from(inFlight));
      }
      return failed.size;
    },
  };
}
