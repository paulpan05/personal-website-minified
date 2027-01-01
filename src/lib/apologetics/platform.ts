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

/* ------------------- Label/body agreement gate ------------------- */

/**
 * Label/body/reading agreement (all-sites label audit, Jan 1
 * 2027). A unit's title, slug, and question must describe the
 * body that follows, and every "go deeper" reading entry must
 * be topically connected to that body. The inventory that
 * motivated this gate found reading lists carrying sources
 * from other units (a hell anthology and a pluralism defence
 * on the doubt unit), a survey unit whose reading omitted two
 * of its five named traditions, and a science/faith unit whose
 * title never named its domain. Token overlap cannot judge
 * topicality the way a reader can, so this gate catches gross
 * mismatch only: a swapped title/slug/question, or a reading
 * entry sharing no content word with the unit at all. Semantic
 * fit remains an inventory/read responsibility. Enforced by
 * tests/apologetics.spec.ts over all units, including
 * known-bad mutations.
 */
const LABEL_STOPWORDS = new Set(
  (
    'the a an and or of to in on for with as is are was were be by at ' +
    'from that this it its we our you your not no do does did can could ' +
    'will would should may might than then so such into about over under ' +
    'between through before after what when where which who whom how why ' +
    'all any each other some more most much many own same only also just vs'
  ).split(' '),
)
const LABEL_GENERIC = new Set([
  'faith', 'christian', 'christians', 'god', 'jesus', 'christ', 'bible',
  'biblical', 'religion', 'religious', 'theology', 'theological',
  'edition', 'press', 'university', 'oxford', 'cambridge', 'stanford',
  'encyclopedia', 'philosophy', 'introduction', 'handbook', 'companion',
  'reader', 'views', 'view',
])
const LABEL_SYNONYMS: Record<string, string> = {
  bibl: 'bible',
  rebirth: 'reincarnation',
}
function labelStem(word: string): string {
  let w = word
    .replace(/ational$/, 'ation')
    .replace(/ies$/, 'y')
    .replace(/ical$/, '')
    .replace(/ology$/, 'olog')
    .replace(/(ingly|edly|ing|ed|es|ism|ist|ity|s)$/, '')
  return LABEL_SYNONYMS[w] ?? w
}
function labelTokens(text: string): string[] {
  const norm = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['\u2019]/g, '')
  return [
    ...new Set(
      norm
        .replace(/[^a-z0-9 ]/g, ' ')
        .split(/\s+/)
        .filter(
          (w) => w.length > 2 && !LABEL_STOPWORDS.has(w) && !/^\d+$/.test(w),
        )
        .map(labelStem),
    ),
  ]
}
function unitBodyTokens(unit: ApologeticsUnit): Set<string> {
  const e = unit.entry
  return new Set(
    labelTokens(
      [
        unit.summary,
        e?.invitation ?? '',
        e?.whyItMatters ?? '',
        e?.friendSays ?? '',
        e?.shortAnswer ?? '',
        ...(e?.canSay ?? []),
        ...(e?.shouldNotClaim ?? []),
        e?.sixtySeconds ?? '',
        e?.whereThisLands ?? '',
        ...unit.sections.flatMap((s) =>
          s.bullets.map((b) => `${b.heading ?? ''} ${b.text}`),
        ),
        ...unit.cards.map((c) => `${c.front} ${c.back}`),
      ].join(' '),
    ),
  )
}
export function labelAgreementErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  for (const unit of units) {
    const body = unitBodyTokens(unit)
    const checkLabel = (where: string, label: string, minRatio: number) => {
      const tokens = labelTokens(label).filter((w) => w !== 'foundation')
      if (tokens.length === 0) return
      const hits = tokens.filter((w) => body.has(w))
      if (hits.length === 0 || hits.length / tokens.length < minRatio) {
        errors.push(
          `${unit.id} ${where}: label "${label}" shares ` +
            `${hits.length}/${tokens.length} content words with the body ` +
            `(missing: ${tokens.filter((w) => !body.has(w)).join(', ')})`,
        )
      }
    }
    checkLabel('title', unit.title, 1 / 3)
    checkLabel('slug', unit.id.replace(/-/g, ' '), 1 / 3)
    checkLabel('question', unit.question, 0.4)
    for (const source of unit.sources) {
      if (/berean standard bible/i.test(source.title)) continue
      if (!source.title.trim() || !source.note.trim()) {
        errors.push(`${unit.id} reading: empty title or note`)
        continue
      }
      const readingTokens = [
        ...labelTokens(source.title.replace(/\([^)]*\)/g, ' ')),
        ...labelTokens(source.note),
      ].filter((w) => !LABEL_GENERIC.has(w))
      if (
        readingTokens.length > 0 &&
        !readingTokens.some((w) => body.has(w))
      ) {
        errors.push(
          `${unit.id} reading: "${source.title}" shares no content ` +
            `word with the unit body`,
        )
      }
    }
  }
  return errors
}

