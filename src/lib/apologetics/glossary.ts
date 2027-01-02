import { loadContentObject } from '../content-store'
import { APOLOGETICS_CONTENT_PIN } from './meta'

/**
 * Plain-English glossary (generate-all-new, Dec 28, 2026).
 * Aggregated from the terms the new units actually use; each
 * definition is one plain line, tradition-neutral. The
 * readability gate fails any entry or study text that uses a
 * watch-list term not defined here. Terms ship as a static
 * asset (public/apologetics-content/glossary.json), loaded
 * server-side and passed as props — never imported.
 */

export interface GlossaryTerm {
  term: string
  /** Other surface forms that count as this term. */
  aliases?: string[]
  /**
   * Polysemous ordinary words whose definition is one technical
   * sense (person, nature, sound, defense, witness, judgment…):
   * only display the definition on these units, where the entry
   * actually uses that sense. Elsewhere the word is ordinary
   * English and the technical definition would mislead.
   */
  units?: string[]
  definition: string
}

/** Lookup by lowercased term or alias. */
export function glossaryByTerm(
  terms: readonly GlossaryTerm[],
): ReadonlyMap<string, GlossaryTerm> {
  return new Map(
    terms.flatMap((entry) => [
      [entry.term.toLowerCase(), entry] as const,
      ...(entry.aliases ?? []).map(
        (alias) => [alias.toLowerCase(), entry] as const,
      ),
    ]),
  )
}

/** Glossary terms, server-side only. */
export async function loadApologeticsGlossary(): Promise<GlossaryTerm[]> {
  const data = await loadContentObject<{ terms: GlossaryTerm[] }>(
    APOLOGETICS_CONTENT_PIN,
    'glossary.json',
  )
  return data.terms
}
