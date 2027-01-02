/**
 * Reader-facing text hygiene for data-derived Art copy.
 *
 * Visual specs/captions/alt drafts and hosted-image descriptions
 * were authored alongside production instructions ("CC0 candidate
 * only; verify per-image rights record before use", "spec
 * partial", "not in pool", hosting conditions). Those build notes
 * must never reach a reader, while the descriptive remainder —
 * what the work is, what to look for, genuine credits — must.
 *
 * `readerText` therefore excises production phrases inline first
 * (keeping the descriptive text around them), then drops any
 * remaining clause that is purely a production instruction.
 * Text with no production wording is returned untouched, so
 * ordinary prose, dimensions, and punctuation are never rewritten.
 *
 * The import pipeline (scripts/import-art-content.mjs) applies the
 * same rules when regenerating unit data, so a re-import lands
 * clean at the source; this render-layer pass covers records that
 * arrive through other pipelines (hosted-image descriptions).
 * scripts/art-production-wording-gate.mjs bans these phrases from
 * reader-facing Art source copy.
 */

const PRODUCTION_HINT =
  /synthesis:|candidate|verify|at build|production defect|spec partial|not in pool|IIIF|host only|describe[ -]and[ -]link|protocol screen|restrictive terms|stated in caption|caption required|no sacred|no restricted|sacred-flagged|not given in API|cleared substitute|held for .* review/i

/** Inline production phrases removed, descriptive remainder kept. */
const EXCISE: RegExp[] = [
  /^\s*Synthesis:\s*/i,
  /\s+Host only if\b.*$/i,
  /,?\s*so describe and link\b.*$/i,
  /,?\s*describe-and-link\b[^,;.]*/i,
  /\([^)]*\b(?:spec partial|IIIF|not in pool)\b[^)]*\)/i,
  /\(not given in API record\)/i,
  /,?\s*\b(?:CC0\/PD\/CC BY|CC0\/PD|CC0|CC|PD|museum|library\/museum|library|public domain|rights-checked)\s+candidate(?:\s+only)?(?:\s+with\s+(?:licence|license|panorama|restrictive terms)[^,;.]*)?/i,
  /,?\s*\bcandidate only\b(?:\s+with\s+(?:licence|license)[^,;.]*)?/i,
  /\bCC0\/PD candidate:\s*/i,
  /,?\s*(?:and\s+)?(?:[\w-]+-use\s+)?protocol screen\b[^,;.]*/i,
  /,\s*no (?:sacred|restricted|human remains|identifiable children)\b[^;.]*/i,
  /,?\s*verify (?:per[- ]\w+|license|licence)\b[^,;.]*/i,
  /\s+and is not a cleared substitute\b/i,
  /,?\s*\bat build\b/i,
]

/** Clauses that are purely production instructions, dropped whole. */
const CLAUSE_DROP: RegExp[] = [
  /^host only if\b.*$/i,
  /^otherwise describe and link\b.*$/i,
  /^verify\b.*$/i,
  /^.*\bproduction defect\b.*$/i,
  /^.*\bspec partial\b.*$/i,
  /^.*\bnot in pool\b.*$/i,
  /^.*\bheld for\b.*\breview\b.*$/i,
  /^.*\bdescribe and link\b.*$/i,
  /^.*\brestrictive terms\b.*$/i,
  /^.*\bCC0 alone insufficient\b.*$/i,
  /^.*\bstated in caption\b.*$/i,
  /^.*\bcaption required\b.*$/i,
  /^no (?:sacred|restricted|human remains|identifiable children)\b.*$/i,
  /^avoid works\b.*$/i,
  /^.*\bsacred-flagged\b.*$/i,
  /^.*\bcandidate verified\b.*$/i,
  /^.*\bprotocol screen\b.*$/i,
]

export function readerText(text: string): string {
  if (!text || !PRODUCTION_HINT.test(text)) return text
  const sentences: string[] = []
  for (const sentence of text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+/)) {
    const kept: string[] = []
    for (const clause of sentence.split(';')) {
      let core = clause.trim().replace(/\.$/, '')
      for (const pattern of EXCISE) core = core.replace(pattern, '')
      core = core
        .replace(/\s+/g, ' ')
        .replace(/\s+([,.;])/g, '$1')
        .replace(/,\s*,/g, ',')
        .replace(/^[\s,]+|[\s,]+$/g, '')
      if (!core) continue
      if (CLAUSE_DROP.some((pattern) => pattern.test(core))) continue
      kept.push(core)
    }
    if (kept.length > 0) {
      let joined = kept.join('; ')
      if (/[.!?]$/.test(sentence.trim())) joined += '.'
      sentences.push(joined)
    }
  }
  const result = sentences.join(' ')
  return result ? result[0].toUpperCase() + result.slice(1) : result
}
