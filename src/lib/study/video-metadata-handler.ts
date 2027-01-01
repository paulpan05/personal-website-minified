import { getCloudflareContext } from '@opennextjs/cloudflare'
import {
  addSidecarToMetadata,
  EMPTY_VIDEO_METADATA,
  parseMetadataKey,
  type VideoMetadata,
} from '@/lib/study/lectures'
import { etagMatches } from '@/lib/study/lecture-logic'
import {
  addMathSidecar,
  EMPTY_MATH_VIDEO_METADATA,
  parseMathMetadataKey,
  type MathVideoMetadata,
} from '@/lib/math/lecture'

/**
 * GET|HEAD /api/video-metadata — aggregated server-side video
 * metadata for every lecture, library, and GPU platform unit.
 *
 * Source of truth is R2, not the repo: each unit registers a
 * `metadata.json` sidecar next to its media (see lectures.ts for
 * the schema). This handler lists the `lectures/`, `library/`, and `gpu-platforms/`
 * prefixes in the private `study-lectures` bucket (LECTURES
 * binding), gets every sidecar, validates it, and folds it into
 * one aggregate keyed by the sidecar's R2 key. Units without a
 * sidecar are absent; the client renders their empty state.
 *
 * Public signed-out like the content itself; the route applies
 * the study host guard before calling here. Responses are
 * cacheable (`public`, short max-age + stale-while-revalidate)
 * with a weak ETag over the body, and the aggregate is also
 * cached in-isolate briefly so repeat requests don't re-list R2.
 * After a regen upload refreshes a sidecar, the new metadata is
 * visible within the cache window (about two minutes) — no
 * deploy needed.
 */

const CACHE_CONTROL =
  'public, max-age=120, s-maxage=120, stale-while-revalidate=600'
const ISOLATE_CACHE_MS = 60_000

interface CachedAggregate {
  body: string
  etag: string
  builtAt: number
}

let cached: CachedAggregate | null = null
let cachedMath: CachedAggregate | null = null

function getLecturesBucket(): R2Bucket | null {
  try {
    const { env } = getCloudflareContext()
    return env.LECTURES ?? null
  } catch {
    return null
  }
}

/** Weak ETag: FNV-1a hash of the body (change detection only). */
function weakEtag(body: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < body.length; i++) {
    hash ^= body.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return `W/"vm-${(hash >>> 0).toString(16)}-${body.length}"`
}

async function listSidecarKeys(bucket: R2Bucket): Promise<string[]> {
  const keys: string[] = []
  for (const prefix of ['lectures/', 'library/', 'gpu-platforms/']) {
    let cursor: string | undefined
    do {
      const page = await bucket.list({ prefix, cursor, limit: 1000 })
      for (const object of page.objects) {
        if (parseMetadataKey(object.key)) keys.push(object.key)
      }
      cursor = page.truncated ? page.cursor : undefined
    } while (cursor)
  }
  return keys
}

async function buildAggregate(bucket: R2Bucket): Promise<VideoMetadata> {
  const metadata: VideoMetadata = {
    ...EMPTY_VIDEO_METADATA,
    generatedAt: new Date().toISOString(),
    lectures: Object.fromEntries(
      Object.keys(EMPTY_VIDEO_METADATA.lectures).map((section) => [
        section,
        {},
      ]),
    ) as VideoMetadata['lectures'],
    library: {},
    gpuPlatforms: {},
  }
  const keys = await listSidecarKeys(bucket)
  const bodies = await Promise.all(
    keys.map(async (key) => {
      const location = parseMetadataKey(key)
      if (!location) return null
      const object = await bucket.get(key).catch(() => null)
      if (!object) return null
      const body = await object.json().catch(() => null)
      return { location, body }
    }),
  )
  for (const entry of bodies) {
    if (entry) addSidecarToMetadata(metadata, entry.location, entry.body)
  }
  return metadata
}

