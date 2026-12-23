import { getCloudflareContext } from '@opennextjs/cloudflare'
import { resolveStudyUser } from '@/lib/study/identity'
import {
  isAssessmentSection,
  type AssessmentSection,
} from '@/lib/study/types'
import { SYSTEM_DESIGN_RUBRICS } from '@/lib/study/system-design/rubrics'

/**
 * Section-scoped study state for the /study hub.
 * GET ?section=system-design|dsa returns that section's progress plus
 * shared settings/activity; POST applies one action for a section.
 * Auth/identity: resolveStudyUser — every query is scoped to that
 * user_id and a validated section; the client never sends a user id.
 * Settings keys are section-prefixed ('system-design.*', 'dsa.*');
 * 'dsa.*' keys to DSA (migration 0007 notes). Activity/streak shared.
 * Without a database binding: 503 + explicit error (repo convention).
 */

export function getDb(): D1Database | null {
  try {
    const { env } = getCloudflareContext()
    return env.DB ?? null
  } catch {
    return null
  }
}

export function unavailable(): Response {
  return Response.json(
    { error: 'study unavailable: no database binding' },
    { status: 503 },
  )
}

export async function touchActivity(
  db: D1Database,
  userId: string,
): Promise<void> {
  const day = new Date().toISOString().slice(0, 10)
  await db
    .prepare(
      `INSERT INTO study_activity (user_id, day, count) VALUES (?1, ?2, 1)
       ON CONFLICT(user_id, day) DO UPDATE SET count = count + 1`,
    )
    .bind(userId, day)
    .run()
}

function dbError(): Response {
  return Response.json(
    {
      error:
        'study unavailable: database error (migrations 0005-0008 applied?)',
    },
    { status: 503 },
  )
}

export async function handleStateGet(
  request: Request,
  defaultSection: AssessmentSection = 'system-design',
): Promise<Response> {
  const db = getDb()
  try {
    const user = await resolveStudyUser(db, request.headers)
    if (!user.ok) {
      return Response.json({ error: user.error }, { status: user.status })
    }
    if (!db) return unavailable()
    const param = new URL(request.url).searchParams.get('section')
    const section = param === null ? defaultSection : param
    if (!isAssessmentSection(section)) {
      return Response.json({ error: 'unknown section' }, { status: 400 })
    }
    const uid = user.userId
    const [topics, cards, quiz, practice, settings, activity, submissions, rubricAttempts] =
      await Promise.all([
        db
          .prepare(
            `SELECT topic_id, status, confidence, bookmark, note, updated_at
             FROM study_topic_progress WHERE user_id = ?1 AND section = ?2`,
          )
          .bind(uid, section)
          .all(),
        db
          .prepare(
            `SELECT card_id, ease, interval_days, repetitions, due_at, updated_at
             FROM study_card_state WHERE user_id = ?1 AND section = ?2`,
          )
          .bind(uid, section)
          .all(),
        db
          .prepare(
            `SELECT id, scope, score, total, created_at
             FROM study_quiz_attempts WHERE user_id = ?1 AND section = ?2
             ORDER BY id DESC LIMIT 50`,
          )
          .bind(uid, section)
          .all(),
        db
          .prepare(
            `SELECT id, question_id, notes, rating, duration_sec, created_at
             FROM study_practice_sessions WHERE user_id = ?1 AND section = ?2
             ORDER BY id DESC LIMIT 50`,
          )
          .bind(uid, section)
          .all(),
        db
          .prepare('SELECT key, value FROM study_settings WHERE user_id = ?1')
          .bind(uid)
          .all(),
        db
          .prepare(
            `SELECT day, count FROM study_activity WHERE user_id = ?1
             ORDER BY day DESC LIMIT 60`,
          )
          .bind(uid)
          .all(),
        section === 'dsa'
          ? db
              .prepare(
                `SELECT id, exercise_id, language, verdict, tests_passed,
                        tests_total, runtime_ms, created_at
                 FROM judge_submissions WHERE user_id = ?1
                 ORDER BY id DESC LIMIT 50`,
              )
              .bind(uid)
              .all()
          : Promise.resolve({ results: [] }),
        section === 'system-design'
          ? db
              .prepare(
                `SELECT id, prompt_id, score, total_points, duration_sec, created_at
                 FROM study_rubric_attempts WHERE user_id = ?1
                 ORDER BY id DESC LIMIT 50`,
              )
              .bind(uid)
              .all()
          : Promise.resolve({ results: [] }),
      ])
    return Response.json({
      source: 'd1',
      section,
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
      submissions: submissions.results,
      rubricAttempts: rubricAttempts.results,
    })
  } catch {
    return dbError()
  }
}

