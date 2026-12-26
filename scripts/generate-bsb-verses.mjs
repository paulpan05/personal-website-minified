#!/usr/bin/env node
/**
 * Generate src/lib/apologetics/bsb-verses.ts: the verbatim Berean
 * Standard Bible text for exactly the passages the apologetics
 * content cites (sourceId "bsb"), deduped by verse, plus a
 * locator -> verse-refs map so the client needs no reference parser.
 *
 * The BSB text was dedicated to the public domain on April 30, 2023
 * (terms: https://berean.bible/terms.htm — attribution appreciated,
 * not required; verbatim text may bear the Berean name). Only cited
 * verses are extracted; the full text is never committed.
 *
 * Usage:
 *   node scripts/generate-bsb-verses.mjs [--source <bsb.txt>]
 *     Download https://bereanbible.com/bsb.txt once (curl) — or read
 *     a local copy with --source — parse every BSB locator in the
 *     apologetics content, and rewrite the generated data file.
 *     Fails (nonzero, no write) on any locator that does not resolve
 *     to at least one verse row in the source text.
 *   node scripts/generate-bsb-verses.mjs --check
 *     Offline gate: every BSB locator in the content must be present
 *     in the committed generated file with >= 1 verse. No network.
 *     (npm run citations runs the same check inline.)
 *
 * Locator grammar found in the content (Tracks A-J + Resurrection):
 *   "1 Peter 3:15" / "1 Peter 3:15-16" / "1 Peter 3:15–16" (hyphen
 *   or en-dash), comma verse lists ("Ephesians 4:15, 25"), cross-
 *   chapter ranges ("Genesis 1:1–2:3"), whole chapters ("Psalm 88"),
 *   chapter ranges ("Galatians 1–2", "Job 4–37"), whole books
 *   ("Ecclesiastes", "Philemon", "Jude", "Song of Songs"), bare
 *   verse in single-chapter books ("Jude 22", "3 John 2"),
 *   ";" continuations inheriting the book ("Acts 2:22–36; 3:15",
 *   "Daniel 8; 11", "Psalm 13; 42-43; 88"), "Psalms" for the
 *   source file's singular "Psalm", and annotations to strip
 *   ("Isaiah 53 (Christian reading)", "John 1, creedal joint").
 * Verses the BSB omits are empty rows in bsb.txt; they are recorded
 * as null and rendered as an explicit "omitted in BSB" note — never
 * substituted from another translation.
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { register } from 'node:module'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'src/lib/apologetics/bsb-verses.ts')
const SOURCE_URL = 'https://bereanbible.com/bsb.txt'
const TERMS_URL = 'https://berean.bible/terms.htm'

// Resolve the app's "@/..." alias + extensionless imports so plain
// Node can import the content modules (same trick as
// scripts/citation-coverage.mjs).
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

/** Every BSB locator cited anywhere in the apologetics content. */
function citedLocators() {
  const locators = new Set()
  let refs = 0
  const take = (item) => {
    for (const ref of item.sourceRefs ?? []) {
      if (ref.sourceId === 'bsb') {
        refs += 1
        locators.add(ref.locator)
      }
    }
  }
  for (const unit of APOLOGETICS_UNITS) {
    for (const section of unit.sections) section.bullets.forEach(take)
    ;(unit.connections ?? []).forEach(take)
    unit.cards.forEach(take)
    unit.quiz.forEach(take)
    unit.prompts.forEach(take)
  }
  return { locators: [...locators].sort(), refs }
}

if (process.argv.includes('--check')) {
  const { BSB_LOCATORS } = await import(pathToFileURL(OUT).href)
  const { locators, refs } = citedLocators()
  const missing = locators.filter(
    (locator) => !BSB_LOCATORS[locator]?.length,
  )
  if (missing.length > 0) {
    console.error(
      `bsb check FAILED: ${missing.length} cited locator(s) missing ` +
        `from src/lib/apologetics/bsb-verses.ts — rerun ` +
        `\`node scripts/generate-bsb-verses.mjs\`:\n` +
        missing.map((locator) => `  ${locator}`).join('\n'),
    )
    process.exit(1)
  }
  console.log(
    `bsb check ok: ${refs} refs, ${locators.length} unique locators, all resolve`,
  )
  process.exit(0)
}

