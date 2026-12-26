import type { ApologeticsUnit } from '@/lib/apologetics/types'

/**
 * Apologetics unit audio (all 70 units, Dec 25 2026).
 *
 * Narration is derived ONLY from unit content — title, question,
 * summary, section titles, bullet headings and bullet text — with
 * claim ids, citation markers, claim-status labels, and markdown
 * stripped and numbers/abbreviations spelled speakably. No new
 * claims, no connective copy beyond the unit's own headings.
 * Synthesis is Muse TTS (zero marginal cost, one default voice)
 * via scripts/apologetics-audio-scripts.mjs + `tts
 * synthesize-script`; never a paid TTS service.
 *
 * Objects live in the private R2 bucket `study-lectures` under
 * `apologetics/<unit-id>/audio.mp3` and
 * `apologetics/<unit-id>/transcript.txt` (the narration script
 * itself, served from R2 rather than bundled so 70 scripts never
 * bloat the client bundle; same signed scope as the audio).
 * Serving mirrors lectures: whitelist + signed expiring media
 * token (scope `apologetics/<unit-id>`) + Range/ETag, apologetics
 * hosts only. The player renders only for units in the manifest
 * below; counts elsewhere stay derived from content.
 */

export interface ApologeticsAudioEntry {
  unitId: string
  /** Measured mp3 duration, seconds. */
  durationSec: number
  /** Measured mp3 size, bytes. */
  bytes: number
  /** Narration script size (chars / words) at synthesis time. */
  chars: number
  words: number
}

