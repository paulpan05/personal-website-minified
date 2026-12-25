import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import {
  isAuthServingHost,
  isCookingServingHost,
  isEtchServingHost,
  isStudyServingHost,
} from './hosts'

async function requestHost(): Promise<string> {
  return (await headers()).get('host') ?? ''
}

function apiHostBlock(
  request: Request,
  allowed: (host: string) => boolean,
): Response | null {
  const host = request.headers.get('host') ?? new URL(request.url).hostname
  return allowed(host)
    ? null
    : Response.json({ error: 'not found' }, { status: 404 })
}

/** 404 study pages on non-study hosts (main/cooking unaffected). */
export async function assertStudyHost(): Promise<void> {
  if (!isStudyServingHost(await requestHost())) notFound()
}

/** 404 response for study APIs on non-study hosts, else null. */
export function studyApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isStudyServingHost)
}

/** 404 Etch pages on non-etch hosts (main/study/cooking unaffected). */
export async function assertEtchHost(): Promise<void> {
  if (!isEtchServingHost(await requestHost())) notFound()
}

/** 404 response for Etch APIs on non-etch hosts, else null. */
export function etchApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isEtchServingHost)
}

/** 404 cooking pages on non-cooking hosts (main/study unaffected). */
export async function assertCookingHost(): Promise<void> {
  if (!isCookingServingHost(await requestHost())) notFound()
}

/** 404 response for cooking APIs on non-cooking hosts, else null. */
export function cookingApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isCookingServingHost)
}

/**
 * 404 shared auth pages (/sign-in, /account, /privacy, …) except on
 * study/cooking serving hosts. Main hosts still 404.
 */
export async function assertAuthHost(): Promise<void> {
  if (!isAuthServingHost(await requestHost())) notFound()
}

/** 404 response for /api/auth except on auth serving hosts. */
export function authApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isAuthServingHost)
}
