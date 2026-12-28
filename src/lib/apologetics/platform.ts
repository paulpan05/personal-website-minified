import type {
  ApologeticsCard,
  ApologeticsUnit,
  ArgumentSectionId,
  ClaimStatus,
} from '@/lib/apologetics/types'

/**
 * Derived platform indexes for Apologetics (objection finder,
 * argument maps, cross-unit review). Everything here is computed
 * from the unit data at call time — there is no hand-maintained
 * list to drift from `unit.objections` / `unit.connections` /
 * `unit.cards`. Pure and dependency-free so tests can exercise it
 * directly (tests/apologetics.spec.ts).
 */

/* ------------------------- Objection finder ------------------------- */

export interface ObjectionIndexEntry {
  unitId: string
  unitTitle: string
  trackId: ApologeticsUnit['trackId']
  /** What a person actually says. */
  says: string
  setting: string
  /** Three-sentence response. */
  response: string
  sectionId: ArgumentSectionId
  sectionTitle: string
  /** Unit page anchor for the section this objection points at. */
  href: string
}

/** Anchor id rendered on each argument section of a unit page. */
export function argumentSectionAnchor(sectionId: ArgumentSectionId): string {
  return `section-${sectionId}`
}

/**
 * Every unit's objections, flattened in curriculum order. Count is
 * derived: it always equals the sum of `unit.objections.length`
 * over the units passed in (enforced by test, incl. a mutation
 * that drops a unit).
 */
export function objectionIndex(
  units: readonly ApologeticsUnit[],
): ObjectionIndexEntry[] {
  return units.flatMap((unit) =>
    (unit.objections ?? []).map((objection) => ({
      unitId: unit.id,
      unitTitle: unit.title,
      trackId: unit.trackId,
      says: objection.says,
      setting: objection.setting,
      response: objection.response,
      sectionId: objection.sectionId,
      sectionTitle:
        unit.sections.find((s) => s.id === objection.sectionId)?.title ??
        objection.sectionId,
      href: `/apologetics/${unit.id}#${argumentSectionAnchor(objection.sectionId)}`,
    })),
  )
}

/** Distinct settings present in the index, derived, sorted. */
export function objectionSettings(
  index: readonly ObjectionIndexEntry[],
): string[] {
  return [...new Set(index.map((entry) => entry.setting))].sort((a, b) =>
    a.localeCompare(b),
  )
}

/**
 * Filter by free text against what the person says and against
 * the setting (every whitespace-separated term must match,
 * case-insensitive). Settings in the data are descriptive
 * sentences, mostly unique per objection, so setting filtering
 * is text matching ("classroom", "friend", "pastoral") rather
 * than a dropdown of near-singletons. Empty query/setting = no
 * filter on that field.
 */
export function filterObjections(
  index: readonly ObjectionIndexEntry[],
  query: string,
  setting: string,
): ObjectionIndexEntry[] {
  const terms = (text: string) =>
    text.toLowerCase().split(/\s+/).filter(Boolean)
  const saysTerms = terms(query)
  const settingTerms = terms(setting)
  return index.filter((entry) => {
    const says = entry.says.toLowerCase()
    const entrySetting = entry.setting.toLowerCase()
    return (
      saysTerms.every((term) => says.includes(term)) &&
      settingTerms.every((term) => entrySetting.includes(term))
    )
  })
}

/* -------------------------- Argument maps --------------------------- */

export interface ArgumentMapEdge {
  from: string
  to: string
  relation: string
  alternative: string
  status: ClaimStatus
}

/**
 * One diagram edge per claim connection, in authored order:
 * from → relation → to, with the graded alternative explanation.
 * Derived from `unit.connections`; units without connections get
 * an empty map (rendered as no map, never a fabricated one).
 */
export function argumentMapEdges(
  unit: ApologeticsUnit,
): ArgumentMapEdge[] {
  return (unit.connections ?? []).map((c) => ({
    from: c.from,
    to: c.to,
    relation: c.relation,
    alternative: c.alternative,
    status: c.status,
  }))
}

/* ---------------------- Repeated-label gate ----------------------- */

/**
 * Rendered-label duplication errors (owner-caught Dec 26, 2026:
 * "Alternative: Alternative: ..." on unit pages). The UI renders
 * fixed labels before some data values ("Alternative:" before a
 * connection's alternative, "Question:" before a unit's question,
 * a bullet's heading above its text), so a value that repeats its
 * own label reads as a duplicated word. Also flags adjacent
 * duplicated words in rendered unit text, with a named allowlist
 * for legitimate cases (Euthyphro "the good good", "anti-steelman
 * steelman"). Enforced by tests/apologetics.spec.ts, including
 * known-bad mutations.
 */
const DUPLICATED_WORD_ALLOWLIST = [
  'good good',
  'steelman steelman',
  'ii ii', // Aquinas, Summa Theologiae II-II
]

export function repeatedLabelErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  const checkAdjacent = (unitId: string, where: string, text: string) => {
    for (const m of text.matchAll(/\b([A-Za-z]{2,})[-\s]+\1\b/gi)) {
      const pair = `${m[1].toLowerCase()} ${m[1].toLowerCase()}`
      if (!DUPLICATED_WORD_ALLOWLIST.includes(pair)) {
        errors.push(`${unitId} ${where}: duplicated word "${pair}"`)
      }
    }
  }
  for (const unit of units) {
    if (/^question:/i.test(unit.question.trim())) {
      errors.push(`${unit.id}: question repeats its rendered label`)
    }
    checkAdjacent(unit.id, 'question', unit.question)
    for (const section of unit.sections) {
      for (const bullet of section.bullets) {
        const headingWord = bullet.heading?.trim().split(/[\s—–-]+/)[0]
        if (
          headingWord &&
          new RegExp(`^${headingWord}:`, 'i').test(bullet.text.trim())
        ) {
          errors.push(
            `${unit.id} ${section.id}: bullet text repeats heading label "${headingWord}:"`,
          )
        }
        checkAdjacent(unit.id, section.id, bullet.text)
      }
    }
    for (const c of unit.connections ?? []) {
      if (/^alternative:/i.test(c.alternative.trim())) {
        errors.push(
          `${unit.id}: alternative repeats its rendered label (${c.from} -> ${c.to})`,
        )
      }
      checkAdjacent(unit.id, 'connection alternative', c.alternative)
      checkAdjacent(unit.id, 'connection relation', c.relation)
    }
  }
  return errors
}

