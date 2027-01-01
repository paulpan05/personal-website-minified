import { getDb } from '@/lib/db'
import { resolveStudyUser } from '@/lib/study/identity'
import {
  ASSESSMENT_SECTIONS,
  isAssessmentSection,
  isStudySection,
  sectionDef,
  type AssessmentSection,
} from '@/lib/study/sections'
import {
  rubricForPrompt,
  sectionHasRubrics,
} from '@/lib/study/rubric-registry'
import { scoreRubric } from '@/lib/study/rubric-logic'
import {
  hasSectionColumn,
  LEGACY_RUBRIC_SECTION,
  LEGACY_SUBMISSION_SECTION,
} from '@/lib/study/attempt-sections'
import {
  isApologeticsHost,
  isBiologyHost,
  isArtHost,
  isEarthAstronomyHost,
  isEconomicsHost,
  isEtchHost,
  isGeographyHost,
  isHistoryHost,
  isMathHost,
  isLiteratureHost,
  isFaithTechHost,
  isLifeHost,
  isPhysicsHost,
  isStudyHost,
} from '@/lib/study/hosts'
import { isEconomicsSection } from '@/lib/economics/sections'

export { getDb }

/**
 * Section-scoped study state for the Study Hub.
 * GET ?section=<registered section>|library returns that section's
 * progress plus shared settings/activity; POST applies one action
 * for a section. Auth/identity: resolveStudyUser — every query is
 * scoped to that user_id and a validated section; the client never
 * sends a user id. Settings keys are `<section>.*`-prefixed.
 * Activity/streak shared. Attempt tables are section-scoped since
 * migration 0011, with a pre-0011 fallback (attempt-sections.ts).
 * Without a database binding: 503 + explicit error (repo convention).
 */

/**
 * Host-surface scoping: Etch hosts serve only the `big-ideas`
 * progress key, apologetics hosts only `apologetics`, geography
 * hosts only `geography`, history hosts only `history`, math
 * hosts only `math`, biology hosts only `biology`, literature
 * hosts only `literature`, art hosts only `art`, faithtech hosts
 * only `faithtech`, earth-astronomy hosts only `earth-astronomy`,
 * study hosts everything except those. Localhost and Workers previews
 * serve every app (existing convention), so they are unscoped.
 * Cross-surface section access is a 404, like cross-host routes.
 */
function surfaceSectionAllowed(
  request: Request,
  section: AssessmentSection,
): boolean {
  const host = request.headers.get('host') ?? ''
  if (isEtchHost(host)) return section === 'big-ideas'
  if (isApologeticsHost(host)) return section === 'apologetics'
  if (isGeographyHost(host)) return section === 'geography'
  if (isHistoryHost(host)) return section === 'history'
  if (isMathHost(host)) return section === 'math'
  if (isBiologyHost(host)) return section === 'biology'
  if (isLiteratureHost(host)) return section === 'literature'
  if (isFaithTechHost(host)) return section === 'faithtech'
  if (isEarthAstronomyHost(host)) return section === 'earth-astronomy'
  if (isPhysicsHost(host)) return section === 'physics'
  if (isEconomicsHost(host)) return isEconomicsSection(section)
  if (isLifeHost(host)) return section === 'life'
  if (isStudyHost(host)) {
    return (
      section !== 'big-ideas' &&
      section !== 'apologetics' &&
      section !== 'geography' &&
      section !== 'history' &&
      section !== 'math' &&
      section !== 'biology' &&
      section !== 'literature' &&
      section !== 'art' &&
      section !== 'faithtech' &&
      section !== 'earth-astronomy' &&
      section !== 'physics' &&
      !isEconomicsSection(section) &&
      section !== 'life'
    )
  }
  if (isArtHost(host)) return section === 'art'
  return true
}

/**
 * Rubric practice sections: Study sections with the rubric engine
 * plus apologetics and art (assessment sections reusing it).
 */
function rubricEnabled(section: AssessmentSection): boolean {
  return (
    (isStudySection(section) &&
      sectionDef(section).practiceKinds.includes('rubric')) ||
    ((section === 'apologetics' ||
      section === 'history' ||
      section === 'literature' ||
      section === 'art' ||
      section === 'physics') &&
      sectionHasRubrics(section)) ||
    (isEconomicsSection(section) && sectionHasRubrics(section))
  )
}

