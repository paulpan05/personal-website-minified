import type { ArtCitationFields, ArtUnit } from './types'

/**
 * Pure validation gates for Art content, shared by tests/art.spec.ts
 * (which mutation-proves each pattern with known-bad fixtures) and
 * available to the content pipeline. No I/O here.
 */

/**
 * Disclosure-absence pattern: review-status / authorship-disclosure
 * wording must not appear in Art data, UI, cards, quiz, practice,
 * slides, or transcripts. Image credit lines and license names are
 * not disclosures and must not trip this — fixtures in the spec
 * prove both directions.
 */
export const ART_DISCLOSURE_PATTERN =
  /AI[- ]drafted|AI[- ]generated|not human-reviewed|not yet (owner-)?reviewed|awaiting (owner )?review|needs[- ]review|review pending|pending review|unreviewed|not reviewed|review-pending/i

export function disclosureHits(text: string): string[] {
  const hits: string[] = []
  const re = new RegExp(ART_DISCLOSURE_PATTERN.source, 'gi')
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) hits.push(m[0])
  return hits
}

/**
 * Citation XOR: every assessable item carries exactly one of
 * sourceRefs (with locators, resolving into the source registry)
 * or a labeled synthesis justification. Returns error strings.
 */
export function citationErrors(
  item: ArtCitationFields,
  where: string,
  sourceIds: ReadonlySet<string>,
): string[] {
  const errors: string[] = []
  const hasRefs = Boolean(item.sourceRefs?.length)
  const hasSynthesis = Boolean(item.synthesis?.trim())
  if (hasRefs === hasSynthesis) {
    errors.push(
      `${where}: must carry exactly one of sourceRefs / synthesis (refs=${hasRefs}, synthesis=${hasSynthesis})`,
    )
  }
  for (const ref of item.sourceRefs ?? []) {
    if (!sourceIds.has(ref.source)) {
      errors.push(`${where}: unknown source "${ref.source}"`)
    }
    if (!ref.locator?.trim()) {
      errors.push(`${where}: source "${ref.source}" without locator`)
    }
  }
  return errors
}

export function unitCitationErrors(
  unit: ArtUnit,
  sourceIds: ReadonlySet<string>,
): string[] {
  const errors: string[] = []
  unit.study.forEach((section, si) =>
    section.bullets.forEach((bullet, bi) =>
      errors.push(
        ...citationErrors(bullet, `${unit.id} study[${si}].bullets[${bi}]`, sourceIds),
      ),
    ),
  )
  unit.cards.forEach((card, i) =>
    errors.push(...citationErrors(card, `${unit.id} cards[${i}]`, sourceIds)),
  )
  unit.quiz.forEach((item, i) =>
    errors.push(...citationErrors(item, `${unit.id} quiz[${i}]`, sourceIds)),
  )
  return errors
}