export async function handleVideoMetadataGet(
  request: Request,
): Promise<Response> {
  const bucket = getLecturesBucket()
  if (!bucket) {
    // No binding (local dev without R2): explicit unavailability,
    // with the empty shape so clients render the empty state.
    return Response.json(
      {
        error: 'video metadata unavailable: no R2 binding',
        ...EMPTY_VIDEO_METADATA,
      },
      { status: 503, headers: { 'cache-control': 'no-store' } },
    )
  }

  if (!cached || Date.now() - cached.builtAt >= ISOLATE_CACHE_MS) {
    try {
      const metadata = await buildAggregate(bucket)
      const body = JSON.stringify(metadata)
      cached = { body, etag: weakEtag(body), builtAt: Date.now() }
    } catch {
      if (!cached) {
        return Response.json(
          {
            error: 'video metadata unavailable: storage error',
            ...EMPTY_VIDEO_METADATA,
          },
          { status: 503, headers: { 'cache-control': 'no-store' } },
        )
      }
      // Serve the stale aggregate rather than failing the page.
    }
  }

  const headers = new Headers({
    'content-type': 'application/json; charset=utf-8',
    'cache-control': CACHE_CONTROL,
    etag: cached.etag,
  })
  if (etagMatches(request.headers.get('if-none-match'), cached.etag)) {
    return new Response(null, { status: 304, headers })
  }
  headers.set(
    'content-length',
    String(new TextEncoder().encode(cached.body).length),
  )
  if (request.method === 'HEAD') {
    return new Response(null, { status: 200, headers })
  }
  return new Response(cached.body, { status: 200, headers })
}

/**
 * Math variant: GET|HEAD /api/video-metadata on math hosts lists
 * the `math/` prefix and aggregates math/<section>/<unit>/
 * metadata.json sidecars. Same cache/ETag/503 semantics; the
 * route applies the math host guard before calling here.
 */
async function buildMathAggregate(
  bucket: R2Bucket,
): Promise<MathVideoMetadata> {
  const metadata: MathVideoMetadata = {
    ...EMPTY_MATH_VIDEO_METADATA,
    generatedAt: new Date().toISOString(),
    math: {},
  }
  const keys: string[] = []
  let cursor: string | undefined
  do {
    const page = await bucket.list({ prefix: 'math/', cursor, limit: 1000 })
    for (const object of page.objects) {
      if (parseMathMetadataKey(object.key)) keys.push(object.key)
    }
    cursor = page.truncated ? page.cursor : undefined
  } while (cursor)
  const bodies = await Promise.all(
    keys.map(async (key) => {
      const location = parseMathMetadataKey(key)
      if (!location) return null
      const object = await bucket.get(key).catch(() => null)
      if (!object) return null
      const body = await object.json().catch(() => null)
      return { location, body }
    }),
  )
  for (const entry of bodies) {
    if (entry) addMathSidecar(metadata, entry.location, entry.body)
  }
  return metadata
}

export async function handleMathVideoMetadataGet(
  request: Request,
): Promise<Response> {
  const bucket = getLecturesBucket()
  if (!bucket) {
    return Response.json(
      {
        error: 'video metadata unavailable: no R2 binding',
        ...EMPTY_MATH_VIDEO_METADATA,
      },
      { status: 503, headers: { 'cache-control': 'no-store' } },
    )
  }
  if (!cachedMath || Date.now() - cachedMath.builtAt >= ISOLATE_CACHE_MS) {
    try {
      const metadata = await buildMathAggregate(bucket)
      const body = JSON.stringify(metadata)
      cachedMath = { body, etag: weakEtag(body), builtAt: Date.now() }
    } catch {
      if (!cachedMath) {
        return Response.json(
          {
            error: 'video metadata unavailable: storage error',
            ...EMPTY_MATH_VIDEO_METADATA,
          },
          { status: 503, headers: { 'cache-control': 'no-store' } },
        )
      }
    }
  }
  const headers = new Headers({
    'content-type': 'application/json; charset=utf-8',
    'cache-control': CACHE_CONTROL,
    etag: cachedMath.etag,
  })
  if (etagMatches(request.headers.get('if-none-match'), cachedMath.etag)) {
    return new Response(null, { status: 304, headers })
  }
  headers.set(
    'content-length',
    String(new TextEncoder().encode(cachedMath.body).length),
  )
  if (request.method === 'HEAD') {
    return new Response(null, { status: 200, headers })
  }
  return new Response(cachedMath.body, { status: 200, headers })
}
