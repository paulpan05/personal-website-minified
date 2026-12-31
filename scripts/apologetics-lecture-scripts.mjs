#!/usr/bin/env node
/**
 * Apologetics slide-lecture script generator (pilot Dec 25, 2026).
 *
 * Derives ONE full lecture tier per unit (no short/deep split: the
 * median unit narration is 1,115 words / ~9 min and already
 * one-topic; the reading layer is the deep tier, so a short tier
 * would only duplicate the summary — Leadership short-only is the
 * precedent) as a Study-Hub-style slide script:
 *   ~/workspace/apologetics-lectures/<unit>/scripts/lecture.json
 * built by the copied pipeline in
 *   ~/workspace/apologetics-lectures/_pipeline/build_lecture.py
 *     --unit-dir ~/workspace/apologetics-lectures/<unit> --tier lecture
 * (copy, not the Study original, so tier=lecture cannot break Study).
 *
 * Slides are derived ONLY from unit content — no new claims:
 *   title slide (question as subtitle, summary/sections/reading
 *   cards, AI-drafted disclosure in the summary card and as the
 *   closing narration sentence so standalone audio/video carries
 *   it), entry short-answer/friend opening (positive
 *   case first), then section slides
 *   in lecture order — biblical case and evidence (the positive
 *   case) before the extended objections, then traditions,
 *   honest limits, how to say it — grouping bullets two or three per
 *   slide (heading + condensed bullet text), connection slides
 *   as tables (from -> to / relation / alternative, the argument
 *   map preserved), one
 *   compare slide per objection (what a person says vs the
 *   unit's response), and sources slides (the reading list,
 *   paginated when long). Display text is condensed by taking
 *   leading sentences of the bullet text, never rewritten;
 *   over-long display heads/titles are truncated at a word
 *   boundary with an ellipsis (display only — narration keeps
 *   the full text).
 * Bullet grouping is a small DP over the unit's bullets in
 * order: groups of 2-3 whose narration lands in the gate's
 * 40-250 word band, preferring groups inside one section and
 * the existing even pairing. That is what absorbs the many
 * single-bullet sections (biblical-case / how-to-say-it in
 * most tracks — a lone bullet merged with its neighbours
 * instead of a one-item cards slide) and rebalances pairs or
 * triples whose narration overruns the band. Only if no
 * grouping fits is the longest bullet split at a sentence
 * boundary into two items (second marked continued), then
 * grouping retries; the words themselves are unchanged.
 * Narration per slide is speakable() (src/lib/apologetics/lecture.ts)
 * applied to the full text of the items on that slide — the
 * unit reading segmented by slide, plus the
 * connections/objections/sources text.
 * Source footer per slide comes from the items' sourceRefs
 * (registry short label + locator); a footer too short to be
 * useful is expanded with unit/track context, never invented
 * citation detail.
 *
 * Usage (Node >= 22.6 for type-stripping imports):
 *   node scripts/apologetics-lecture-scripts.mjs <unit-id> [unit-id…]
 *   node scripts/apologetics-lecture-scripts.mjs --all
 *   node scripts/apologetics-lecture-scripts.mjs --out <dir> <unit-id>…
 */
import { register } from 'node:module'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

// Resolve the app's "@/..." alias and extensionless relative imports
// to .ts files so plain Node can import the content modules (same
// pattern as scripts/citation-coverage.mjs).
register(
  'data:text/javascript,' +
    encodeURIComponent(`
      import { existsSync } from 'node:fs'
      import { join } from 'node:path'
      import { pathToFileURL } from 'node:url'
      const ROOT = ${JSON.stringify(ROOT)}
      export async function resolve(specifier, context, next) {
        let candidate = null
        if (specifier.startsWith('@/')) candidate = join(ROOT, 'src', specifier.slice(2))
        else if (specifier.startsWith('.') && context.parentURL?.startsWith('file:')) {
          candidate = new URL(specifier, context.parentURL).pathname
        }
        if (candidate) {
          for (const path of [candidate, candidate + '.ts', candidate + '.tsx']) {
            if (existsSync(path)) return { url: pathToFileURL(path).href, shortCircuit: true }
          }
        }
        return next(specifier, context)
      }
    `),
)

const { APOLOGETICS_UNITS } = await import(
  pathToFileURL(join(ROOT, 'src/lib/apologetics/content.ts')).href
)
const { speakable, renderClaimReferences, danglingLectureTextErrors, entryLandsNarration, lectureSourceFingerprint } =
  await import(pathToFileURL(join(ROOT, 'src/lib/apologetics/lecture.ts')).href)
const { SOURCE_BY_ID } = await import(
  pathToFileURL(join(ROOT, 'src/lib/study/sources.ts')).href
)

