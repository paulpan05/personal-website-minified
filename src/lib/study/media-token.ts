/**
 * Signed expiring media URLs.
 *
 * Lecture/library files are public to consume signed-out, but direct
 * media URLs should not be permanent hotlinks. The player fetches a
 * short-lived token scoped to one unit directory
 * (`lectures/<section>/<unit>` or `library/<family>/<language>`,
 * covering both tiers' mp4/vtt/transcript) from /api/media-token and
 * appends `?exp=<unix>&sig=<hmac>` to file URLs. Media routes verify
 * before serving; missing/expired/tampered tokens fail closed (403).
 *
 * Signing key is derived from BETTER_AUTH_SECRET via HMAC with a
 * distinct label, so no extra dashboard secret is needed and the raw
 * auth secret is never used directly as a media key.
 */

export const MEDIA_TOKEN_TTL_SEC = 6 * 60 * 60

const KEY_LABEL = 'study-media-url-v1'

function base64Url(bytes: ArrayBuffer): string {
  const bin = String.fromCharCode(...new Uint8Array(bytes))
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

async function derivedKey(secret: string): Promise<CryptoKey> {
  const enc = new TextEncoder()
  const master = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const derived = await crypto.subtle.sign('HMAC', master, enc.encode(KEY_LABEL))
  return crypto.subtle.importKey(
    'raw',
    derived,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  )
}

async function mediaSecret(): Promise<string | null> {
  let secret = process.env.BETTER_AUTH_SECRET
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    const { env } = getCloudflareContext()
    secret =
      (env as unknown as { BETTER_AUTH_SECRET?: string })
        .BETTER_AUTH_SECRET ?? secret
  } catch {
    // Not in a Worker context (tests/local): process env only.
  }
  if (secret) return secret
  // Local dev only, mirroring auth.ts; production fails closed.
  return process.env.NODE_ENV === 'development'
    ? 'dev-only-insecure-secret-change-me'
    : null
}

async function signScope(
  secret: string,
  scope: string,
  exp: number,
): Promise<string> {
  const key = await derivedKey(secret)
  const sig = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(`${scope}\n${exp}`),
  )
  return base64Url(sig)
}

/** Issue a token for a unit scope, or null if no secret configured. */
export async function issueMediaToken(
  scope: string,
  nowSec = Math.floor(Date.now() / 1000),
): Promise<{ exp: number; sig: string } | null> {
  const secret = await mediaSecret()
  if (!secret) return null
  const exp = nowSec + MEDIA_TOKEN_TTL_SEC
  return { exp, sig: await signScope(secret, scope, exp) }
}

/** Constant-time string compare (lengths of HMACs are not secret). */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** Verify `?exp&sig` for a scope. Fails closed on anything odd. */
export async function verifyMediaToken(
  scope: string,
  expParam: string | null,
  sigParam: string | null,
  nowSec = Math.floor(Date.now() / 1000),
): Promise<boolean> {
  if (!expParam || !sigParam) return false
  if (!/^\d{1,12}$/.test(expParam)) return false
  const exp = Number(expParam)
  if (exp <= nowSec || exp > nowSec + MEDIA_TOKEN_TTL_SEC + 60) return false
  const secret = await mediaSecret()
  if (!secret) return false
  const expected = await signScope(secret, scope, exp)
  return timingSafeEqual(expected, sigParam)
}
