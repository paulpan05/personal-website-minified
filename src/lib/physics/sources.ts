import sourcesJson from './sources.json'
import type { PhysicsSourceRef } from './types'

/**
 * Physics source registry: the vetted pool every card/quiz/practice
 * item cites by stable id + chapter/section locator. Commercial
 * textbooks are cited, never reproduced; licence terms travel with
 * each entry and are shown on the sources page.
 */

export interface PhysicsSource {
  id: string
  title: string
  authors: string[]
  edition: string | null
  year: number | null
  licence: string
  kind: string
  aliases: string[]
}

const raw = sourcesJson as unknown as Record<
  string,
  Omit<PhysicsSource, 'id'>
>

export const PHYSICS_SOURCES: PhysicsSource[] = Object.entries(raw)
  .map(([id, entry]) => ({ id, ...entry }))
  .sort((a, b) => a.title.localeCompare(b.title))

const byId = new Map<string, PhysicsSource>()
for (const source of PHYSICS_SOURCES) {
  byId.set(source.id, source)
  for (const alias of source.aliases) byId.set(alias, source)
}

export function physicsSource(id: string): PhysicsSource | undefined {
  return byId.get(id)
}

/** "Griffiths, Introduction to Electrodynamics (5th ed.), ch. 2" */
export function physicsCitationLabel(ref: PhysicsSourceRef): string {
  const source = physicsSource(ref.id)
  if (!source) return `${ref.id}, ${ref.locator}`
  const authors = source.authors.join(', ')
  const edition = source.edition ? ` (${source.edition}${/edition$/i.test(source.edition) ? '' : ' ed.'})` : ''
  return `${authors}, ${source.title}${edition}, ${ref.locator}`
}
