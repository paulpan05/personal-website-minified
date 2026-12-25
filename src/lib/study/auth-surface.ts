import { headers } from 'next/headers'
import { surfaceForHost } from './hosts'

export type AuthSurface = 'study' | 'cooking' | 'etch' | 'apologetics'

/**
 * Which app an auth page is serving, for host-aware copy/titles.
 * Cooking/study hosts decide by host. On localhost/previews the
 * host cannot tell, so a `next` return path into /recipes/* counts
 * as cooking; everything else defaults to study (existing copy).
 */
export async function authSurface(next?: string | null): Promise<AuthSurface> {
  const host = (await headers()).get('host') ?? ''
  const surface = surfaceForHost(host)
  if (surface) return surface
  if (next && (next === '/recipes' || next.startsWith('/recipes/'))) {
    return 'cooking'
  }
  if (next && (next === '/apologetics' || next.startsWith('/apologetics/'))) {
    return 'apologetics'
  }
  const twoSegment = next?.match(/^\/([a-z0-9-]+)\/[a-z0-9-]+$/)
  if (
    next === '/quiz' ||
    next === '/etch' ||
    (twoSegment &&
      ![
        'system-design',
        'dsa',
        'leadership',
        'gpu',
        'ai-engineering',
        'mobile',
        'reliability',
        'distributed-deep',
        'library',
        'recipes',
        'apologetics',
      ].includes(
        twoSegment[1],
      ))
  ) {
    // Etch lesson/quiz return paths (/finance/compounding, /quiz)
    // on localhost/previews; known study/cooking prefixes excluded.
    return 'etch'
  }
  return 'study'
}

export function authAppName(surface: AuthSurface): string {
  return surface === 'cooking'
    ? 'Cooking'
    : surface === 'etch'
      ? 'Etch'
      : surface === 'apologetics'
        ? 'Apologetics'
        : 'Study Hub'
}

/** Safe same-site return path from a `next` query param, else null.
 * Rejects absolute/protocol-relative/backslash tricks. */
export function safeNextPath(next: string | null | undefined): string | null {
  if (!next) return null
  if (!next.startsWith('/') || next.startsWith('//') || next.includes('\\')) {
    return null
  }
  return next
}