/** Units with uploaded audio: all 70 (Muse TTS batch, Dec 25 2026). */
export const APOLOGETICS_AUDIO_MANIFEST: ApologeticsAudioEntry[] = [
  { unitId: 'foundations-what-apologetics-is', durationSec: 673, bytes: 10785380, chars: 9495, words: 1428 },
  { unitId: 'foundations-approaches-compared', durationSec: 773, bytes: 12395492, chars: 10844, words: 1600 },
  { unitId: 'foundations-logic', durationSec: 824, bytes: 13212260, chars: 11379, words: 1741 },
  { unitId: 'foundations-fallacies', durationSec: 769, bytes: 12325220, chars: 10791, words: 1593 },
  { unitId: 'foundations-burden-of-proof', durationSec: 653, bytes: 10467812, chars: 9171, words: 1359 },
  { unitId: 'foundations-ethics-tone', durationSec: 633, bytes: 10156388, chars: 8922, words: 1291 },
  { unitId: 'foundations-worldview-presuppositions', durationSec: 808, bytes: 12944228, chars: 11235, words: 1579 },
  { unitId: 'scripture-canon-formation', durationSec: 654, bytes: 10486628, chars: 9247, words: 1440 },
  { unitId: 'scripture-manuscripts-textual-criticism', durationSec: 655, bytes: 10507748, chars: 9328, words: 1394 },
  { unitId: 'scripture-ot-textual-history', durationSec: 567, bytes: 9091172, chars: 7859, words: 1186 },
  { unitId: 'scripture-translation-differences', durationSec: 539, bytes: 8640740, chars: 7466, words: 1128 },
  { unitId: 'scripture-archaeology-bible', durationSec: 549, bytes: 8805860, chars: 7648, words: 1121 },
  { unitId: 'scripture-prophecy-carefully', durationSec: 673, bytes: 10786532, chars: 9527, words: 1376 },
  { unitId: 'scripture-contradictions-harmonization', durationSec: 589, bytes: 9442148, chars: 8301, words: 1170 },
  { unitId: 'scripture-inspiration-inerrancy', durationSec: 687, bytes: 11008100, chars: 9565, words: 1371 },
  { unitId: 'scripture-moral-objections', durationSec: 660, bytes: 10578020, chars: 9376, words: 1326 },
  { unitId: 'sources-for-jesus-outside-the-gospels', durationSec: 560, bytes: 8974820, chars: 7918, words: 1226 },
  { unitId: 'gospel-reliability-dating-authorship-eyewitnesses', durationSec: 616, bytes: 9879140, chars: 8661, words: 1271 },
  { unitId: 'minimal-facts-burial-appearances-audited', durationSec: 645, bytes: 10348772, chars: 9098, words: 1355 },
  { unitId: 'origin-of-the-church-and-sunday-worship', durationSec: 567, bytes: 9088100, chars: 7983, words: 1152 },
  { unitId: 'jesus-never-existed-stated-fairly', durationSec: 616, bytes: 9878372, chars: 8728, words: 1299 },
  { unitId: 'jesus-claims-to-deity-trilemma-and-limits', durationSec: 566, bytes: 9075812, chars: 7827, words: 1207 },
  { unitId: 'cosmological-arguments', durationSec: 509, bytes: 8166500, chars: 7124, words: 1077 },
  { unitId: 'teleological-fine-tuning', durationSec: 417, bytes: 6686180, chars: 5821, words: 863 },
  { unitId: 'moral-argument-euthyphro', durationSec: 415, bytes: 6655460, chars: 5879, words: 880 },
  { unitId: 'ontological-argument', durationSec: 361, bytes: 5795300, chars: 5004, words: 730 },
  { unitId: 'consciousness-and-reason', durationSec: 378, bytes: 6063332, chars: 5172, words: 732 },
  { unitId: 'desire-beauty-meaning-cumulative', durationSec: 358, bytes: 5753060, chars: 4957, words: 714 },
  { unitId: 'trinity-incarnation-coherence', durationSec: 425, bytes: 6827108, chars: 5839, words: 854 },
  { unitId: 'divine-attributes-under-pressure', durationSec: 425, bytes: 6827108, chars: 5838, words: 811 },
  { unitId: 'logical-vs-evidential-evil', durationSec: 508, bytes: 8145380, chars: 6972, words: 1082 },
  { unitId: 'free-will-soul-making-skeptical-theism', durationSec: 545, bytes: 8735972, chars: 7580, words: 1133 },
  { unitId: 'natural-evil-animal-suffering-hell', durationSec: 573, bytes: 9182948, chars: 7984, words: 1114 },
  { unitId: 'suffering-in-scripture-job-lament-cross', durationSec: 550, bytes: 8826212, chars: 7813, words: 1156 },
  { unitId: 'being-present-with-suffering-person', durationSec: 441, bytes: 7080932, chars: 6209, words: 932 },
  { unitId: 'science-faith-models', durationSec: 431, bytes: 6912740, chars: 6001, words: 903 },
  { unitId: 'genesis-1-readings', durationSec: 600, bytes: 9619940, chars: 8239, words: 1220 },
  { unitId: 'evolution-what-science-claims', durationSec: 459, bytes: 7360100, chars: 6481, words: 921 },
  { unitId: 'cosmology-non-overclaiming', durationSec: 337, bytes: 5409380, chars: 4594, words: 663 },
  { unitId: 'miracles-hume-methodological-naturalism', durationSec: 335, bytes: 5386340, chars: 4650, words: 665 },
  { unitId: 'soul-consciousness-neuroscience', durationSec: 350, bytes: 5616740, chars: 4832, words: 651 },
  { unitId: 'scientism-vs-science', durationSec: 356, bytes: 5723492, chars: 4984, words: 711 },
  { unitId: 'judaism-shared-scriptures', durationSec: 476, bytes: 7643492, chars: 6449, words: 975 },
  { unitId: 'islam-quran-jesus', durationSec: 525, bytes: 8419172, chars: 7303, words: 1093 },
  { unitId: 'hinduism-karma-moksha', durationSec: 426, bytes: 6832100, chars: 5751, words: 856 },
  { unitId: 'buddhism-four-truths', durationSec: 413, bytes: 6633188, chars: 5657, words: 803 },
  { unitId: 'survey-sikh-jain-bahai-daoist-confucian', durationSec: 534, bytes: 8570852, chars: 7166, words: 1052 },
  { unitId: 'latter-day-saints-jehovahs-witnesses', durationSec: 544, bytes: 8732900, chars: 7733, words: 1136 },
  { unitId: 'new-age-pluralism', durationSec: 354, bytes: 5687780, chars: 4759, words: 698 },
  { unitId: 'secular-naturalism-worldview', durationSec: 373, bytes: 5985380, chars: 5156, words: 738 },
  { unitId: 'hiddenness-no-evidence', durationSec: 534, bytes: 8570468, chars: 7502, words: 1151 },
  { unitId: 'religion-human-invention', durationSec: 544, bytes: 8725220, chars: 7584, words: 1162 },
  { unitId: 'religion-and-violence', durationSec: 607, bytes: 9726692, chars: 8768, words: 1285 },
  { unitId: 'morality-meaning-without-god', durationSec: 451, bytes: 7238372, chars: 6404, words: 925 },
  { unitId: 'new-atheism-steelmanned', durationSec: 427, bytes: 6852068, chars: 6084, words: 901 },
  { unitId: 'church-hurt-hypocrisy-scandal', durationSec: 532, bytes: 8540900, chars: 7719, words: 1103 },
  { unitId: 'sexuality-marriage-gender', durationSec: 753, bytes: 12066020, chars: 10963, words: 1583 },
  { unitId: 'hell-judgment-loving-god', durationSec: 371, bytes: 5949668, chars: 5290, words: 803 },
  { unitId: 'exclusivity-only-way', durationSec: 508, bytes: 8142692, chars: 7047, words: 1012 },
  { unitId: 'women-slavery-conquest', durationSec: 748, bytes: 11996900, chars: 10728, words: 1500 },
  { unitId: 'politics-christian-nationalism', durationSec: 527, bytes: 8447972, chars: 7595, words: 1058 },
  { unitId: 'prosperity-gospel-false-teaching', durationSec: 510, bytes: 8188388, chars: 7259, words: 1039 },
  { unitId: 'doubt-deconstruction-friend', durationSec: 568, bytes: 9101540, chars: 8107, words: 1115 },
  { unitId: 'objection-drills-by-setting', durationSec: 717, bytes: 11495780, chars: 10063, words: 1512 },
  { unitId: 'steelman-before-answer-spot-the-fallacy', durationSec: 491, bytes: 7879652, chars: 6971, words: 1025 },
  { unitId: 'three-sentence-two-minute-responses', durationSec: 457, bytes: 7326692, chars: 6491, words: 967 },
  { unitId: 'listening-questions-without-manipulation', durationSec: 503, bytes: 8062052, chars: 7189, words: 1014 },
  { unitId: 'sharing-the-gospel-itself', durationSec: 682, bytes: 10933988, chars: 9685, words: 1370 },
  { unitId: 'capstone-simulations', durationSec: 441, bytes: 7070948, chars: 6241, words: 876 },
  { unitId: 'resurrection-empty-tomb-appearances', durationSec: 2245, bytes: 17963979, chars: 31509, words: 4709 },
]