function surfaceSections(request: Request): AssessmentSection[] {
  return ASSESSMENT_SECTIONS.filter((section) =>
    surfaceSectionAllowed(request, section),
  )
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

/**
 * Judge submissions for one section. Post-0011: section-scoped.
 * Pre-0011: all rows are the legacy section's, so only it reads
 * them (unscoped) and other sections read empty.
 */
async function submissionsForSection(
  db: D1Database,
  uid: string,
  section: AssessmentSection,
): Promise<{ results: unknown[] }> {
  if (!isStudySection(section)) return { results: [] }
  if (!sectionDef(section).practiceKinds.includes('code')) {
    return { results: [] }
  }
  if (await hasSectionColumn(db, 'judge_submissions')) {
    return db
      .prepare(
        `SELECT id, exercise_id, language, verdict, tests_passed,
                tests_total, runtime_ms, created_at
         FROM judge_submissions WHERE user_id = ?1 AND section = ?2
         ORDER BY id DESC LIMIT 50`,
      )
      .bind(uid, section)
      .all()
  }
  if (section !== LEGACY_SUBMISSION_SECTION) return { results: [] }
  return db
    .prepare(
      `SELECT id, exercise_id, language, verdict, tests_passed,
              tests_total, runtime_ms, created_at
       FROM judge_submissions WHERE user_id = ?1
       ORDER BY id DESC LIMIT 50`,
    )
    .bind(uid)
    .all()
}

/** Rubric attempts for one section; same 0011 fallback as above. */
async function rubricAttemptsForSection(
  db: D1Database,
  uid: string,
  section: AssessmentSection,
): Promise<{ results: unknown[] }> {
  if (!rubricEnabled(section)) return { results: [] }
  if (await hasSectionColumn(db, 'study_rubric_attempts')) {
    return db
      .prepare(
        `SELECT id, prompt_id, score, total_points, duration_sec, created_at
         FROM study_rubric_attempts WHERE user_id = ?1 AND section = ?2
         ORDER BY id DESC LIMIT 50`,
      )
      .bind(uid, section)
      .all()
  }
  if (section !== LEGACY_RUBRIC_SECTION) return { results: [] }
  return db
    .prepare(
      `SELECT id, prompt_id, score, total_points, duration_sec, created_at
       FROM study_rubric_attempts WHERE user_id = ?1
       ORDER BY id DESC LIMIT 50`,
    )
    .bind(uid)
    .all()
}

/**
 * Insert one rubric attempt, section-scoped post-0011. Returns
 * false pre-0011 for a non-legacy section: storing it unscoped
 * would attribute it to the legacy section, so the caller refuses
 * (save) or skips (merge) instead.
 */
async function insertRubricAttempt(
  db: D1Database,
  row: {
    uid: string
    section: AssessmentSection
    promptId: string
    answers: string
    checkedCriteria: string
    score: number
    totalPoints: number
    durationSec: number
    createdAt: string
  },
): Promise<boolean> {
  if (await hasSectionColumn(db, 'study_rubric_attempts')) {
    await db
      .prepare(
        `INSERT INTO study_rubric_attempts
           (user_id, section, prompt_id, answers, checked_criteria, score,
            total_points, duration_sec, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)`,
      )
      .bind(
        row.uid, row.section, row.promptId, row.answers,
        row.checkedCriteria, row.score, row.totalPoints,
        row.durationSec, row.createdAt,
      )
      .run()
    return true
  }
  if (row.section !== LEGACY_RUBRIC_SECTION) return false
  await db
    .prepare(
      `INSERT INTO study_rubric_attempts
         (user_id, prompt_id, answers, checked_criteria, score,
          total_points, duration_sec, created_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`,
    )
    .bind(
      row.uid, row.promptId, row.answers, row.checkedCriteria,
      row.score, row.totalPoints, row.durationSec, row.createdAt,
    )
    .run()
  return true
}

export async function handleStateGet(
  request: Request,
  defaultSection: AssessmentSection = 'system-design',
): Promise<Response> {
  const db = getDb()
  try {
    const param = new URL(request.url).searchParams.get('section')
    const section = param === null ? defaultSection : param
    if (!isAssessmentSection(section)) {
      return Response.json({ error: 'unknown section' }, { status: 400 })
    }
    // Cross-surface sections 404 before auth, like cross-host routes.
    if (!surfaceSectionAllowed(request, section)) {
      return Response.json({ error: 'not found' }, { status: 404 })
    }
    const user = await resolveStudyUser(db, request.headers)
    if (!user.ok) {
      return Response.json({ error: user.error }, { status: user.status })
    }
    if (!db) return unavailable()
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
        submissionsForSection(db, uid, section),
        rubricAttemptsForSection(db, uid, section),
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
    if (
      body.type !== 'mergeLocal' &&
      !surfaceSectionAllowed(request, section)
    ) {
      return Response.json({ error: 'not found' }, { status: 404 })
    }
    const user = await resolveStudyUser(db, request.headers)
    if (!user.ok) {
      return Response.json({ error: user.error }, { status: user.status })
    }
    if (!db) return unavailable()
    const uid = user.userId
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
        if (!rubricEnabled(section)) {
          return Response.json(
            { error: 'rubric attempts are not enabled for this section' },
            { status: 400 },
          )
        }
        const promptId = str(body.promptId, 200)
        const rubric = rubricForPrompt(section, promptId)
        if (!rubric) {
          return Response.json({ error: 'unknown prompt' }, { status: 400 })
        }
        const checkedRaw = Array.isArray(body.checkedCriteria)
          ? body.checkedCriteria
          : []
        // Score recomputed server-side from rubric data; client-sent
        // scores are ignored.
        const { score, validChecked } = scoreRubric(
          rubric,
          checkedRaw.filter((v): v is string => typeof v === 'string'),
        )
        const answers =
          body.answers && typeof body.answers === 'object'
            ? JSON.stringify(body.answers).slice(0, 60000)
            : '{}'
        const stored = await insertRubricAttempt(db, {
          uid,
          section,
          promptId,
          answers,
          checkedCriteria: JSON.stringify(validChecked),
          score,
          totalPoints: rubric.totalPoints,
          durationSec: Math.max(0, Math.round(num(body.durationSec))),
          createdAt: now,
        })
        if (!stored) {
          return Response.json(
            {
              error:
                'rubric attempts for this section need migration 0011 applied first',
            },
            { status: 503 },
          )
        }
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
        // Section-scoped reset; settings and other sections survive.
        // Attempt tables: scoped by section post-0011; pre-0011 only
        // the legacy owner section deletes (its rows are the whole
        // table) — resetting any other section must never wipe them.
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
        if (rubricEnabled(section) && !isStudySection(section)) {
          // Apologetics: rubric attempts only (no judge submissions).
          if (await hasSectionColumn(db, 'study_rubric_attempts')) {
            statements.push(
              db
                .prepare(
                  'DELETE FROM study_rubric_attempts WHERE user_id = ?1 AND section = ?2',
                )
                .bind(uid, section),
            )
          }
        }
        if (isStudySection(section)) {
          const kinds = sectionDef(section).practiceKinds
          if (kinds.includes('code')) {
            if (await hasSectionColumn(db, 'judge_submissions')) {
              statements.push(
                db
                  .prepare(
                    'DELETE FROM judge_submissions WHERE user_id = ?1 AND section = ?2',
                  )
                  .bind(uid, section),
              )
            } else if (section === LEGACY_SUBMISSION_SECTION) {
              statements.push(
                db
                  .prepare('DELETE FROM judge_submissions WHERE user_id = ?1')
                  .bind(uid),
              )
            }
          }
          if (kinds.includes('rubric')) {
            if (await hasSectionColumn(db, 'study_rubric_attempts')) {
              statements.push(
                db
                  .prepare(
                    'DELETE FROM study_rubric_attempts WHERE user_id = ?1 AND section = ?2',
                  )
                  .bind(uid, section),
              )
            } else if (section === LEGACY_RUBRIC_SECTION) {
              statements.push(
                db
                  .prepare(
                    'DELETE FROM study_rubric_attempts WHERE user_id = ?1',
                  )
                  .bind(uid),
              )
            }
          }
        }
        await db.batch(statements)
        // Drafts for this section go too; fail-soft pre-0008. Kinds
        // are `<section>-rubric` / `<section>-code`; shared kinds
        // carry the section in the item id (`<section>:<unit>`).
        try {
          await db
            .prepare(
              `DELETE FROM study_drafts WHERE user_id = ?1 AND (
                 kind = ?2 OR kind = ?3 OR
                 (kind = 'unit-note' AND item_id LIKE ?4))`,
            )
            .bind(
              uid,
              `${section}-rubric`,
              `${section}-code`,
              `${section}:%`,
            )
            .run()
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
        for (const sec of surfaceSections(request)) {
          const local = sections[sec] as
            | {
                topics?: Array<Record<string, unknown>>
                cards?: Array<Record<string, unknown>>
                quizAttempts?: Array<Record<string, unknown>>
                practiceSessions?: Array<Record<string, unknown>>
                rubricAttempts?: Array<Record<string, unknown>>
                submissions?: Array<Record<string, unknown>>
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
          if (rubricEnabled(sec)) {
            for (const r of local.rubricAttempts ?? []) {
              const promptId = str(r.prompt_id, 200)
              const rubric = rubricForPrompt(sec, promptId)
              if (!rubric) continue
              const createdAt = str(r.created_at, 50) || now
              const scoped = await hasSectionColumn(
                db,
                'study_rubric_attempts',
              )
              const dup = scoped
                ? await db
                    .prepare(
                      'SELECT id FROM study_rubric_attempts WHERE user_id = ?1 AND section = ?2 AND prompt_id = ?3 AND created_at = ?4',
                    )
                    .bind(uid, sec, promptId, createdAt)
                    .first()
                : sec === LEGACY_RUBRIC_SECTION
                  ? await db
                      .prepare(
                        'SELECT id FROM study_rubric_attempts WHERE user_id = ?1 AND prompt_id = ?2 AND created_at = ?3',
                      )
                      .bind(uid, promptId, createdAt)
                      .first()
                  : null
              if (dup) continue
              const checkedRaw = Array.isArray(r.checkedCriteria)
                ? r.checkedCriteria
                : []
              const { score, validChecked } = scoreRubric(
                rubric,
                checkedRaw.filter((v): v is string => typeof v === 'string'),
              )
              const stored = await insertRubricAttempt(db, {
                uid,
                section: sec,
                promptId,
                answers:
                  r.answers && typeof r.answers === 'object'
                    ? JSON.stringify(r.answers).slice(0, 60000)
                    : '{}',
                checkedCriteria: JSON.stringify(validChecked),
                score,
                totalPoints: rubric.totalPoints,
                durationSec: Math.max(0, Math.round(num(r.duration_sec))),
                createdAt,
              })
              if (stored) merged += 1
            }
          }
          // Signed-out judge verdicts recorded locally (F-14) merge
          // like attempts: deduped by exercise + created_at, and
          // pre-0011 tables only accept the legacy section.
          for (const sub of local.submissions ?? []) {
            const exerciseId = str(sub.exercise_id, 200)
            if (!exerciseId) continue
            const createdAt = str(sub.created_at, 50) || now
            const scoped = await hasSectionColumn(db, 'judge_submissions')
            if (!scoped && sec !== LEGACY_SUBMISSION_SECTION) continue
            const dup = scoped
              ? await db
                  .prepare(
                    'SELECT id FROM judge_submissions WHERE user_id = ?1 AND section = ?2 AND exercise_id = ?3 AND created_at = ?4',
                  )
                  .bind(uid, sec, exerciseId, createdAt)
                  .first()
              : await db
                  .prepare(
                    'SELECT id FROM judge_submissions WHERE user_id = ?1 AND exercise_id = ?2 AND created_at = ?3',
                  )
                  .bind(uid, exerciseId, createdAt)
                  .first()
            if (dup) continue
            await db
              .prepare(
                scoped
                  ? `INSERT INTO judge_submissions
                       (user_id, section, exercise_id, language, source, verdict,
                        tests_passed, tests_total, runtime_ms, detail, created_at)
                     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)`
                  : `INSERT INTO judge_submissions
                       (user_id, exercise_id, language, source, verdict, tests_passed,
                        tests_total, runtime_ms, detail, created_at)
                     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`,
              )
              .bind(
                uid,
                ...(scoped ? [sec] : []),
                exerciseId,
                str(sub.language, 50) || 'cpp',
                str(sub.source, 60000),
                str(sub.verdict, 50) || 'wrong-answer',
                Math.max(0, Math.round(num(sub.tests_passed))),
                Math.max(0, Math.round(num(sub.tests_total))),
                Math.max(0, Math.round(num(sub.runtime_ms))),
                JSON.stringify(sub.detail ?? {}).slice(0, 40000),
                createdAt,
              )
              .run()
            merged += 1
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
        return Response.json({
          ok: true,
          source: 'd1',
          merged,
          // Sections this host actually merged; the client clears
          // only these local copies (a geography-host merge must
          // not drop unmerged study/etch/apologetics local rows).
          mergedSections: surfaceSections(request),
        })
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
