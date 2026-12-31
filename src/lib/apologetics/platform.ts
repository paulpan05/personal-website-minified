import type {
  ApologeticsCard,
  ApologeticsUnit,
  ArgumentSectionId,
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
    note: 'Begin with what giving reasons is for, and what it is not.',
  },
  {
    unitId: 'foundations-ethics-tone',
    note: 'Learn to stay kind and truthful when a talk gets hard.',
  },
  {
    unitId: 'resurrection-empty-tomb-appearances',
    note: 'The centre of the Christian claim, and the evidence people cite.',
  },
  {
    unitId: 'logical-vs-evidential-evil',
    note: 'Face the suffering question without looking away.',
  },
  {
    unitId: 'scripture-canon-formation',
    note: 'How the list of Bible books came to be.',
  },
  {
    unitId: 'islam-quran-jesus',
    note: 'Meet one other faith as its followers describe it.',
  },
  {
    unitId: 'three-sentence-two-minute-responses',
    note: 'Practise short answers you can actually say.',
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
}

/**
 * One diagram edge per claim connection, in authored order:
 * from → relation → to, with the alternative explanation.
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

/* --------------------- Entry-quiz cue gate ---------------------- */

/**
 * Derived entry-quiz cue errors (final-audit fix). The derived
 * entry quiz once gave its key away three ways: "that that"
 * duplication only in the correct option (23-31 units), the
 * correct option uniquely shortest (45 of 70), and feedback
 * asserting every claim to avoid was an overclaim. This gate
 * scans every unit's derived entry quiz and fails on any of:
 * a duplicated adjacent word in any option, non-uniform
 * terminal punctuation, semicolon/question/exclamation marks
 * the derivation should have normalised away, the correct
 * option uniquely shortest or longest, or stem/feedback
 * language that misdescribes the claim to avoid as an
 * overclaim. Enforced by tests/apologetics.spec.ts over all
 * units, including known-bad mutations of each class.
 */
export function entryQuizCueErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  for (const unit of units) {
    const quiz = unit.quiz.find((q) => q.id === `${unit.id}-entry-quiz`)
    if (!quiz) {
      errors.push(`${unit.id}: derived entry quiz missing`)
      continue
    }
    if (quiz.options.length !== 3) {
      errors.push(`${unit.id}: entry quiz has ${quiz.options.length} options`)
      continue
    }
    for (const option of quiz.options) {
      const dup = option.match(/\b([A-Za-z]{2,})[-\s]+\1\b/i)
      if (dup) {
        errors.push(
          `${unit.id}: entry quiz option has duplicated word "${dup[0]}"`,
        )
      }
      if (/[;?!]/.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option has unnormalised punctuation: ${option}`,
        )
      }
    }
    const terminals = new Set(
      quiz.options.map((option) => option.trim().slice(-1)),
    )
    if (terminals.size !== 1 || !terminals.has('.')) {
      errors.push(
        `${unit.id}: entry quiz options do not share uniform terminal punctuation`,
      )
    }
    const lengths = quiz.options.map((option) => option.length)
    const correctLength = lengths[quiz.correct]
    const otherLengths = lengths.filter((_, i) => i !== quiz.correct)
    if (otherLengths.every((length) => correctLength < length)) {
      errors.push(`${unit.id}: entry quiz correct option is uniquely shortest`)
    }
    if (otherLengths.every((length) => correctLength > length)) {
      errors.push(`${unit.id}: entry quiz correct option is uniquely longest`)
    }
    if (/overstat|overclaim/i.test(quiz.question)) {
      errors.push(`${unit.id}: entry quiz stem misdescribes the claim to avoid`)
    }
    if (!quiz.explanation.startsWith('That is the claim to avoid.')) {
      errors.push(
        `${unit.id}: entry quiz feedback is not the neutral claim-to-avoid wording`,
      )
    }
    if (/overclaims what the evidence shows/i.test(quiz.explanation)) {
      errors.push(`${unit.id}: entry quiz feedback asserts an overclaim`)
    }
  }
  return errors
}

/* -------------------- Rubric guidance gate ---------------------- */

/**
 * Practice-rubric pairing errors (final-audit fix). All 140
 * rubrics once paired prompt-specific criteria with the same
 * eight fixed guidance lines, whatever the criterion said:
 * the gentleness gate sat on substantive criteria, and the
 * guidance asked users to sort claims into categories in a
 * scored view. Guidance is now derived from the criterion
 * text (build.ts) and gentleness is its own gate criterion.
 * This gate fails on: guidance that does not quote its own
 * criterion (the pairing proof), claim-category sorting
 * language in guidance or answer-section placeholders, a
 * missing/duplicated gate, or a gate whose criterion is not
 * about gentleness. Enforced by tests/apologetics.spec.ts,
 * including known-bad mutations.
 */
const CLAIM_CATEGORY_LANGUAGE =
  /\b(?:biblical claim|historical datum|consensus claim|inference\/prior)\b/i

export function rubricGuidanceErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  for (const unit of units) {
    for (const prompt of unit.prompts) {
      for (const section of prompt.answerSections ?? []) {
        if (CLAIM_CATEGORY_LANGUAGE.test(section.placeholder ?? '')) {
          errors.push(
            `${prompt.id}: answer placeholder asks for claim-category sorting`,
          )
        }
      }
    }
    for (const rubric of unit.rubrics) {
      const gates = rubric.criteria.filter((c) => c.gate)
      if (gates.length !== 1) {
        errors.push(
          `${rubric.promptId}: rubric has ${gates.length} gate criteria`,
        )
      }
      for (const criterion of rubric.criteria) {
        const quoted = criterion.criterion.trim().replace(/[.!?]+$/, '')
        if (!criterion.guidance.includes(`“${quoted}.”`)) {
          errors.push(
            `${criterion.id}: guidance does not quote its own criterion`,
          )
        }
        // Test the guidance's own wording, not the quoted
        // criterion: a criterion may mention e.g. "every
        // biblical claim" as ordinary prose, which is not
        // category sorting.
        const guidanceOwnWording = criterion.guidance.replace(
          `“${quoted}.”`,
          '',
        )
        if (CLAIM_CATEGORY_LANGUAGE.test(guidanceOwnWording)) {
          errors.push(
            `${criterion.id}: guidance asks for claim-category sorting`,
          )
        }
        if (criterion.gate) {
          if (!/gentle/i.test(criterion.criterion)) {
            errors.push(
              `${criterion.id}: gate criterion is not about gentleness`,
            )
          }
          if (!/gentleness/i.test(criterion.guidance)) {
            errors.push(`${criterion.id}: gate guidance omits gentleness`)
          }
          if (criterion.section !== 'tone') {
            errors.push(`${criterion.id}: gate is not in the tone section`)
          }
        }
      }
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

