import { getCloudflareContext } from '@opennextjs/cloudflare'
import { resolveOptionalStudyUser } from '@/lib/study/identity'
import { getDb, str, touchActivity } from '@/lib/study/state-handler'
import { isJudgeLanguage, type JudgeVerdict } from '@/lib/study/types'
import { resolveExercise } from '@/lib/study/exercise-registry'
import { isStudySection, type StudySection } from '@/lib/study/sections'
import {
  hasSectionColumn,
  LEGACY_SUBMISSION_SECTION,
} from '@/lib/study/attempt-sections'
import { studyApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/**
 * Code judge API (any registered section with 'code' practice;
 * DSA today). Practice is public: run/check/submit work
 * signed-out under a stricter per-IP quota; submissions are stored
 * only for signed-in users. Hidden tests
 * live server-side (src/lib/dsa/exercises-server.ts) and are sent only
 * to the judge container via the JUDGE service binding — never to the
 * client, except the single first-failing wrong-answer test the judge
 * discloses for debugging (accepted tradeoff, see docs).
 *
 * POST { mode, exerciseId, section?, language, source, stdin? }
 * Exercises resolve across registered sections; `section`
 * disambiguates ids that exist in more than one section.
 *   mode "submit" (default): hidden tests, submission stored per user.
 *   mode "run": sample/custom stdin, stdout/stderr returned, NOT stored.
 *   mode "check": compile-only diagnostics, NOT stored.
 * GET ?exerciseId=[&section=] -> reference solutions (public reveal).
 * Without the JUDGE binding (local next dev/start): 503, explicit.
 *
 * Rollout compatibility: an old (contract v1) judge rejects run/check
 * (no tests array) and returns no firstFailure on submit. Run/check
 * against it answer 503 judge-outdated with a clear message; submit
 * keeps working, verdict detail just lacks the diff.
 */

const TIME_LIMIT_MS = 2000
const MEMORY_LIMIT_MB = 256
const MAX_SOURCE_BYTES = 64 * 1024
const MAX_STDIN_BYTES = 64 * 1024
const JUDGE_TIMEOUT_MS = 60_000

type JudgeMode = 'submit' | 'run' | 'check'

interface JudgeServiceResult {
  mode?: string
  verdict?: JudgeVerdict
  status?: string
  ok?: boolean
  compileOutput?: string
  results?: Array<{
    index: number
    verdict: string
    runtimeMs: number
    stdoutPreview?: string
    stderrPreview?: string
    exitCode?: number | null
    signal?: string | null
  }>
  firstFailure?: unknown
  stdout?: string
  stderr?: string
  stdoutTruncated?: boolean
  stderrTruncated?: boolean
  exitCode?: number | null
  signal?: string | null
  runtimeMs?: number
  totalRuntimeMs?: number
  error?: string
}

function getJudge(): Fetcher | null {
  try {
    const { env } = getCloudflareContext()
    return env.JUDGE ?? null
  } catch {
    return null
  }
}

/**
 * Judge quota: signed-out use is allowed (practice is public) with a
 * stricter per-IP hourly cap; signed-in gets a higher per-user cap.
 * Counters live in the Better Auth rateLimit table (migration 0010);
 * if it is unavailable, signed-out judging fails closed and
 * signed-in judging proceeds (container limits still bound abuse).
 */
async function judgeQuotaExceeded(
  db: D1Database | null,
  key: string,
  maxPerHour: number,
): Promise<boolean> {
  if (!db) return true
  const now = Date.now()
  const windowStart = now - 60 * 60 * 1000
  try {
    const row = await db
      .prepare('SELECT count, lastRequest FROM rateLimit WHERE key = ?1')
      .bind(key)
      .first<{ count: number; lastRequest: number }>()
    if (!row || row.lastRequest < windowStart) {
      await db
        .prepare(
          `INSERT INTO rateLimit (id, key, count, lastRequest)
           VALUES (?1, ?2, 1, ?3)
           ON CONFLICT(key) DO UPDATE SET count = 1, lastRequest = ?3`,
        )
        .bind(crypto.randomUUID(), key, now)
        .run()
      return false
    }
    if (row.count >= maxPerHour) return true
    await db
      .prepare(
        'UPDATE rateLimit SET count = count + 1, lastRequest = ?2 WHERE key = ?1',
      )
      .bind(key, now)
      .run()
    return false
  } catch {
    return true
  }
}

export async function GET(request: Request): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return block
  const params = new URL(request.url).searchParams
  const exerciseId = params.get('exerciseId') ?? ''
  const sectionParam = params.get('section')
  if (sectionParam !== null && !isStudySection(sectionParam)) {
    return Response.json({ error: 'unknown section' }, { status: 400 })
  }
  const resolved = resolveExercise(
    exerciseId,
    isStudySection(sectionParam) ? sectionParam : undefined,
  )
  if (resolved === 'ambiguous') {
    return Response.json(
      { error: 'exercise id exists in multiple sections; pass section' },
      { status: 400 },
    )
  }
  if (!resolved) {
    return Response.json({ error: 'unknown exercise' }, { status: 404 })
  }
  const { section, exercise } = resolved
  return Response.json({
    exerciseId,
    section,
    referencePython: exercise.referencePython,
    referenceCpp: exercise.referenceCpp,
    complexityNote: exercise.complexityNote,
    testsTotal: exercise.tests.length,
    timeLimitMs: TIME_LIMIT_MS,
    memoryLimitMb: MEMORY_LIMIT_MB,
  })
}

