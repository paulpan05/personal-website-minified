import { requireAccess } from '@/lib/study/access'

/**
 * Identity resolver for the /study hub (System Design + DSA sections) — the single seam
 * between authentication and the data layer.
 *
 * Today the auth layer is Cloudflare Access: the verified JWT email
 * (src/lib/study/access.ts) identifies the user, and the Access
 * policy allowlist decides who may sign in at all (invite-only). A future
 * public-signup auth system (OAuth/passkeys) replaces only this module:
 * it must return the same { userId, email } shape, mapping its external
 * identities onto study_users rows (see docs/study.md). No
 * data code reads headers, tokens, or client-supplied user ids.
 *
 * Users are provisioned on first sight: study_users.id is a stable opaque
 * UUID (the original owner's row uses id 'owner'), email is the unique
 * lookup key. There is deliberately no auto-claim of existing rows by
 * email mismatch: a new allowlisted user always gets a fresh dataset.
 */

export type StudyUserResult =
  | { ok: true; userId: string; email: string }
  | { ok: false; status: 401 | 503; error: string }

/** Fixed identity for the local-dev bypass (never reachable in prod). */
const DEV_USER_EMAIL = 'dev@localhost'

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export async function resolveStudyUser(
  db: D1Database | null,
  requestHeaders: Headers,
): Promise<StudyUserResult> {
  const access = await requireAccess(requestHeaders)
  if (!access.ok) return access
  if (!db) {
    return {
      ok: false,
      status: 503,
      error: 'study unavailable: no database binding',
    }
  }
  const email = access.devBypass
    ? DEV_USER_EMAIL
    : access.email
      ? normalizeEmail(access.email)
      : ''
  if (!email) {
    // A valid Access token without an email claim (e.g. a service token)
    // has no study identity. Fail closed rather than share a dataset.
    return {
      ok: false,
      status: 401,
      error: 'unauthorized: sign-in carries no email identity',
    }
  }
  const now = new Date().toISOString()
  await db
    .prepare(
      `INSERT INTO study_users (id, email, created_at) VALUES (?1, ?2, ?3)
       ON CONFLICT(email) DO NOTHING`,
    )
    .bind(crypto.randomUUID(), email, now)
    .run()
  const row = await db
    .prepare('SELECT id FROM study_users WHERE email = ?1')
    .bind(email)
    .first<{ id: string }>()
  if (!row) {
    return {
      ok: false,
      status: 503,
      error: 'study unavailable: user provisioning failed',
    }
  }
  return { ok: true, userId: row.id, email }
}