/* --------------------- Entry-quiz cue gate ---------------------- */

/**
 * Absolute words whose presence must not cue a quiz key
 * (audit2: entry-quiz key 44% vs safe 17% under the framed
 * design; regular-quiz key 11.7% vs distractor 38.3%).
 * Same list the entry-quiz derivation balances on
 * (content.ts ABSOLUTE_WORDS).
 */
const ABSOLUTE_WORDS =
  /\b(?:every|only|never|always|all|none|no|entirely|completely|exactly|nothing|nobody|everyone|anyone|anything|everything)\b/i

/**
 * Derived entry-quiz cue errors. Options are verbatim claims
 * (audit2): the old framed derivation broke clauses in
 * 18/70 units and absolute words cued the key. This gate
 * scans every unit's derived entry quiz and fails on any
 * of: a duplicated adjacent word, question/exclamation
 * marks (semicolons are legitimate in verbatim claims), a
 * framed clause instead of a verbatim claim ("The claim
 * that precise probability figures nobody has verified."),
 * a conjunction opener after a frame ("Claiming that but
 * we confess a Creator…"), a dangling pronoun ending
 * ("…remain unsure about it."), a lower-cased proper name
 * ("richard Carrier argues…"), a first-person speech act
 * ("I want to hear more about what shaped that view…"), an
 * option opening "That " (form cue: keys 30/70, safe
 * 0/140), an option not starting capitalised, the retired
 * conversational filler adjuncts, non-uniform terminal
 * punctuation, a truncated option (sentence splitting on a
 * decimal/initial: "...an earth about 4.", "Graham Oppy,
 * J."), near-duplicate options saying the same thing twice
 * (Codex audit2 prosperity pair, content-word Jaccard
 * 0.40), a skewed key length-rank distribution,
 * absolute-word or "we confess" rates that differ between
 * key and distractors, a single stem type (Codex audit2:
 * 70/70 asked which claim to avoid; the derivation now
 * mixes avoid-type and safe-type stems), feedback that
 * does not name the key claim or whose polarity mismatches
 * the stem, or stem/feedback language that misdescribes
 * the claim to avoid as an overclaim. Enforced by
 * tests/apologetics.spec.ts over all units, including
 * known-bad mutations of each class.
 */
/** Content-word Jaccard similarity; same measure the
 * derivation penalises (content.ts optionSimilarity). */
