import { parseApologeticsLectureKey } from '@/lib/apologetics/lecture'
import { parseEarthAstronomyLectureKey } from '@/lib/earth-astronomy/lecture'
import { parseFaithtechLectureKey } from '@/lib/faithtech/lecture'
import { parseLifeLectureKey } from '@/lib/life/lecture'
import { parseGeographyLectureKey } from '@/lib/geography/lecture'
import { parseBiologyLectureKey } from '@/lib/biology/lecture'
import { parseLiteratureLectureKey } from '@/lib/literature/lecture'
import { parseHistoryLectureKey } from '@/lib/history/lecture'
import { parseMathLectureKey } from '@/lib/math/lecture'
import { parseArtLectureKey } from '@/lib/art/lecture'
import { parsePhysicsLectureKey } from '@/lib/physics/lecture-server'
import {
  apologeticsApiHostBlock,
  earthAstronomyApiHostBlock,
  geographyApiHostBlock,
  biologyApiHostBlock,
  historyApiHostBlock,
  literatureApiHostBlock,
  artApiHostBlock,
  faithtechApiHostBlock,
  lifeApiHostBlock,
  physicsApiHostBlock,
  mathApiHostBlock,
  economicsApiHostBlock,
  studyApiHostBlock,
} from '@/lib/study/host-guard'
import { isEconomicsSection } from '@/lib/economics/sections'
import {
  parseGpuPlatformKey,
  parseLectureKey,
  parseLibraryKey,
} from '@/lib/study/lecture-logic'
import { issueMediaToken } from '@/lib/study/media-token'

export const dynamic = 'force-dynamic'

/**
 * Issue a signed expiring media token for one unit scope.
 * GET /api/media-token?scope=lecture:<section>:<unit>
 * GET /api/media-token?scope=library:<family>:<language>
 * GET /api/media-token?scope=gpu-platform:<family>:<platform>
 * GET /api/media-token?scope=apologetics:<unit>  (apologetics hosts)
 * GET /api/media-token?scope=earth-astronomy:<unit>  (earth-astronomy hosts)
 * GET /api/media-token?scope=geography:<unit>  (geography hosts)
 * GET /api/media-token?scope=history:<unit>  (history hosts)
 * GET /api/media-token?scope=math:<section>:<unit>  (math hosts)
 * GET /api/media-token?scope=biology:<section>:<unit>  (biology hosts)
 * GET /api/media-token?scope=art:<section>:<unit>  (art hosts)
 * GET /api/media-token?scope=physics:<section>:<unit>  (physics hosts)
 *
 * Not auth-gated: signed-out users consume content; the token only
 * stops permanent hotlinking of direct media URLs. Cheap per-IP
 * in-isolate rate limit (best effort; isolates are ephemeral).
 */

const WINDOW_MS = 60 * 60 * 1000
const MAX_PER_WINDOW = 240
const hits = new Map<string, { count: number; resetAt: number }>()

function rateLimited(request: Request): boolean {
  const ip =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > MAX_PER_WINDOW
}

