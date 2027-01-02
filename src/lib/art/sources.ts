import { loadContentObject } from '../content-store'
import { ART_CONTENT_PIN } from './index-data'
import type { ArtSource } from './types'

/**
 * Deduped Art source registry, externalized to
 * `public/art-content/sources.json` and loaded server-side via
 * the static-assets binding (see src/lib/content-store.ts) —
 * never imported, Worker bundle limit. Citation ids in unit
 * content resolve here. Never import from a client component.
 */
export async function loadArtSources(): Promise<ArtSource[]> {
  const { sources } = await loadContentObject<{ sources: ArtSource[] }>(
    ART_CONTENT_PIN,
    'sources.json',
  )
  return sources
}

export async function loadArtSourceById(): Promise<
  ReadonlyMap<string, ArtSource>
> {
  const sources = await loadArtSources()
  return new Map(sources.map((s) => [s.id, s]))
}
