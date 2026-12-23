import { requireAccess } from '@/lib/study/access'
import { createAuth } from '@/lib/study/auth'

/**
 * Identity resolver — the single seam between authentication and the
 * data layer. Auth gates only persistence: content/media routes do
 * not call this; state/drafts/history/judge-storage do.
 *
 * Order: Better Auth session first (verified email required), then
 * Cloudflare Access JWT as a transition fallback while Access is
 * still enabled on the study hosts, else fail closed. Removal path
 * once public auth is verified in production: delete the Access
 * fallback branch here, remove the Access application destinations
 * in the dashboard, then delete src/lib/study/access.ts and the
 * CF_ACCESS_* vars. Dev bypass (next dev + CF_ACCESS_DEV_BYPASS=1)
 * rides the Access path and is never reachable in production.
 *
 * Users are provisioned on first sight by normalized email:
 * study_users.id is a stable opaque UUID (the original owner's row
 * uses id 'owner'), so signing up with the same verified email
 * claims that row and its progress. A different email always gets a
 * fresh dataset; there is no other auto-claim.
 */

export type StudyUserResult =
  | { ok: true; userId: string; email: string }
  | { ok: false; status: 401 | 503; error: string }

const DEV_USER_EMAIL = 'dev@localhost'

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

async function provision(
  db: D1Database,
  email: string,
): Promise<StudyUserResult> {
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

export async function resolveStudyUser(
  db: D1Database | null,
  requestHeaders: Headers,
): Promise<StudyUserResult> {
  if (!db) {
    return {
      ok: false,
      status: 503,
      error: 'study unavailable: no database binding',
    }
  }
  // 1. Better Auth session.
  try {
    const auth = createAuth(requestHeaders)
    if (auth) {
      const session = await auth.api.getSession({ headers: requestHeaders })
      if (session?.user?.email) {
        if (!session.user.emailVerified) {
          return {
            ok: false,
            status: 401,
            error: 'unauthorized: verify your email to save progress',
          }
        }
        return provision(db, normalizeEmail(session.user.email))
      }
    }
  } catch {
    // Auth tables may not be migrated yet during rollout; fall
    // through to the Access fallback rather than hard-failing
    // existing signed-in users.
  }
  // 2. Cloudflare Access transition fallback.
  const access = await requireAccess(requestHeaders)
  if (!access.ok) {
    return {
      ok: false,
      status: 401,
      error: 'unauthorized: sign in to save progress',
    }
  }
  const email = access.devBypass
    ? DEV_USER_EMAIL
    : access.email
      ? normalizeEmail(access.email)
      : ''
  if (!email) {
    return {
      ok: false,
      status: 401,
      error: 'unauthorized: sign-in carries no email identity',
    }
  }
  return provision(db, email)
}

/** Optional identity for public routes that save only when signed in. */
export async function resolveOptionalStudyUser(
  db: D1Database | null,
  requestHeaders: Headers,
): Promise<{ userId: string; email: string } | null> {
  if (!db) return null
  try {
    const result = await resolveStudyUser(db, requestHeaders)
    return result.ok ? { userId: result.userId, email: result.email } : null
  } catch {
    return null
  }
}
