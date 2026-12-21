import { getCloudflareContext } from '@opennextjs/cloudflare'
import { resolveStudyUser } from '@/lib/system-design/identity'

export const dynamic = 'force-dynamic'

/**
 * Synced study progress for the private /system-design tab.
 * GET returns the signed-in user's progress; POST applies one action.
 * Auth/identity: resolveStudyUser (src/lib/system-design/identity.ts) —
 * every query is scoped to that user_id; the client never sends one.
 * Without a database binding: 503 + explicit error (repo convention).
 */

function getDb(): D1Database | null {
  try {
    const { env } = getCloudflareContext()
    return env.DB ?? null
  } catch {
    return null
  }
}

function unavailable(): Response {
  return Response.json(
    { error: 'system design study unavailable: no database binding' },
    { status: 503 },
  )
}

async function touchActivity(db: D1Database, userId: string): Promise<void> {
  const day = new Date().toISOString().slice(0, 10)
  await db
    .prepare(
      `INSERT INTO sd_activity (user_id, day, count) VALUES (?1, ?2, 1)
       ON CONFLICT(user_id, day) DO UPDATE SET count = count + 1`,
    )
    .bind(userId, day)
    .run()
}

export async function GET(request: Request): Promise<Response> {
  const db = getDb()
  try {
    const user = await resolveStudyUser(db, request.headers)
    if (!user.ok) {
      return Response.json({ error: user.error }, { status: user.status })
    }
    if (!db) return unavailable()
    const uid = user.userId
    // Explicit column lists (no user_id) keep the response shape identical
    // to the single-user era.
    const [topics, cards, quiz, practice, settings, activity] =
      await Promise.all([
        db
          .prepare(
            `SELECT topic_id, status, confidence, bookmark, note, updated_at
             FROM sd_topic_progress WHERE user_id = ?1`,
          )
          .bind(uid)
          .all(),
        db
          .prepare(
            `SELECT card_id, ease, interval_days, repetitions, due_at, updated_at
             FROM sd_card_state WHERE user_id = ?1`,
          )
          .bind(uid)
          .all(),
        db
          .prepare(
            `SELECT id, scope, score, total, created_at
             FROM sd_quiz_attempts WHERE user_id = ?1
             ORDER BY id DESC LIMIT 100`,
          )
          .bind(uid)
          .all(),
        db
          .prepare(
            `SELECT id, question_id, notes, rating, duration_sec, created_at
             FROM sd_practice_sessions WHERE user_id = ?1
             ORDER BY id DESC LIMIT 100`,
          )
          .bind(uid)
          .all(),
        db
          .prepare('SELECT key, value FROM sd_settings WHERE user_id = ?1')
          .bind(uid)
          .all(),
        db
          .prepare(
            `SELECT day, count FROM sd_activity WHERE user_id = ?1
             ORDER BY day DESC LIMIT 60`,
          )
          .bind(uid)
          .all(),
      ])
    return Response.json({
      source: 'd1',
      topics: topics.results,
      cards: cards.results,
      quizAttempts: quiz.results,
      practiceSessions: practice.results,
      settings: Object.fromEntries(
        (settings.results as Array<{ key: string; value: string }>).map(
          (row) => [row.key, row.value],
        ),
      ),
      activity: activity.results,
    })
  } catch {
    return Response.json(
      {
        error:
          'system design study unavailable: database error (migrations 0005/0006 applied?)',
      },
      { status: 503 },
    )
  }
}

interface ActionBody {
  type?: string
  [key: string]: unknown
}

function str(value: unknown, max = 20000): string {
  return typeof value === 'string' ? value.slice(0, max) : ''
}

function num(value: unknown, fallback = 0): number {
  const n = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(n) ? n : fallback
}

