import { resolveStudyUser } from '@/lib/study/identity'
import { getDb, unavailable } from '@/lib/study/state-handler'
import { isStudySection } from '@/lib/study/sections'
import { isEconomicsSection } from '@/lib/economics/sections'
import {
  hasSectionColumn,
  LEGACY_RUBRIC_SECTION,
  LEGACY_SUBMISSION_SECTION,
} from '@/lib/study/attempt-sections'
import {
  parseCheckedCriteria,
  parseHistoryId,
  parseRubricAnswers,
  parseSubmissionDetail,
} from '@/lib/study/history-logic'

/**
 * Single-item history detail (fix PR 3): GET
 * /api/history?type=submission|rubric&id=N[&section=<section>]
 * returns that row's stored source/answers. Identity-scoped in the
 * WHERE clause — a row belonging to another user (or, when a
 * section is given, to another section) is indistinguishable from
 * a missing row (404 either way). The section state payload stays
 * metadata-only; heavy fields load only when a history item is
 * opened. Section scoping uses migration 0011's column when
 * present; pre-0011 rows belong to the legacy section for the type.
 */

const SOURCE_CAP = 65536

export async function handleHistoryGet(request: Request): Promise<Response> {
  const db = getDb()
  try {
    const user = await resolveStudyUser(db, request.headers)
    if (!user.ok) {
      return Response.json({ error: user.error }, { status: user.status })
    }
    if (!db) return unavailable()
    const params = new URL(request.url).searchParams
    const type = params.get('type')
    const id = parseHistoryId(params.get('id'))
    const sectionParam = params.get('section')
    // Apologetics/History/Physics/Economics rubric attempts
    // share this history surface (none has judge submissions).
    const validSection =
      sectionParam === null ||
      isStudySection(sectionParam) ||
      sectionParam === 'apologetics' ||
      sectionParam === 'history' ||
      sectionParam === 'physics' ||
      isEconomicsSection(sectionParam)
    if (
      (type !== 'submission' && type !== 'rubric') ||
      id === null ||
      !validSection ||
      (type === 'submission' &&
        (sectionParam === 'apologetics' ||
          sectionParam === 'history' ||
          sectionParam === 'physics'))
    ) {
      return Response.json({ error: 'unknown history item' }, { status: 400 })
    }
    const section: string | null =
      isStudySection(sectionParam) ||
      sectionParam === 'apologetics' ||
      sectionParam === 'history' ||
      sectionParam === 'physics' ||
      isEconomicsSection(sectionParam)
        ? sectionParam
        : null
    if (type === 'submission') {
      const scoped = await hasSectionColumn(db, 'judge_submissions')
      if (!scoped && section !== null && section !== LEGACY_SUBMISSION_SECTION) {
        return Response.json({ error: 'not found' }, { status: 404 })
      }
      const row = await db
        .prepare(
          `SELECT id, ${scoped ? 'section,' : ''} exercise_id, language, source, verdict, tests_passed,
                  tests_total, runtime_ms, detail, created_at
           FROM judge_submissions WHERE id = ?1 AND user_id = ?2${
             scoped && section ? ' AND section = ?3' : ''
           }`,
        )
        .bind(
          ...(scoped && section
            ? [id, user.userId, section]
            : [id, user.userId]),
        )
        .first<Record<string, unknown>>()
      if (!row) {
        return Response.json({ error: 'not found' }, { status: 404 })
      }
      const source = typeof row.source === 'string' ? row.source : ''
      return Response.json({
        type,
        submission: {
          id: row.id,
          section:
            typeof row.section === 'string'
              ? row.section
              : LEGACY_SUBMISSION_SECTION,
          exercise_id: row.exercise_id,
          language: row.language,
          source: source.slice(0, SOURCE_CAP),
          sourceTruncated: source.length > SOURCE_CAP,
          verdict: row.verdict,
          tests_passed: row.tests_passed,
          tests_total: row.tests_total,
          runtime_ms: row.runtime_ms,
          created_at: row.created_at,
          detail: parseSubmissionDetail(
            typeof row.detail === 'string' ? row.detail : '',
          ),
        },
      })
    }
    const scoped = await hasSectionColumn(db, 'study_rubric_attempts')
    if (!scoped && section !== null && section !== LEGACY_RUBRIC_SECTION) {
      return Response.json({ error: 'not found' }, { status: 404 })
    }
    const row = await db
      .prepare(
        `SELECT id, ${scoped ? 'section,' : ''} prompt_id, answers, checked_criteria, score,
                total_points, duration_sec, created_at
         FROM study_rubric_attempts WHERE id = ?1 AND user_id = ?2${
           scoped && section ? ' AND section = ?3' : ''
         }`,
      )
      .bind(
        ...(scoped && section ? [id, user.userId, section] : [id, user.userId]),
      )
      .first<Record<string, unknown>>()
    if (!row) {
      return Response.json({ error: 'not found' }, { status: 404 })
    }
    return Response.json({
      type,
      attempt: {
        id: row.id,
        section:
          typeof row.section === 'string' ? row.section : LEGACY_RUBRIC_SECTION,
        prompt_id: row.prompt_id,
        answers: parseRubricAnswers(
          typeof row.answers === 'string' ? row.answers : '',
        ),
        checkedCriteria: parseCheckedCriteria(
          typeof row.checked_criteria === 'string' ? row.checked_criteria : '',
        ),
        score: row.score,
        total_points: row.total_points,
        duration_sec: row.duration_sec,
        created_at: row.created_at,
      },
    })
  } catch {
    return Response.json(
      { error: 'study unavailable: database error (migrations 0005-0008 applied?)' },
      { status: 503 },
    )
  }
}
