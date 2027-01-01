import { getCloudflareContext } from '@opennextjs/cloudflare'
import { parseArtImageKey } from './image-data'

/**
 * Artwork image serving: GET|HEAD /api/art-image/[id]/[kind]
 *
 * Derivatives live in the private R2 bucket `study-lectures`
 * under `art/images/<id>/` (WebP thumb/zoom, JPEG display);
 * this route is their only ingress. Only registry records with a complete rights record
 * are addressable (parseArtImageKey whitelists id + kind), and
 * the host guard in the route limits serving to art hosts.
 * Images are public signed-out like unit content (CC0/PD/CC BY
 * works, credited in the caption), so unlike lectures they carry
 * no signed token; responses are cache-public with ETag/304.
 * A derivative not yet uploaded 404s and the component renders
 * its caption/credit fallback.
 */
export async function handleArtImageGet(
  request: Request,
  params: { id: string; kind: string },
): Promise<Response> {
  const parsed = await parseArtImageKey(params.id, params.kind)
  if (!parsed) {
    return Response.json({ error: 'unknown art image' }, { status: 404 })
  }
  let bucket: R2Bucket | null = null
  try {
    bucket = getCloudflareContext().env.LECTURES ?? null
  } catch {
    bucket = null
  }
  if (!bucket) {
    return Response.json(
      { error: 'art images unavailable: no R2 binding' },
      { status: 503 },
    )
  }
  const head = await bucket.head(parsed.key).catch(() => null)
  if (!head) {
    return Response.json({ error: 'art image not found' }, { status: 404 })
  }
  const headers = new Headers({
    'content-type': parsed.contentType,
    'cache-control': 'public, max-age=86400',
    etag: head.httpEtag,
    'content-length': String(head.size),
  })
  const ifNoneMatch = request.headers.get('if-none-match')
  if (ifNoneMatch && ifNoneMatch.replace(/^W\//, '') === head.httpEtag) {
    return new Response(null, { status: 304, headers })
  }
  if (request.method === 'HEAD') {
    return new Response(null, { status: 200, headers })
  }
  const object = await bucket.get(parsed.key).catch(() => null)
  if (!object) {
    return Response.json({ error: 'art image not found' }, { status: 404 })
  }
  return new Response(object.body, { status: 200, headers })
}
