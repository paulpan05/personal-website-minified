import { getCloudflareContext } from '@opennextjs/cloudflare'
import { getDb } from '@/lib/db'

/**
 * Travel identity — the single seam between authentication and the
 * portal (owner directive Dec 25, 2026: "design it so that I can
 * easily swap auth later").
 *
 * Routes and the data model only ever see `Identity`. Providers are
 * adapters behind `getIdentity(request)`:
 *   - `access` (first): Cloudflare Access edge gate + Worker-side
 *     validation of the `Cf-Access-Jwt-Assertion` JWT (signature via
 *     the team JWKS, issuer, audience, expiry). Fail-closed when
 *     `CF_ACCESS_TEAM_DOMAIN` / `TRAVEL_ACCESS_AUDS` are unset.
 *   - `dev`: localhost-only synthetic owner for local development
 *     and UI audit. Refuses every non-localhost host, so it can
 *     never authenticate a production request even if the env var
 *     is set there by mistake.
 *   - A future Better Auth/Google adapter implements the same
 *     interface against its session; no route/schema changes.
 *
 * One adapter is active at a time (`TRAVEL_AUTH_PROVIDER`); there
 * is deliberately no OR-ing of providers, which would widen the
 * attack surface to whichever is weaker.
 *
 * Data is keyed by the stable internal `travel_users.id`, never by
 * provider subject or email. `travel_identity_links` maps a
 * provider subject to that id; first login claims the pre-seeded
 * owner row by verified email, then pins the subject.
 *
 * Authorization lives in the app layer regardless of any edge
 * gate: every travel route requires an identity, reads/writes
 * require role `owner` (service-token callers get scoped role
 * `service`), and every query is scoped to `identity.userId`.
 */

export type TravelRole = 'owner' | 'viewer' | 'service'

export interface Identity {
  userId: string
  email: string
  role: TravelRole
  provider: string
}

export interface TravelAuthEnv {
  TRAVEL_AUTH_PROVIDER?: string
  CF_ACCESS_TEAM_DOMAIN?: string
  TRAVEL_ACCESS_AUDS?: string
}

export function getTravelAuthEnv(): TravelAuthEnv {
  const clean = (v: string | undefined) => v?.trim() || undefined
  const fromProcess: TravelAuthEnv = {
    TRAVEL_AUTH_PROVIDER: clean(process.env.TRAVEL_AUTH_PROVIDER),
    CF_ACCESS_TEAM_DOMAIN: clean(process.env.CF_ACCESS_TEAM_DOMAIN),
    TRAVEL_ACCESS_AUDS: clean(process.env.TRAVEL_ACCESS_AUDS),
  }
  try {
    const { env } = getCloudflareContext()
    const cf = env as unknown as TravelAuthEnv
    // process.env wins so local dev can select the dev adapter
    // over the wrangler-pinned provider; in production process.env
    // carries none of these and the Worker vars apply. The dev
    // adapter additionally refuses non-localhost hosts.
    return {
      TRAVEL_AUTH_PROVIDER:
        fromProcess.TRAVEL_AUTH_PROVIDER ?? clean(cf.TRAVEL_AUTH_PROVIDER),
      CF_ACCESS_TEAM_DOMAIN:
        fromProcess.CF_ACCESS_TEAM_DOMAIN ?? clean(cf.CF_ACCESS_TEAM_DOMAIN),
      TRAVEL_ACCESS_AUDS:
        fromProcess.TRAVEL_ACCESS_AUDS ?? clean(cf.TRAVEL_ACCESS_AUDS),
    }
  } catch {
    return fromProcess
  }
}

/** Login/logout URLs come from the adapter, never hardcoded in UI. */
export function travelLoginUrl(env: TravelAuthEnv = getTravelAuthEnv()): string {
  if ((env.TRAVEL_AUTH_PROVIDER ?? 'access') === 'access') {
    // Access intercepts unauthenticated requests at the edge; the
    // portal root is the login entry point.
    return '/'
  }
  return '/'
}

export function travelLogoutUrl(
  env: TravelAuthEnv = getTravelAuthEnv(),
): string | null {
  if ((env.TRAVEL_AUTH_PROVIDER ?? 'access') === 'access') {
    const team = normalizeTeamDomain(env.CF_ACCESS_TEAM_DOMAIN)
    return team ? `${team}/cdn-cgi/access/logout` : null
  }
  return null
}