// --- Obtain the source text (one download, or a local copy). ---
const sourceFlag = process.argv.indexOf('--source')
let sourcePath
if (sourceFlag !== -1) {
  sourcePath = process.argv[sourceFlag + 1]
  if (!sourcePath) {
    console.error('--source needs a path to a local bsb.txt')
    process.exit(1)
  }
} else {
  sourcePath = join(mkdtempSync(join(tmpdir(), 'bsb-')), 'bsb.txt')
  execFileSync('curl', ['-fsSL', '-o', sourcePath, SOURCE_URL], {
    stdio: 'inherit',
  })
}
const raw = readFileSync(sourcePath)
const sha256 = createHash('sha256').update(raw).digest('hex')
const downloaded = new Date().toISOString().slice(0, 10)

// --- Parse the TSV: 2 attribution lines, a column header, then
// "Book C:V<TAB>text" rows (CRLF, BOM; omitted verses empty). ---
const lines = raw
  .toString('utf8')
  .replace(/^﻿/, '')
  .split(/\r?\n/)
const attribution = lines
  .slice(0, 2)
  .map((line) => line.replace(/\t.*$/, '').trim())
  .filter(Boolean)
  .join(' ')
if (!attribution.includes('public domain')) {
  console.error(`unexpected bsb.txt header, refusing to generate:\n${lines.slice(0, 3).join('\n')}`)
  process.exit(1)
}

/** ref "1 Peter 3:15" -> text, or null for a verse omitted in BSB. */
const verseText = new Map()
/** book -> Map(chapter -> sorted verse numbers present as rows). */
const bookChapters = new Map()
const bookOrder = []
for (const line of lines.slice(3)) {
  if (!line) continue
  const tab = line.indexOf('\t')
  const ref = tab === -1 ? line : line.slice(0, tab)
  const text = tab === -1 ? '' : line.slice(tab + 1)
  const match = /^(.+?) (\d+):(\d+)$/.exec(ref)
  if (!match) {
    console.error(`unparseable bsb.txt row: ${JSON.stringify(line.slice(0, 80))}`)
    process.exit(1)
  }
  const [, book, chapter, verse] = match
  verseText.set(ref, text.trim() === '' ? null : text)
  if (!bookChapters.has(book)) {
    bookChapters.set(book, new Map())
    bookOrder.push(book)
  }
  const chapters = bookChapters.get(book)
  const chapterNumber = Number(chapter)
  if (!chapters.has(chapterNumber)) chapters.set(chapterNumber, [])
  chapters.get(chapterNumber).push(Number(verse))
}
if (bookOrder.length !== 66) {
  console.error(`expected 66 books in bsb.txt, found ${bookOrder.length}`)
  process.exit(1)
}

const BOOK_ALIASES = { Psalms: 'Psalm', 'Song of Songs': 'Song of Solomon' }
const BOOK_NAMES = [...bookOrder, ...Object.keys(BOOK_ALIASES)].sort(
  (a, b) => b.length - a.length,
)
const SINGLE_CHAPTER = new Set(
  bookOrder.filter((book) => bookChapters.get(book).size === 1),
)

class LocatorError extends Error {}

function chapterVerses(book, chapter) {
  const verses = bookChapters.get(book)?.get(chapter)
  if (!verses) throw new LocatorError(`no ${book} chapter ${chapter} in BSB`)
  return verses.map((verse) => `${book} ${chapter}:${verse}`)
}