function optionSimilarity(a: string, b: string): number {
  const tokens = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, ' ')
        .split(/\s+/)
        .filter(
          (w) =>
            w.length > 2 &&
            !['the', 'and', 'that', 'with', 'from', 'this', 'what', 'which'].includes(w),
        ),
    )
  const A = tokens(a)
  const B = tokens(b)
  const shared = [...A].filter((w) => B.has(w)).length
  return shared / (A.size + B.size - shared)
}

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
      if (/[?!]/.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option has unnormalised punctuation: ${option}`,
        )
      }
      // Framed clause, not a verbatim claim (audit2:
      // "The claim that precise probability figures nobody
      // has verified." — a fragment with no main verb).
      if (/^(?:The claim that|Claiming that|Saying that)\b/.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option is a framed clause, not a verbatim claim: ${option}`,
        )
      }
      // Conjunction opener after a frame (audit2: "Claiming
      // that but we confess a Creator who made persons for
      // life with him.").
      if (/\bthat (?:but|and|so|yet)\b/i.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option has a conjunction opener after a frame: ${option}`,
        )
      }
      // Dangling pronoun ending, antecedent in a previous
      // sentence (audit2: "That some scholars who grant the
      // appearances remain unsure about it.").
      if (/\b(?:about|for|with|to|from|of|on) (?:it|them|him|her)\.$/i.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option ends in a dangling pronoun: ${option}`,
        )
      }
      // Lower-cased proper name (audit2: "The claim that
      // richard Carrier argues a heavenly Christ was later
      // placed on earth.").
      if (/^[a-z][a-z']* [A-Z][a-z]/.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option has a lower-cased proper name: ${option}`,
        )
      }
      // First-person speech act, not a claim (audit2: "The
      // claim that I want to hear more about what shaped
      // that view for you.").
      if (/\bI (?:want|would like|hope|wish|need)\b/.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option is a first-person speech act: ${option}`,
        )
      }
      // "That …" opener is a form cue (audit2: 30/70 keys,
      // 0/140 safe options under the framed design).
      if (/^That\s/.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option opens with "That" (form cue): ${option}`,
        )
      }
      if (!/^[A-Z]/.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option does not start capitalised: ${option}`,
        )
      }
      if (
        /when speaking honestly|in an honest conversation|honest conversation|who asks you about it/i.test(
          option,
        )
      ) {
        errors.push(
          `${unit.id}: entry quiz option has conversational filler: ${option}`,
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
    for (const option of quiz.options) {
      if (/\b[A-Z]\.$/.test(option) || /\s\d\.$/.test(option)) {
        errors.push(
          `${unit.id}: entry quiz option is truncated: ${option}`,
        )
      }
    }
    for (let i = 0; i < quiz.options.length; i++) {
      for (let j = i + 1; j < quiz.options.length; j++) {
        const similarity = optionSimilarity(quiz.options[i], quiz.options[j])
        if (similarity > 0.35) {
          errors.push(
            `${unit.id}: entry quiz options are near-duplicates (${similarity.toFixed(2)}): "${quiz.options[i]}" / "${quiz.options[j]}"`,
          )
        }
      }
    }
    if (/overstat|overclaim/i.test(quiz.question)) {
      errors.push(`${unit.id}: entry quiz stem misdescribes the claim to avoid`)
    }
    const correctClaim = quiz.options[quiz.correct].replace(/[.!?]*$/, '')
    const safeStem =
      /safely make|safe to make|safe one|stand behind|gladly say/i.test(
        quiz.question,
      )
    const expectedFeedback = safeStem
      ? 'The claim you can safely make is:'
      : 'The claim to avoid is:'
    if (
      !quiz.explanation.startsWith(expectedFeedback) ||
      !quiz.explanation.includes(`“${correctClaim}.”`)
    ) {
      errors.push(
        `${unit.id}: entry quiz feedback does not name the key claim for its stem type`,
      )
    }
    if (/overclaims what the evidence shows/i.test(quiz.explanation)) {
      errors.push(`${unit.id}: entry quiz feedback asserts an overclaim`)
    }
  }
  // Aggregate distributions, only meaningful over the full
  // unit set; single-unit mutation calls skip them.
  if (units.length >= 30) {
    const ranks = [0, 0, 0]
    let keyAbsolute = 0
    let distractorAbsolute = 0
    let keyConfess = 0
    let distractorConfess = 0
    let safeStems = 0
    let total = 0
    for (const unit of units) {
      const quiz = unit.quiz.find((q) => q.id === `${unit.id}-entry-quiz`)
      if (!quiz || quiz.options.length !== 3) continue
      total++
      const lengths = quiz.options.map((option) => option.length)
      const correctLength = lengths[quiz.correct]
      const others = lengths.filter((_, i) => i !== quiz.correct)
      const rank =
        correctLength < Math.min(...others)
          ? 0
          : correctLength > Math.max(...others)
            ? 2
            : 1
      ranks[rank]++
      if (ABSOLUTE_WORDS.test(quiz.options[quiz.correct])) keyAbsolute++
      distractorAbsolute += quiz.options.filter(
        (option, i) => i !== quiz.correct && ABSOLUTE_WORDS.test(option),
      ).length
      if (/\bwe confess\b/i.test(quiz.options[quiz.correct])) keyConfess++
      distractorConfess += quiz.options.filter(
        (option, i) => i !== quiz.correct && /\bwe confess\b/i.test(option),
      ).length
      if (
        /safely make|safe to make|safe one|stand behind|gladly say/i.test(
          quiz.question,
        )
      ) {
        safeStems++
      }
    }
    // Length-rank band 18-55% (audit2 verbatim design ranks
    // shortest/middle/longest 36/20/14 of 70; the shortest
    // skew is the price of absolute-word parity and is not
    // a longest-answer cue).
    const labels = ['shortest', 'middle-length', 'longest']
    ranks.forEach((count, rank) => {
      if (count < total * 0.18 || count > total * 0.55) {
        errors.push(
          `entry quiz key is ${labels[rank]} in ${count}/${total} units, outside the balanced band`,
        )
      }
    })
    // Absolute-word parity (audit2 verbatim design: key
    // 20.0% vs safe 16.4%; framed design was 44% vs 17%).
    const keyRate = keyAbsolute / total
    const distractorRate = distractorAbsolute / (2 * total)
    if (Math.abs(keyRate - distractorRate) > 0.15) {
      errors.push(
        `entry quiz absolute-word rates differ: key ${keyAbsolute}/${total} (${(keyRate * 100).toFixed(1)}%) vs distractor ${distractorAbsolute}/${2 * total} (${(distractorRate * 100).toFixed(1)}%)`,
      )
    }
    // "We confess" parity (Codex audit2: 18/18 such options
    // were distractors on the live site, 13/13 on the branch
    // before the safe-type stems; the derivation now scores
    // the marker symmetric, currently 0 options carry it).
    const keyConfessRate = keyConfess / total
    const distractorConfessRate = distractorConfess / (2 * total)
    if (Math.abs(keyConfessRate - distractorConfessRate) > 0.15) {
      errors.push(
        `entry quiz "we confess" rates differ: key ${keyConfess}/${total} (${(keyConfessRate * 100).toFixed(1)}%) vs distractor ${distractorConfess}/${2 * total} (${(distractorConfessRate * 100).toFixed(1)}%)`,
      )
    }
    // Stem-type balance: neither avoid-type nor safe-type
    // stems may dominate (Codex audit2: 70/70 avoid-type).
    if (safeStems < total * 0.25 || safeStems > total * 0.75) {
      errors.push(
        `entry quiz safe-type stems in ${safeStems}/${total} units, outside the balanced band`,
      )
    }
  }
  return errors
}

/* -------------------- Regular-quiz cue gate --------------------- */

/**
 * Regular (non-entry) quiz cue errors (audit2): absolute
 * words sat in 38.3% of distractors but only 11.7% of keys,
 * so "avoid the absolute option" scored well, and the key
 * was longest-or-tied in 34.0% of items (chance 25% on four
 * options). Over all non-entry quiz items (checked when at
 * least 100 are passed), this gate fails if the
 * correct-absolute and distractor-absolute rates differ by
 * more than 12 points, or the key is longest-or-tied in
 * more than 30% of items. Enforced by
 * tests/apologetics.spec.ts, including a known-bad mutation
 * that reintroduces absolute-word asymmetry.
 */
export function quizCueErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const items = units.flatMap((unit) =>
    unit.quiz.filter((q) => q.id !== `${unit.id}-entry-quiz`),
  )
  if (items.length < 100) return []
  const errors: string[] = []
  let correctAbsolute = 0
  let distractorAbsolute = 0
  let distractorTotal = 0
  let longestOrTied = 0
  for (const item of items) {
    if (ABSOLUTE_WORDS.test(item.options[item.correct])) correctAbsolute++
    item.options.forEach((option, i) => {
      if (i === item.correct) return
      distractorTotal++
      if (ABSOLUTE_WORDS.test(option)) distractorAbsolute++
    })
    const correctLength = item.options[item.correct].length
    if (
      item.options.every(
        (option, i) => i === item.correct || correctLength >= option.length,
      )
    ) {
      longestOrTied++
    }
  }
  const correctRate = correctAbsolute / items.length
  const distractorRate = distractorAbsolute / distractorTotal
  if (Math.abs(correctRate - distractorRate) > 0.12) {
    errors.push(
      `quiz absolute-word rates differ: correct ${correctAbsolute}/${items.length} (${(correctRate * 100).toFixed(1)}%) vs distractor ${distractorAbsolute}/${distractorTotal} (${(distractorRate * 100).toFixed(1)}%)`,
    )
  }
  if (longestOrTied > items.length * 0.3) {
    errors.push(
      `quiz key is longest-or-tied in ${longestOrTied}/${items.length} items (${((longestOrTied / items.length) * 100).toFixed(1)}%), above the 30% band`,
    )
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


/* ------------------- Model answer gate ---------------------- */

/**
 * Practice model-answer duplication errors (re-audit M3):
 * all 140 model answers repeated the same text under
 * different headings because convert.py fanned 1-3 generated
 * parts out to four sections. Each prompt now carries four
 * authored sections. This gate fails on: a missing/empty
 * section, any two identical sections, a limits section with
 * no limit language, or a steelman/answer/limits/tone section
 * that is a near-duplicate (shared 8-word run) of another.
 * Enforced by tests/apologetics.spec.ts, including known-bad
 * mutations.
 */
const MODEL_ANSWER_SECTIONS = ['steelman', 'answer', 'limits', 'tone'] as const
const LIMIT_LANGUAGE =
  /\b(?:cannot|can not|does not|do not|not prove|doesn't prove|leave[s]? open|left open|limit|limits|honest(?:ly)? (?:say|admit)|admit|concede|unknown|uncertain|no argument|not claim|should not claim|overclaim|beyond what)\b/i

export function modelAnswerErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  for (const unit of units) {
    for (const rubric of unit.rubrics) {
      const sections = MODEL_ANSWER_SECTIONS.map(
        (id) => rubric.modelAnswer[id] ?? '',
      )
      sections.forEach((text, i) => {
        if (text.trim().split(/\s+/).length < 20) {
          errors.push(
            `${rubric.promptId}: model answer ${MODEL_ANSWER_SECTIONS[i]} section missing or too short`,
          )
        }
      })
      for (let i = 0; i < sections.length; i++) {
        for (let j = i + 1; j < sections.length; j++) {
          if (sections[i].trim() === sections[j].trim()) {
            errors.push(
              `${rubric.promptId}: model answer ${MODEL_ANSWER_SECTIONS[i]} and ${MODEL_ANSWER_SECTIONS[j]} sections are identical`,
            )
            continue
          }
          const words = (text: string) =>
            text.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean)
          const runs = new Set<string>()
          const a = words(sections[i])
          for (let k = 0; k + 8 <= a.length; k++) {
            runs.add(a.slice(k, k + 8).join(' '))
          }
          const b = words(sections[j])
          let shared = false
          for (let k = 0; k + 8 <= b.length && !shared; k++) {
            if (runs.has(b.slice(k, k + 8).join(' '))) shared = true
          }
          if (shared) {
            errors.push(
              `${rubric.promptId}: model answer ${MODEL_ANSWER_SECTIONS[i]} and ${MODEL_ANSWER_SECTIONS[j]} sections share an 8-word run`,
            )
          }
        }
      }
      if (!LIMIT_LANGUAGE.test(rubric.modelAnswer.limits ?? '')) {
        errors.push(
          `${rubric.promptId}: model answer limits section states no limit`,
        )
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