export function normalizeTeamDomain(raw: string | undefined): string | null {
  if (!raw) return null
  const trimmed = raw.trim().replace(/\/+$/, '')
  if (!trimmed) return null
  return trimmed.startsWith('https://') ? trimmed : `https://${trimmed}`
}

/* ------------------------------------------------------------------ */
/* Cloudflare Access JWT validation (RS256 via WebCrypto, no deps)    */
/* ------------------------------------------------------------------ */

export interface AccessClaims {
  sub?: string
  email?: string
  aud?: string | string[]
  iss?: string
  exp?: number
  nbf?: number
  type?: string
  /** Service-token client id (common_name) when present. */
  common_name?: string
}

interface Jwk {
  kid?: string
  kty?: string
  n?: string
  e?: string
  alg?: string
  use?: string
}

export type JwksFetcher = (teamDomain: string) => Promise<Jwk[]>

const jwksCache = new Map<string, { keys: Jwk[]; fetchedAt: number }>()
const JWKS_TTL_MS = 60 * 60 * 1000

export const fetchAccessJwks: JwksFetcher = async (teamDomain) => {
  const cached = jwksCache.get(teamDomain)
  if (cached && Date.now() - cached.fetchedAt < JWKS_TTL_MS) {
    return cached.keys
  }
  const res = await fetch(`${teamDomain}/cdn-cgi/access/certs`)
  if (!res.ok) throw new Error(`access certs ${res.status}`)
  const body = (await res.json()) as { keys?: Jwk[] }
  const keys = body.keys ?? []
  jwksCache.set(teamDomain, { keys, fetchedAt: Date.now() })
  return keys
}

function base64UrlDecode(segment: string): Uint8Array {
  const padded = segment.replace(/-/g, '+').replace(/_/g, '/')
  const pad = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4))
  const binary = atob(padded + pad)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function decodeJsonSegment<T>(segment: string): T {
  return JSON.parse(new TextDecoder().decode(base64UrlDecode(segment))) as T
}

/**
 * Verify an Access application JWT. Returns claims or null for
 * every failure (malformed, bad signature, wrong issuer/audience,
 * expired) — callers fail closed on null, never distinguish.
 */
export async function verifyAccessJwt(
  token: string,
  opts: {
    teamDomain: string
    audiences: string[]
    fetchJwks?: JwksFetcher
    nowSeconds?: number
  },
): Promise<AccessClaims | null> {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const header = decodeJsonSegment<{ alg?: string; kid?: string }>(parts[0])
    if (header.alg !== 'RS256' || !header.kid) return null
    const claims = decodeJsonSegment<AccessClaims>(parts[1])
    const now = opts.nowSeconds ?? Math.floor(Date.now() / 1000)
    if (typeof claims.exp !== 'number' || claims.exp <= now) return null
    if (typeof claims.nbf === 'number' && claims.nbf > now + 60) return null
    if (claims.iss !== opts.teamDomain) return null
    const auds = Array.isArray(claims.aud)
      ? claims.aud
      : claims.aud
        ? [claims.aud]
        : []
    if (!auds.some((aud) => opts.audiences.includes(aud))) return null

    const keys = await (opts.fetchJwks ?? fetchAccessJwks)(opts.teamDomain)
    const jwk = keys.find((k) => k.kid === header.kid && k.kty === 'RSA')
    if (!jwk || !jwk.n || !jwk.e) return null
    const key = await crypto.subtle.importKey(
      'jwk',
      { kty: 'RSA', n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify'],
    )
    const signed = new TextEncoder().encode(`${parts[0]}.${parts[1]}`)
    const signature = base64UrlDecode(parts[2])
    const ok = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5',
      key,
      signature.buffer as ArrayBuffer,
      signed.buffer as ArrayBuffer,
    )
    return ok ? claims : null
  } catch {
    return null
  }
}

/* ------------------------------------------------------------------ */
/* Identity resolution: provider claim -> internal user               */
/* ------------------------------------------------------------------ */

export const OWNER_EMAIL = 'personal@panpaul.com'
export const OWNER_USER_ID = 'owner'

interface LinkRow {
  user_id: string
  email: string
  role: string
}

/**
 * Map a verified provider claim to the internal identity.
 * - Known (provider, subject) link: that user.
 * - Unknown subject but verified email matching a travel_users
 *   row: claim it — insert the link, pinning the subject.
 * - Anything else: null (no auto-provisioning; owner-only).
 * Service tokens (common_name, no email) map to the owner row with
 * role `service` only when a link row for that subject exists.
 */
