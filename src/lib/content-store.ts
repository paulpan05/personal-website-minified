/**
 * Externalized curriculum content store (server-only).
 *
 * Pattern: the one Physics shipped in PR #206, generalized.
 * A surface's section corpus lives as JSON under
 * `public/<surface>-content/` and is loaded at runtime through
 * the Workers static-assets binding (filesystem fallback under
 * plain `next start`/tests), NOT imported: importing megabytes
 * of content JSON/TS — statically or via dynamic per-section
 * imports — bundles the corpus into the single Worker script
 * and broke the 65,536 KiB upload limit, and inflates the
 * sourcemaps past Cloudflare's 60 MiB upload limit (code
 * 10021). Metadata registries (ids/titles/counts) stay bundled;
 * only full unit payloads live here.
 *
 * Raw corpus JSON must never be served publicly: wrangler
 * `run_worker_first` routes `/<surface>-content/*` to the
 * Worker first, the scoped middleware in src/middleware.ts and
 * the `/<surface>-content/[...path]` route 404 it. The ASSETS
 * binding fetch bypasses routing and still reaches the files.
 *
 * Each surface pins its content in its generated metadata
 * module (ContentPin: content version = hash of the section
 * manifest, per-section sha256/bytes, derived counts). The pin
 * and the asset files are generated together and committed
 * together, so a deploy is atomic and rollback is a revert;
 * gates verify pin hashes against the files before ship.
 * Server-only payloads (hidden tests, rubric answer keys,
 * owner-only fallback data) do NOT belong here — those stay
 * in private R2/D1 behind their existing checks.
 *
 * Never import this from a client component.
 */

export interface ContentPin {
  surface: string
  /** First 16 hex of sha256 over the canonical section manifest. */
  version: string
  counts: {
    sections: number
    units: number
    cards: number
    quiz: number
  }
  sections: Record<string, { sha256: string; bytes: number; units: number }>
}

/** A pinned content object could not be loaded. Callers must
 * surface this as an error, never render an empty unit. */
export class ContentUnavailableError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ContentUnavailableError'
  }
}

const cache = new Map<string, Promise<unknown>>()

async function fetchContentFile<T>(
  pin: ContentPin,
  file: string,
): Promise<T> {
  const rel = `${pin.surface}-content/${file}`
  // Workers: static-assets binding (files ship with the deploy,
  // outside the Worker script bundle).
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    const assets = getCloudflareContext().env.ASSETS
    if (assets) {
      const res = await assets.fetch(`https://content-store.local/${rel}`)
      if (res.ok) return (await res.json()) as T
      // Assets miss: under plain `next start`/tests the dev
      // ASSETS mock points at the (absent) .open-next/assets
      // directory and 404s every file, so fall through to the
      // filesystem. In a real Worker deploy the filesystem read
      // below fails too and the error still surfaces.
    }
  } catch {
    // No Worker context at all (plain `next start`, tests,
    // gates): fall through to the filesystem.
  }
  try {
    const { readFile } = await import('node:fs/promises')
    const { join } = await import('node:path')
    const text = await readFile(join(process.cwd(), 'public', rel), 'utf8')
    return JSON.parse(text) as T
  } catch (err) {
    throw new ContentUnavailableError(
      `${pin.surface}: content file ${rel} unavailable (${err instanceof Error ? err.message : String(err)})`,
    )
  }
}

/**
 * Load one pinned content object (e.g. a section file), once
 * per isolate/process, promise-deduped across concurrent
 * requests. A failed load is not cached, so a later request
 * can retry.
 */
export function loadContentObject<T>(
  pin: ContentPin,
  file: string,
): Promise<T> {
  const key = `${pin.surface}/${pin.version}/${file}`
  let cached = cache.get(key) as Promise<T> | undefined
  if (!cached) {
    cached = fetchContentFile<T>(pin, file).catch((err) => {
      cache.delete(key)
      throw err
    })
    cache.set(key, cached)
  }
  return cached
}

/** Load a surface section payload `<sectionId>.json`. */
export function loadContentSection<T>(
  pin: ContentPin,
  sectionId: string,
): Promise<T> {
  return loadContentObject<T>(pin, `${sectionId}.json`)
}
