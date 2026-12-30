/**
 * Learner-facing text cleanup (Batch E, F-65/F-69).
 *
 * Source data keeps full provenance: synthesis justifications name
 * the internal unit slug they were written for ("Original synthesis
 * for gpu-architecture-roofline: …"). Slugs are production
 * identifiers, not learner vocabulary, so rendering strips them and
 * leaves a plain provenance label plus the justification's substance.
 * The data itself is unchanged (citation checks still see it).
 */

/** A kebab-case slug with at least two hyphens, e.g. a unit id. */
const SLUG = '[a-z0-9]+(?:-[a-z0-9]+){2,}'

export function learnerSynthesisText(justification: string): string {
  let body = justification.trim()
  // "Original <qualifier> synthesis for <slug>: …" / "… synthesis: …"
  body = body.replace(
    new RegExp(
      `^Original\\s+(?:[\\w-]+\\s+)*?synthesis(?:\\s+for\\s+${SLUG})?\\s*[:;,]?\\s*`,
      'i',
    ),
    '',
  )
  // "Synthesis: …" (the label is added back below, once).
  body = body.replace(/^Synthesis:\s*/i, '')
  // Internal honesty-label parentheticals.
  body = body.replace(/\s*\(honesty label\)\.?/gi, '')
  // Any remaining "for <slug>" provenance tail.
  body = body.replace(new RegExp(`\\s+for\\s+${SLUG}\\b`, 'g'), '')
  body = body.trim().replace(/^[:;,]\s*/, '')
  if (!body) {
    return 'Original synthesis: written for this unit; no single source states it directly.'
  }
  const sentence = body.charAt(0).toUpperCase() + body.slice(1)
  return `Original synthesis: ${sentence}`
}

/** "gpu-architecture-roofline" -> "Gpu Architecture Roofline" (title fallback). */
export function humanizeSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) =>
      word.length <= 3 && /^[a-z]+$/.test(word)
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ')
}

const TAB_LABELS: Record<string, string> = {
  today: 'Today',
  learn: 'Learn',
  cards: 'Flashcards',
  quiz: 'Quiz',
  practice: 'Practice',
  reference: 'Reference',
  visualize: 'Visualize',
}

/**
 * Unique document title for a section page from its query state
 * (F-66): tabs, units, families, languages, and platforms were all
 * indistinguishable in browser history/tabs. Canonical stays the
 * bare route; only the title varies.
 */
export function sectionPageTitle(
  sectionLabel: string,
  params: {
    tab?: string | string[]
    unit?: string | string[]
    family?: string | string[]
    language?: string | string[]
    platform?: string | string[]
  },
): string {
  const one = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value
  const parts: string[] = []
  const unit = one(params.unit)
  const family = one(params.family)
  const language = one(params.language)
  const platform = one(params.platform)
  const tab = one(params.tab)
  if (unit) parts.push(humanizeSlug(unit))
  if (family) parts.push(humanizeSlug(family))
  if (platform) parts.push(humanizeSlug(platform))
  if (language) parts.push(humanizeSlug(language))
  if (tab && TAB_LABELS[tab]) parts.push(TAB_LABELS[tab])
  return [...parts, sectionLabel, 'Study Hub'].join(' — ')
}
