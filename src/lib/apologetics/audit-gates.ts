import type { ApologeticsUnit } from '@/lib/apologetics/types'
import { APOLOGETICS_GLOSSARY } from '@/lib/apologetics/glossary'
import { entryText, glossaryTermsUsed } from '@/lib/apologetics/readability'
import {
  formatLectureTimestamp,
  type ApologeticsLectureEntry,
} from '@/lib/apologetics/lecture'

/**
 * Gates for the Dec 29, 2026 external no-context audit findings.
 * Each function returns error strings (empty = pass) and is
 * enforced in tests/apologetics.spec.ts with known-bad fixtures,
 * so a fixed defect class cannot quietly return in another unit.
 */

/**
 * Argument maps must not present a rejected inference as a plain
 * conclusion. A connection whose relation/alternative text says
 * the move needs an added claim or does not follow must carry
 * stance 'challenged' so it renders labelled as challenged.
 */
const CHALLENGED_MARKERS = [
  /needs an added claim/i,
  /adds ontological/i,
  /added philosophical step/i,
  /needs separate argument/i,
  /does not erase the core/i,
  /do not settle truth by themselves/i,
  /without further argument/i,
]

export function connectionStanceErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  for (const unit of units) {
    for (const c of unit.connections ?? []) {
      const text = `${c.relation} ${c.alternative}`
      if (
        CHALLENGED_MARKERS.some((m) => m.test(text)) &&
        c.stance !== 'challenged'
      ) {
        errors.push(
          `${unit.id}: challenged inference not labelled challenged (${c.from} -> ${c.to})`,
        )
      }
    }
  }
  return errors
}

/**
 * Quiz double negatives: a negative stem ("should you avoid
 * claiming") whose correct option is itself advice ("Do not
 * say…") reverses the instruction. The correct option under a
 * negative stem must be the claim to avoid, stated directly.
 */
