import { getCloudflareContext } from '@opennextjs/cloudflare'
import { resolveStudyUser } from '@/lib/study/identity'
import { getDb, str, touchActivity, unavailable } from '@/lib/study/state-handler'
import { isJudgeLanguage, type JudgeVerdict } from '@/lib/study/types'
import { DSA_EXERCISES_SERVER } from '@/lib/dsa/exercises-server'
import { studyApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/**
 * DSA code judge API. Auth/identity first (fail closed); hidden tests
 * live server-side (src/lib/dsa/exercises-server.ts) and are sent only
 * to the judge container via the JUDGE service binding — never to the
 * client, except the single first-failing wrong-answer test the judge
 * discloses for debugging (accepted tradeoff, see docs).
 *
 * POST { mode, exerciseId, language, source, stdin? }
 *   mode "submit" (default): hidden tests, submission stored per user.
 *   mode "run": sample/custom stdin, stdout/stderr returned, NOT stored.
 *   mode "check": compile-only diagnostics, NOT stored.
 * GET ?exerciseId= -> reference solutions (authenticated reveal).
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

async function requireUser(request: Request) {
  const db = getDb()
  let user
  try {
    user = await resolveStudyUser(db, request.headers)
  } catch {
    return {
      db,
      error: Response.json(
        { error: 'study unavailable: database error (migrations 0005-0007 applied?)' },
        { status: 503 },
      ),
    }
  }
  if (!user.ok) {
    return { db, error: Response.json({ error: user.error }, { status: user.status }) }
  }
  if (!db) return { db, error: unavailable() }
  return { db, user }
}

export async function GET(request: Request): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return block
  const { error } = await requireUser(request)
  if (error) return error
  const exerciseId = new URL(request.url).searchParams.get('exerciseId') ?? ''
  const exercise = DSA_EXERCISES_SERVER.find((e) => e.id === exerciseId)
  if (!exercise) {
    return Response.json({ error: 'unknown exercise' }, { status: 404 })
  }
  return Response.json({
    exerciseId,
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
  const { db, user, error } = await requireUser(request)
  if (error || !db || !user) return error ?? unavailable()
  let body: {
    mode?: unknown
    exerciseId?: unknown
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
  const exercise = DSA_EXERCISES_SERVER.find((e) => e.id === exerciseId)
  if (!exercise) {
    return Response.json({ error: 'unknown exercise' }, { status: 404 })
  }
  if (!isJudgeLanguage(body.language)) {
    return Response.json({ error: 'unknown language' }, { status: 400 })
  }
  const language = body.language
  const source = typeof body.source === 'string' ? body.source : ''
  if (!source.trim()) {
    return Response.json({ error: 'empty source' }, { status: 400 })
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
  try {
    await db
      .prepare(
        `INSERT INTO judge_submissions
           (user_id, exercise_id, language, source, verdict, tests_passed,
            tests_total, runtime_ms, detail, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`,
      )
      .bind(
        user.userId,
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
    verdict: result.verdict,
    testsPassed,
    testsTotal: exercise.tests.length,
    runtimeMs,
    compileOutput: result.compileOutput,
    results,
    firstFailure: result.firstFailure ?? null,
  })
}