function verseRange(book, startChapter, startVerse, endChapter, endVerse) {
  if (
    endChapter < startChapter ||
    (endChapter === startChapter && endVerse < startVerse)
  ) {
    throw new LocatorError(
      `reversed range ${book} ${startChapter}:${startVerse}-${endChapter}:${endVerse}`,
    )
  }
  const refs = []
  for (let chapter = startChapter; chapter <= endChapter; chapter += 1) {
    for (const verse of bookChapters.get(book)?.get(chapter) ?? []) {
      if (chapter === startChapter && verse < startVerse) continue
      if (chapter === endChapter && verse > endVerse) continue
      refs.push(`${book} ${chapter}:${verse}`)
    }
  }
  // Endpoints must exist as rows (empty/omitted rows count); a range
  // that silently shrinks past a typo'd endpoint must fail loudly.
  for (const endpoint of [
    `${book} ${startChapter}:${startVerse}`,
    `${book} ${endChapter}:${endVerse}`,
  ]) {
    if (!verseText.has(endpoint)) {
      throw new LocatorError(`no verse row ${endpoint} in BSB`)
    }
  }
  return refs
}

const DASH = '[-–—]'

/**
 * Parse one ";" segment. `state.book` is inherited by continuations.
 * Returns verse refs; updates state.book when the segment names one.
 */
function parseSegment(segment, state) {
  // Strip parenthetical annotations: "Isaiah 53 (Christian reading)".
  let text = segment.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim()
  if (!text) throw new LocatorError(`empty segment in "${segment}"`)

  let book = state.book
  for (const name of BOOK_NAMES) {
    if (text === name || text.startsWith(`${name} `)) {
      book = BOOK_ALIASES[name] ?? name
      state.book = book
      text = text.slice(name.length).trim()
      break
    }
  }
  if (!book) throw new LocatorError(`no book named in "${segment}"`)
  if (text === '') {
    // Bare book: whole book ("Ecclesiastes", "Philemon", "Jude").
    return [...bookChapters.get(book).keys()]
      .sort((a, b) => a - b)
      .flatMap((chapter) => chapterVerses(book, chapter))
  }

  // Comma parts: the first carries chapter:verse (or a chapter);
  // later numeric parts are verse continuations in the same chapter
  // ("Ephesians 4:15, 25"); non-numeric parts are annotations
  // ("John 1, creedal joint") and are dropped.
  const parts = text.split(',').map((part) => part.trim())
  const refs = []
  let chapter = null
  parts.forEach((part, index) => {
    if (index > 0 && !/^\d/.test(part)) return // annotation
    let match
    if ((match = new RegExp(`^(\\d+):(\\d+)(?:${DASH}(?:(\\d+):)?(\\d+))?$`).exec(part))) {
      // C:V, C:V-V, or C:V-C:V.
      const startChapter = Number(match[1])
      const startVerse = Number(match[2])
      const endChapter = match[3] ? Number(match[3]) : startChapter
      const endVerse = match[4] ? Number(match[4]) : startVerse
      chapter = endChapter
      refs.push(...verseRange(book, startChapter, startVerse, endChapter, endVerse))
    } else if (index > 0 && (match = new RegExp(`^(\\d+)(?:${DASH}(\\d+))?$`).exec(part))) {
      // Comma verse continuation in the current chapter.
      if (chapter === null) {
        throw new LocatorError(`verse list without a chapter in "${segment}"`)
      }
      const startVerse = Number(match[1])
      const endVerse = match[2] ? Number(match[2]) : startVerse
      refs.push(...verseRange(book, chapter, startVerse, chapter, endVerse))
    } else if ((match = new RegExp(`^(\\d+)(?:${DASH}(\\d+))?$`).exec(part))) {
      const start = Number(match[1])
      const end = match[2] ? Number(match[2]) : start
      if (SINGLE_CHAPTER.has(book)) {
        // Bare verse number(s) in a one-chapter book ("Jude 22").
        chapter = 1
        refs.push(...verseRange(book, 1, start, 1, end))
      } else {
        // Whole chapter or chapter range ("Psalm 88", "Job 4–37",
        // continuation "42-43" after "Psalm 13;").
        if (end < start) {
          throw new LocatorError(`reversed chapter range in "${segment}"`)
        }
        for (let c = start; c <= end; c += 1) {
          refs.push(...chapterVerses(book, c))
        }
        chapter = end
      }
    } else {
      throw new LocatorError(`unparseable segment part "${part}" in "${segment}"`)
    }
  })
  return refs
}

