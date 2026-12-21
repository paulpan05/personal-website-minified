import { getCloudflareContext } from '@opennextjs/cloudflare'

/**
 * Cloudflare Access gate for /study/* and /api/study/* (legacy /system-design aliases included).
 *
 * Production: fail closed. Both CF_ACCESS_TEAM_DOMAIN
 * (e.g. https://<team>.cloudflareaccess.com) and CF_ACCESS_AUD (the Access
 * application's Audience tag) must be configured as Worker variables, and
 * the request must carry a valid Cf-Access-Jwt-Assertion signed by that
 * team domain for that audience. See docs/system-design-study.md.
 *
 * Local development: set CF_ACCESS_DEV_BYPASS=1 in .dev.vars / shell env
 * AND run a non-production build (`next dev`). The bypass is ignored when
 * NODE_ENV=production, so it cannot open the deployed site.
 */

export type AccessResult =
  | { ok: true; email: string | null; devBypass: boolean }
  | { ok: false; status: 401 | 503; error: string }

interface AccessEnv {
  CF_ACCESS_TEAM_DOMAIN?: string
  CF_ACCESS_AUD?: string
  CF_ACCESS_DEV_BYPASS?: string
}

function readEnv(): AccessEnv {
  const fromProcess: AccessEnv = {
    CF_ACCESS_TEAM_DOMAIN: process.env.CF_ACCESS_TEAM_DOMAIN,
    CF_ACCESS_AUD: process.env.CF_ACCESS_AUD,
    CF_ACCESS_DEV_BYPASS: process.env.CF_ACCESS_DEV_BYPASS,
  }
  try {
    const { env } = getCloudflareContext()
    const cf = env as unknown as AccessEnv
    return {
      CF_ACCESS_TEAM_DOMAIN:
        cf.CF_ACCESS_TEAM_DOMAIN ?? fromProcess.CF_ACCESS_TEAM_DOMAIN,
      CF_ACCESS_AUD: cf.CF_ACCESS_AUD ?? fromProcess.CF_ACCESS_AUD,
      CF_ACCESS_DEV_BYPASS:
        cf.CF_ACCESS_DEV_BYPASS ?? fromProcess.CF_ACCESS_DEV_BYPASS,
    }
  } catch {
    return fromProcess
  }
}

function base64UrlToBytes(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/')
  const pad = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4))
  const binary = atob(padded + pad)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function decodeJsonSegment(segment: string): Record<string, unknown> {
  const text = new TextDecoder().decode(base64UrlToBytes(segment))
  return JSON.parse(text) as Record<string, unknown>
}

interface Jwk {
  kid?: string
  kty?: string
  n?: string
  e?: string
  alg?: string
  use?: string
}

// Cache the team JWKS briefly; Access rotates signing keys roughly every
// six weeks and publishes current + previous keys.
let jwksCache: { teamDomain: string; fetchedAt: number; keys: Jwk[] } | null =
  null

async function fetchKeys(teamDomain: string): Promise<Jwk[]> {
  const now = Date.now()
  if (
    jwksCache &&
    jwksCache.teamDomain === teamDomain &&
    now - jwksCache.fetchedAt < 10 * 60 * 1000
  ) {
    return jwksCache.keys
  }
  const res = await fetch(`${teamDomain}/cdn-cgi/access/certs`)
  if (!res.ok) throw new Error(`certs fetch failed: ${res.status}`)
  const body = (await res.json()) as { keys?: Jwk[] }
  const keys = Array.isArray(body.keys) ? body.keys : []
  if (keys.length === 0) throw new Error('no signing keys published')
  jwksCache = { teamDomain, fetchedAt: now, keys }
  return keys
}

async function verifySignature(
  token: string,
  teamDomain: string,
): Promise<Record<string, unknown>> {
  const parts = token.split('.')
  if (parts.length !== 3) throw new Error('malformed token')
  const header = decodeJsonSegment(parts[0])
  if (header.alg !== 'RS256') throw new Error('unexpected alg')
  const keys = await fetchKeys(teamDomain)
  const candidates = header.kid
    ? keys.filter((k) => k.kid === header.kid)
    : keys
  if (candidates.length === 0) throw new Error('unknown signing key')
  const signed = new TextEncoder().encode(`${parts[0]}.${parts[1]}`)
  const signature = base64UrlToBytes(parts[2])
  for (const jwk of candidates) {
    try {
      const key = await crypto.subtle.importKey(
        'jwk',
        jwk as JsonWebKey,
        { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
        false,
        ['verify'],
      )
      const valid = await crypto.subtle.verify(
        'RSASSA-PKCS1-v1_5',
        key,
        signature as BufferSource,
        signed as BufferSource,
      )
      if (valid) return decodeJsonSegment(parts[1])
    } catch {
      // Try the next published key (rotation overlap).
    }
  }
  throw new Error('signature verification failed')
}

export async function requireAccess(
  requestHeaders: Headers,
): Promise<AccessResult> {
  const env = readEnv()
  if (
    process.env.NODE_ENV !== 'production' &&
    env.CF_ACCESS_DEV_BYPASS === '1'
  ) {
    return { ok: true, email: null, devBypass: true }
  }
  const teamDomain = env.CF_ACCESS_TEAM_DOMAIN?.replace(/\/$/, '')
  const aud = env.CF_ACCESS_AUD
  if (!teamDomain || !aud) {
    return {
      ok: false,
      status: 503,
      error:
        'study unavailable: Cloudflare Access is not configured (CF_ACCESS_TEAM_DOMAIN / CF_ACCESS_AUD)',
    }
  }
  const token = requestHeaders.get('cf-access-jwt-assertion')
  if (!token) {
    return { ok: false, status: 401, error: 'unauthorized: sign in required' }
  }
  try {
    const payload = await verifySignature(token, teamDomain)
    const nowSec = Math.floor(Date.now() / 1000)
    if (payload.iss !== teamDomain) throw new Error('issuer mismatch')
    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud]
    if (!audiences.includes(aud)) throw new Error('audience mismatch')
    if (typeof payload.exp === 'number' && payload.exp < nowSec) {
      throw new Error('token expired')
    }
    if (typeof payload.nbf === 'number' && payload.nbf > nowSec + 60) {
      throw new Error('token not yet valid')
    }
    return {
      ok: true,
      email: typeof payload.email === 'string' ? payload.email : null,
      devBypass: false,
    }
  } catch {
    return { ok: false, status: 401, error: 'unauthorized: invalid Access token' }
  }
}
