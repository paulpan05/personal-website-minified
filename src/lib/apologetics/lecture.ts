import { loadContentObject } from '../content-store'
import { APOLOGETICS_CONTENT_PIN, APOLOGETICS_UNIT_META } from './meta'

/**
 * Apologetics slide lectures (all 70 units, Dec 25 2026; 57 units
 * regenerated Dec 26 2026 after the blind-pool source rebuild,
 * manifest re-measured from the rebuilt lectures).
 *
 * One narrated slide lecture per unit, single full tier (the
 * reading layer is the deep tier, so no short tier). Slides and
 * narration derive only from unit content via
 * scripts/apologetics-lecture-scripts.mjs + the copied lecture
 * pipeline (tier `lecture`, Muse TTS voice `avocado_v2:chip`,
 * zero marginal cost); objects live in the private R2 bucket
 * `study-lectures` under `apologetics-v3/<unit-id>/lecture.mp4`,
 * `lecture.vtt`, and `lecture-transcript.md`. Serving mirrors
 * Study lectures: whitelist + signed expiring media token
 * (scope `apologetics-v3/<unit-id>`) + Range/ETag, apologetics
 * hosts only. The manifest below gates both the route whitelist
 * and the player; counts elsewhere stay derived from content.
 *
 * There is deliberately no standalone audio-only narration
 * (owner decision Dec 25, 2026): the lecture narration is the
 * same reading, and a second copy only cost storage.
 */

