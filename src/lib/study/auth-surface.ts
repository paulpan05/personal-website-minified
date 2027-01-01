import { headers } from 'next/headers'
import { surfaceForHost } from './hosts'

export type AuthSurface = 'study' | 'cooking' | 'etch' | 'apologetics' | 'math' | 'biology' | 'literature' | 'art' | 'history'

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
  if (next && (next === '/history' || next.startsWith('/history/'))) {
    return 'history'
  }
  if (next && (next === '/math' || next.startsWith('/math/'))) {
    return 'math'
  }
  if (next && (next === '/biology' || next.startsWith('/biology/'))) {
    return 'biology'
  }
  if (next && (next === '/literature' || next.startsWith('/literature/'))) {
    return 'literature'
  }
  if (next && (next === '/art' || next.startsWith('/art/'))) {
    return 'art'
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
        'history',
        'math',
        'foundations',
        'algebra-functions',
        'calculus-1',
        'calculus-2',
        'linear-algebra',
        'discrete',
        'probability',
        'biology',
        'literature',
        'art',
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
        : surface === 'history'
          ? 'History'
        : surface === 'math'
          ? 'Math'
        : surface === 'biology'
          ? 'Biology'
        : surface === 'literature'
          ? 'Literature'
        : surface === 'art'
          ? 'Art'
          : 'Study Hub'
}

export { safeNextPath } from './next-path'
