import { resolveStudyUser } from '@/lib/study/identity'
import { getDb, str } from '@/lib/study/state-handler'
import { isDraftKind, parsePracticeDraftKind } from '@/lib/study/draft-logic'
import { isJudgeLanguage } from '@/lib/study/types'

/**
 * Draft autosave API (migration 0008 study_drafts). Identity-scoped
 * like every study query; client never sends a user id.
 * Fail-soft by design: if the table does not exist yet (migration not
 * applied) or there is no DB binding, answers 503 and the client keeps
 * localStorage-only drafts. Auth still fails closed first (401).
 * Last-write-wins on client updated_at.
 */

const MAX_PAYLOAD_BYTES = 128 * 1024

function draftsUnavailable(): Response {
  return Response.json(
    { error: 'drafts unavailable: migration 0008 applied?' },
    { status: 503 },
  )
}

function validLanguage(kind: string, language: string): boolean {
  // Code drafts (`<section>-code`) are per judge language; every
  // other kind carries no language.
  return parsePracticeDraftKind(kind)?.practice === 'code'
    ? isJudgeLanguage(language)
    : language === ''
}

export async function handleDraftGet(request: Request): Promise<Response> {
  try {
    return await draftGet(request)
  } catch {
    return draftsUnavailable()
  }
}

async function draftGet(request: Request): Promise<Response> {
  const db = getDb()
  const user = await resolveStudyUser(db, request.headers)
  if (!user.ok) {
    return Response.json({ error: user.error }, { status: user.status })
  }
  if (!db) return draftsUnavailable()
  const params = new URL(request.url).searchParams
  const kind = params.get('kind') ?? ''
  const itemId = str(params.get('itemId') ?? '', 200)
  const language = str(params.get('language') ?? '', 50)
  if (!isDraftKind(kind) || !itemId || !validLanguage(kind, language)) {
    return Response.json({ error: 'invalid draft key' }, { status: 400 })
  }
  try {
    const row = await db
      .prepare(
        `SELECT payload, updated_at FROM study_drafts
         WHERE user_id = ?1 AND kind = ?2 AND item_id = ?3 AND language = ?4`,
      )
      .bind(user.userId, kind, itemId, language)
      .first<{ payload: string; updated_at: string }>()
    if (!row) return Response.json({ draft: null })
    return Response.json({
      draft: { payload: JSON.parse(row.payload), updatedAt: row.updated_at },
    })
  } catch {
    return draftsUnavailable()
  }
}

export async function handleDraftPost(request: Request): Promise<Response> {
  try {
    return await draftPost(request)
  } catch {
    return draftsUnavailable()
  }
}

async function draftPost(request: Request): Promise<Response> {
  const db = getDb()
  const user = await resolveStudyUser(db, request.headers)
  if (!user.ok) {
    return Response.json({ error: user.error }, { status: user.status })
  }
  if (!db) return draftsUnavailable()
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json({ error: 'invalid JSON body' }, { status: 400 })
  }
  const kind = body.kind
  const itemId = str(body.itemId, 200)
  const language = str(body.language, 50)
  const updatedAt = str(body.updatedAt, 50)
  if (
    !isDraftKind(kind) ||
    !itemId ||
    !validLanguage(kind, language) ||
    !('payload' in body) ||
    Number.isNaN(Date.parse(updatedAt))
  ) {
    return Response.json({ error: 'invalid draft' }, { status: 400 })
  }
  const payload = JSON.stringify(body.payload)
  if (payload.length > MAX_PAYLOAD_BYTES) {
    return Response.json({ error: 'draft too large' }, { status: 413 })
  }
  try {
    await db
      .prepare(
        `INSERT INTO study_drafts (user_id, kind, item_id, language, payload, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6)
         ON CONFLICT(user_id, kind, item_id, language) DO UPDATE SET
           payload = excluded.payload,
           updated_at = excluded.updated_at
         WHERE excluded.updated_at >= study_drafts.updated_at`,
      )
      .bind(user.userId, kind, itemId, language, payload, updatedAt)
      .run()
    return Response.json({ ok: true })
  } catch {
    return draftsUnavailable()
  }
}