const NEGATIVE_STEM =
  /\b(avoid|should not|shouldn't|never claim|not claim)\b/i
const ADVICE_OPTION = /^\s*(do not|don't|never)\b/i

export function quizDoubleNegativeErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  for (const unit of units) {
    for (const q of unit.quiz) {
      if (!NEGATIVE_STEM.test(q.question)) continue
      const correct = q.options[q.correct] ?? ''
      if (ADVICE_OPTION.test(correct)) {
        errors.push(
          `${unit.id} ${q.id}: negative stem with advice-form correct option "${correct}"`,
        )
      }
    }
    // Entry should-not-claim items feed the derived entry quiz;
    // advice-form items reverse under its avoid-claiming stem.
    for (const item of unit.entry?.shouldNotClaim ?? []) {
      if (ADVICE_OPTION.test(item)) {
        errors.push(
          `${unit.id}: shouldNotClaim item is advice-form, not a claim: "${item}"`,
        )
      }
    }
  }
  return errors
}

/**
 * Chapter timestamps must render as valid m:ss (never :60),
 * start within the measured duration, and stay in order.
 */
export function chapterTimestampErrors(
  manifest: readonly ApologeticsLectureEntry[],
): string[] {
  const errors: string[] = []
  for (const entry of manifest) {
    let prev = -1
    for (const chapter of entry.chapters) {
      const shown = formatLectureTimestamp(chapter.startSec)
      if (!/^\d+:[0-5]\d$/.test(shown)) {
        errors.push(
          `${entry.unitId}: chapter "${chapter.title}" renders invalid timestamp ${shown}`,
        )
      }
      if (chapter.startSec > entry.durationSec) {
        errors.push(
          `${entry.unitId}: chapter "${chapter.title}" starts at ${chapter.startSec}s past duration ${entry.durationSec}s`,
        )
      }
      if (chapter.startSec < prev) {
        errors.push(
          `${entry.unitId}: chapter "${chapter.title}" out of order`,
        )
      }
      prev = chapter.startSec
    }
  }
  return errors
}

/**
 * Ready-to-say repetition: identical boilerplate tails across
 * objection responses, and adjacent repeated phrases inside one
 * ready-to-say text ("with the texts open, with the texts open
 * between us").
 */
export function readyToSayRepetitionErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  const tails = new Map<string, number>()
  const checkAdjacent = (where: string, text: string) => {
    const m = text.match(
      /\b((?:[A-Za-z']+ ){2,5}[A-Za-z']+),\s+\1\b/i,
    )
    if (m) errors.push(`${where}: adjacent repeated phrase "${m[1]}"`)
  }
  for (const unit of units) {
    if (unit.entry) checkAdjacent(`${unit.id} sixtySeconds`, unit.entry.sixtySeconds)
    for (const o of unit.objections ?? []) {
      checkAdjacent(`${unit.id} objection "${o.says}"`, o.response)
      const tail = o.response.split(/\s+/).slice(-6).join(' ')
      tails.set(tail, (tails.get(tail) ?? 0) + 1)
    }
  }
  for (const [tail, n] of tails) {
    if (n > 2) {
      errors.push(`objection boilerplate tail repeated ${n}x: "${tail}"`)
    }
  }
  // Repeated 5-word phrases across objection replies are
  // boilerplate tics ("with patience and open minds",
  // "and I will not pretend otherwise").
  const grams = new Map<string, number>()
  for (const unit of units) {
    for (const o of unit.objections ?? []) {
      const words = o.response.toLowerCase().match(/[a-z']+/g) ?? []
      const seen = new Set<string>()
      for (let i = 0; i + 5 <= words.length; i++) {
        seen.add(words.slice(i, i + 5).join(' '))
      }
      for (const g of seen) grams.set(g, (grams.get(g) ?? 0) + 1)
    }
  }
  for (const [gram, n] of grams) {
    if (n > 3) {
      errors.push(`objection boilerplate phrase repeated ${n}x: "${gram}"`)
    }
  }
  return errors
}

/**
 * Entry overclaim: absolute "rules out" language for contested
 * historical alternatives in entry/card/model text, where the
 * lesson's own caveats only support weighing against.
 */
export function entryOverclaimErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  const pattern = /\brules out (fraud|late|a late|legend)\b/i
  for (const unit of units) {
    const texts: [string, string][] = []
    if (unit.entry) {
      texts.push(['shortAnswer', unit.entry.shortAnswer])
      texts.push(['sixtySeconds', unit.entry.sixtySeconds])
      texts.push(['whereThisLands', unit.entry.whereThisLands])
    }
    for (const card of unit.cards) texts.push([card.id, card.back])
    for (const section of unit.sections) {
      for (const bullet of section.bullets) {
        texts.push([section.id, `${bullet.heading ?? ''} ${bullet.text}`])
      }
    }
    for (const [where, text] of texts) {
      if (pattern.test(text)) {
        errors.push(`${unit.id} ${where}: overclaim "rules out" for contested alternative`)
      }
    }
  }
  return errors
}

/**
 * Glossary wrong-sense: polysemous ordinary words (person,
 * nature, sound, defense, witness, judgment…) must carry a
 * unit allowlist, and their technical definition must not
 * display on a unit outside it.
 */
const POLYSEMOUS_TERMS = [
  'person',
  'nature',
  'sound',
  'defense',
  'witness',
  'judgment',
  'simplicity',
  'grounding',
  'affirming',
  'naturalism',
  'justification',
  'paraphrase',
  'manifestation',
  'ontological',
]

export function glossarySenseErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  for (const term of POLYSEMOUS_TERMS) {
    const entry = APOLOGETICS_GLOSSARY.find(
      (g) => g.term.toLowerCase() === term,
    )
    if (!entry?.units?.length) {
      errors.push(`glossary term "${term}" lacks a unit allowlist`)
    }
  }
  for (const unit of units) {
    if (!unit.entry) continue
    const shown = glossaryTermsUsed(entryText(unit.entry), unit.id)
    for (const term of shown) {
      const entry = APOLOGETICS_GLOSSARY.find((g) => g.term === term)
      if (entry?.units && !entry.units.includes(unit.id)) {
        errors.push(
          `${unit.id}: glossary "${term}" shown outside its sense allowlist`,
        )
      }
    }
  }
  return errors
}

/**
 * Objection replies must accept a no: no reply may plan to
 * raise faith again after the other person declines, shifting
 * the burden of stopping onto them.
 */
export function objectionAcceptNoErrors(
  units: readonly ApologeticsUnit[],
): string[] {
  const errors: string[] = []
  const pattern =
    /(raise|bring|ask)[^.]{0,40}again[^.]{0,60}(decline|say no|refuse)|tell me and I will stop/i
  for (const unit of units) {
    for (const o of unit.objections ?? []) {
      if (pattern.test(o.response)) {
        errors.push(
          `${unit.id} objection "${o.says}": reply plans repeat contact after a decline`,
        )
      }
    }
  }
  return errors
}
