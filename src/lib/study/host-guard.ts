import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { isStudyServingHost } from './hosts'

/** 404 study pages on non-study hosts (main site unaffected). */
export async function assertStudyHost(): Promise<void> {
  const host = (await headers()).get('host') ?? ''
  if (!isStudyServingHost(host)) notFound()
}

/** 404 response for study APIs on non-study hosts, else null. */
export function studyApiHostBlock(request: Request): Response | null {
  const host = request.headers.get('host') ?? new URL(request.url).hostname
  return isStudyServingHost(host)
    ? null
    : Response.json({ error: 'not found' }, { status: 404 })
}
