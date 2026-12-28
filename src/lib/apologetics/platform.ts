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

/* --------------------------- Start here --------------------------- */

/**
 * The first-month path (human-first rebuild, Dec 28 2026): a
 * named order for a beginner, one unit a week or so. Ids are
 * resolved against unit data at render; a missing id is a test
 * failure, never a silent hole. Reading time is derived from
 * the entry layer's word count, not hand-stated.
 */
export const START_HERE: ReadonlyArray<{ unitId: string; note: string }> = [
  {
    unitId: 'foundations-what-apologetics-is',
    note: 'What this is for, and what it is not.',
  },
  {
    unitId: 'foundations-ethics-tone',
    note: 'How to stay gentle and honest under pressure.',
  },
  {
    unitId: 'resurrection-empty-tomb-appearances',
    note: 'The centre of the faith, and the evidence for it.',
  },
  {
    unitId: 'logical-vs-evidential-evil',
    note: 'The hardest objection, faced without flinching.',
  },
  {
    unitId: 'scripture-canon-formation',
    note: '“Didn’t the church just pick the books it liked?”',
  },
  {
    unitId: 'islam-quran-jesus',
    note: 'One other faith, stated as its followers would.',
  },
  {
    unitId: 'three-sentence-two-minute-responses',
    note: 'Saying it briefly, kindly, and well.',
  },
]

/** Honest reading-time estimate for an entry layer, in minutes. */
export function entryReadingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 180))
}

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

/* ------------------ Retired verdict bullet ------------------ */

/**
 * Heading of the AI weight-stamped verdict bullet each unit
 * landed in honest limits before the human-first rebuild
 * (Dec 28, 2026). The bullet stays in the data as provenance
 * (coverage claims map to it), but it is never rendered: the
 * entry layer's plain "Where this lands" replaces it, because
 * a weight stamp from one AI model — training priors included,
 * unmeasured — does not serve a lay reader. The summary map at
 * /apologetics/overall-verdict likewise carries no aggregate
 * score. Do not re-render this bullet.
 */
export const UNIT_VERDICT_HEADING =
  'Verdict — which side is more likely right'