/* --------------------------- Review queue --------------------------- */

/** Every unit's cards as one cross-unit pool, curriculum order. */
export function apologeticsCardPool(
  units: readonly ApologeticsUnit[],
): ApologeticsCard[] {
  return units.flatMap((unit) => unit.cards)
}

/* ----------------------- Overall verdict -------------------------- */

/** Heading of the verdict bullet every unit lands in honest limits. */
export const UNIT_VERDICT_HEADING =
  'Verdict — which side is more likely right'

/**
 * Sections that carry evidential weight for the overall verdict.
 * `how-to-say-it` is practice script, excluded from the blind
 * judge's input package as a derivative (like cards and quiz).
 */
export const OVERALL_VERDICT_EVIDENCE_SECTIONS: readonly ArgumentSectionId[] =
  ['objection', 'biblical-case', 'evidence', 'honest-limits']

export interface UnitVerdictEntry {
  unitId: string
  unitTitle: string
  trackId: ApologeticsUnit['trackId']
  /** Verdict bullet text, direction and weight as landed. */
  verdict: string
  status: ClaimStatus
  /** Unit page anchor for the honest-limits section. */
  href: string
}

/**
 * Every unit's verdict bullet, in curriculum order. Derived from
 * unit data: a unit without exactly one verdict bullet contributes
 * no entry, which the content test treats as a failure (the count
 * must equal the unit count).
 */
export function unitVerdictIndex(
  units: readonly ApologeticsUnit[],
): UnitVerdictEntry[] {
  const entries: UnitVerdictEntry[] = []
  for (const unit of units) {
    const verdicts = unit.sections.flatMap((section) =>
      section.bullets.filter((b) => b.heading === UNIT_VERDICT_HEADING),
    )
    if (verdicts.length !== 1) continue
    entries.push({
      unitId: unit.id,
      unitTitle: unit.title,
      trackId: unit.trackId,
      verdict: verdicts[0].text,
      status: verdicts[0].status,
      href: `/apologetics/${unit.id}#${argumentSectionAnchor('honest-limits')}`,
    })
  }
  return entries
}

export interface OverallVerdictInputStats {
  units: number
  evidenceBullets: number
  citations: number
  distinctSources: number
}

/**
 * Size of the evidence package the overall verdict was judged from,
 * derived from current unit data so the page copy cannot go stale
 * silently (a changed count means the verdict should be re-judged).
 */
export function overallVerdictInputStats(
  units: readonly ApologeticsUnit[],
): OverallVerdictInputStats {
  let evidenceBullets = 0
  let citations = 0
  const sources = new Set<string>()
  for (const unit of units) {
    for (const section of unit.sections) {
      if (!OVERALL_VERDICT_EVIDENCE_SECTIONS.includes(section.id)) continue
      for (const bullet of section.bullets) {
        evidenceBullets += 1
        for (const ref of bullet.sourceRefs ?? []) {
          citations += 1
          sources.add(ref.sourceId)
        }
      }
    }
  }
  return {
    units: units.length,
    evidenceBullets,
    citations,
    distinctSources: sources.size,
  }
}

/**
 * Bibliography ids (S1, S2, …) as assigned in the blind judge's
 * input package: first-citation order over the evidence sections,
 * in curriculum order. Lets the page resolve the judge's [S…]
 * citations back to registry sources. Derived, never hand-listed;
 * if unit data changes the ids shift, which is exactly why the
 * overall verdict must then be re-judged rather than patched.
 */
export function overallVerdictSourceIndex(
  units: readonly ApologeticsUnit[],
): Map<string, string> {
  const index = new Map<string, string>()
  const seen = new Set<string>()
  for (const unit of units) {
    for (const section of unit.sections) {
      if (!OVERALL_VERDICT_EVIDENCE_SECTIONS.includes(section.id)) continue
      for (const bullet of section.bullets) {
        for (const ref of bullet.sourceRefs ?? []) {
          if (seen.has(ref.sourceId)) continue
          seen.add(ref.sourceId)
          index.set(`S${index.size + 1}`, ref.sourceId)
        }
      }
    }
  }
  return index
}

/**
 * Bibliography ids cited in a text, expanding ranges (S200–S201)
 * and comma lists, in first-mention order.
 */
export function citedBibliographyIds(text: string): string[] {
  const ids: string[] = []
  const push = (n: number) => {
    const id = `S${n}`
    if (!ids.includes(id)) ids.push(id)
  }
  for (const bracket of text.matchAll(/\[([^\]]*S\d[^\]]*)\]/g)) {
    for (const part of bracket[1].split(',')) {
      const range = part.trim().match(/^S(\d+)[–-]S(\d+)$/)
      if (range) {
        for (let n = Number(range[1]); n <= Number(range[2]); n++) push(n)
        continue
      }
      const single = part.trim().match(/^S(\d+)$/)
      if (single) push(Number(single[1]))
    }
  }
  return ids
}