function parseLocator(locator) {
  const state = { book: null }
  const refs = []
  const seen = new Set()
  for (const segment of locator.split(';')) {
    for (const ref of parseSegment(segment, state)) {
      if (!seen.has(ref)) {
        seen.add(ref)
        refs.push(ref)
      }
    }
  }
  if (refs.length === 0) throw new LocatorError('resolves to no verses')
  return refs
}

// --- Resolve every cited locator; fail before writing anything. ---
const { locators, refs: refCount } = citedLocators()
const locatorRefs = {}
const failures = []
for (const locator of locators) {
  try {
    locatorRefs[locator] = parseLocator(locator)
  } catch (error) {
    failures.push(`${locator} — ${error.message}`)
  }
}
if (failures.length > 0) {
  console.error(
    `bsb generation FAILED: ${failures.length} unresolved locator(s):\n` +
      failures.map((failure) => `  ${failure}`).join('\n'),
  )
  process.exit(1)
}

// Deduped cited verses in canonical (source-file) order.
const cited = new Set(Object.values(locatorRefs).flat())
const verses = {}
let omitted = 0
for (const ref of verseText.keys()) {
  if (!cited.has(ref)) continue
  verses[ref] = verseText.get(ref)
  if (verses[ref] === null) omitted += 1
}

const header = `/**
 * GENERATED by scripts/generate-bsb-verses.mjs — do not edit by hand.
 * Regenerate with \`npm run bsb\` (downloads the source once).
 *
 * Verbatim Berean Standard Bible text for exactly the passages the
 * apologetics content cites, deduped by verse. The BSB was
 * dedicated to the public domain on April 30, 2023; attribution is
 * appreciated, not required, and verbatim text may bear the Berean
 * name (terms: ${TERMS_URL}). A null verse is one the BSB omits
 * (empty row in the source) — rendered as an explicit note, never
 * substituted from another translation.
 */`

const body = `${header}

export const BSB_META = {
  sourceUrl: ${JSON.stringify(SOURCE_URL)},
  termsUrl: ${JSON.stringify(TERMS_URL)},
  edition: 'Berean Standard Bible (BSB), 3rd Printing text',
  retrieved: ${JSON.stringify(downloaded)},
  sourceSha256: ${JSON.stringify(sha256)},
  attribution: ${JSON.stringify(attribution)},
  citedRefs: ${refCount},
  uniqueLocators: ${locators.length},
  uniqueVerses: ${Object.keys(verses).length},
  omittedVerses: ${omitted},
} as const

/** Verse ref ("1 Peter 3:15") -> verbatim BSB text, null if omitted. */
export const BSB_VERSES: Record<string, string | null> = ${JSON.stringify(verses, null, 1)}

/** Cited locator exactly as written in content -> verse refs, in order. */
export const BSB_LOCATORS: Record<string, string[]> = ${JSON.stringify(locatorRefs, null, 1)}
`

writeFileSync(OUT, body)
console.log(
  `bsb verses generated: ${refCount} refs, ${locators.length} unique locators, ` +
    `${Object.keys(verses).length} unique verses (${omitted} omitted in BSB), ` +
    `${body.length} bytes -> src/lib/apologetics/bsb-verses.ts`,
)
console.log(`source ${SOURCE_URL} downloaded ${downloaded}, sha256 ${sha256}`)