export async function POST(request: Request): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return block
  const db = getDb()
  const user = await resolveOptionalStudyUser(db, request.headers)
  let body: {
    mode?: unknown
    exerciseId?: unknown
    section?: unknown
    language?: unknown
    source?: unknown
    stdin?: unknown
  }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return Response.json({ error: 'invalid JSON body' }, { status: 400 })
  }
  const mode: JudgeMode =
    body.mode === 'run' || body.mode === 'check' ? body.mode : 'submit'
  if (body.mode !== undefined && !['submit', 'run', 'check'].includes(body.mode as string)) {
    return Response.json({ error: 'unknown mode' }, { status: 400 })
  }
  const exerciseId = str(body.exerciseId, 200)
  if (body.section !== undefined && !isStudySection(body.section)) {
    return Response.json({ error: 'unknown section' }, { status: 400 })
  }
  const resolved = resolveExercise(
    exerciseId,
    isStudySection(body.section) ? body.section : undefined,
  )
  if (resolved === 'ambiguous') {
    return Response.json(
      { error: 'exercise id exists in multiple sections; pass section' },
      { status: 400 },
    )
  }
  if (!resolved) {
    return Response.json({ error: 'unknown exercise' }, { status: 404 })
  }
  const section: StudySection = resolved.section
  const exercise = resolved.exercise
  if (!isJudgeLanguage(body.language)) {
    return Response.json({ error: 'unknown language' }, { status: 400 })
  }
  const language = body.language
  const source = typeof body.source === 'string' ? body.source : ''
  if (!source.trim()) {
    // A user mistake, not a judge failure: its own code.
    return Response.json(
      { error: 'Empty source — write some code first.', code: 'empty-source' },
      { status: 400 },
    )
  }
  if (new TextEncoder().encode(source).length > MAX_SOURCE_BYTES) {
    return Response.json({ error: 'source too large' }, { status: 413 })
  }
  const stdin = typeof body.stdin === 'string' ? body.stdin : ''
  if (new TextEncoder().encode(stdin).length > MAX_STDIN_BYTES) {
    return Response.json({ error: 'stdin too large' }, { status: 413 })
  }
  const judge = getJudge()
  if (!judge) {
    return Response.json(
      {
        error:
          'judge unavailable: JUDGE service binding not configured (deploy judge-worker/ first)',
        code: 'judge-unavailable',
      },
      { status: 503 },
    )
  }

  const quotaKey = user
    ? `judge:user:${user.userId}`
    : `judge:ip:${request.headers.get('cf-connecting-ip') ?? 'unknown'}`
  if (await judgeQuotaExceeded(db, quotaKey, user ? 300 : 30)) {
    return Response.json(
      {
        error: user
          ? 'judge quota reached for this hour; retry later'
          : 'signed-out judge quota reached for this hour; sign in for a higher limit or retry later',
        code: 'judge-quota',
        verdict: 'judge-error',
      },
      { status: 429 },
    )
  }

  let result: JudgeServiceResult
  let judgeStatus: number
  try {
    const res = await judge.fetch('https://judge/judge', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        mode,
        language,
        source,
        ...(mode === 'submit' ? { tests: exercise.tests } : {}),
        ...(mode === 'run' ? { stdin } : {}),
        timeLimitMs: TIME_LIMIT_MS,
        memoryLimitMb: MEMORY_LIMIT_MB,
      }),
      // Client cancel propagates; hard cap covers container cold start.
      signal: AbortSignal.any([
        request.signal,
        AbortSignal.timeout(JUDGE_TIMEOUT_MS),
      ]),
    })
    judgeStatus = res.status
    result = (await res.json().catch(() => ({}))) as JudgeServiceResult
  } catch (err) {
    const timedOut =
      err instanceof Error &&
      (err.name === 'TimeoutError' || err.name === 'AbortError')
    return Response.json(
      {
        error: timedOut
          ? 'judge timed out (container cold start or queue); retry'
          : 'judge unreachable; retry',
        code: timedOut ? 'judge-timeout' : 'judge-unreachable',
        verdict: 'judge-error',
      },
      { status: 502 },
    )
  }

  // Old (v1) judge: run/check rejected for missing tests, mode not echoed.
  if (mode !== 'submit' && result.mode !== mode) {
    return Response.json(
      {
        error:
          'judge service is an older version without Run/Check; redeploy judge-worker/ (Submit still works)',
        code: 'judge-outdated',
      },
      { status: 503 },
    )
  }
  if (judgeStatus === 429) {
    return Response.json(
      { error: 'judge busy, retry in a few seconds', code: 'judge-busy', verdict: 'judge-error' },
      { status: 429 },
    )
  }
  if (judgeStatus < 200 || judgeStatus >= 300) {
    return Response.json(
      {
        error: result.error ?? `judge service error: ${judgeStatus}`,
        code: 'judge-error',
        verdict: 'judge-error',
      },
      { status: 502 },
    )
  }

  if (mode === 'run') {
    return Response.json({
      mode,
      section,
      status: result.status ?? 'judge-error',
      stdout: result.stdout ?? '',
      stderr: result.stderr ?? '',
      stdoutTruncated: result.stdoutTruncated ?? false,
      stderrTruncated: result.stderrTruncated ?? false,
      compileOutput: result.compileOutput,
      exitCode: result.exitCode ?? null,
      signal: result.signal ?? null,
      runtimeMs: Math.max(0, Math.round(result.runtimeMs ?? result.totalRuntimeMs ?? 0)),
    })
  }
  if (mode === 'check') {
    return Response.json({
      mode,
      section,
      ok: result.ok === true,
      compileOutput: result.compileOutput ?? '',
      runtimeMs: Math.max(0, Math.round(result.totalRuntimeMs ?? 0)),
    })
  }

  if (!result.verdict) {
    return Response.json(
      { error: result.error ?? 'judge service error', code: 'judge-error', verdict: 'judge-error' },
      { status: 502 },
    )
  }
  const results = result.results ?? []
  const testsPassed = results.filter((r) => r.verdict === 'accepted').length
  const runtimeMs = Math.max(0, Math.round(result.totalRuntimeMs ?? 0))
  const now = new Date().toISOString()
  if (!user || !db) {
    // Signed-out submit: judged, but no history is saved.
    return Response.json({
      mode,
      section,
      verdict: result.verdict,
      testsPassed,
      testsTotal: exercise.tests.length,
      runtimeMs,
      compileOutput: result.compileOutput,
      results,
      firstFailure: result.firstFailure ?? null,
      saved: false,
    })
  }
  // Pre-0011 judge_submissions has no section column and every row
  // is the legacy section's: a non-legacy submission is judged but
  // not stored (storing it would attribute it to the legacy
  // section) until migration 0011 lands.
  if (
    section !== LEGACY_SUBMISSION_SECTION &&
    !(await hasSectionColumn(db, 'judge_submissions'))
  ) {
    return Response.json({
      mode,
      section,
      verdict: result.verdict,
      testsPassed,
      testsTotal: exercise.tests.length,
      runtimeMs,
      compileOutput: result.compileOutput,
      results,
      firstFailure: result.firstFailure ?? null,
      saved: false,
      saveNote:
        'Judged, but not saved: migration 0011 must be applied before this section can store submissions.',
    })
  }
  try {
    const scoped = await hasSectionColumn(db, 'judge_submissions')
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
        user.userId,
        ...(scoped ? [section] : []),
        exerciseId,
        language,
        source,
        result.verdict,
        testsPassed,
        exercise.tests.length,
        runtimeMs,
        // Detail object (legacy rows stored the results array alone;
        // parseSubmissionDetail reads both). First-failure disclosure
        // is stored so history detail can re-show the diff.
        JSON.stringify({
          results,
          firstFailure: result.firstFailure ?? null,
          compileOutput: result.compileOutput ?? '',
        }).slice(0, 40000),
        now,
      )
      .run()
    await touchActivity(db, user.userId)
  } catch {
    return Response.json(
      {
        error:
          'judged, but storing the submission failed (migration 0007 applied?)',
        verdict: result.verdict,
      },
      { status: 503 },
    )
  }

  return Response.json({
    mode,
    section,
    verdict: result.verdict,
    testsPassed,
    testsTotal: exercise.tests.length,
    runtimeMs,
    compileOutput: result.compileOutput,
    results,
    firstFailure: result.firstFailure ?? null,
    saved: true,
  })
}
