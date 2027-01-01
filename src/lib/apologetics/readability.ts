import { glossaryByTerm, type GlossaryTerm } from '@/lib/apologetics/glossary'
import type { ApologeticsUnit, UnitEntry } from '@/lib/apologetics/types'

/**
 * Executable readability gate for the entry layer (human-first
 * rebuild, Dec 28 2026). The old gates measured completeness —
 * citations, labels, coverage — and passed while a lay reader
 * could not read the page. This gate measures the front door:
 * word and sentence budgets, undefined jargon, process
 * narration, verdict stamps, and claim-status label words
 * (retired Dec 30, 2026 — confidence is stated in plain prose,
 * never as a badge). It is a proxy, not proof of
 * comprehension; the human task test remains the real check
 * (simulated cold reads are labelled as simulated, never as a
 * human test). The test suite feeds it known-bad fixtures to
 * prove it can fail before trusting its pass.
 */

export const ENTRY_MAX_WORDS = 900
export const ENTRY_MAX_AVG_SENTENCE_WORDS = 20
export const ENTRY_MAX_LONG_SENTENCE_SHARE = 0.1
export const LONG_SENTENCE_WORDS = 25
export const SHORT_ANSWER_MIN_WORDS = 150
export const SHORT_ANSWER_MAX_WORDS = 250

/**
 * Jargon watch-list: terms a lay reader cannot be assumed to
 * know. Using one is allowed only when the glossary defines it
 * (the page then links it); anything else fails the gate.
 * Deliberately broader than the glossary so new jargon cannot
 * slip in undefined.
 */
export const JARGON_TERMS: readonly string[] = [
  'apologetics',
  'canon',
  'deuterocanon',
  'deuterocanonical',
  'manuscript',
  'manuscripts',
  'textual criticism',
  'inerrancy',
  'inspiration',
  'hermeneutics',
  'hermeneutical',
  'exegesis',
  'eisegesis',
  'theodicy',
  'eschatology',
  'soteriology',
  'presupposition',
  'presuppositions',
  'presuppositional',
  'worldview',
  'naturalism',
  'naturalist',
  'scientism',
  'cosmological argument',
  'fine-tuning',
  'ontological argument',
  'moral argument',
  'minimal facts',
  'karma',
  'moksha',
  'nirvana',
  'reincarnation',
  'rebirth',
  'pluralism',
  'exclusivity',
  'hell',
  'trinity',
  'incarnation',
  'atonement',
  'resurrection',
  'gospel',
  'gospels',
  'apostle',
  'apostles',
  'apostolic',
  'messiah',
  'prophecy',
  'prophecies',
  'miracle',
  'miracles',
  'hiddenness',
  'fallacy',
  'fallacies',
  'burden of proof',
  'steelman',
  // Watch-list terms with no glossary entry: use fails the gate
  // until someone defines them in plain words or rewrites.
  'pluriformity',
  'apophatic',
  'axis',
  'ad hoc',
  'ad-hoc',
  'prior',
  'priors',
  'contested',
  'settled',
  'synthesis',
  'teleological',
  'cumulative case',
  'antilegomena',
  'herem',
  'vorlage',
  'vorlagen',
  'tripartite',
  'jamnia',
  'qumran',
  'samsara',
  'soteriological',
  'eschatological',
  'christology',
  'pneumatology',
  'ecclesiology',
  'hamartiology',
  'dispensationalism',
  'cessationism',
  'complementarian',
  'egalitarian',
  'universalism',
  'annihilationism',
  'premillennial',
  'amillennial',
  'postmillennial',
]

/** Process narration and audit-system language: never for readers. */
export const PROCESS_NARRATION: readonly RegExp[] = [
  /\brebuilt with\b/i,
  /\bchecklist\b/i,
  /\b(?:checklist|coverage|claims?) assessed\b/i,
  /\bcoverage\b/i,
  /\bsm-2\b/i,
  /\bdue queue\b/i,
  /\brubric\b/i,
  /\bthis unit (?:teaches|trains|lands)\b/i,
  /\bcurriculum\b/i,
  /\bflashcards?\b/i,
  /\bquiz\b/i,
]

/** AI weight-stamped verdict language: retired Dec 28, 2026. */
export const VERDICT_STAMPS: readonly RegExp[] = [
  /\bverdict\b/i,
  /\bmore likely right\b/i,
  /\bslight-to-moderate\b/i,
  /\bmoderately favou?rs?\b/i,
  /\bstrongly favou?rs?\b/i,
  /\bslightly favou?rs?\b/i,
  /\bsplit by axis\b/i,
  /\bprior[- ]sensitive\b/i,
  /\bunderdetermined\b/i,
  /\bweight(?:ed)? (?:favou?rs?|against)\b/i,
]

