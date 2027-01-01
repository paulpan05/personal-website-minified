import type { LifeModule, LifeSummary, LifeTrack } from './types'
// Require-cast, not a JSON import: a typed JSON import makes tsc
// infer a literal type for the whole summaries index.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const index = require('./summaries.json') as {
  tracks: LifeTrack[]
  summaries: LifeSummary[]
}

/**
 * Practical Life content, converted from workspace
 * content/wave*\/track-*.json by scripts/generate-life-content.mjs
 * (re-run before merge so audit fixes land; never hand-copy).
 * Full module data lives in per-track static assets
 * (public/life-data/track-<x>.json) fetched at render, so the
 * 2.6MB corpus stays out of the Worker bundle; only this small
 * summaries index is bundled. All counts derived, never hardcoded.
 */
export const LIFE_TRACKS = index.tracks
export const LIFE_SUMMARIES = index.summaries
export const lifeTrack = (slug: string) => LIFE_TRACKS.find((t) => t.slug === slug)
export const lifeSummary = (id: string) => LIFE_SUMMARIES.find((s) => s.id === id)
export const moduleHref = (s: { trackSlug: string; id: string }) =>
  `/life/${s.trackSlug}/${s.id}`
export const trackHref = (t: { slug: string }) => `/life/${t.slug}`

const cache = new Map<string, LifeModule[]>()

/** Load one track's modules from its static asset (ASSETS binding
 *  on the Worker; filesystem under next dev/start and tests). */
export async function loadLifeTrack(code: string): Promise<LifeModule[]> {
  const hit = cache.get(code)
  if (hit) return hit
  const file = `track-${code.toLowerCase()}.json`
  let modules: LifeModule[] | null = null
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    const assets = getCloudflareContext().env.ASSETS
    if (assets) {
      const res = await assets.fetch(`https://assets.local/life-data/${file}`)
      if (res.ok) modules = ((await res.json()) as { modules: LifeModule[] }).modules
    }
  } catch {
    modules = null
  }
  if (!modules) {
    const { readFile } = await import('node:fs/promises')
    const { join } = await import('node:path')
    const raw = await readFile(join(process.cwd(), 'public', 'life-data', file), 'utf8')
    modules = (JSON.parse(raw) as { modules: LifeModule[] }).modules
  }
  cache.set(code, modules)
  return modules
}

export async function loadLifeModule(
  trackSlug: string,
  id: string,
): Promise<LifeModule | null> {
  const track = lifeTrack(trackSlug)
  if (!track) return null
  const modules = await loadLifeTrack(track.code)
  return modules.find((m) => m.id === id) ?? null
}