export async function POST(request: Request): Promise<Response> {
  const db = getDb()
  const now = new Date().toISOString()
  try {
    const user = await resolveStudyUser(db, request.headers)
    if (!user.ok) {
      return Response.json({ error: user.error }, { status: user.status })
    }
    if (!db) return unavailable()
    const uid = user.userId
    let body: ActionBody
    try {
      body = (await request.json()) as ActionBody
    } catch {
      return Response.json({ error: 'invalid JSON body' }, { status: 400 })
    }
    switch (body.type) {
      case 'setTopic': {
        const topicId = str(body.topicId, 200)
        if (!topicId) break
        await db
          .prepare(
            `INSERT INTO sd_topic_progress
               (user_id, topic_id, status, confidence, bookmark, note, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
             ON CONFLICT(user_id, topic_id) DO UPDATE SET
               status = excluded.status,
               confidence = excluded.confidence,
               bookmark = excluded.bookmark,
               note = excluded.note,
               updated_at = excluded.updated_at`,
          )
          .bind(
            uid,
            topicId,
            str(body.status, 50) || 'not-started',
            Math.max(0, Math.min(5, Math.round(num(body.confidence)))),
            body.bookmark ? 1 : 0,
            str(body.note),
            now,
          )
          .run()
        break
      }
      case 'gradeCard': {
        const cardId = str(body.cardId, 200)
        if (!cardId) break
        await db
          .prepare(
            `INSERT INTO sd_card_state
               (user_id, card_id, ease, interval_days, repetitions, due_at, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
             ON CONFLICT(user_id, card_id) DO UPDATE SET
               ease = excluded.ease,
               interval_days = excluded.interval_days,
               repetitions = excluded.repetitions,
               due_at = excluded.due_at,
               updated_at = excluded.updated_at`,
          )
          .bind(
            uid,
            cardId,
            Math.max(1.3, Math.min(3.5, num(body.ease, 2.5))),
            Math.max(0, num(body.intervalDays)),
            Math.max(0, Math.round(num(body.repetitions))),
            str(body.dueAt, 50) || now,
            now,
          )
          .run()
        break
      }
      case 'recordQuiz': {
        await db
          .prepare(
            `INSERT INTO sd_quiz_attempts
               (user_id, scope, score, total, created_at)
             VALUES (?1, ?2, ?3, ?4, ?5)`,
          )
          .bind(
            uid,
            str(body.scope, 200) || 'all',
            Math.max(0, Math.round(num(body.score))),
            Math.max(0, Math.round(num(body.total))),
            now,
          )
          .run()
        break
      }
      case 'savePractice': {
        const questionId = str(body.questionId, 200)
        if (!questionId) break
        await db
          .prepare(
            `INSERT INTO sd_practice_sessions
               (user_id, question_id, notes, rating, duration_sec, created_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
          )
          .bind(
            uid,
            questionId,
            str(body.notes),
            Math.max(0, Math.min(5, Math.round(num(body.rating)))),
            Math.max(0, Math.round(num(body.durationSec))),
            now,
          )
          .run()
        break
      }
      case 'setSetting': {
        const key = str(body.key, 100)
        if (!key) break
        await db
          .prepare(
            `INSERT INTO sd_settings (user_id, key, value) VALUES (?1, ?2, ?3)
             ON CONFLICT(user_id, key) DO UPDATE SET value = excluded.value`,
          )
          .bind(uid, key, str(body.value, 1000))
          .run()
        break
      }
      case 'resetProgress': {
        await db.batch([
          db
            .prepare('DELETE FROM sd_topic_progress WHERE user_id = ?1')
            .bind(uid),
          db.prepare('DELETE FROM sd_card_state WHERE user_id = ?1').bind(uid),
          db
            .prepare('DELETE FROM sd_quiz_attempts WHERE user_id = ?1')
            .bind(uid),
          db
            .prepare('DELETE FROM sd_practice_sessions WHERE user_id = ?1')
            .bind(uid),
          db.prepare('DELETE FROM sd_activity WHERE user_id = ?1').bind(uid),
        ])
        break
      }
      default:
        return Response.json({ error: 'unknown action type' }, { status: 400 })
    }
    await touchActivity(db, uid)
    return Response.json({ ok: true, source: 'd1' })
  } catch {
    return Response.json(
      {
        error:
          'system design study unavailable: database error (migrations 0005/0006 applied?)',
      },
      { status: 503 },
    )
  }
}