/** Chapter timestamp m:ss; rounds total seconds first so :60 never renders. */
export function formatLectureTimestamp(sec: number): string {
  const total = Math.max(0, Math.round(sec))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export interface ApologeticsLectureEntry {
  unitId: string
  /** Measured mp4 duration, seconds. */
  durationSec: number
  /** Measured mp4 size, bytes. */
  bytes: number
  slides: number
  /** Narration words across all slides. */
  words: number
  chapters: { title: string; startSec: number }[]
  /** Fingerprint of source text this lecture was rendered from. */
  sourceHash: string
}

/**
 * Generator slide-order token, part of the fingerprint input:
 * bump this whenever scripts/apologetics-lecture-scripts.mjs
 * changes slide order or structure without changing unit text
 * (e.g. entry-answer slides before the entry-friend slide,
 * positive case first), so already-rendered lectures go stale
 * in the gate instead of silently keeping the old order.
 */
export const LECTURE_GENERATOR_ORDER_TOKEN =
  'entry-answer-before-entry-friend-v2+no-disclaimer-v4'

/**
 * Source fingerprint (Dec 30 2026): hash of the unit text the
 * lecture derives from (entry + sections + connections +
 * objections + sources) plus LECTURE_GENERATOR_ORDER_TOKEN.
 * Stored in the manifest at render time; the lecture spec
 * recomputes it from current content and fails on drift, so
 * derivatives cannot silently lag source edits (the PR #142
 * minimal-facts "rules out" lag) or generator order changes.
 * Pure JS hash (cyrb53 pair) so browser, generator, and tests
 * share it.
 */
export function lectureSourceFingerprint(unit: {
  id: string
  title: string
  question: string
  summary: string
  entry?: unknown
  sections: unknown
  connections?: unknown
  objections?: unknown
  sources: unknown
}): string {
  const canonical = JSON.stringify([
    LECTURE_GENERATOR_ORDER_TOKEN,
    unit.id, unit.title, unit.question, unit.summary,
    unit.entry ?? null, unit.sections,
    unit.connections ?? null, unit.objections ?? null, unit.sources,
  ])
  const hash = (seed: number) => {
    let h1 = 0xdeadbeef ^ seed
    let h2 = 0x41c6ce57 ^ seed
    for (let i = 0; i < canonical.length; i++) {
      const ch = canonical.charCodeAt(i)
      h1 = Math.imul(h1 ^ ch, 2654435761)
      h2 = Math.imul(h2 ^ ch, 1597334677)
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0')
  }
  return hash(0) + hash(1)
}

/**
 * Lecture manifest entries ship as a static asset
 * (public/apologetics-content/lecture-manifest.json), loaded
 * server-side via the ASSETS binding — never imported (Worker
 * bundle limit). The route whitelist below checks unit ids
 * against the metadata registry, so media-token/lecture routes
 * stay synchronous and fail closed for unknown units.
 */
export async function loadApologeticsLectureManifest(): Promise<
  ApologeticsLectureEntry[]
> {
  const data = await loadContentObject<{
    entries: ApologeticsLectureEntry[]
  }>(APOLOGETICS_CONTENT_PIN, 'lecture-manifest.json')
  return data.entries
}

export async function apologeticsLectureFor(
  unitId: string,
): Promise<ApologeticsLectureEntry | undefined> {
  const entries = await loadApologeticsLectureManifest()
  return entries.find((e) => e.unitId === unitId)
}

export const APOLOGETICS_LECTURE_FILES = [
  'lecture.mp4',
  'lecture.vtt',
  'lecture-transcript.md',
] as const

const APOLOGETICS_CONTENT_TYPES: Record<ApologeticsLectureFile, string> = {
  'lecture.mp4': 'video/mp4',
  'lecture.vtt': 'text/vtt; charset=utf-8',
  'lecture-transcript.md': 'text/markdown; charset=utf-8',
}

export type ApologeticsLectureFile =
  (typeof APOLOGETICS_LECTURE_FILES)[number]

export interface ApologeticsLectureKey {
  unitId: string
  file: ApologeticsLectureFile
  /** R2 object key. */
  key: string
  contentType: string
}

/**
 * Validate route params against the whitelist: the file must be
 * one of the lecture file names and the unit must be in the
 * lecture manifest (no media, no route). Traversal attempts
 * (`.`, `/`, `%`) never match a manifest id or file name.
 */
export function parseApologeticsLectureKey(
  unitId: string,
  file: string,
): ApologeticsLectureKey | null {
  if (!(APOLOGETICS_LECTURE_FILES as readonly string[]).includes(file)) {
    return null
  }
  const f = file as ApologeticsLectureFile
  if (!APOLOGETICS_UNIT_META.some((u) => u.id === unitId)) return null
  return {
    unitId,
    file: f,
    key: `apologetics-v3/${unitId}/${f}`,
    contentType: APOLOGETICS_CONTENT_TYPES[f],
  }
}

/** Media-token scope for a unit's lecture directory. */
export function apologeticsLectureScope(unitId: string): string {
  return `apologetics-v3/${unitId}`
}

export function apologeticsLectureFileUrl(
  unitId: string,
  file: ApologeticsLectureFile,
): string {
  return `/api/apologetics-lecture/${unitId}/${file}`
}

/* ------------------------- narration text ------------------------ */
/**
 * Entry-lands slide narration. The caution heading is spoken:
 * without it, the should-not-claim statements read as advice
 * (Codex regression report, Dec 29 2026).
 */
export function entryLandsNarration(entry: {
  canSay: string[]
  shouldNotClaim: string[]
  whereThisLands: string
}): string {
  const sentence = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`)
  return [
    'What you can say.',
    ...entry.canSay.map(sentence),
    'What not to claim.',
    ...entry.shouldNotClaim.map(sentence),
    'Where this lands.',
    sentence(entry.whereThisLands),
  ].join(' ')
}


const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
  'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen',
  'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
]
const TENS = [
  '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy',
  'eighty', 'ninety',
]

/** Spell an integer 0..999,999,999 speakably; larger stays digits. */
export function numberToWords(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999_999_999) return String(n)
  if (n < 20) return ONES[n]
  if (n < 100) {
    const rest = n % 10
    return TENS[Math.floor(n / 10)] + (rest ? `-${ONES[rest]}` : '')
  }
  if (n < 1000) {
    const rest = n % 100
    return `${ONES[Math.floor(n / 100)]} hundred${rest ? ` ${numberToWords(rest)}` : ''}`
  }
  for (const [value, name] of [
    [1_000_000, 'million'],
    [1000, 'thousand'],
  ] as const) {
    if (n >= value) {
      const rest = n % value
      return `${numberToWords(Math.floor(n / value))} ${name}${rest ? ` ${numberToWords(rest)}` : ''}`
    }
  }
  return String(n)
}

function ordinalToWords(n: number): string {
  const irregular: Record<number, string> = {
    1: 'first', 2: 'second', 3: 'third', 5: 'fifth', 8: 'eighth',
    9: 'ninth', 12: 'twelfth',
  }
  if (irregular[n]) return irregular[n]
  const words = numberToWords(n)
  if (words.endsWith('y')) return `${words.slice(0, -1)}ieth`
  return `${words}th`
}

/** Year-style reading for 1100–2099: 1989 → nineteen eighty-nine. */
function yearToWords(n: number): string {
  const hi = Math.floor(n / 100)
  const lo = n % 100
  if (lo === 0) return `${numberToWords(hi)} hundred`
  if (lo < 10) return `${numberToWords(hi)} oh ${ONES[lo]}`
  return `${numberToWords(hi)} ${numberToWords(lo)}`
}

const BOOK_NUMBER: Record<string, string> = {
  '1': 'First',
  '2': 'Second',
  '3': 'Third',
}

/* --------------------- claim-reference rendering ------------------ */

/**
 * Claim ids (A1-01, H5-07b, C01…) are cross-references, not
 * narration. Deleting every one blindly breaks sentences where
 * the id is a grammatical subject/object/possessive — "the
 * burden-reversal step is governed by J4-06" became "…governed
 * by." (owner-caught Dec 27, 2026). renderClaimReferences is
 * the single root fix shared by speakable() narration and the
 * slide-display clean() in scripts/apologetics-lecture-scripts.mjs:
 *
 * - Parenthetical-only refs "(J4-06)", "(claims A1-01, A1-02
 *   there)" are citation apparatus after a complete clause and
 *   are deleted, exactly as before.
 * - Bare refs whose removal is harmless — attributive modifiers
 *   ("the J2-03 recognition test"), appositives ("the contested
 *   claim I7-03."), parenthetical list labels ("(H3-03, consent
 *   check…)"), "claims E3-07 to E3-10" — are deleted, exactly as
 *   before, so unaffected lectures keep byte-identical narration.
 * - Bare refs that carry grammar — subject ("A6-05 grades…"),
 *   preposition/verb object ("governed by J4-06", "would move
 *   F3-06"), possessive ("C4-05's ban"), copula complement
 *   ("that split is F3-05."), "Track A5-03 on burdens…" — render
 *   as "that claim" / "those claims" (plural for ranges/lists).
 *   There is no claim short-label registry to resolve to (ids tie
 *   items to checklist claims; bullets carry headings, not claim
 *   labels), and reading raw codes aloud is what stripping was
 *   avoiding; the noun phrase preserves the sentence and the
 *   cross-reference's existence without inventing a label or
 *   changing any claim's meaning, grading, or verdict.
 */
const CLAIM_REF = String.raw`(?:[A-J]\d+-\d+[a-z]?|C\d{2})`
const CLAIM_CLUSTER = String.raw`${CLAIM_REF}(?:\s*(?:[-–,/]|to|and)\s*(?:${CLAIM_REF}|\d+[a-z]?))*`

const CLAIM_PREPOSITIONS = new Set([
  'by', 'in', 'of', 'to', 'from', 'under', 'with', 'as', 'on', 'at',
  'for', 'than', 'into', 'against', 'between', 'through', 'after',
  'before', 'per', 'via', 'upon', 'about', 'over', 'within',
  'without', 'across', 'behind', 'beyond', 'among', 'toward',
  'towards', 'following', 'including', 'regarding', 'concerning',
])
const CLAIM_COPULAS = new Set(['is', 'are', 'was', 'were', 'be', 'been', 'being'])
const CLAIM_LABEL_ADJECTIVES = new Set(['contested', 'settled', 'majority', 'framing'])
/** Verbs a claim ref can be subject/object of in unit prose. */
const CLAIM_VERBS = new Set([
  'grades', 'grade', 'requires', 'require', 'exist', 'exists', 'name',
  'names', 'supplies', 'supply', 'adopts', 'adopt', 'applies', 'apply',
  'forbids', 'forbid', 'treats', 'treat', 'presupposes', 'presuppose',
  'present', 'presents', 'do', 'does', 'stays', 'stay', 'decides',
  'decide', 'governs', 'govern', 'binds', 'bind', 'keeps', 'keep',
  'holds', 'hold', 'states', 'state', 'shows', 'show', 'means', 'mean',
  'gives', 'give', 'makes', 'make', 'sets', 'set', 'takes', 'take',
  'leaves', 'leave', 'adds', 'add', 'runs', 'run', 'works', 'work',
  'stands', 'stand', 'comes', 'come', 'goes', 'go', 'seems', 'seem',
  'remains', 'remain', 'becomes', 'become', 'begins', 'begin', 'ends',
  'end', 'continues', 'continue', 'follows', 'follow', 'precedes',
  'precede', 'answers', 'answer', 'asks', 'ask', 'says', 'say',
  'tells', 'tell', 'calls', 'call', 'counts', 'count', 'matters',
  'matter', 'belongs', 'belong', 'depends', 'depend', 'rests', 'rest',
  'lies', 'lie', 'turns', 'turn', 'points', 'point', 'speaks', 'speak',
  'reads', 'read', 'teaches', 'teach', 'warns', 'warn', 'allows',
  'allow', 'permits', 'permit', 'bars', 'bar', 'blocks', 'block',
  'opens', 'open', 'closes', 'close', 'starts', 'start', 'stops',
  'stop', 'helps', 'help', 'fails', 'fail', 'passes', 'pass', 'proves',
  'prove', 'denies', 'deny', 'affirms', 'affirm', 'rejects', 'reject',
  'accepts', 'accept', 'supports', 'support', 'undermines',
  'undermine', 'limits', 'limit', 'defines', 'define', 'describes',
  'describe', 'explains', 'explain', 'covers', 'cover', 'includes',
  'include', 'excludes', 'exclude', 'contains', 'contain', 'carries',
  'carry', 'bears', 'bear', 'owes', 'owe', 'needs', 'need', 'wants',
  'want', 'seeks', 'seek', 'finds', 'find', 'gets', 'get', 'sees',
  'see', 'hears', 'hear', 'knows', 'know', 'thinks', 'think',
  'believes', 'believe', 'moves', 'move', 'handles', 'handle',
  'assesses', 'assess', 'distinguishes', 'distinguish', 'licenses',
  'license',
])

function claimNounPhrase(cluster: string, before: string): string {
  const refs = cluster.match(new RegExp(CLAIM_REF, 'g')) ?? []
  const plural =
    refs.length > 1 ||
    new RegExp(String.raw`^${CLAIM_REF}\s*[-–]\s*\d`).test(cluster)
  const phrase = plural ? 'those claims' : 'that claim'
  const trimmed = before.trimEnd()
  const sentenceStart =
    trimmed === '' || /[.!?]["”’)]?$/.test(trimmed) || /[(“‘]$/.test(trimmed)
  return sentenceStart
    ? phrase[0].toUpperCase() + phrase.slice(1)
    : phrase
}

function wordBefore(text: string): string {
  return (text.trimEnd().match(/([A-Za-z'-]+)$/)?.[1] ?? '').toLowerCase()
}
function wordAfter(text: string): string {
  return (text.trimStart().match(/^([A-Za-z'-]+)/)?.[1] ?? '').toLowerCase()
}

/** Render claim-id references grammatically (see block comment). */
export function renderClaimReferences(text: string): string {
  let trackRefRendered = false
  // Parenthetical-only refs: delete after a complete clause;
  // render when the parenthetical itself is the object
  // ("governed by (J4-06).").
  let s = text.replace(
    new RegExp(
      String.raw`\s*\(\s*(?:claims?\s+)?(${CLAIM_CLUSTER})(?:\s+(?:there|here))?\s*\)`,
      'g',
    ),
    (match, cluster: string, offset: number, whole: string) => {
      const before = whole.slice(0, offset)
      const prev = wordBefore(before)
      // Only a preposition/conjunction object makes the
      // parenthetical grammatical load-bearing; a verb/copula
      // before it is a heading fragment ("What success is
      // (A6-07)", "Why list binds (B2-04)") where deletion is
      // the established rendering.
      if (
        CLAIM_PREPOSITIONS.has(prev) ||
        prev === 'and' ||
        prev === 'or' ||
        prev === 'but'
      ) {
        return ` ${claimNounPhrase(cluster, before)}`
      }
      return ''
    },
  )
  // Bare refs (incl. letter suffixes, ranges, slash/comma/and lists).
  s = s.replace(
    new RegExp(String.raw`\b${CLAIM_CLUSTER}\b`, 'g'),
    (cluster: string, offset: number, whole: string) => {
      const before = whole.slice(0, offset)
      const after = whole.slice(offset + cluster.length)
      const prev = wordBefore(before)
      const next = wordAfter(after)
      const afterTrimmed = after.trimStart()
      const replace = () => claimNounPhrase(cluster, before)
      if (/^['’]s\b/.test(afterTrimmed)) return replace() // possessive
      if (prev === 'track') {
        trackRefRendered = true
        return replace()
      }
      if (prev === 'claim' || prev === 'claims') return ''
      if (CLAIM_PREPOSITIONS.has(prev) || CLAIM_COPULAS.has(prev)) {
        // "is F2-10 contested" -> "is contested" stays grammatical.
        return CLAIM_LABEL_ADJECTIVES.has(next) ? '' : replace()
      }
      if (prev === 'and' || prev === 'or' || prev === 'but') {
        // Conjoined subject/object, unless attributive ("and
        // J5-12 discernment answer both…").
        return next === '' ||
          CLAIM_VERBS.has(next) ||
          CLAIM_PREPOSITIONS.has(next) ||
          CLAIM_LABEL_ADJECTIVES.has(next) ||
          /^[.!?;:,)]/.test(afterTrimmed)
          ? replace()
          : ''
      }
      if (CLAIM_VERBS.has(prev)) {
        // Verb object ("would move F3-06;"), unless attributive
        // ("satisfying J2-03 recognition" — satisfying not listed,
        // but the shape is the same for listed verbs + noun).
        return next === '' ||
          CLAIM_VERBS.has(next) ||
          CLAIM_PREPOSITIONS.has(next) ||
          CLAIM_LABEL_ADJECTIVES.has(next) ||
          /^[.!?;:,)]/.test(afterTrimmed)
          ? replace()
          : ''
      }
      if (CLAIM_VERBS.has(next) || CLAIM_COPULAS.has(next)) return replace() // subject + verb/copula
      if (CLAIM_PREPOSITIONS.has(next)) return replace() // subject + prep phrase
      if (next === 'likewise' || next === 'also' || next === 'then') {
        return replace()
      }
      // Appositive ("the contested claim I7-03.", "meaning,
      // H4-02 to H4-08.") or attributive modifier ("the F2-06
      // split", "(H3-03, consent check…)"): deletion is clean.
      return ''
    },
  )
  if (trackRefRendered) {
    // "Track A5-03 on burdens…" -> "That claim on burdens…";
    // mid-sentence "… Track G5-08 and G5-09 likewise…" likewise.
    s = s
      .replace(
        /(^|[.!?]\s+)Track (that|those)\b/g,
        (_m, lead: string, word: string) =>
          `${lead}${word[0].toUpperCase()}${word.slice(1)}`,
      )
      .replace(/\bTrack (that|those)\b/g, '$1')
  }
  return s
}

/**
 * Legitimate stranded-preposition / elliptical endings in unit
 * prose that the dangling gate below would otherwise flag.
 * Each entry is an exact fragment with its reason; the test
 * suite asserts every fragment still occurs, so the list
 * cannot rot into a blanket exemption.
 */
// Pruned Dec 30, 2026 (v3 regeneration): none of the previous
// generation's fragments occur in the new lecture corpus, and
// the gate passes with no exemptions. Add an entry only for a
// fragment that actually occurs (test-enforced).
export const DANGLING_ALLOWLIST: { fragment: string; reason: string }[] = []

const DANGLING_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: 'orphan possessive', pattern: /(?:^|[\s(])['’]s\b/ },
  { label: 'double punctuation', pattern: /[,;:]\s*[.!?]|\(\s*[,;]|[,;]\s*\)|\(\s*\)/ },
  {
    // Sentence-final preposition: broken "governed by." vs legit
    // stranded/phrasal endings on the allowlist. Question endings
    // are exempt: stranded prepositions are normal in questions
    // ("Where does that come from?") and claim-id stripping
    // damage ends in a period. Comma/semicolon endings are too
    // noisy (parenthetical insertions, connection verdict
    // fragments) and are covered by narrower patterns.
    label: 'preposition before sentence end',
    pattern:
      /\b(by|of|under|across|against)[.!](?=\s|$|["”’])/,
  },
  {
    label: 'preposition before colon',
    pattern: /\b(under|in|on|at|by|of):(?=\s|$)/,
  },
  {
    label: 'preposition before comma + conjunction',
    pattern: /\b(in|across|of),\s+(and|or|but|with|not)\b/,
  },
  {
    label: 'preposition before conjunction/copula',
    pattern:
      /\b(with|on|by|in|of|under|at|across)\s+and\b|\b(in|of|under|at|on|by|across)\s+(is|are|was|were)\b/,
  },
  {
    label: 'article/conjunction before punctuation',
    pattern: /(?<![A-Za-z0-9'’])(the|a|an|and|or|but)[.!?;](?=\s|$|["”’])/,
  },
  {
    label: 'subjectless clause-start verb',
    pattern:
      /(?:^|[.!?;]\s+|: )((?:grades|treats|adopts|supplies) [a-z]|requires (?:[a-z]+ing|the|a|that)\b|exist because|are (?:this|the)\b|name both|do not become)\b/,
  },
  {
    label: 'subjectless subordinate verb',
    pattern: /\b(as|where|what)\s+(grade|grades|applies|forbids|requires|treats|adopts)\b/,
  },
  { label: 'Track before preposition/adverb', pattern: /\bTrack\s+(on|in|likewise|also)\b/ },
  { label: 'for example before preposition', pattern: /\bfor example\s+(on|in)\b/ },
  { label: 'objectless verb before colon/semicolon', pattern: /\b(?!that\b|as\b|which\b|who\b)[A-Za-z'-]+ follows\s*:|\b(would|could|should) move\s*[;:]/ },
]

/**
 * Regression gate for claim-id stripping (and same-class text
 * damage): returns one error per dangling construction in
 * generated lecture narration/display text, minus the named
 * allowlist above. Idioms "in and of itself" / "by and large"
 * are exempt in-pattern. Prove-it fixture: the original
 * "…the burden-reversal step is governed by." must error.
 */
export function danglingLectureTextErrors(text: string): string[] {
  let scrubbed = text
    .replace(/\bin and of itself\b/g, 'in itself')
    .replace(/\bby and large\b/g, 'largely')
  for (const { fragment } of DANGLING_ALLOWLIST) {
    scrubbed = scrubbed.split(fragment).join(' ')
  }
  const errors: string[] = []
  for (const { label, pattern } of DANGLING_PATTERNS) {
    const match = scrubbed.match(new RegExp(pattern, 'g'))
    if (match) {
      for (const hit of match) errors.push(`${label}: ${JSON.stringify(hit)}`)
    }
  }
  return errors
}

/**
 * Turn one unit-content string into speakable text: strip markdown,
 * render claim ids grammatically (renderClaimReferences), strip
 * citation/status markers; spell scripture references,
 * numbers, and abbreviations as they should sound. Content words
 * are otherwise untouched — no new claims.
 */
export function speakable(text: string): string {
  let s = text
  // Markdown: images/links keep their label, emphasis/code unwrap.
  s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
  s = s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  s = s.replace(/(\*\*|__)(.+?)\1/g, '$2')
  s = s.replace(/(\*|_)(.+?)\1/g, '$2')
  s = s.replace(/`([^`]+)`/g, '$1')
  s = s.replace(/^#{1,6}\s+/gm, '')
  // Claim ids render grammatically (never blindly deleted);
  // bracketed status/kind labels strip.
  s = renderClaimReferences(s)
  s = s.replace(
    /\s*\[(?:settled|majority|contested|framing|Reformed distinctive|trade\/popular[^\]]*)\]/g,
    '',
  )
  // Numbered books: "1 Corinthians" → "First Corinthians".
  s = s.replace(
    /\b([123]) (Corinthians|Peter|John|Timothy|Thessalonians|Kings|Samuel|Chronicles|Maccabees)\b/g,
    (_m, d: string, book: string) => `${BOOK_NUMBER[d]} ${book}`,
  )
  // Scripture references: 1:18–2:16, 15:12–19, 3:15.
  s = s.replace(
    /\b(\d+):(\d+)\s*[–-]\s*(\d+):(\d+)\b/g,
    (_m, c1, v1, c2, v2) =>
      `chapter ${numberToWords(+c1)}, verse ${numberToWords(+v1)}, to chapter ${numberToWords(+c2)}, verse ${numberToWords(+v2)}`,
  )
  s = s.replace(
    /\b(\d+):(\d+)\s*[–-]\s*(\d+)\b/g,
    (_m, c, v1, v2) =>
      `chapter ${numberToWords(+c)}, verses ${numberToWords(+v1)} to ${numberToWords(+v2)}`,
  )
  s = s.replace(
    /\b(\d+):(\d+)\b/g,
    (_m, c, v) =>
      `chapter ${numberToWords(+c)}, verse ${numberToWords(+v)}`,
  )
  // Era years: "AD 30", "1208 BC" (year-style only in era context).
  s = s.replace(/\b(AD|BC|BCE|CE)\s+(\d{1,4})\b/g, (_m, era, y) => {
    const n = +y
    const spoken = n >= 1100 ? yearToWords(n) : numberToWords(n)
    return `${era.split('').join(' ')} ${spoken}`
  })
  s = s.replace(/\b(\d{3,4})\s+(AD|BC|BCE|CE)\b/g, (_m, y, era) => {
    const n = +y
    const spoken = n >= 1100 ? yearToWords(n) : numberToWords(n)
    return `${spoken} ${era.split('').join(' ')}`
  })
  // Abbreviations.
  s = s
    .replace(/\be\.g\./g, 'for example')
    .replace(/\bi\.e\./g, 'that is')
    .replace(/\bvs\./g, 'versus')
    .replace(/\bca\./g, 'circa')
    .replace(/\bchs\./g, 'chapters')
    .replace(/\bch\./g, 'chapter')
    .replace(/§\s*/g, 'section ')
    .replace(/\bU\.S\./g, 'U S')
    .replace(/\bDr\./g, 'Doctor')
    .replace(/\bMr\./g, 'Mister')
    .replace(/\bMrs\./g, 'Missus')
    .replace(/\bSt\./g, 'Saint')
  // Exponents: "10^n", "10^120" speak as powers, never a caret.
  s = s.replace(
    /\b(\d+)\^(\d+|[a-zA-Z])\b/g,
    (_m, base, exp) =>
      `${numberToWords(+base)} to the ${/^\d+$/.test(exp) ? numberToWords(+exp) : exp}`,
  )
  // Ordinals, decimals, percents, numeric ranges, plain integers.
  s = s.replace(/\b(\d+)(?:st|nd|rd|th)\b/g, (_m, n) =>
    ordinalToWords(+n),
  )
  s = s.replace(/\b(\d+)\.(\d+)\b/g, (_m, a, b) =>
    `${numberToWords(+a)} point ${b.split('').map((d: string) => ONES[+d]).join(' ')}`,
  )
  s = s.replace(
    /\b(\d[\d,]*)\s*%/g,
    (_m, n) => `${numberToWords(+n.replace(/,/g, ''))} percent`,
  )
  s = s.replace(
    /\b(\d[\d,]*)\s*[–-]\s*(\d[\d,]*)\b/g,
    (_m, a, b) =>
      `${numberToWords(+a.replace(/,/g, ''))} to ${numberToWords(+b.replace(/,/g, ''))}`,
  )
  s = s.replace(/\b\d[\d,]*\b/g, (m) =>
    numberToWords(+m.replace(/,/g, '')),
  )
  // Remaining acronyms spell as letters (BSB → B S B); symbols speak.
  s = s.replace(/\b[A-Z]{2,}\b/g, (m) => m.split('').join(' '))
  s = s
    .replace(/\s*→\s*/g, ', ')
    .replace(/\s*&\s*/g, ' and ')
    .replace(/(\w)\/(\w)/g, '$1, $2')
    .replace(/\s+\/\s+/g, ', ')
  // Whitespace/punctuation tidy after stripping/rendering
  // (appositive deletion can leave "meaning,." or "(E5, )").
  s = s
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/[,;]\s*([.!?])/g, '$1')
    .replace(/\(\s*[,;]\s*/g, '(')
    .replace(/[,;]\s*\)/g, ')')
    .replace(/,\s*,/g, ',')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
  return s
}