/**
 * Claim-status label language: retired Dec 30, 2026 (owner
 * re-spec). No bullet or connection carries a status, and no
 * reader text may present one. "Broadly agreed" / "majority
 * view" and the stored ids "settled" / "contested" are banned
 * outright (they only ever existed as labels). "Disputed" and
 * "framing" are ordinary English in prose ("disputed
 * interpretation", "that framing removes restraints"), so they
 * are banned in label position: a badge suffix after a separator,
 * a parenthetical, or an explicit label/status/badge prefix.
 */
export const LABEL_WORDS: readonly RegExp[] = [
  /\bbroadly agreed\b/i,
  /\bmajority view\b/i,
  /\bsettled\b/i,
  /\bcontested\b/i,
  /[·—–-]\s*(?:broadly agreed|majority view|disputed|framing|settled|contested|majority)\s*(?:[.!?)\]]|$)/im,
  /\(\s*(?:broadly agreed|majority view|disputed|framing|settled|contested)\s*\)/i,
  /\b(?:claim[- ]?status|label|badge|status)\s*[:=]\s*(?:broadly agreed|majority view|disputed|framing|settled|contested)\b/i,
]

export function entryText(entry: UnitEntry): string {
  return [
    entry.invitation,
    entry.whyItMatters,
    entry.friendSays,
    entry.shortAnswer,
    ...entry.canSay,
    ...entry.shouldNotClaim,
    entry.sixtySeconds,
    entry.whereThisLands,
  ].join(' ')
}

export function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

/**
 * Sentence split tolerant of the abbreviations entry writing
 * actually uses (book names with numbers, "e.g."). Writers are
 * told to avoid abbreviations; this keeps the metric honest
 * when one slips through.
 */
