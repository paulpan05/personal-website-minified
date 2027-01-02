import { headers } from 'next/headers'
import { surfaceForHost } from './hosts'

export type AuthSurface =
  | 'study'
  | 'cooking'
  | 'etch'
  | 'apologetics'
  | 'geography'
  | 'history'
  | 'math'
  | 'biology'
  | 'literature'
  | 'art'
  | 'faithtech'
  | 'earth-astronomy'
  | 'physics'
  | 'economics'
  | 'life'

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
  if (next && (next === '/geography' || next.startsWith('/geography/'))) {
    return 'geography'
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
  if (next && (next === '/faithtech' || next.startsWith('/faithtech/'))) {
    return 'faithtech'
  }
  if (
    next &&
    (next === '/earth-astronomy' || next.startsWith('/earth-astronomy/'))
  ) {
    return 'earth-astronomy'
  }
  if (next && (next === '/physics' || next.startsWith('/physics/'))) {
    return 'physics'
  }
  if (next && (next === '/economics' ||next.startsWith('/economics/'))) {
    return 'economics'
  }
  if (next && (next === '/life' || next.startsWith('/life/'))) {
    return 'life'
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
        'geography',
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
        'faithtech',
        'earth-astronomy',
        'physics',
        'economics',
        'life',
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
        : surface === 'geography'
          ? 'Geography'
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
          : surface === 'faithtech'
            ? 'Faith Tech'
            : surface === 'earth-astronomy'
              ? 'Earth & Astronomy'
            : surface === 'physics'
              ? 'Physics'
            : surface === 'economics'
              ? 'Economics & Finance'
            : surface === 'life'
              ? 'Practical Life'
              : 'Study Hub'
}

export { safeNextPath } from './next-path'
