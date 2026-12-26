import { getCloudflareContext } from '@opennextjs/cloudflare'
import {
  etagMatches,
  parseGpuPlatformKey,
  parseLectureKey,
  parseLibraryKey,
  parseRangeHeader,
} from '@/lib/study/lecture-logic'
import { verifyMediaToken } from '@/lib/study/media-token'

/**
 * Lecture file serving: GET|HEAD
 * /api/lecture/[section]/[unit]/[file]
 *
 * The R2 bucket `study-lectures` is private (no public access, no
 * custom domain); this route is its only ingress. Media is public
 * on study hosts (auth gates only progress persistence); the host
 * guard still 404s main hosts. Path params are whitelist-validated
 * (lecture-logic); there is no way to address an object outside
 * `lectures/<section>/<unit-id>/<one of six files>`.
 *
 * Video seeking uses HTTP Range (206 + Content-Range, suffix ranges,
 * 416 for unsatisfiable). ETag/If-None-Match gives 304s. Responses
 * are `Cache-Control: public` so shared caches can absorb
 * repeat views of this public media.
 *
 * Language-library files share this handler: GET|HEAD
 * /api/library/[family]/[language]/[file] serves
 * `library/<family>/<language>/<file>` keys, and GPU Platforms
 * files GET|HEAD /api/gpu-platform/[family]/[platform]/[file]
 * serve `gpu-platforms/<family>/<platform>/<file>` keys, with
 * identical whitelist, Range, and cache semantics.
 */

function getLecturesBucket(): R2Bucket | null {
  try {
    const { env } = getCloudflareContext()
    return env.LECTURES ?? null
  } catch {
    return null
  }
}

export async function handleLectureGet(
  request: Request,
  params: { section: string; unit: string; file: string },
): Promise<Response> {
  const parsed = parseLectureKey(params.section, params.unit, params.file)
  if (!parsed) {
    return Response.json({ error: 'unknown lecture file' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}

export async function handleLibraryGet(
  request: Request,
  params: { family: string; language: string; file: string },
): Promise<Response> {
  const parsed = parseLibraryKey(params.family, params.language, params.file)
  if (!parsed) {
    return Response.json({ error: 'unknown library file' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}

export async function handleGpuPlatformGet(
  request: Request,
  params: { family: string; platform: string; file: string },
): Promise<Response> {
  const parsed = parseGpuPlatformKey(params.family, params.platform, params.file)
  if (!parsed) {
    return Response.json({ error: 'unknown gpu platform file' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}

/**
 * Shared R2 serving: Range/ETag/cache semantics for all routes.
 * Also used by apologetics audio (src/lib/apologetics/audio-handler.ts):
 * same bucket, same signed-token scope rule (unit directory).
 */
export async function serveLectureObject(
  request: Request,
  parsed: { key: string; contentType: string },
): Promise<Response> {
  // Signed expiring URL required (see media-token.ts): direct media
  // links are not permanent hotlinks. Token scope is the unit dir.
  const url = new URL(request.url)
  const scope = parsed.key.slice(0, parsed.key.lastIndexOf('/'))
  const ok = await verifyMediaToken(
    scope,
    url.searchParams.get('exp'),
    url.searchParams.get('sig'),
  )
  if (!ok) {
    return Response.json(
      { error: 'media link expired or invalid' },
      { status: 403 },
    )
  }
  const bucket = getLecturesBucket()
  if (!bucket) {
    return Response.json(
      { error: 'lectures unavailable: no R2 binding' },
      { status: 503 },
    )
  }

  let head: R2Object | null
  try {
    head = await bucket.head(parsed.key)
  } catch {
    return Response.json(
      { error: 'lectures unavailable: storage error' },
      { status: 503 },
    )
  }
  if (!head) {
    return Response.json({ error: 'lecture not found' }, { status: 404 })
  }

  const headers = new Headers({
    'content-type': parsed.contentType,
    'cache-control': 'public, max-age=3600',
    etag: head.httpEtag,
    'accept-ranges': 'bytes',
  })

  if (etagMatches(request.headers.get('if-none-match'), head.httpEtag)) {
    return new Response(null, { status: 304, headers })
  }

  const range = parseRangeHeader(request.headers.get('range'), head.size)
  if (range.kind === 'unsatisfiable') {
    headers.set('content-range', `bytes */${head.size}`)
    return new Response(null, { status: 416, headers })
  }

  const isHead = request.method === 'HEAD'
  if (range.kind === 'range') {
    headers.set(
      'content-range',
      `bytes ${range.start}-${range.end}/${head.size}`,
    )
    headers.set('content-length', String(range.end - range.start + 1))
    if (isHead) return new Response(null, { status: 206, headers })
    const object = await bucket
      .get(parsed.key, {
        range: { offset: range.start, length: range.end - range.start + 1 },
      })
      .catch(() => null)
    if (!object) {
      return Response.json({ error: 'lecture not found' }, { status: 404 })
    }
    return new Response(object.body, { status: 206, headers })
  }

  headers.set('content-length', String(head.size))
  if (isHead) return new Response(null, { status: 200, headers })
  const object = await bucket.get(parsed.key).catch(() => null)
  if (!object) {
    return Response.json({ error: 'lecture not found' }, { status: 404 })
  }
  return new Response(object.body, { status: 200, headers })
}