export async function resolveIdentityFromClaim(
  db: D1Database,
  provider: string,
  claim: { subject: string; email?: string; isServiceToken?: boolean },
): Promise<Identity | null> {
  const linked = await db
    .prepare(
      `SELECT l.user_id AS user_id, u.email AS email, u.role AS role
       FROM travel_identity_links l
       JOIN travel_users u ON u.id = l.user_id
       WHERE l.provider = ?1 AND l.subject = ?2`,
    )
    .bind(provider, claim.subject)
    .first<LinkRow>()
  if (linked) {
    return {
      userId: linked.user_id,
      email: linked.email,
      role: claim.isServiceToken
        ? 'service'
        : (linked.role as TravelRole),
      provider,
    }
  }
  if (claim.isServiceToken || !claim.email) return null
  const email = claim.email.trim().toLowerCase()
  const user = await db
    .prepare('SELECT id, email, role FROM travel_users WHERE email = ?1')
    .bind(email)
    .first<{ id: string; email: string; role: string }>()
  if (!user) return null
  await db
    .prepare(
      `INSERT OR IGNORE INTO travel_identity_links
         (provider, subject, user_id, email_at_link, created_at)
       VALUES (?1, ?2, ?3, ?4, ?5)`,
    )
    .bind(provider, claim.subject, user.id, email, new Date().toISOString())
    .run()
  return {
    userId: user.id,
    email: user.email,
    role: user.role as TravelRole,
    provider,
  }
}

function isLocalhost(host: string): boolean {
  const h = host.toLowerCase().split(':')[0]
  return h === 'localhost' || h === '127.0.0.1'
}

export interface GetIdentityOptions {
  env?: TravelAuthEnv
  db?: D1Database | null
  fetchJwks?: JwksFetcher
}

/**
 * The one identity entry point. Accepts a Request or Headers so
 * both route handlers and server components (next/headers) use it.
 */
export async function getIdentity(
  request: Request | Headers,
  opts: GetIdentityOptions = {},
): Promise<Identity | null> {
  const headers = request instanceof Headers ? request : request.headers
  const host = headers.get('host') ?? ''
  const env = opts.env ?? getTravelAuthEnv()
  const provider = env.TRAVEL_AUTH_PROVIDER ?? 'access'

  if (provider === 'dev') {
    if (!isLocalhost(host)) return null
    return {
      userId: OWNER_USER_ID,
      email: OWNER_EMAIL,
      role: 'owner',
      provider: 'dev',
    }
  }
  if (provider !== 'access') return null

  const teamDomain = normalizeTeamDomain(env.CF_ACCESS_TEAM_DOMAIN)
  const audiences = (env.TRAVEL_ACCESS_AUDS ?? '')
    .split(',')
    .map((a) => a.trim())
    .filter(Boolean)
  // Fail closed until the Access app exists and its AUD tag(s) +
  // team domain are configured as Worker vars.
  if (!teamDomain || audiences.length === 0) return null
  const token = headers.get('cf-access-jwt-assertion')
  if (!token) return null
  const claims = await verifyAccessJwt(token, {
    teamDomain,
    audiences,
    fetchJwks: opts.fetchJwks,
  })
  if (!claims) return null
  const isServiceToken = Boolean(claims.common_name) && !claims.email
  const subject = claims.sub ?? claims.common_name
  if (!subject) return null
  const db = opts.db !== undefined ? opts.db : getDb()
  if (!db) return null
  try {
    return await resolveIdentityFromClaim(db, 'cloudflare-access', {
      subject,
      email: claims.email,
      isServiceToken,
    })
  } catch {
    return null
  }
}

/** API guard: identity with one of `roles`, or a ready Response. */
export async function requireTravelIdentity(
  request: Request,
  roles: TravelRole[] = ['owner'],
): Promise<{ identity: Identity } | { response: Response }> {
  const identity = await getIdentity(request)
  if (!identity) {
    return {
      response: Response.json(
        { error: 'unauthorized: sign-in required' },
        { status: 403, headers: { 'cache-control': 'no-store' } },
      ),
    }
  }
  if (!roles.includes(identity.role)) {
    return {
      response: Response.json(
        { error: 'forbidden: insufficient role' },
        { status: 403, headers: { 'cache-control': 'no-store' } },
      ),
    }
  }
  return { identity }
}