function scopeDir(scope: string): string | null {
  const parts = scope.split(':')
  if (parts[0] === 'history') {
    if (parts.length !== 2) return null
    const parsed = parseHistoryLectureKey(parts[1], 'short.mp4')
    return parsed
      ? parsed.key.slice(0, parsed.key.lastIndexOf('/'))
      : null
  }
  if (parts[0] === 'literature') {
    if (parts.length !== 2) return null
    const parsed = parseLiteratureLectureKey(parts[1], 'short.mp4')
    return parsed
      ? parsed.key.slice(0, parsed.key.lastIndexOf('/'))
      : null
  }
  if (parts[0] === 'apologetics') {
    if (parts.length !== 2) return null
    const parsed = parseApologeticsLectureKey(parts[1], 'lecture.mp4')
    return parsed
      ? parsed.key.slice(0, parsed.key.lastIndexOf('/'))
      : null
  }
  if (parts[0] === 'earth-astronomy') {
    if (parts.length !== 2) return null
    const parsed = parseEarthAstronomyLectureKey(parts[1], 'short.mp4')
    return parsed
      ? parsed.key.slice(0, parsed.key.lastIndexOf('/'))
      : null
  }
  if (parts[0] === 'geography') {
    if (parts.length !== 2) return null
    const parsed =
      parseGeographyLectureKey(parts[1], 'short.mp4') ??
      parseGeographyLectureKey(parts[1], 'deep.mp4')
    return parsed
      ? parsed.key.slice(0, parsed.key.lastIndexOf('/'))
      : null
  }
  if (parts[0] === 'faithtech') {
    if (parts.length !== 3) return null
    const parsed = parseFaithtechLectureKey(parts[1], parts[2], 'lecture.mp4')
    return parsed ? parsed.key.slice(0, parsed.key.lastIndexOf('/')) : null
  }
  if (parts[0] === 'life') {
    if (parts.length !== 3) return null
    const parsed = parseLifeLectureKey(parts[1], parts[2], 'lecture.mp4')
    return parsed ? parsed.key.slice(0, parsed.key.lastIndexOf('/')) : null
  }
  if (parts.length !== 3) return null
  const [kind, a, b] = parts
  if (kind === 'biology') {
    const parsed = parseBiologyLectureKey(a, b, 'short.mp4') ?? parseBiologyLectureKey(a, b, 'deep.mp4')
    return parsed ? parsed.key.slice(0, parsed.key.lastIndexOf('/')) : null
  }
  if (kind === 'physics') {
    const parsed = parsePhysicsLectureKey(a, b, 'metadata.json')
    return parsed
      ? parsed.key.slice(0, parsed.key.lastIndexOf('/'))
      : null
  }
  if (kind === 'art') {
    const parsed = parseArtLectureKey(a, b, 'short.mp4')
    return parsed ? parsed.key.slice(0, parsed.key.lastIndexOf('/')) : null
  }
  const parsed =
    kind === 'math'
      ? parseMathLectureKey(a, b, 'short.mp4')
      : kind === 'lecture'
      ? parseLectureKey(a, b, 'short.mp4')
      : kind === 'library'
        ? parseLibraryKey(a, b, 'short.mp4')
        : kind === 'gpu-platform'
          ? parseGpuPlatformKey(a, b, 'short.mp4')
          : null
  if (!parsed) return null
  return parsed.key.slice(0, parsed.key.lastIndexOf('/'))
}

export async function GET(request: Request): Promise<Response> {
  const scope = new URL(request.url).searchParams.get('scope') ?? ''
  // Apologetics lecture tokens issue only on apologetics hosts,
  // earth-astronomy tokens only on earth-astronomy hosts, and likewise
  // for the other surfaces; economics lecture tokens only on
  // economics hosts; study media tokens only on study hosts.
  // Dev/preview serves all.
  const lectureSection = scope.startsWith('lecture:')
    ? scope.split(':')[1]
    : null
  const block = scope.startsWith('apologetics:')
    ? apologeticsApiHostBlock(request)
    : scope.startsWith('earth-astronomy:')
      ? earthAstronomyApiHostBlock(request)
      : scope.startsWith('geography:')
        ? geographyApiHostBlock(request)
        : scope.startsWith('history:')
          ? historyApiHostBlock(request)
          : scope.startsWith('math:')
            ? mathApiHostBlock(request)
            : scope.startsWith('biology:')
              ? biologyApiHostBlock(request)
              : scope.startsWith('literature:')
                ? literatureApiHostBlock(request)
                : scope.startsWith('art:')
                  ? artApiHostBlock(request)
                  : scope.startsWith('faithtech:')
                    ? faithtechApiHostBlock(request)
                    : scope.startsWith('physics:')
                      ? physicsApiHostBlock(request)
                    : scope.startsWith('life:')
                      ? lifeApiHostBlock(request)
                      : lectureSection && isEconomicsSection(lectureSection)
                        ? economicsApiHostBlock(request)
                        : studyApiHostBlock(request)
  if (block) return block
  if (rateLimited(request)) {
    return Response.json({ error: 'rate limited' }, { status: 429 })
  }
  const dir = scopeDir(scope)
  if (!dir) {
    return Response.json({ error: 'unknown media scope' }, { status: 404 })
  }
  const token = await issueMediaToken(dir)
  if (!token) {
    return Response.json({ error: 'media signing unavailable' }, { status: 503 })
  }
  return Response.json(token, {
    headers: { 'cache-control': 'private, no-store' },
  })
}