export function apologeticsAudioFor(
  unitId: string,
): ApologeticsAudioEntry | undefined {
  return APOLOGETICS_AUDIO_MANIFEST.find((e) => e.unitId === unitId)
}

/**
 * Slide-lecture pilot (Dec 25, 2026): Study-Hub-style narrated
 * slide deck for one unit, single full tier (the median unit
 * narration is 1,115 words / ~9 min and already one-topic; the
 * reading layer is the deep tier, so no short tier). Slides and
 * narration derive only from unit content via
 * scripts/apologetics-lecture-scripts.mjs + the copied lecture
 * pipeline (tier `lecture`); objects live beside the audio under
 * `apologetics/<unit-id>/lecture.mp4|lecture.vtt|
 * lecture-transcript.md`, same signed scope. The audio player
 * stays as the audio-only option. Batching the remaining units
 * is a separate owner decision — this manifest is the gate.
 */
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
}

export const APOLOGETICS_LECTURE_MANIFEST: ApologeticsLectureEntry[] = [
  {
    unitId: 'foundations-logic',
    durationSec: 1140,
    bytes: 25316084,
    slides: 17,
    words: 2339,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: “Logic is a cold game”", startSec: 31.8 },
      { title: "The biblical case: Reasons presuppose inference", startSec: 110.9 },
      { title: "Evidence and argument: What an argument is", startSec: 183.6 },
      { title: "Evidence and argument: Soundness is validity plus truth", startSec: 256.4 },
      { title: "Evidence and argument: Valid forms, formal fallacies", startSec: 325.7 },
      { title: "Evidence and argument: Is IBE a norm? Contested", startSec: 406.0 },
      { title: "Evidence and argument: Explanatory virtues, weighted by judgment", startSec: 479.4 },
      { title: "Evidence and argument: Priors for God? Contested", startSec: 555.0 },
      { title: "Honest limits: Simple circularity gives no support", startSec: 658.7 },
      { title: "How to say it to a person: Name the premises", startSec: 766.0 },
      { title: "Connections and alternatives (1/2)", startSec: 832.4 },
      { title: "Connections and alternatives (2/2)", startSec: 905.2 },
      { title: "Objection: Logic proves God exists, and anyone who disagrees is…", startSec: 974.2 },
      { title: "Objection: Bayes gives a percentage probability that God exists.", startSec: 1002.3 },
      { title: "Objection: Your whole argument is circular.", startSec: 1034.1 },
      { title: "Sources and reading", startSec: 1065.7 },
    ],
  },
]

