import { createAuth } from '@/lib/study/auth'

/**
 * Identity resolver — the single seam between authentication and the
 * data layer. Auth gates only persistence: content/media routes do
 * not call this; state/drafts/history/judge-storage do.
 *
 * Better Auth session only (verified email required), else fail
 * closed. Signed-out users consume content; only persistence
 * requires a session.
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
  // What the session is for, in error copy ("save progress" for
  // study persistence, "edit recipes" for cooking writes). The
  // unavailable label names the calling app in 503s.
  opts: { action?: string; unavailableLabel?: string } = {},
): Promise<StudyUserResult> {
  const action = opts.action ?? 'save progress'
  if (!db) {
    return {
      ok: false,
      status: 503,
      error: `${opts.unavailableLabel ?? 'study'} unavailable: no database binding`,
    }
  }
  try {
    const auth = createAuth(requestHeaders)
    if (auth) {
      const session = await auth.api.getSession({ headers: requestHeaders })
      if (session?.user?.email) {
        if (!session.user.emailVerified) {
          return {
            ok: false,
            status: 401,
            error: `unauthorized: verify your email to ${action}`,
          }
        }
        return provision(db, normalizeEmail(session.user.email))
      }
    }
  } catch {
    // Fail closed: an auth error never grants persistence.
  }
  return {
    ok: false,
    status: 401,
    error: `unauthorized: sign in to ${action}`,
  }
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
