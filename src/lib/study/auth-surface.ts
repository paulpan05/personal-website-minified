import { headers } from 'next/headers'
import { surfaceForHost } from './hosts'

export type AuthSurface = 'study' | 'cooking'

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
  return 'study'
}

export function authAppName(surface: AuthSurface): string {
  return surface === 'cooking' ? 'Cooking' : 'Study Hub'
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
