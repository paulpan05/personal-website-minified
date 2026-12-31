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