export function sentences(text: string): string[] {
  const protectedText = text
    .replace(/\be\.g\./gi, 'eg')
    .replace(/\bi\.e\./gi, 'ie')
    .replace(/\b(?:Dr|Mr|Mrs|Ms|St)\./g, (m) => m.slice(0, -1))
  return protectedText
    .split(/(?<=[.!?])\s+(?=[A-Z0-9“"‘'(])/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function termPattern(term: string): RegExp {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b${escaped}\\b`, 'i')
}

/** Glossary terms actually used in a text, for linking/rendering. */
export function glossaryTermsUsed(
  text: string,
  unitId: string | undefined,
  glossary: readonly GlossaryTerm[],
): string[] {
  const used: string[] = []
  for (const [term, entry] of glossaryByTerm(glossary)) {
    // Polysemous terms carry a unit allowlist: their definition
    // is one technical sense and must not display where the
    // word is used in its ordinary sense.
    if (entry.units && !(unitId && entry.units.includes(unitId))) continue
    if (termPattern(term).test(text) && !used.includes(entry.term)) {
      used.push(entry.term)
    }
  }
  return used
}

/**
 * Gate one entry layer. Returns one error string per violation
 * (empty = pass). `unitId` prefixes errors so a failure names
 * the unit.
 */
export function entryReadabilityErrors(
  unitId: string,
  entry: UnitEntry,
  glossary: readonly GlossaryTerm[],
): string[] {
  const errors: string[] = []
  const text = entryText(entry)
  const words = wordCount(text)
  if (words > ENTRY_MAX_WORDS) {
    errors.push(`${unitId}: entry is ${words} words (max ${ENTRY_MAX_WORDS})`)
  }
  const shortWords = wordCount(entry.shortAnswer)
  if (
    shortWords < SHORT_ANSWER_MIN_WORDS ||
    shortWords > SHORT_ANSWER_MAX_WORDS
  ) {
    errors.push(
      `${unitId}: short answer is ${shortWords} words (${SHORT_ANSWER_MIN_WORDS}–${SHORT_ANSWER_MAX_WORDS})`,
    )
  }
  const parts = sentences(text)
  if (parts.length > 0) {
    const lengths = parts.map(wordCount)
    const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length
    if (avg > ENTRY_MAX_AVG_SENTENCE_WORDS) {
      errors.push(
        `${unitId}: average sentence ${avg.toFixed(1)} words (max ${ENTRY_MAX_AVG_SENTENCE_WORDS})`,
      )
    }
    const long = lengths.filter((n) => n > LONG_SENTENCE_WORDS).length
    if (long / lengths.length > ENTRY_MAX_LONG_SENTENCE_SHARE) {
      errors.push(
        `${unitId}: ${long}/${lengths.length} sentences over ${LONG_SENTENCE_WORDS} words (max ${ENTRY_MAX_LONG_SENTENCE_SHARE * 100}%)`,
      )
    }
  }
  for (const term of JARGON_TERMS) {
    if (termPattern(term).test(text) && !glossaryByTerm(glossary).has(term)) {
      errors.push(`${unitId}: undefined jargon term "${term}"`)
    }
  }
  for (const pattern of PROCESS_NARRATION) {
    if (pattern.test(text)) {
      errors.push(`${unitId}: process narration matches ${pattern}`)
    }
  }
  for (const pattern of VERDICT_STAMPS) {
    if (pattern.test(text)) {
      errors.push(`${unitId}: verdict stamp matches ${pattern}`)
    }
  }
  for (const pattern of LABEL_WORDS) {
    if (pattern.test(text)) {
      errors.push(`${unitId}: claim-status label matches ${pattern}`)
    }
  }
  if (entry.canSay.length < 2) {
    errors.push(`${unitId}: canSay needs at least 2 items`)
  }
  if (entry.shouldNotClaim.length < 2) {
    errors.push(`${unitId}: shouldNotClaim needs at least 2 items`)
  }
  // Counts in entry copy go stale; numbers that are facts of the
  // topic (dates, chapter numbers) are fine, system counts are not.
  if (/\b\d+\s+(?:units|flashcards|quiz questions|practice prompts|cards)\b/i.test(text)) {
    errors.push(`${unitId}: system count in entry copy`)
  }
  return errors
}

/**
 * Rendered-text gate: catches label duplication and boilerplate
 * collisions that only exist after labels join their values
 * (the "Alternative: Alternative" class). Input is concatenated
 * rendered copy; checks duplicated adjacent words and repeated
 * heading phrases beyond a small budget.
 */
export function renderedTextErrors(
  label: string,
  rendered: string,
): string[] {
  const errors: string[] = []
  const dup = rendered.match(/\b(\w{3,})[:\s]+\1\b/i)
  if (dup) errors.push(`${label}: duplicated adjacent word "${dup[0]}"`)
  for (const phrase of [
    'What you can say',
    'What not to claim',
    'Where this lands',
    'Go deeper',
  ]) {
    const count = rendered.split(phrase).length - 1
    if (count > 2) {
      errors.push(`${label}: heading "${phrase}" repeated ${count} times`)
    }
  }
  return errors
}

/**
 * Verdict-data gate (owner cleanup, Dec 28 2026): the retired
 * AI weight-stamped verdict bullets were removed from the data
 * entirely, not merely hidden by a rendering filter — a filter
 * left 70 verdict bullets plus Track C's rotated "Conclusion —"
 * bullets in the shipped data. This gate fails if verdict-stamp
 * data returns in any unit section bullet, rendered or not:
 * a verdict heading, a "Conclusion — ... wins" stamp, a
 * "Weight favors" stamp, or the judge-criteria boilerplate
 * ("Evidence quality/independence:" + "Prior sensitivity:").
 * Plain-prose conclusions in the entry layer are unaffected
 * (entryReadabilityErrors gates their language separately).
 */
const VERDICT_DATA_PATTERNS: readonly RegExp[] = [
  /\bverdict\b/i,
  /(?:^|\s)Conclusion —/,
  /\bweight favou?rs\b/i,
  /\bwhich side is more likely right\b/i,
]

export function verdictDataErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  for (const unit of units) {
    for (const connection of unit.connections ?? []) {
      if ('status' in connection) {
        errors.push(
          `${unit.id}/connections: claim-status field present in data`,
        )
      }
    }
    for (const section of unit.sections) {
      for (const bullet of section.bullets) {
        if ('status' in bullet) {
          errors.push(
            `${unit.id}/${section.id}: claim-status field present in data`,
          )
        }
        const text = `${bullet.heading ?? ''} ${bullet.text}`
        for (const pattern of VERDICT_DATA_PATTERNS) {
          if (pattern.test(text)) {
            errors.push(
              `${unit.id}/${section.id}: verdict data matches ${pattern}`,
            )
          }
        }
        if (
          /Evidence quality\/independence:/.test(bullet.text) &&
          /Prior sensitivity:/.test(bullet.text)
        ) {
          errors.push(
            `${unit.id}/${section.id}: judge-criteria verdict boilerplate`,
          )
        }
      }
    }
  }
  return errors
}

/**
 * Study-layer readability gate (generate-all-new, Dec 28 2026).
 * The entry gate alone let the study layer stay dense audit
 * prose. This gate applies the same plain-language rules to
 * every study bullet and to the assessment text derived from
 * it: short sentences, defined terms only, no process
 * narration, no verdict stamps. Applied in tests to every
 * unit with the new six-section shape; the final rollout
 * makes that every unit.
 */
export interface StudyTextUnit {
  id: string
  sections: ReadonlyArray<{
    id: string
    bullets: ReadonlyArray<{ text: string; heading?: string }>
  }>
  cards: ReadonlyArray<{ id?: string; back: string }>
  quiz: ReadonlyArray<{ id?: string; explanation: string }>
  objections?: ReadonlyArray<{ response: string }>
  connections?: ReadonlyArray<{
    from?: string
    to?: string
    relation: string
    alternative: string
  }>
}

function plainTextErrors(
  label: string,
  text: string,
  glossary: readonly GlossaryTerm[],
): string[] {
  const byTerm = glossaryByTerm(glossary)
  const errors: string[] = []
  const parts = sentences(text)
  if (parts.length > 0) {
    const lengths = parts.map(wordCount)
    const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length
    if (avg > ENTRY_MAX_AVG_SENTENCE_WORDS) {
      errors.push(
        `${label}: average sentence ${avg.toFixed(1)} words (max ${ENTRY_MAX_AVG_SENTENCE_WORDS})`,
      )
    }
    const long = lengths.filter((n) => n > LONG_SENTENCE_WORDS).length
    if (long / lengths.length > ENTRY_MAX_LONG_SENTENCE_SHARE) {
      errors.push(
        `${label}: ${long}/${lengths.length} sentences over ${LONG_SENTENCE_WORDS} words`,
      )
    }
  }
  for (const term of JARGON_TERMS) {
    if (termPattern(term).test(text) && !byTerm.has(term)) {
      errors.push(`${label}: undefined jargon term "${term}"`)
    }
  }
  for (const pattern of PROCESS_NARRATION) {
    if (pattern.test(text)) {
      errors.push(`${label}: process narration matches ${pattern}`)
    }
  }
  for (const pattern of VERDICT_STAMPS) {
    if (pattern.test(text)) {
      errors.push(`${label}: verdict stamp matches ${pattern}`)
    }
  }
  for (const pattern of LABEL_WORDS) {
    if (pattern.test(text)) {
      errors.push(`${label}: claim-status label matches ${pattern}`)
    }
  }
  return errors
}

export function studyReadabilityErrors(
  unit: StudyTextUnit,
  glossary: readonly GlossaryTerm[],
): string[] {
  const errors: string[] = []
  for (const section of unit.sections) {
    section.bullets.forEach((bullet, i) => {
      const label = `${unit.id}/${section.id}[${i}]`
      const words = wordCount(bullet.text)
      if (words < 40 || words > 130) {
        errors.push(`${label}: bullet is ${words} words (40-130)`)
      }
      errors.push(...plainTextErrors(label, bullet.text, glossary))
      // Headings are where a label badge used to sit; gate them
      // for label words specifically (sentence budgets don't
      // apply to a heading).
      for (const pattern of LABEL_WORDS) {
        if (bullet.heading && pattern.test(bullet.heading)) {
          errors.push(`${label}: heading claim-status label matches ${pattern}`)
        }
      }
    })
  }
  // Derived entry card/quiz repeat entry text (sixty-seconds /
  // can-say), which the entry gate already checks under its own
  // budgets; skip them here to avoid double-counting.
  unit.cards.forEach((card, i) => {
    if (card.id?.endsWith('-entry-card')) return
    errors.push(...plainTextErrors(`${unit.id} card[${i}]`, card.back, glossary))
  })
  unit.quiz.forEach((q, i) => {
    if (q.id?.endsWith('-entry-quiz')) return
    errors.push(
      ...plainTextErrors(`${unit.id} quiz[${i}]`, q.explanation, glossary),
    )
  })
  ;(unit.objections ?? []).forEach((o, i) => {
    errors.push(
      ...plainTextErrors(`${unit.id} objection[${i}]`, o.response, glossary),
    )
  })
  ;(unit.connections ?? []).forEach((c, i) => {
    // From/to are claim phrases, not sentences: label words only.
    for (const pattern of LABEL_WORDS) {
      if (pattern.test(`${c.from ?? ''} ${c.to ?? ''}`)) {
        errors.push(
          `${unit.id} connection[${i}]: claim-status label matches ${pattern}`,
        )
      }
    }
    errors.push(
      ...plainTextErrors(
        `${unit.id} connection[${i}]`,
        `${c.relation} ${c.alternative}`,
        glossary,
      ),
    )
  })
  return errors
}
