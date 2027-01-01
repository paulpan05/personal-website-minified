import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import {
  isApologeticsServingHost,
  isArtServingHost,
  isAuthServingHost,
  isBiologyServingHost,
  isCookingServingHost,
  isEarthAstronomyServingHost,
  isDevServingHost,
  isEconomicsServingHost,
  isEtchServingHost,
  isGeographyServingHost,
  isHistoryServingHost,
  isMathServingHost,
  isLiteratureServingHost,
  isFaithTechServingHost,
  isLifeServingHost,
  isPhysicsServingHost,
  isStudyServingHost,
  isTravelServingHost,
  isWritingHost,
  isWritingServingHost,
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

/** 404 apologetics pages on non-apologetics hosts. */
export async function assertApologeticsHost(): Promise<void> {
  if (!isApologeticsServingHost(await requestHost())) notFound()
}

/** 404 response for apologetics APIs on other hosts, else null. */
export function mathApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isMathServingHost)
}

/** 404 Math pages on non-math hosts. */
export async function assertMathHost(): Promise<void> {
  if (!isMathServingHost(await requestHost())) notFound()
}

/**
 * 404 the /math/* preview routes except on dev/preview hosts:
 * math hosts serve the hub at `/` and sections at `/<section>`,
 * so /math/* there would duplicate every page.
 */
export async function assertMathPreviewHost(): Promise<void> {
  if (!isDevServingHost(await requestHost())) notFound()
}

export function apologeticsApiHostBlock(
  request: Request,
): Response | null {
  return apiHostBlock(request, isApologeticsServingHost)
}

/** 404 geography pages on non-geography hosts. */
export async function assertGeographyHost(): Promise<void> {
  if (!isGeographyServingHost(await requestHost())) notFound()
}

/** 404 response for geography APIs on other hosts, else null. */
export function geographyApiHostBlock(
  request: Request,
): Response | null {
  return apiHostBlock(request, isGeographyServingHost)
}

/** 404 biology pages on non-biology hosts. */
export async function assertBiologyHost(): Promise<void> {
  if (!isBiologyServingHost(await requestHost())) notFound()
}

/** 404 response for biology APIs on other hosts, else null. */
export function biologyApiHostBlock(
  request: Request,
): Response | null {
  return apiHostBlock(request, isBiologyServingHost)
}

/** 404 history pages on non-history hosts. */
export async function assertHistoryHost(): Promise<void> {
  if (!isHistoryServingHost(await requestHost())) notFound()
}

/** 404 response for history APIs on other hosts, else null. */
export function historyApiHostBlock(
  request: Request,
): Response | null {
  return apiHostBlock(request, isHistoryServingHost)
}

/** 404 literature pages on non-literature hosts. */
export async function assertLiteratureHost(): Promise<void> {
  if (!isLiteratureServingHost(await requestHost())) notFound()
}

/** 404 response for literature APIs on other hosts, else null. */
export function literatureApiHostBlock(
  request: Request,
): Response | null {
  return apiHostBlock(request, isLiteratureServingHost)
}

/** 404 Art pages on non-art hosts. */
export async function assertArtHost(): Promise<void> {
  if (!isArtServingHost(await requestHost())) notFound()
}

/** 404 response for Art APIs on other hosts, else null. */
export function artApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isArtServingHost)
}

/** 404 faithtech pages on non-faithtech hosts. */
export async function assertFaithTechHost(): Promise<void> {
  if (!isFaithTechServingHost(await requestHost())) notFound()
}
export function faithtechApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isFaithTechServingHost)
}

/** 404 Practical Life pages on non-life hosts. */
export async function assertLifeHost(): Promise<void> {
  if (!isLifeServingHost(await requestHost())) notFound()
}
export function lifeApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isLifeServingHost)
}

/** 404 earth-astronomy pages on non-earth-astronomy hosts. */
export async function assertEarthAstronomyHost(): Promise<void> {
  if (!isEarthAstronomyServingHost(await requestHost())) notFound()
}

/** 404 response for earth-astronomy APIs on other hosts, else null. */
export function earthAstronomyApiHostBlock(
  request: Request,
): Response | null {
  return apiHostBlock(request, isEarthAstronomyServingHost)
}

/** 404 Physics pages on non-physics hosts. */
export async function assertPhysicsHost(): Promise<void> {
  if (!isPhysicsServingHost(await requestHost())) notFound()
}

/** 404 response for Physics APIs on other hosts, else null. */
export function physicsApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isPhysicsServingHost)
}

/** 404 economics pages on non-economics hosts. */
export async function assertEconomicsHost(): Promise<void> {
  if (!isEconomicsServingHost(await requestHost())) notFound()
}

/** 404 response for economics APIs on other hosts, else null. */
export function economicsApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isEconomicsServingHost)
}

/** 404 cooking pages on non-cooking hosts (main/study unaffected). */
export async function assertCookingHost(): Promise<void> {
  if (!isCookingServingHost(await requestHost())) notFound()
}

/** 404 response for cooking APIs on non-cooking hosts, else null. */
export function cookingApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isCookingServingHost)
}

/** 404 Writing pages on non-writing hosts (other apps unaffected). */
export async function assertWritingHost(): Promise<void> {
  if (!isWritingServingHost(await requestHost())) notFound()
}

/**
 * 404 Writing article pages except on the writing subdomains
 * themselves. Dev/preview hosts serve articles under
 * /writing/<slug> instead, so /<slug> 404s there like everywhere
 * else (main/study/cooking/etch included).
 */
export async function assertWritingArticleHost(): Promise<void> {
  if (!isWritingHost(await requestHost())) notFound()
}

/**
 * 404 shared auth pages (/sign-in, /account, /privacy, …) except on
 * study/cooking/etch serving hosts. Main and writing hosts 404:
 * Writing has no sign-in at all.
 */
export async function assertAuthHost(): Promise<void> {
  if (!isAuthServingHost(await requestHost())) notFound()
}

/** 404 response for /api/auth except on auth serving hosts. */
export function authApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isAuthServingHost)
}

/** 404 Travel pages except on travel hosts (+ localhost dev). */
export async function assertTravelHost(): Promise<void> {
  if (!isTravelServingHost(await requestHost())) notFound()
}

/** 404 response for Travel APIs except on travel hosts, else null. */
export function travelApiHostBlock(request: Request): Response | null {
  return apiHostBlock(request, isTravelServingHost)
}