/** Display text: strip markdown/claim ids/kind markers, keep words. */
function clean(text) {
  // Claim ids render grammatically, same root fix as narration
  // (renderClaimReferences in lecture.ts): blind deletion broke
  // slide sentences too ("governed by."), and letter-suffix ids
  // (H6-05b) previously leaked through the bare-id regex.
  return renderClaimReferences(text)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .replace(/(\*|_)(.+?)\1/g, '$2')
    .replace(/`([^`]+)`/g, '$1')
    .replace(
      /\s*\[(?:Reformed distinctive|trade\/popular[^\]]*|university|academic-book|textbook)\]/g,
      '',
    )
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\(\s*[,;]\s*/g, '(')
    .replace(/[,;]\s*\)/g, ')')
    .replace(/,\s*,/g, ',')
    .replace(/[,;]\s*([.!?])/g, '$1')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

/**
 * Condense for display by leading sentences only (never rewritten):
 * take sentences while they fit; a single over-long first sentence
 * is cut at a word boundary with an ellipsis.
 */
function condense(text, maxChars) {
  const s = clean(text)
  if (s.length <= maxChars) return s
  const sentences = s.split(/(?<=[.!?])\s+/)
  let out = ''
  for (const sentence of sentences) {
    if (out && out.length + 1 + sentence.length > maxChars) break
    out = out ? `${out} ${sentence}` : sentence
    if (out.length >= maxChars * 0.55) break
  }
  if (out.length > maxChars) {
    out = `${out.slice(0, maxChars - 1).replace(/\s+\S*$/, '')}…`
  } else if (out.length < s.length && !/[.!?…]["”’)]?$/.test(out)) {
    out = `${out}…`
  }
  return out
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length
}

/**
 * Display-only truncation to maxChars at a word boundary with
 * an ellipsis, preserving a suffix ("they say") when given.
 * this never changes what is claimed — only what fits a head.
 */
function truncateDisplay(text, maxChars, suffix = '') {
  const s = clean(text)
  if (s.length + suffix.length <= maxChars) return s + suffix
  const room = maxChars - suffix.length - 1 // ellipsis
  let cut = s.slice(0, Math.max(room, 1))
  if (s.length > room && /\S/.test(s[room] ?? '')) {
    cut = cut.replace(/\s+\S*$/, '')
  }
  cut = cut.replace(/[\s,;:]+$/, '')
  return `${cut}…${suffix}`
}

const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
  'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
  'sixteen', 'seventeen', 'eighteen', 'nineteen',
]
const TENS = [
  '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy',
  'eighty', 'ninety',
]

function numberWords(n) {
  if (n < 20) return ONES[n]
  if (n < 100) {
    return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '')
  }
  if (n < 1000) {
    return `${ONES[Math.floor(n / 100)]} hundred${
      n % 100 ? ` ${numberWords(n % 100)}` : ''
    }`
  }
  return `${numberWords(Math.floor(n / 1000))} thousand${
    n % 1000 ? ` ${numberWords(n % 1000)}` : ''
  }`
}

/** "1970s" -> "nineteen seventies"; "50s" -> "fifties". */
function decadeWords(digits) {
  const n = +digits
  if (digits.length === 2) {
    return n < 20 ? `${ONES[n]}s` : `${TENS[n / 10].replace(/y$/, 'ies')}`
  }
  const century = Math.floor(n / 100)
  const decade = n % 100
  const tail =
    decade === 0 ? 'hundreds' : decade < 20 ? `${ONES[decade]}s` : decadeWords(String(decade))
  return `${numberWords(century)} ${tail}`
}

/**
 * Lecture narration must contain no digits (gate_lecture.py bans
 * them), but speakable() in lecture.ts deliberately leaves some
 * digit tokens untouched — unit/track cross-refs (B8, E3),
 * manuscript sigla (P52), decades (the 50s, 1970s), folio and
 * Stephanus refs (Sanhedrin 43a, Euthyphro 10a-11b), claim ids
 * with a letter suffix or in a range (H6-05b, C15-C19), glued
 * forms (chapter1), and ISBN/DOI identifiers in source titles.
 * Fix the digit tokens here, generator-side. Claim ids are NOT
 * stripped here any more: speakable() renders them
 * grammatically via renderClaimReferences (lecture.ts, Dec 27
 * 2026) — the old blind deletion here and in speakable() broke
 * sentences where an id was subject/object ("governed by.").
 * That change is scoped so harmless deletions render exactly
 * as before; only sentence-breaking refs change output, so
 * only lectures containing one go stale. ISBN/DOI identifiers
 * remain cross-reference only and are dropped; everything else
 * is spelled as it should sound, so no claim meaning changes.
 * A digit-by-digit fallback guarantees zero
 * digits even for token shapes not seen yet.
 */
function narrationSpeakable(text) {
  let s = text
    // Identifiers in source titles: cross-ref only, whether a
    // whole parenthetical or trailing inside one ("..., ISBN 978…)").
    .replace(/\s*\((?:ISBN|DOI)\b[^)]*\)/gi, '')
    .replace(/\s*[,;]?\s*\bISBN\b\s*[\d-]+\b/gi, '')
    .replace(/\s*[,;]?\s*\bDOI\b\s*[^\s)]+/gi, '')
    .replace(/\bkm\/s\/Mpc\b/g, 'kilometers per second per megaparsec')
    // Claim ids (parenthetical, bare, suffix, range/list forms)
    // are rendered by speakable()/renderClaimReferences below —
    // never blindly deleted here (see lecture.ts).
  s = speakable(s)
  s = s
    .replace(/\bAD (\d+)\b/g, (_m, n) => `AD ${numberWords(+n)}`)
    .replace(
      /\b(Genesis|Exodus|Psalm|Psalms|Isaiah|Matthew|Mark|Luke|John|Acts|Romans|Hebrews|Revelation) (\d+)\b/g,
      (_m, book, n) => `${book} chapter ${numberWords(+n)}`,
    )
  s = s
    // Decades before the generic letter/number rules.
    .replace(/\b(\d{4}|\d{2})s\b/g, (_m, d) => decadeWords(d))
    // Folio/Stephanus ranges then singles: 56a-60a, 43a, 19A.
    .replace(
      /\b(\d+)([a-zA-Z])\s*[–-]\s*(\d+)([a-zA-Z])\b/g,
      (_m, a, la, b, lb) =>
        `${numberWords(+a)} ${la.toLowerCase()} to ${numberWords(+b)} ${lb.toLowerCase()}`,
    )
    .replace(
      /\b(\d+)([a-zA-Z])\b/g,
      (_m, n, letter) => `${numberWords(+n)} ${letter.toLowerCase()}`,
    )
    // Unit/track ranges then singles, incl. possessives:
    // B2-B7, G1-G6, Track E3, B8's. Also covers S5, H0, P52, A6.
    .replace(
      /\b([A-Z])(\d+)\s*[–-]\s*([A-Z])(\d+)\b/g,
      (_m, la, a, lb, b) =>
        `${la} ${numberWords(+a)} to ${lb} ${numberWords(+b)}`,
    )
    .replace(
      /\b([A-Z])(\d+)\b/g,
      (_m, letter, n) => `${letter} ${numberWords(+n)}`,
    )
    // Glued word+number: chapter1 -> chapter one.
    .replace(
      /([a-z])(\d+)\b/g,
      (_m, letter, n) => `${letter} ${numberWords(+n)}`,
    )
    // Gate also bans = and / (H0 = 67.4, n=41, claim-id slashes).
    .replace(/\s*=\s*/g, ' equals ')
    .replace(/\s*\/\s*/g, ', ')
    // Fallback: any digit still standing is spelled digit by digit.
    .replace(/\d/g, (d) => ` ${ONES[+d]} `)
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\(\s*[,;]?\s*\)/g, '')
    .replace(/\(\s*[,;]\s*/g, '(')
    .replace(/[,;]\s*\)/g, ')')
    .replace(/,\s*,/g, ',')
    .replace(/[,;]\s*([.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim()
  return s
}

function asSentence(text) {
  const s = narrationSpeakable(text)
  return /[.!?…]["”’)]?$/.test(s) ? s : `${s}.`
}

/**
 * AI-drafted disclosure carried by every lecture itself: on the
 * title slide (summary card) and as the closing narration
 * sentence, so a standalone audio/video file is not separated
 * from the disclosure the unit page shows.
 */
const LECTURE_DISCLOSURE =
  'This lecture was AI-drafted under stated criteria and owner-approved on December 31, 2026.'

/**
 * Lecture section order: the positive case (what the Bible says,
 * then evidence) before the extended objections. The entry
 * short-answer/friend opening still comes first; the reading
 * layer's stored section order is unchanged.
 */
const LECTURE_SECTION_ORDER = [
  'biblical-case',
  'evidence',
  'objection',
  'traditions',
  'honest-limits',
  'how-to-say-it',
]

function lectureSections(unit) {
  const rank = (section) => {
    const at = LECTURE_SECTION_ORDER.indexOf(section.id)
    return at === -1 ? LECTURE_SECTION_ORDER.length : at
  }
  return [...unit.sections].sort((a, b) => rank(a) - rank(b))
}

/**
 * Topic-specific orientation replacing the old universal
 * boilerplate roadmap sentence. The promised order is the
 * actual lecture order: entry short answer, friend, biblical
 * case, evidence, strongest objections, traditions, honest
 * limits, how to say it.
 */
function orientationNarration(unit) {
  // Topic-specific opening from the unit's own question; no
  // universal roadmap boilerplate.
  const q = clean(unit.question || unit.title)
  return asSentence(`Our question is this: ${q.replace(/[?.!]+$/, '')}`)
}

/** A connection endpoint as a quoted claim, slug expanded. */
function spokenClaim(text) {
  let s = clean(text)
  if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(s)) {
    s = s.replace(/-/g, ' ').replace(/\bvs\b/g, 'versus')
  }
  // Same speakable pass as every other narration string:
  // Scripture references and numbers in an endpoint ("Ezekiel
  // 34", "Romans 2:24") must not leak digits into narration.
  return narrationSpeakable(s).replace(/\.$/, '')
}

/**
 * Connections narration as complete spoken sentences. The
 * diagram endpoints are phrases or full sentences, so joining
 * them with a bare "to" garbled both shapes ("Christ weeps to
 * We weep with sufferers", "...ancient books. to Thousands...").
 * Quote each endpoint as the claim it is, then speak the
 * relation and the alternative as their own sentences.
 */
function connectionNarration(connection) {
  const parts = [
    `One connection starts with this claim: “${spokenClaim(connection.from)}” and leads to this claim: “${spokenClaim(connection.to)}”.`,
  ]
  parts.push(`The relation is this: ${asSentence(connection.relation)}`)
  parts.push(
    `The alternative explanation is this: ${asSentence(connection.alternative)}`,
  )
  return parts.join(' ')
}

/** 1974 -> "nineteen seventy-four"; 2020 -> "twenty twenty". */
function yearWords(n) {
  const hi = Math.floor(n / 100)
  const lo = n % 100
  if (lo === 0) return `${numberWords(hi)} hundred`
  if (lo < 10) return `${numberWords(hi)} oh ${ONES[lo]}`
  return `${numberWords(hi)} ${numberWords(lo)}`
}

/**
 * Bibliography as natural spoken prose. Parenthetical
 * publisher/journal/year metadata, kind labels after an em
 * dash, page ranges, and chapter locators stay on the sources
 * slide (display text unchanged); narration speaks the title
 * and the reading note, with any year that is part of the
 * title or note read as a year, never "(Lausanne Movement,
 * one thousand nine hundred seventy-four)".
 */
function spokenBibliography(text, isTitle = false) {
  let s = clean(text)
  if (isTitle) {
    const dashAt = s.lastIndexOf(' — ')
    if (
      dashAt !== -1 &&
      /(vetted|steelman|sole support|labell?ed|cite as|primary;|excerpt edition)/i.test(
        s.slice(dashAt + 3),
      )
    ) {
      s = s.slice(0, dashAt)
    }
  }
  s = s
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/,\s*pp\.\s*[\d–-]+.*$/, '')
    .replace(/:\s*\d+\s*[–-]\s*\d+\s*$/, '')
    // Trailing journal volume + year outside parentheses
    // ("..., Logos and Episteme 3, 2012"): slide metadata.
    .replace(/,\s+[^,]+?\s+\d+,\s+(?:1[1-9]\d\d|20\d\d)$/, '')
  if (isTitle) {
    s = s
      .replace(
        /,\s*(?:[A-Z]{2,}\s+)?(?:ch\.|chapter|section)\s+[\dIVX]+.*$/i,
        '',
      )
      // Trailing Stephanus/folio locator ("Euthyphro 10a"):
      // metadata for the slide, and sentence-final "ten a."
      // in narration once the parenthetical is gone.
      .replace(/\s+\d+[a-zA-Z](?:\s*[–-]\s*\d+[a-zA-Z])?$/, '')
      // Inverted encyclopedia title ("Karma and rebirth,
      // Indian conceptions of (Stanford...)"): the trailing
      // preposition dangles once the parenthetical is gone.
      .replace(/(,\s+[^,]*)\s+(?:of|in|on)$/, '$1')
  }
  s = s
    .replace(/\s+—\s+/g, ', ')
    .replace(/\bet al\./g, 'and others')
    .replace(
      /\b(1[1-9]\d\d|20\d\d)\s*[–-]\s*(1[1-9]\d\d|20\d\d)\b/g,
      (_m, a, b) => `${yearWords(+a)} to ${yearWords(+b)}`,
    )
    .replace(/\b(1[1-9]\d\d|20\d\d)\b/g, (_m, y) => yearWords(+y))
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/,\s*,/g, ',')
    .replace(/[,;:]\s*$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
  return s
}

/** Footer from items' sourceRefs: short label + locator, capped. */
function footer(items, fallback) {
  const seen = new Set()
  const parts = []
  for (const item of items) {
    for (const ref of item.sourceRefs ?? []) {
      const label = SOURCE_BY_ID.get(ref.sourceId)?.shortLabel ?? ref.sourceId
      const part = `${label}, ${ref.locator}`
      if (!seen.has(part)) {
        seen.add(part)
        parts.push(part)
      }
    }
  }
  if (parts.length === 0) return fallback
  let out = ''
  let used = 0
  for (const part of parts) {
    const next = out ? `${out}; ${part}` : part
    if (next.length > 205 && out) break
    out = next
    used++
  }
  if (used < parts.length) out += `; +${parts.length - used} more`
  return out
}

/**
 * Gate floor is a 40-char footer; a lone short locator
 * ("BSB, 1 Peter 3:15") is honest but uninformative on a
 * slide. Expand with unit/track/section context that is
 * already true of the slide — no citation detail is invented.
 */
function ensureFooter(source, unit, sectionTitle) {
  let out = source
  const context = [
    unit.title,
    `Apologetics track ${unit.trackId}`,
    sectionTitle,
    unit.question,
  ]
  for (const part of context) {
    if (out.length >= 40) break
    if (part && !out.includes(part)) out = out ? `${out} · ${part}` : part
  }
  return out
}

function chunk(items, size) {
  // Fixed-size chunks, but a lone last item merges into the
  // previous group: 13 bullets -> 2,2,2,2,2,3; 3 -> one group of 3.
  const out = []
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size))
  if (out.length > 1 && out[out.length - 1].length === 1) {
    out[out.length - 2].push(out.pop()[0])
  }
  return out
}

/**
 * One narration/display entry per bullet (a split bullet is
 * two entries sharing the bullet). Narration speaks each
 * section title once, before its first bullet, wherever in a
 * slide that bullet lands — so a merged single-bullet section
 * still announces itself.
 */
function bulletEntries(unit) {
  const entries = []
  for (const section of lectureSections(unit)) {
    section.bullets.forEach((bullet, indexInSection) => {
      entries.push({
        section,
        bullet,
        indexInSection,
        text: bullet.text,
        continued: false,
        narration: [
          ...(indexInSection === 0 ? [asSentence(section.title)] : []),
          ...(bullet.heading ? [asSentence(bullet.heading)] : []),
          asSentence(bullet.text),
        ].join(' '),
      })
    })
  }
  return entries
}

/** Split an entry's text at the sentence boundary nearest its middle. */
function splitEntry(entry) {
  const sentences = entry.text.split(/(?<=[.!?])\s+/).filter(Boolean)
  if (sentences.length < 2) return null
  const total = wordCount(entry.text)
  let best = 1
  let bestDiff = Infinity
  let seen = 0
  for (let i = 1; i < sentences.length; i++) {
    seen += wordCount(sentences[i - 1])
    const diff = Math.abs(total - 2 * seen)
    if (diff < bestDiff) {
      bestDiff = diff
      best = i
    }
  }
  const firstText = sentences.slice(0, best).join(' ')
  const secondText = sentences.slice(best).join(' ')
  const first = {
    ...entry,
    text: firstText,
    narration: [
      ...(entry.indexInSection === 0 && !entry.continued
        ? [asSentence(entry.section.title)]
        : []),
      ...(entry.bullet.heading && !entry.continued
        ? [asSentence(entry.bullet.heading)]
        : []),
      asSentence(firstText),
    ].join(' '),
  }
  const second = {
    ...entry,
    text: secondText,
    continued: true,
    narration: asSentence(secondText),
  }
  return [first, second]
}

/**
 * Partition entries into slides of 2-3 items with narration
 * in the gate's 40-250 word band. Costs prefer, in order:
 * staying inside one section, pairs over triples, the
 * existing even pairing within a section, and narration
 * away from the band edges. Returns null when no partition
 * fits (caller splits the longest bullet and retries).
 */
function groupEntries(entries) {
  const n = entries.length
  const words = entries.map((e) => wordCount(e.narration))
  const dp = new Array(n + 1).fill(Infinity)
  const next = new Array(n).fill(0)
  dp[n] = 0
  for (let i = n - 1; i >= 0; i--) {
    for (const size of [2, 3]) {
      if (i + size > n || dp[i + size] === Infinity) continue
      const w = words.slice(i, i + size).reduce((a, b) => a + b, 0)
      if (w < 40 || w > 250) continue
      let cost = dp[i + size]
      for (let j = i + 1; j < i + size; j++) {
        if (entries[j].section !== entries[j - 1].section) cost += 60
      }
      if (size === 3) cost += 12
      if (entries[i].indexInSection % 2 === 1) cost += 8
      if (w > 210) cost += (w - 210) * 0.5
      if (w < 55) cost += (55 - w) * 0.3
      if (cost < dp[i]) {
        dp[i] = cost
        next[i] = size
      }
    }
  }
  if (dp[0] === Infinity) return null
  const groups = []
  for (let i = 0; i < n; i += next[i]) groups.push(entries.slice(i, i + next[i]))
  return groups
}

function groupBullets(unit) {
  let entries = bulletEntries(unit)
  for (let splits = 0; ; splits++) {
    const groups = groupEntries(entries)
    if (groups) return groups
    if (splits >= 12) {
      throw new Error(`${unit.id}: no 2-3 item grouping fits the narration band`)
    }
    // No grouping fits: split the longest splittable bullet
    // at a sentence boundary (words unchanged) and retry.
    let at = -1
    let longest = 0
    entries.forEach((e, i) => {
      const w = wordCount(e.text)
      if (w > longest && splitEntry(e)) {
        longest = w
        at = i
      }
    })
    if (at < 0) {
      throw new Error(`${unit.id}: no grouping fits and no bullet can split`)
    }
    entries = [
      ...entries.slice(0, at),
      ...splitEntry(entries[at]),
      ...entries.slice(at + 1),
    ]
  }
}

function buildLectureSpec(unit) {
  const slides = []
  const kickerBase = `APOLOGETICS · TRACK ${unit.trackId}`

  slides.push({
    id: 'title',
    chapter: 'Title and question',
    layout: 'title',
    kicker: kickerBase,
    // Display title capped at the gate's 70 chars; narration
    // below still speaks the full unit title.
    title: truncateDisplay(unit.title, 70),
    subtitle: unit.question,
    items: [
      [
        'SUMMARY',
        `${condense(unit.summary, 210)} ${LECTURE_DISCLOSURE}`,
      ],
      [
        'SECTIONS',
        condense(
          lectureSections(unit)
            .map((s) => s.title)
            .join(' · '),
          210,
        ),
      ],
      [
        'READING',
        condense(
          unit.sources.map((s) => clean(s.title)).join(' · '),
          210,
        ),
      ],
    ],
    source: ensureFooter(
      footer(
        unit.sections.flatMap((s) => s.bullets),
        unit.title,
      ),
      unit,
    ),
    narration: (() => {
      const parts = [
        asSentence(unit.title),
        asSentence(unit.question),
        asSentence(unit.summary),
        orientationNarration(unit),
      ]
      // Short summaries can leave title narration under the
      // gate's 40-word floor; speak the disclosure then too.
      if (parts.join(' ').split(/\s+/).length < 45) parts.push(LECTURE_DISCLOSURE)
      return parts.join(' ')
    })(),
  })

  // Entry-layer slides (generate-all-new): the plain short
  // version first, mirroring the unit page — short answer
  // (positive case) before what a friend might say, then
  // can-say / where it lands. Slide order is covered by
  // LECTURE_GENERATOR_ORDER_TOKEN in the source fingerprint
  // (lecture.ts): bump it if this order changes. Text is the
  // entry layer verbatim; display condensed, narration full.
  if (unit.entry) {
    const e = unit.entry
    const answerSentences = e.shortAnswer.split(/(?<=[.!?])\s+/).filter(Boolean)
    const answerParts = []
    let current = []
    for (const s of answerSentences) {
      if (current.length && wordCount([...current, s].join(' ')) > 170) {
        answerParts.push(current.join(' '))
        current = []
      }
      current.push(s)
    }
    if (current.length) {
      const tail = current.join(' ')
      if (answerParts.length && wordCount(tail) < 40) {
        answerParts[answerParts.length - 1] += ' ' + tail
      } else answerParts.push(tail)
    }
    answerParts.forEach((part, i) => {
      slides.push({
        id: `entry-answer-${i + 1}`,
        chapter: answerParts.length > 1 ? `The short answer (${i + 1}/${answerParts.length})` : 'The short answer',
        layout: 'compare',
        kicker: `${kickerBase} · START HERE`,
        title: 'The short answer',
        items: (() => {
          const ss = part.split(/(?<=[.!?])\s+/).filter(Boolean)
          const half = Math.max(1, Math.ceil(ss.length / 2))
          return [
            ['SHORT ANSWER', condense(ss.slice(0, half).join(' '), 320)],
            ['AND SO', condense(ss.slice(half).join(' ') || ss[ss.length - 1], 320)],
          ]
        })(),
        source: ensureFooter(footer([], unit.title), unit, 'Start here'),
        narration: asSentence(part),
      })
    })
    slides.push({
      id: 'entry-friend',
      chapter: 'What your friend might say',
      layout: 'compare',
      kicker: `${kickerBase} · START HERE`,
      title: 'What your friend might say',
      items: [
        ['THEY MIGHT SAY', condense(e.friendSays, 235)],
        ['WHY IT MATTERS', condense(e.whyItMatters, 235)],
      ],
      source: ensureFooter(footer([], unit.title), unit, 'Start here'),
      narration: ['Now hear what a friend might say to you.', asSentence(e.friendSays), 'Why this matters:', asSentence(e.whyItMatters)].join(' '),
    })
    slides.push({
      id: 'entry-lands',
      chapter: 'Where this lands',
      layout: 'checklist',
      kicker: `${kickerBase} · START HERE`,
      title: 'Where this lands',
      items: [
        ['YOU CAN SAY', condense(e.canSay.join(' '), 175)],
        ['DO NOT CLAIM', condense(e.shouldNotClaim.join(' '), 175)],
        ['WHERE THIS LANDS', condense(e.whereThisLands, 175)],
      ],
      source: ensureFooter(footer([], unit.title), unit, 'Start here'),
      narration: asSentence(entryLandsNarration(e)),
    })
  }

  const groups = groupBullets(unit)
  // Per-section slide counts/positions for kickers and ids:
  // a group is numbered under the section it starts in.
  const sectionGroups = new Map()
  for (const group of groups) {
    const id = group[0].section.id
    sectionGroups.set(id, (sectionGroups.get(id) ?? 0) + 1)
  }
  const sectionSeen = new Map()
  let pairFlip = false
  for (const group of groups) {
    const sections = [...new Set(group.map((e) => e.section))]
    const first = group[0]
    const gi = sectionSeen.get(first.section.id) ?? 0
    sectionSeen.set(first.section.id, gi + 1)
    const layout =
      group.length === 3 ? 'checklist' : pairFlip ? 'cards' : 'compare'
    pairFlip = !pairFlip
    const maxBody = layout === 'checklist' ? 175 : 235
    const sectionTitles = sections.map((s) => s.title)
    slides.push({
      id: `${first.section.id}-${gi + 1}`,
      chapter: condense(
        `${sectionTitles.join(' + ')}: ${
          first.bullet.heading ?? first.text
        }`,
        72,
      ),
      layout,
      kicker: truncateDisplay(
        sections.length > 1
          ? `TRACK ${unit.trackId} · ${sectionTitles
              .join(' + ')
              .toUpperCase()}`
          : sectionGroups.get(first.section.id) > 1
            ? `${kickerBase} · ${first.section.title.toUpperCase()} (${
                gi + 1
              }/${sectionGroups.get(first.section.id)})`
            : `${kickerBase} · ${first.section.title.toUpperCase()}`,
        64,
      ),
      title: truncateDisplay(sectionTitles.join(' · '), 70),
      items: group.map((e) => {
        const b = e.bullet
        const heading = clean(b.heading ?? e.section.title)
        const head = e.continued ? `${heading} continued` : heading
        return [truncateDisplay(head, 60), condense(e.text, maxBody)]
      }),
      source: ensureFooter(
        footer(
          group.map((e) => e.bullet),
          unit.title,
        ),
        unit,
        first.section.title,
      ),
      narration: group.map((e) => e.narration).join(' '),
    })
  }

  const connections = unit.connections ?? []
  chunk(connections, 2).forEach((group, gi, all) => {
    slides.push({
      id: `connections-${gi + 1}`,
      chapter: `Connections and alternatives (${gi + 1}/${all.length})`,
      layout: 'table',
      kicker: `${kickerBase} · CONNECTIONS`,
      title: 'Connections — and their alternatives',
      head: ['CONNECTION', 'RELATION', 'ALTERNATIVE'],
      rows: group.map((c) => [
        condense(
          `${clean(c.from)} → ${clean(c.to)}`,
          150,
        ),
        condense(c.relation, 185),
        condense(c.alternative, 185),
      ]),
      items: [],
      source: ensureFooter(footer(group, unit.title), unit, 'Connections'),
      narration: (() => {
        let narration = group.map(connectionNarration).join(' ')
        // A short connections group can fall under the narration
        // band; frame it with unit context (existing text, no new
        // claim), mirroring the objection-finder fix below.
        if (wordCount(narration) < 40) {
          narration = `${asSentence(`Connections and alternatives for ${unit.title}`)} ${narration}`
        }
        return narration
      })(),
    })
  })

  ;(unit.objections ?? []).forEach((o, i) => {
    const section = unit.sections.find((s) => s.id === o.sectionId)
    let narration = [
      asSentence(o.setting),
      asSentence(o.says),
      asSentence(o.response),
    ].join(' ')
    // A very short objection falls under the narration band;
    // frame it with its section/unit context (existing text,
    // no new claim) rather than padding the response.
    for (const context of [section?.title, unit.title]) {
      if (wordCount(narration) >= 40) break
      if (context) narration = `${asSentence(context)} ${narration}`
    }
    slides.push({
      id: `objection-finder-${i + 1}`,
      chapter: condense(`Objection: ${o.says}`, 72),
      layout: 'compare',
      kicker: `${kickerBase} · OBJECTION FINDER`,
      title: 'What a person says — and the response',
      items: [
        [
          truncateDisplay(o.setting, 60, ' · they say'),
          condense(o.says, 235),
        ],
        ['Response', condense(o.response, 300)],
      ],
      source: ensureFooter(
        section
          ? `Objection finder · ${section.title} · ${unit.title}`
          : `Objection finder · ${unit.title}`,
        unit,
        section?.title,
      ),
      narration,
    })
  })

  // Sources paginate when the list outgrows one slide (gate:
  // 3-8 items, narration <=250): balanced pages, each still
  // a sources slide, last slide still sources.
  const sourceNarration = unit.sources.map((s) =>
    [
      asSentence(spokenBibliography(s.title, true)),
      asSentence(spokenBibliography(s.note)),
    ].join(' '),
  )
  const sourceWords =
    sourceNarration.reduce((a, t) => a + wordCount(t), 0) +
    wordCount(LECTURE_DISCLOSURE)
  const pages = Math.max(
    1,
    Math.ceil(unit.sources.length / 8),
    Math.ceil(sourceWords / 230),
  )
  // Balanced page sizes (differ by at most one item).
  const pageSizes = Array.from({ length: pages }, (_, p) =>
    Math.floor(unit.sources.length / pages) +
    (p < unit.sources.length % pages ? 1 : 0),
  )
  if (pages > 1 && pageSizes.some((n) => n < 3 || n > 8)) {
    throw new Error(`${unit.id}: sources cannot paginate into 3-8 item pages`)
  }
  let sourceAt = 0
  for (let p = 0; p < pages; p++) {
    const pageSources = unit.sources.slice(
      sourceAt,
      sourceAt + pageSizes[p],
    )
    let narration = sourceNarration
      .slice(sourceAt, sourceAt + pageSizes[p])
      .join(' ')
    if (wordCount(narration) < 40) {
      // Short reading notes: add derived unit context, no new claims.
      narration += ` These are the sources behind this unit, ${clean(unit.title)}. Read them slowly, check the passages in context, and bring your questions to a fellow Christian you trust.`
    }
    if (p === pages - 1) {
      // Closing narration sentence: the disclosure travels with
      // the standalone audio/video, not only the unit page.
      narration += ` ${LECTURE_DISCLOSURE}`
    }
    sourceAt += pageSizes[p]
    if (wordCount(narration) > 250 || wordCount(narration) < 40) {
      throw new Error(
        `${unit.id}: sources page ${p + 1} narration ${wordCount(
          narration,
        )} outside 40-250`,
      )
    }
    slides.push({
      id: pages > 1 ? `sources-${p + 1}` : 'sources',
      chapter:
        pages > 1
          ? `Sources and reading (${p + 1}/${pages})`
          : 'Sources and reading',
      layout: 'sources',
      kicker:
        pages > 1
          ? `${kickerBase} · SOURCES (${p + 1}/${pages})`
          : `${kickerBase} · SOURCES`,
      title: 'Sources and reading',
      items: pageSources.map((s) => [
        truncateDisplay(clean(s.kind).toUpperCase(), 60),
        condense(`${clean(s.title)} — ${clean(s.note)}`, 200),
      ]),
      source: ensureFooter(
        footer(
          unit.sections.flatMap((s) => s.bullets),
          unit.title,
        ),
        unit,
        'Sources and reading',
      ),
      narration,
    })
  }

  // Chapters must be unique (transcript headings): repeated
  // bullet headings within a section (resurrection evidence
  // sub-topics) get a part suffix, display only.
  const seenChapters = new Set()
  for (const slide of slides) {
    if (!seenChapters.has(slide.chapter)) {
      seenChapters.add(slide.chapter)
      continue
    }
    let part = 2
    while (seenChapters.has(`${slide.chapter} (${part})`)) part++
    slide.chapter = `${slide.chapter} (${part})`
    seenChapters.add(slide.chapter)
  }

  return {
    unit: unit.id,
    sourceHash: lectureSourceFingerprint(unit),
    title: unit.title,
    sources_md: unit.sources.map(
      (s) => `${clean(s.title)} — ${clean(s.note)} (${s.url})`,
    ),
    slides,
  }
}

const args = process.argv.slice(2)
let outDir = join(homedir(), 'workspace', 'apologetics-lectures')
const ids = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') outDir = args[++i]
  else if (args[i] === '--all') ids.push(...APOLOGETICS_UNITS.map((u) => u.id))
  else ids.push(args[i])
}
if (ids.length === 0) {
  console.error('usage: apologetics-lecture-scripts.mjs [--out dir] <unit-id>… | --all')
  process.exit(2)
}

for (const id of ids) {
  const unit = APOLOGETICS_UNITS.find((u) => u.id === id)
  if (!unit) {
    console.error(`unknown unit: ${id}`)
    process.exit(1)
  }
  const spec = buildLectureSpec(unit)
  // Dangling-construction gate: generated narration and slide
  // display text must contain no sentence broken by claim-id
  // rendering (or same-class damage). Fails generation, so a
  // regression cannot reach TTS/media. Allowlist + patterns:
  // danglingLectureTextErrors in lecture.ts.
  const dangling = []
  for (const slide of spec.slides) {
    // Narration + slide item bodies (full sentences). Heads and
    // connection-table rows are fragments by design and are
    // covered at the root by the speakable() unit gate instead.
    const texts = [
      slide.narration,
      ...(slide.items ?? []).map((item) => item[1] ?? ''),
    ]
    for (const text of texts) {
      for (const error of danglingLectureTextErrors(text)) {
        dangling.push(`${id}/${slide.id}: ${error} in ${JSON.stringify(text.slice(0, 160))}`)
      }
    }
  }
  if (dangling.length > 0) {
    console.error(`dangling lecture text:\n${dangling.join('\n')}`)
    process.exit(1)
  }
  const dir = join(outDir, id, 'scripts')
  mkdirSync(dir, { recursive: true })
  // Write only on change: an unchanged spec must not bump
  // mtime and make existing media look stale.
  const path = join(dir, 'lecture.json')
  const text = `${JSON.stringify(spec, null, 2)}\n`
  if (!existsSync(path) || readFileSync(path, 'utf8') !== text) {
    writeFileSync(path, text)
  }
  const words = spec.slides.reduce(
    (a, s) => a + s.narration.split(/\s+/).filter(Boolean).length,
    0,
  )
  const layouts = {}
  for (const s of spec.slides) layouts[s.layout] = (layouts[s.layout] ?? 0) + 1
  console.log(
    `${id}  slides=${spec.slides.length} words=${words} layouts=${JSON.stringify(layouts)}`,
  )
}
