import { getCloudflareContext } from '@opennextjs/cloudflare'
import { requireAccess } from '@/lib/system-design/access'

export const dynamic = 'force-dynamic'

/**
 * Synced study progress for the private /system-design tab.
 * GET returns all progress tables; POST applies one action.
 * Auth: Cloudflare Access JWT (see src/lib/system-design/access.ts).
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

async function touchActivity(db: D1Database): Promise<void> {
  const day = new Date().toISOString().slice(0, 10)
  await db
    .prepare(
      `INSERT INTO sd_activity (day, count) VALUES (?1, 1)
       ON CONFLICT(day) DO UPDATE SET count = count + 1`,
    )
    .bind(day)
    .run()
}

export async function GET(request: Request): Promise<Response> {
  const access = await requireAccess(request.headers)
  if (!access.ok) {
    return Response.json({ error: access.error }, { status: access.status })
  }
  const db = getDb()
  if (!db) return unavailable()
  try {
    const [topics, cards, quiz, practice, settings, activity] =
      await Promise.all([
        db.prepare('SELECT * FROM sd_topic_progress').all(),
        db.prepare('SELECT * FROM sd_card_state').all(),
        db
          .prepare(
            'SELECT * FROM sd_quiz_attempts ORDER BY id DESC LIMIT 100',
          )
          .all(),
        db
          .prepare(
            'SELECT * FROM sd_practice_sessions ORDER BY id DESC LIMIT 100',
          )
          .all(),
        db.prepare('SELECT key, value FROM sd_settings').all(),
        db
          .prepare('SELECT * FROM sd_activity ORDER BY day DESC LIMIT 60')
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
          'system design study unavailable: database error (migration 0005 applied?)',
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
  const access = await requireAccess(request.headers)
  if (!access.ok) {
    return Response.json({ error: access.error }, { status: access.status })
  }
  const db = getDb()
  if (!db) return unavailable()
  let body: ActionBody
  try {
    body = (await request.json()) as ActionBody
  } catch {
    return Response.json({ error: 'invalid JSON body' }, { status: 400 })
  }
  const now = new Date().toISOString()
  try {
    switch (body.type) {
      case 'setTopic': {
        const topicId = str(body.topicId, 200)
        if (!topicId) break
        await db
          .prepare(
            `INSERT INTO sd_topic_progress
               (topic_id, status, confidence, bookmark, note, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6)
             ON CONFLICT(topic_id) DO UPDATE SET
               status = excluded.status,
               confidence = excluded.confidence,
               bookmark = excluded.bookmark,
               note = excluded.note,
               updated_at = excluded.updated_at`,
          )
          .bind(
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
               (card_id, ease, interval_days, repetitions, due_at, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6)
             ON CONFLICT(card_id) DO UPDATE SET
               ease = excluded.ease,
               interval_days = excluded.interval_days,
               repetitions = excluded.repetitions,
               due_at = excluded.due_at,
               updated_at = excluded.updated_at`,
          )
          .bind(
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
            `INSERT INTO sd_quiz_attempts (scope, score, total, created_at)
             VALUES (?1, ?2, ?3, ?4)`,
          )
          .bind(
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
               (question_id, notes, rating, duration_sec, created_at)
             VALUES (?1, ?2, ?3, ?4, ?5)`,
          )
          .bind(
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
            `INSERT INTO sd_settings (key, value) VALUES (?1, ?2)
             ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
          )
          .bind(key, str(body.value, 1000))
          .run()
        break
      }
      case 'resetProgress': {
        await db.batch([
          db.prepare('DELETE FROM sd_topic_progress'),
          db.prepare('DELETE FROM sd_card_state'),
          db.prepare('DELETE FROM sd_quiz_attempts'),
          db.prepare('DELETE FROM sd_practice_sessions'),
          db.prepare('DELETE FROM sd_activity'),
        ])
        break
      }
      default:
        return Response.json({ error: 'unknown action type' }, { status: 400 })
    }
    await touchActivity(db)
    return Response.json({ ok: true, source: 'd1' })
  } catch {
    return Response.json(
      {
        error:
          'system design study unavailable: database error (migration 0005 applied?)',
      },
      { status: 503 },
    )
  }
}
