import { getCloudflareContext } from '@opennextjs/cloudflare'
import { resolveStudyUser } from '@/lib/study/identity'
import { getDb, str, touchActivity, unavailable } from '@/lib/study/state-handler'
import { isJudgeLanguage, type JudgeVerdict } from '@/lib/study/types'
import { DSA_EXERCISES_SERVER } from '@/lib/dsa/exercises-server'

export const dynamic = 'force-dynamic'

/**
 * DSA code judge API. Auth/identity first (fail closed); hidden tests
 * live server-side (src/lib/dsa/exercises-server.ts) and are sent only
 * to the judge container via the JUDGE service binding — never to the
 * client. Submissions + verdicts are stored per user.
 *
 * POST { exerciseId, language, source } -> verdict payload.
 * GET ?exerciseId= -> reference solutions (authenticated reveal).
 * Without the JUDGE binding (local next dev/start): 503, explicit.
 */

const TIME_LIMIT_MS = 2000
const MEMORY_LIMIT_MB = 256
const MAX_SOURCE_BYTES = 64 * 1024
const JUDGE_TIMEOUT_MS = 60_000

interface JudgeServiceResult {
  verdict: JudgeVerdict
  compileOutput?: string
  results?: Array<{
    index: number
    verdict: string
    runtimeMs: number
    stdoutPreview?: string
    stderrPreview?: string
  }>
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

export async function GET(request: Request): Promise<Response> {
  const db = getDb()
  let user
  try {
    user = await resolveStudyUser(db, request.headers)
  } catch {
    return Response.json(
      { error: 'study unavailable: database error (migrations 0005-0007 applied?)' },
      { status: 503 },
    )
  }
  if (!user.ok) {
    return Response.json({ error: user.error }, { status: user.status })
  }
  if (!db) return unavailable()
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
  })
}

export async function POST(request: Request): Promise<Response> {
  const db = getDb()
  let user
  try {
    user = await resolveStudyUser(db, request.headers)
  } catch {
    return Response.json(
      { error: 'study unavailable: database error (migrations 0005-0007 applied?)' },
      { status: 503 },
    )
  }
  if (!user.ok) {
    return Response.json({ error: user.error }, { status: user.status })
  }
  if (!db) return unavailable()
  let body: { exerciseId?: unknown; language?: unknown; source?: unknown }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return Response.json({ error: 'invalid JSON body' }, { status: 400 })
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
  const judge = getJudge()
  if (!judge) {
    return Response.json(
      {
        error:
          'judge unavailable: JUDGE service binding not configured (deploy judge-worker/ first)',
      },
      { status: 503 },
    )
  }

  let result: JudgeServiceResult
  try {
    const res = await judge.fetch('https://judge/judge', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        language,
        source,
        tests: exercise.tests,
        timeLimitMs: TIME_LIMIT_MS,
        memoryLimitMb: MEMORY_LIMIT_MB,
      }),
      signal: AbortSignal.timeout(JUDGE_TIMEOUT_MS),
    })
    result = (await res.json().catch(() => ({}))) as JudgeServiceResult
    if (!res.ok || !result.verdict) {
      return Response.json(
        {
          error: result.error ?? `judge service error: ${res.status}`,
          verdict: 'judge-error',
        },
        { status: res.status === 429 ? 429 : 502 },
      )
    }
  } catch {
    return Response.json(
      { error: 'judge unreachable or timed out', verdict: 'judge-error' },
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
        JSON.stringify(results).slice(0, 20000),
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
    verdict: result.verdict,
    testsPassed,
    testsTotal: exercise.tests.length,
    runtimeMs,
    compileOutput: result.compileOutput,
    results,
  })
}