export function apologeticsLectureFor(
  unitId: string,
): ApologeticsLectureEntry | undefined {
  return APOLOGETICS_LECTURE_MANIFEST.find((e) => e.unitId === unitId)
}

export const APOLOGETICS_AUDIO_FILES = [
  'audio.mp3',
  'transcript.txt',
  'lecture.mp4',
  'lecture.vtt',
  'lecture-transcript.md',
] as const

const APOLOGETICS_LECTURE_FILES: readonly string[] = [
  'lecture.mp4',
  'lecture.vtt',
  'lecture-transcript.md',
]

const APOLOGETICS_CONTENT_TYPES: Record<ApologeticsAudioFile, string> = {
  'audio.mp3': 'audio/mpeg',
  'transcript.txt': 'text/plain; charset=utf-8',
  'lecture.mp4': 'video/mp4',
  'lecture.vtt': 'text/vtt; charset=utf-8',
  'lecture-transcript.md': 'text/markdown; charset=utf-8',
}

export type ApologeticsAudioFile = (typeof APOLOGETICS_AUDIO_FILES)[number]

export interface ApologeticsAudioKey {
  unitId: string
  file: ApologeticsAudioFile
  /** R2 object key. */
  key: string
  contentType: string
}

/**
 * Validate route params against the whitelist: the file must be
 * one of the allowed names and the unit must be in the matching
 * manifest (audio files need an audio entry, lecture files a
 * lecture entry — not merely a real unit; no media, no route).
 * Traversal attempts (`.`, `/`, `%`) never match a manifest id
 * or file name.
 */
export function parseApologeticsAudioKey(
  unitId: string,
  file: string,
): ApologeticsAudioKey | null {
  if (!(APOLOGETICS_AUDIO_FILES as readonly string[]).includes(file)) {
    return null
  }
  const f = file as ApologeticsAudioFile
  const inManifest = APOLOGETICS_LECTURE_FILES.includes(f)
    ? apologeticsLectureFor(unitId)
    : apologeticsAudioFor(unitId)
  if (!inManifest) return null
  return {
    unitId,
    file: f,
    key: `apologetics/${unitId}/${f}`,
    contentType: APOLOGETICS_CONTENT_TYPES[f],
  }
}

/** Media-token scope for a unit's audio directory. */
export function apologeticsAudioScope(unitId: string): string {
  return `apologetics/${unitId}`
}

export function apologeticsAudioFileUrl(
  unitId: string,
  file: ApologeticsAudioFile,
): string {
  return `/api/apologetics-audio/${unitId}/${file}`
}

/* ------------------------- narration script ------------------------ */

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

/**
 * Turn one unit-content string into speakable text: strip markdown,
 * claim ids, citation/status markers; spell scripture references,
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
  // Claim ids (C01, A1-01, H5-07…) and bracketed status/kind labels.
  s = s.replace(/\s*\((?:[A-J]\d+-\d+|C\d{2})\)/g, '')
  s = s.replace(/\b[A-J]\d+-\d+\b/g, '')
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
  // Whitespace/punctuation tidy after stripping.
  s = s
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
  return s
}

function asSentence(text: string): string {
  const s = speakable(text)
  return /[.!?…]["”’)]?$/.test(s) ? s : `${s}.`
}

/**
 * Narration script for one unit: title, question, summary, then
 * each section title followed by its bullet headings and text.
 * Paragraphs are blank-line separated (one TTS turn each).
 */
export function buildNarrationScript(unit: ApologeticsUnit): string {
  const paragraphs: string[] = [
    asSentence(unit.title),
    asSentence(unit.question),
    asSentence(unit.summary),
  ]
  for (const section of unit.sections) {
    paragraphs.push(asSentence(section.title))
    for (const bullet of section.bullets) {
      if (bullet.heading) paragraphs.push(asSentence(bullet.heading))
      paragraphs.push(asSentence(bullet.text))
    }
  }
  return `${paragraphs.join('\n\n')}\n`
}