interface ActionBody {
  type?: string
  section?: unknown
  [key: string]: unknown
}

export function str(value: unknown, max = 20000): string {
  return typeof value === 'string' ? value.slice(0, max) : ''
}

export function num(value: unknown, fallback = 0): number {
  const n = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(n) ? n : fallback
}

export async function handleStatePost(
  request: Request,
  defaultSection: AssessmentSection = 'system-design',
): Promise<Response> {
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
    const section =
      body.section === undefined ? defaultSection : body.section
    if (!isAssessmentSection(section)) {
      return Response.json({ error: 'unknown section' }, { status: 400 })
    }
    switch (body.type) {
      case 'setTopic': {
        const topicId = str(body.topicId, 200)
        if (!topicId) break
        await db
          .prepare(
            `INSERT INTO study_topic_progress
               (user_id, section, topic_id, status, confidence, bookmark, note, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
             ON CONFLICT(user_id, section, topic_id) DO UPDATE SET
               status = excluded.status,
               confidence = excluded.confidence,
               bookmark = excluded.bookmark,
               note = excluded.note,
               updated_at = excluded.updated_at`,
          )
          .bind(
            uid,
            section,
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
            `INSERT INTO study_card_state
               (user_id, section, card_id, ease, interval_days, repetitions, due_at, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
             ON CONFLICT(user_id, section, card_id) DO UPDATE SET
               ease = excluded.ease,
               interval_days = excluded.interval_days,
               repetitions = excluded.repetitions,
               due_at = excluded.due_at,
               updated_at = excluded.updated_at`,
          )
          .bind(
            uid,
            section,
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
      case 'deleteCardState': {
        // Undo of a first-ever grade: remove the row entirely.
        const cardId = str(body.cardId, 200)
        if (!cardId) break
        await db
          .prepare(
            'DELETE FROM study_card_state WHERE user_id = ?1 AND section = ?2 AND card_id = ?3',
          )
          .bind(uid, section, cardId)
          .run()
        break
      }
      case 'recordQuiz': {
        await db
          .prepare(
            `INSERT INTO study_quiz_attempts
               (user_id, section, scope, score, total, created_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
          )
          .bind(
            uid,
            section,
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
            `INSERT INTO study_practice_sessions
               (user_id, section, question_id, notes, rating, duration_sec, created_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`,
          )
          .bind(
            uid,
            section,
            questionId,
            str(body.notes),
            Math.max(0, Math.min(5, Math.round(num(body.rating)))),
            Math.max(0, Math.round(num(body.durationSec))),
            now,
          )
          .run()
        break
      }
      case 'saveRubricAttempt': {
        if (section !== 'system-design') {
          return Response.json(
            { error: 'rubric attempts are system-design only' },
            { status: 400 },
          )
        }
        const promptId = str(body.promptId, 200)
        const rubric = SYSTEM_DESIGN_RUBRICS.find((r) => r.promptId === promptId)
        if (!rubric) {
          return Response.json({ error: 'unknown prompt' }, { status: 400 })
        }
        const checkedRaw = Array.isArray(body.checkedCriteria)
          ? body.checkedCriteria
          : []
        const checked = new Set(
          checkedRaw.filter((v): v is string => typeof v === 'string'),
        )
        // Score recomputed server-side from rubric data; client-sent
        // scores are ignored.
        const validChecked = rubric.criteria
          .filter((c) => checked.has(c.id))
          .map((c) => c.id)
        const score = rubric.criteria
          .filter((c) => checked.has(c.id))
          .reduce((sum, c) => sum + c.points, 0)
        const answers =
          body.answers && typeof body.answers === 'object'
            ? JSON.stringify(body.answers).slice(0, 60000)
            : '{}'
        await db
          .prepare(
            `INSERT INTO study_rubric_attempts
               (user_id, prompt_id, answers, checked_criteria, score,
                total_points, duration_sec, created_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`,
          )
          .bind(
            uid,
            promptId,
            answers,
            JSON.stringify(validChecked),
            score,
            rubric.totalPoints,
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
            `INSERT INTO study_settings (user_id, key, value) VALUES (?1, ?2, ?3)
             ON CONFLICT(user_id, key) DO UPDATE SET value = excluded.value`,
          )
          .bind(uid, key, str(body.value, 1000))
          .run()
        break
      }
      case 'resetProgress': {
        // Section-scoped reset; settings and the other section survive.
        const statements = [
          db
            .prepare(
              'DELETE FROM study_topic_progress WHERE user_id = ?1 AND section = ?2',
            )
            .bind(uid, section),
          db
            .prepare(
              'DELETE FROM study_card_state WHERE user_id = ?1 AND section = ?2',
            )
            .bind(uid, section),
          db
            .prepare(
              'DELETE FROM study_quiz_attempts WHERE user_id = ?1 AND section = ?2',
            )
            .bind(uid, section),
          db
            .prepare(
              'DELETE FROM study_practice_sessions WHERE user_id = ?1 AND section = ?2',
            )
            .bind(uid, section),
        ]
        if (section === 'dsa') {
          statements.push(
            db
              .prepare('DELETE FROM judge_submissions WHERE user_id = ?1')
              .bind(uid),
          )
        } else if (section === 'system-design') {
          statements.push(
            db
              .prepare('DELETE FROM study_rubric_attempts WHERE user_id = ?1')
              .bind(uid),
          )
        }
        await db.batch(statements)
        // Drafts for this section go too; fail-soft pre-0008.
        try {
          if (section === 'dsa') {
            await db
              .prepare(
                "DELETE FROM study_drafts WHERE user_id = ?1 AND (kind = 'dsa-code' OR (kind = 'unit-note' AND item_id LIKE 'dsa:%'))",
              )
              .bind(uid)
              .run()
          } else if (section === 'system-design') {
            await db
              .prepare(
                "DELETE FROM study_drafts WHERE user_id = ?1 AND (kind = 'system-design-rubric' OR (kind = 'unit-note' AND item_id LIKE 'system-design:%'))",
              )
              .bind(uid)
              .run()
          }
        } catch {
          // study_drafts may not exist yet (migration 0008 pending).
        }
        break
      }

      case 'mergeLocal': {
        // Merge signed-out localStorage progress into the account.
        // Topics: keep the newer updated_at. Cards: keep the row
        // with more repetitions (further along SM-2). Attempts:
        // insert unless an identical created_at row already exists,
        // so re-merging is idempotent. Settings: local fills gaps
        // only, never overwrites account settings.
        const sections =
          body.sections && typeof body.sections === 'object'
            ? (body.sections as Record<string, unknown>)
            : {}
        let merged = 0
        for (const sec of ['system-design', 'dsa', 'library'] as const) {
          const local = sections[sec] as
            | {
                topics?: Array<Record<string, unknown>>
                cards?: Array<Record<string, unknown>>
                quizAttempts?: Array<Record<string, unknown>>
                practiceSessions?: Array<Record<string, unknown>>
                rubricAttempts?: Array<Record<string, unknown>>
                settings?: Record<string, string>
              }
            | undefined
          if (!local) continue
          for (const t of local.topics ?? []) {
            const topicId = str(t.topic_id, 200)
            if (!topicId) continue
            const existing = await db
              .prepare(
                'SELECT updated_at FROM study_topic_progress WHERE user_id = ?1 AND section = ?2 AND topic_id = ?3',
              )
              .bind(uid, sec, topicId)
              .first<{ updated_at: string }>()
            const localAt = str(t.updated_at, 50) || now
            if (existing && existing.updated_at >= localAt) continue
            await db
              .prepare(
                `INSERT INTO study_topic_progress
                   (user_id, section, topic_id, status, confidence, bookmark, note, updated_at)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
                 ON CONFLICT(user_id, section, topic_id) DO UPDATE SET
                   status = excluded.status, confidence = excluded.confidence,
                   bookmark = excluded.bookmark, note = excluded.note,
                   updated_at = excluded.updated_at`,
              )
              .bind(uid, sec, topicId, str(t.status, 50) || 'not-started',
                Math.max(0, Math.min(5, Math.round(num(t.confidence)))),
                t.bookmark ? 1 : 0, str(t.note), localAt)
              .run()
            merged += 1
          }
          for (const c of local.cards ?? []) {
            const cardId = str(c.card_id, 200)
            if (!cardId) continue
            const existing = await db
              .prepare(
                'SELECT repetitions FROM study_card_state WHERE user_id = ?1 AND section = ?2 AND card_id = ?3',
              )
              .bind(uid, sec, cardId)
              .first<{ repetitions: number }>()
            if (existing && existing.repetitions >= num(c.repetitions)) continue
            await db
              .prepare(
                `INSERT INTO study_card_state
                   (user_id, section, card_id, ease, interval_days, repetitions, due_at, updated_at)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
                 ON CONFLICT(user_id, section, card_id) DO UPDATE SET
                   ease = excluded.ease, interval_days = excluded.interval_days,
                   repetitions = excluded.repetitions, due_at = excluded.due_at,
                   updated_at = excluded.updated_at`,
              )
              .bind(uid, sec, cardId,
                Math.max(1.3, Math.min(3.5, num(c.ease, 2.5))),
                Math.max(0, num(c.interval_days)),
                Math.max(0, Math.round(num(c.repetitions))),
                str(c.due_at, 50) || now, now)
              .run()
            merged += 1
          }
          for (const q of local.quizAttempts ?? []) {
            const createdAt = str(q.created_at, 50) || now
            const dup = await db
              .prepare(
                'SELECT id FROM study_quiz_attempts WHERE user_id = ?1 AND section = ?2 AND created_at = ?3',
              )
              .bind(uid, sec, createdAt)
              .first()
            if (dup) continue
            await db
              .prepare(
                `INSERT INTO study_quiz_attempts
                   (user_id, section, scope, score, total, created_at)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
              )
              .bind(uid, sec, str(q.scope, 200) || 'all',
                Math.max(0, Math.round(num(q.score))),
                Math.max(0, Math.round(num(q.total))), createdAt)
              .run()
            merged += 1
          }
          for (const pr of local.practiceSessions ?? []) {
            const createdAt = str(pr.created_at, 50) || now
            const dup = await db
              .prepare(
                'SELECT id FROM study_practice_sessions WHERE user_id = ?1 AND section = ?2 AND created_at = ?3',
              )
              .bind(uid, sec, createdAt)
              .first()
            if (dup) continue
            await db
              .prepare(
                `INSERT INTO study_practice_sessions
                   (user_id, section, question_id, notes, rating, duration_sec, created_at)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`,
              )
              .bind(uid, sec, str(pr.question_id, 200), '',
                Math.max(0, Math.min(5, Math.round(num(pr.rating)))),
                Math.max(0, Math.round(num(pr.duration_sec))), createdAt)
              .run()
            merged += 1
          }
          if (sec === 'system-design') {
            for (const r of local.rubricAttempts ?? []) {
              const promptId = str(r.prompt_id, 200)
              const rubric = SYSTEM_DESIGN_RUBRICS.find(
                (x) => x.promptId === promptId,
              )
              if (!rubric) continue
              const createdAt = str(r.created_at, 50) || now
              const dup = await db
                .prepare(
                  'SELECT id FROM study_rubric_attempts WHERE user_id = ?1 AND prompt_id = ?2 AND created_at = ?3',
                )
                .bind(uid, promptId, createdAt)
                .first()
              if (dup) continue
              const checkedRaw = Array.isArray(r.checkedCriteria)
                ? r.checkedCriteria
                : []
              const checked = new Set(
                checkedRaw.filter((v): v is string => typeof v === 'string'),
              )
              const validChecked = rubric.criteria
                .filter((c) => checked.has(c.id))
                .map((c) => c.id)
              const score = rubric.criteria
                .filter((c) => checked.has(c.id))
                .reduce((sum, c) => sum + c.points, 0)
              await db
                .prepare(
                  `INSERT INTO study_rubric_attempts
                     (user_id, prompt_id, answers, checked_criteria, score,
                      total_points, duration_sec, created_at)
                   VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`,
                )
                .bind(uid, promptId,
                  r.answers && typeof r.answers === 'object'
                    ? JSON.stringify(r.answers).slice(0, 60000)
                    : '{}',
                  JSON.stringify(validChecked), score, rubric.totalPoints,
                  Math.max(0, Math.round(num(r.duration_sec))), createdAt)
                .run()
              merged += 1
            }
          }
          for (const [key, value] of Object.entries(local.settings ?? {})) {
            await db
              .prepare(
                `INSERT INTO study_settings (user_id, key, value)
                 VALUES (?1, ?2, ?3) ON CONFLICT(user_id, key) DO NOTHING`,
              )
              .bind(uid, str(key, 100), str(value, 1000))
              .run()
          }
        }
        return Response.json({ ok: true, source: 'd1', merged })
      }
      default:
        return Response.json({ error: 'unknown action type' }, { status: 400 })
    }
    // Streak/activity counts genuine study actions only — changing a
    // setting or resetting progress is not studying.
    const STUDY_ACTIONS = new Set([
      'setTopic',
      'gradeCard',
      'recordQuiz',
      'savePractice',
      'saveRubricAttempt',
    ])
    if (body.type && STUDY_ACTIONS.has(body.type)) {
      await touchActivity(db, uid)
    }
    return Response.json({ ok: true, source: 'd1' })
  } catch {
    return dbError()
  }
}
