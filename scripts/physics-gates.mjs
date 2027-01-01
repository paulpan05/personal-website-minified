#!/usr/bin/env node
/**
 * Physics content gates. Run: npm run physics:gates
 *
 * Validates the committed Physics corpus (src/lib/physics) the
 * way the surface renders it: manifest/content join, per-unit
 * completeness, citation resolution with real locators, strict
 * KaTeX rendering of every display equation and inline span,
 * constants registry sanity, quiz answer cueing, disclosure
 * absence, and no hard-coded counts or constant literals in
 * Physics UI/logic. Exits nonzero on any failure.
 *
 * `--self-test` runs the validators against mutated in-memory
 * copies (stripped locator, bad equation, disclosure phrase,
 * missing regime, longest-answer-seeded quiz) and fails unless
 * every mutation is caught — a gate that cannot fail is not a
 * gate.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const physicsDir = join(root, 'src/lib/physics')
const contentDir = join(physicsDir, 'content')
// Section corpus ships as static assets (runtime-loaded, not
// bundled into the Worker); only the manifest stays in src.
const sectionDir = join(root, 'public/physics-content')

const DISCLOSURE_PHRASES = [
  'ai-generated',
  'ai generated',
  'ai-drafted',
  'ai drafted',
  'needs review',
  'needs-review',
  'not human reviewed',
  'not-human-reviewed',
  'human review',
  'not yet reviewed',
  'unreviewed',
]
const PLACEHOLDER_LOCATORS = new Set([
  'tbd',
  'todo',
  'unknown',
  'n/a',
  'na',
  'none',
  'chapter',
  'section',
  'ch.',
  'sec.',
])
const SOURCE_KINDS = new Set([
  'textbook',
  'course-material',
  'official-data',
  'open-textbook',
  'lecture-text',
])
const DIAGRAM_KINDS = new Set(['plot', 'geometry', 'field', 'process', 'none'])
const PRACTICE_KINDS = new Set([
  'problem',
  'derivation',
  'simulation',
  'data',
  'geometry',
])

function loadCorpus() {
  const manifest = JSON.parse(
    readFileSync(join(contentDir, 'manifest.json'), 'utf8'),
  )
  const sections = manifest.sections.map((section) => {
    const file = JSON.parse(
      readFileSync(
        join(sectionDir, `section-${section.index}.json`),
        'utf8',
      ),
    )
    return { manifest: section, units: file.units }
  })
  const sources = JSON.parse(
    readFileSync(join(physicsDir, 'sources.json'), 'utf8'),
  )
  const constants = JSON.parse(
    readFileSync(join(physicsDir, 'constants.json'), 'utf8'),
  )
  return { manifest, sections, sources, constants }
}

function inlineSpans(text) {
  const spans = []
  let rest = text
  for (;;) {
    const open = rest.indexOf('$')
    if (open < 0) break
    const close = rest.indexOf('$', open + 1)
    if (close < 0) return { spans, unpaired: true }
    spans.push(rest.slice(open + 1, close))
    rest = rest.slice(close + 1)
  }
  return { spans, unpaired: false }
}

function renderTex(tex, displayMode) {
  katex.renderToString(tex, {
    displayMode,
    output: 'htmlAndMathml',
    strict: true,
    trust: false,
    throwOnError: true,
  })
}

function checkRef(ref, sources, where, failures) {
  if (!ref || typeof ref.id !== 'string' || !ref.id) {
    failures.push(`${where}: source ref without id`)
    return
  }
  const known =
    sources[ref.id] ??
    Object.values(sources).find((s) => (s.aliases ?? []).includes(ref.id))
  if (!known) failures.push(`${where}: unknown source id ${ref.id}`)
  const locator = typeof ref.locator === 'string' ? ref.locator.trim() : ''
  if (!locator || PLACEHOLDER_LOCATORS.has(locator.toLowerCase())) {
    failures.push(`${where}: placeholder/empty locator for ${ref.id}`)
  }
}

function validateCorpus(corpus) {
  const failures = []
  const stats = {
    sections: 0,
    units: 0,
    accelerated: 0,
    cards: 0,
    quiz: 0,
    practice: 0,
    codeExercises: 0,
    diagrams: 0,
    equations: 0,
    inlineSpans: 0,
    longestAnswer: 0,
    positions: {},
  }
  const { manifest, sections, sources, constants } = corpus

  // Sources registry
  for (const [id, source] of Object.entries(sources)) {
    if (!SOURCE_KINDS.has(source.kind)) {
      failures.push(`source ${id}: kind ${source.kind} not allowed`)
    }
    if (!source.title || !Array.isArray(source.authors) || !source.licence) {
      failures.push(`source ${id}: missing title/authors/licence`)
    }
  }
  // Constants registry
  for (const [key, entry] of Object.entries(constants)) {
    if (!Number.isFinite(entry.value)) {
      failures.push(`constant ${key}: non-finite value`)
    }
    if (!entry.unit || !entry.source || !entry.name || !entry.symbol) {
      failures.push(`constant ${key}: missing unit/source/name/symbol`)
    }
    if (!(entry.uncertainty >= 0)) {
      failures.push(`constant ${key}: negative uncertainty`)
    }
    if (entry.exact && entry.uncertainty !== 0) {
      failures.push(`constant ${key}: exact but uncertainty nonzero`)
    }
    // Symbols render as TeX on the constants page; strict-render
    // them here so a Unicode symbol cannot 500 that page.
    if (entry.symbol) {
      try {
        katex.renderToString(entry.symbol, { strict: true, throwOnError: true })
      } catch (err) {
        failures.push(`constant ${key}: symbol does not render: ${err.message}`)
      }
    }
  }

  const unitIds = new Set()
  const sectionIds = new Set()
  for (const { manifest: mSection, units } of sections) {
    stats.sections += 1
    if (sectionIds.has(mSection.id)) {
      failures.push(`duplicate section id ${mSection.id}`)
    }
    sectionIds.add(mSection.id)
    if (units.length !== mSection.units.length) {
      failures.push(
        `section ${mSection.id}: content has ${units.length} units, manifest ${mSection.units.length}`,
      )
    }
    if (mSection.declared !== mSection.units.length) {
      failures.push(
        `section ${mSection.id}: declared ${mSection.declared} != manifest units ${mSection.units.length}`,
      )
    }
    units.forEach((unit, i) => {
      const where = `unit ${unit.id ?? `#${i}`}`
      const mUnit = mSection.units[i]
      stats.units += 1
      if (!unit.id || unitIds.has(unit.id)) {
        failures.push(`${where}: missing/duplicate unit id`)
      }
      unitIds.add(unit.id)
      if (!mUnit || mUnit.id !== unit.id) {
        failures.push(
          `${where}: manifest order mismatch at position ${i} (${mUnit?.id})`,
        )
      }
      if (mUnit?.accelerated) stats.accelerated += 1
      if (!unit.title?.trim()) failures.push(`${where}: empty title`)
      // Label/body agreement: manifest label, corpus title, slug,
      // and diagram label must describe the same unit.
      if (mUnit && mUnit.title !== unit.title) {
        failures.push(`${where}: manifest title disagrees with content title`)
      }
      if (/\((physics of|laser safety framing)\)\s*$/.test(unit.title ?? '')) {
        failures.push(`${where}: editorial shorthand in title`)
      }
      const slugified = (unit.title ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
      // Slugs drop '&', compound hyphens, and diacritics, and cap
      // at 64 chars; compare hyphen-insensitively as a prefix.
      const flatTitle = slugified.replace(/-/g, '')
      const flatSlug = (unit.id ?? '').replace(/-/g, '')
      // Legacy slugs kept for URL/R2 stability after title cleanup
      // removed editorial shorthand from the label.
      const LEGACY_SLUGS = new Set([
        'optical-instruments-microscopy-telescopes-spectroscopy-physics-o',
        'laser-cooling-trapping-optical-lattices-laser-safety-framing',
        'semiconductors-doping-pn-junctions-diodes-transistors-physics-of',
        'lasers-gain-cavity-modes-threshold-beam-properties-laser-safety',
        'standing-waves-harmonics-musical-acoustics-physics',
        'wkb-approximation-tunneling-rates-alpha-decay-form',
        'multi-electron-atoms-screening-central-field-model-periodic-tren',
      ])
      if (unit.id && !LEGACY_SLUGS.has(unit.id) && !flatTitle.startsWith(flatSlug)) {
        failures.push(`${where}: slug does not derive from title`)
      }
      if (!unit.entry?.trim()) failures.push(`${where}: empty entry`)
      if (!Array.isArray(unit.study) || unit.study.length === 0) {
        failures.push(`${where}: no study blocks`)
      }
      if (!unit.regime?.trim()) failures.push(`${where}: missing regime`)
      if (
        !unit.workedExample?.prompt?.trim() ||
        !unit.workedExample?.solution?.trim() ||
        !unit.workedExample?.answer?.trim()
      ) {
        failures.push(`${where}: incomplete worked example`)
      }
      if (!Array.isArray(unit.commonErrors) || unit.commonErrors.length === 0) {
        failures.push(`${where}: no common errors`)
      }
      for (const key of ['cards', 'quiz', 'practice']) {
        if (!Array.isArray(unit[key]) || unit[key].length === 0) {
          failures.push(`${where}: empty ${key}`)
        }
      }
      if (!Array.isArray(unit.sources) || unit.sources.length === 0) {
        failures.push(`${where}: no unit sources`)
      }
      for (const ref of unit.sources ?? []) {
        checkRef(ref, sources, where, failures)
      }

      // Diagram
      const diagram = unit.diagram ?? {}
      if (!DIAGRAM_KINDS.has(diagram.kind)) {
        failures.push(`${where}: diagram kind ${diagram.kind} invalid`)
      } else if (diagram.kind !== 'none') {
        stats.diagrams += 1
        if (!diagram.title?.trim() || !diagram.description?.trim()) {
          failures.push(`${where}: diagram missing title/description`)
        }
        if (!diagram.spec?.trim() || diagram.spec.trim() === 'none') {
          failures.push(`${where}: diagram missing spec`)
        }
      }
      if (mUnit && Boolean(mUnit.diagram) !== (diagram.kind !== 'none')) {
        failures.push(`${where}: manifest diagram flag disagrees with content`)
      }

      // Code exercise
      if (unit.codeExercise) {
        stats.codeExercises += 1
        for (const key of ['title', 'prompt', 'starter', 'expected']) {
          if (!unit.codeExercise[key]?.trim()) {
            failures.push(`${where}: code exercise missing ${key}`)
          }
        }
      }
      if (mUnit && Boolean(mUnit.code) !== Boolean(unit.codeExercise)) {
        failures.push(`${where}: manifest code flag disagrees with content`)
      }

      // Cards / quiz / practice
      for (const [i2, card] of (unit.cards ?? []).entries()) {
        stats.cards += 1
        if (!card.q?.trim() || !card.a?.trim()) {
          failures.push(`${where} card ${i2 + 1}: empty q/a`)
        }
        if (!card.sourceRefs?.length) {
          failures.push(`${where} card ${i2 + 1}: no sourceRefs`)
        }
        for (const ref of card.sourceRefs ?? []) {
          checkRef(ref, sources, `${where} card ${i2 + 1}`, failures)
        }
      }
      for (const [i2, item] of (unit.quiz ?? []).entries()) {
        stats.quiz += 1
        if (!item.q?.trim() || !item.explanation?.trim()) {
          failures.push(`${where} quiz ${i2 + 1}: empty q/explanation`)
        }
        if (!Array.isArray(item.options) || item.options.length < 2) {
          failures.push(`${where} quiz ${i2 + 1}: fewer than 2 options`)
        } else {
          if (
            !Number.isInteger(item.answerIndex) ||
            item.answerIndex < 0 ||
            item.answerIndex >= item.options.length
          ) {
            failures.push(`${where} quiz ${i2 + 1}: answerIndex out of range`)
          } else {
            stats.positions[item.answerIndex] =
              (stats.positions[item.answerIndex] ?? 0) + 1
            const lens = item.options.map((o) => o.length)
            const max = Math.max(...lens)
            if (
              lens[item.answerIndex] === max &&
              lens.filter((l) => l === max).length === 1
            ) {
              stats.longestAnswer += 1
            }
          }
          if (new Set(item.options).size !== item.options.length) {
            failures.push(`${where} quiz ${i2 + 1}: duplicate options`)
          }
        }
        if (!item.sourceRefs?.length) {
          failures.push(`${where} quiz ${i2 + 1}: no sourceRefs`)
        }
        for (const ref of item.sourceRefs ?? []) {
          checkRef(ref, sources, `${where} quiz ${i2 + 1}`, failures)
        }
      }
      for (const [i2, item] of (unit.practice ?? []).entries()) {
        stats.practice += 1
        if (!PRACTICE_KINDS.has(item.kind)) {
          failures.push(`${where} practice ${i2 + 1}: kind ${item.kind}`)
        }
        if (!item.title?.trim() || !item.prompt?.trim() || !item.solution?.trim()) {
          failures.push(`${where} practice ${i2 + 1}: empty title/prompt/solution`)
        }
        const criteria = (item.rubric ?? '')
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean)
        if (criteria.length === 0) {
          failures.push(`${where} practice ${i2 + 1}: empty rubric`)
        }
        if (!item.sourceRefs?.length) {
          failures.push(`${where} practice ${i2 + 1}: no sourceRefs`)
        }
        for (const ref of item.sourceRefs ?? []) {
          checkRef(ref, sources, `${where} practice ${i2 + 1}`, failures)
        }
      }

      // KaTeX: display equations + every inline span
      const texts = [
        unit.entry,
        unit.regime,
        unit.workedExample?.prompt,
        unit.workedExample?.solution,
        unit.workedExample?.answer,
        ...(unit.commonErrors ?? []),
        ...(unit.study ?? []).flatMap((b) => [b.heading, b.body]),
        ...(unit.cards ?? []).flatMap((c) => [c.q, c.a]),
        ...(unit.quiz ?? []).flatMap((q) => [
          q.q,
          ...q.options,
          q.explanation,
        ]),
        ...(unit.practice ?? []).flatMap((p) => [
          p.title,
          p.prompt,
          p.solution,
          p.rubric,
        ]),
        unit.diagram?.title,
        unit.diagram?.description,
        unit.codeExercise?.prompt,
        unit.codeExercise?.expected,
      ].filter((t) => typeof t === 'string')
      for (const text of texts) {
        const { spans, unpaired } = inlineSpans(text)
        if (unpaired) {
          failures.push(`${where}: unpaired $ in ${JSON.stringify(text.slice(0, 60))}`)
          continue
        }
        for (const span of spans) {
          stats.inlineSpans += 1
          try {
            renderTex(span, false)
          } catch (error) {
            failures.push(
              `${where}: inline KaTeX failed for $${span.slice(0, 60)}$: ${error.message}`,
            )
          }
        }
      }
      for (const block of unit.study ?? []) {
        for (const tex of block.equations ?? []) {
          stats.equations += 1
          try {
            renderTex(tex, true)
          } catch (error) {
            failures.push(
              `${where}: display KaTeX failed for ${tex.slice(0, 60)}: ${error.message}`,
            )
          }
        }
      }
    })
  }

  if (stats.units !== manifest.total) {
    failures.push(`total units ${stats.units} != manifest total ${manifest.total}`)
  }
  if (stats.accelerated !== manifest.accelerated) {
    failures.push(
      `accelerated ${stats.accelerated} != manifest ${manifest.accelerated}`,
    )
  }
  // Quiz cueing: longest-option-is-correct must stay near/below
  // chance (25% for 4 options); fail materially above it.
  if (stats.quiz > 0) {
    const rate = stats.longestAnswer / stats.quiz
    if (rate > 0.3) {
      failures.push(
        `quiz longest-answer rate ${(rate * 100).toFixed(1)}% > 30% (chance ~25%)`,
      )
    }
  }
  return { failures, stats }
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path, out)
    else out.push(path)
  }
  return out
}

function validateSourceTree() {
  const failures = []
  const files = [
    ...walk(physicsDir),
    ...walk(sectionDir),
    ...walk(join(root, 'src/components/Physics')),
    ...walk(join(root, 'src/app/physics')),
    join(root, 'src/styles/_physics.scss'),
  ]
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    const lower = text.toLowerCase()
    for (const phrase of DISCLOSURE_PHRASES) {
      if (lower.includes(phrase)) {
        failures.push(
          `disclosure phrase "${phrase}" in ${file.slice(root.length + 1)}`,
        )
      }
    }
  }
  // Hard-coded counts / constant literals in Physics logic+UI
  // (content JSON prose legitimately states values; gates/tests
  // may assert totals, UI must derive).
  const logicFiles = files.filter(
    (f) => /\.(ts|tsx)$/.test(f) && !f.includes('/content/'),
  )
  const countPattern = /\b(236|1888|1416|708)\b/
  const constantPattern =
    /\b(299792458|1\.602|6\.626|6\.022|1\.380649|9\.81|6\.674)\b/
  for (const file of logicFiles) {
    const text = readFileSync(file, 'utf8')
    if (countPattern.test(text)) {
      failures.push(
        `hard-coded corpus count in ${file.slice(root.length + 1)} (derive it)`,
      )
    }
    if (constantPattern.test(text)) {
      failures.push(
        `hard-coded constant literal in ${file.slice(root.length + 1)} (use constants registry)`,
      )
    }
  }
  return failures
}

function selfTest(corpus) {
  const results = []
  const clone = () => JSON.parse(JSON.stringify(corpus))
  const mutations = [
    [
      'stripped locator',
      (c) => {
        c.sections[0].units[0].cards[0].sourceRefs[0].locator = ''
      },
    ],
    [
      'unknown source id',
      (c) => {
        c.sections[0].units[0].quiz[0].sourceRefs[0].id = 'no-such-source'
      },
    ],
    [
      'bad display equation',
      (c) => {
        c.sections[0].units[0].study[0].equations = ['\\frac{1}{']
      },
    ],
    [
      'unpaired inline math',
      (c) => {
        c.sections[0].units[0].entry += ' $x'
      },
    ],
    [
      'missing regime',
      (c) => {
        c.sections[0].units[0].regime = ''
      },
    ],
    [
      'empty rubric',
      (c) => {
        c.sections[0].units[0].practice[0].rubric = ' ; '
      },
    ],
    [
      'longest-answer seeded quiz',
      (c) => {
        for (const section of c.sections) {
          for (const unit of section.units) {
            for (const item of unit.quiz) {
              item.options = item.options.map((o, i) =>
                i === item.answerIndex ? `${o} ${'padding '.repeat(20)}` : o,
              )
            }
          }
        }
      },
    ],
    [
      'editorial shorthand title',
      (c) => {
        c.sections[0].units[0].title += ' (physics of)'
        c.manifest.sections[0].units[0].title = c.sections[0].units[0].title
        c.sections[0].manifest.units[0].title = c.sections[0].units[0].title
      },
    ],
    [
      'manifest title mismatch',
      (c) => {
        c.manifest.sections[0].units[0].title = 'A different label entirely'
        c.sections[0].manifest.units[0].title = 'A different label entirely'
      },
    ],
    [
      'slug not derived from title',
      (c) => {
        c.sections[0].units[0].id = 'zzz-unrelated-slug'
        c.manifest.sections[0].units[0].id = 'zzz-unrelated-slug'
        c.sections[0].manifest.units[0].id = 'zzz-unrelated-slug'
      },
    ],
    [
      'exact constant with uncertainty',
      (c) => {
        const key = Object.keys(c.constants)[0]
        c.constants[key].exact = true
        c.constants[key].uncertainty = 1
      },
    ],
  ]
  for (const [name, mutate] of mutations) {
    const mutated = clone()
    mutate(mutated)
    const { failures } = validateCorpus(mutated)
    results.push({ name, caught: failures.length > 0 })
  }
  // Disclosure phrase detection is a source-tree scan; exercise
  // the phrase list directly.
  const probe = 'this page is AI-generated and needs review'
  results.push({
    name: 'disclosure phrase',
    caught: DISCLOSURE_PHRASES.some((p) => probe.includes(p)),
  })
  return results
}

const corpus = loadCorpus()
if (process.argv.includes('--self-test')) {
  const results = selfTest(corpus)
  let ok = true
  for (const { name, caught } of results) {
    console.log(`${caught ? 'PASS' : 'FAIL'} self-test: ${name}`)
    if (!caught) ok = false
  }
  process.exit(ok ? 0 : 1)
}

const { failures, stats } = validateCorpus(corpus)
failures.push(...validateSourceTree())
console.log(
  `physics gates: ${stats.sections} sections, ${stats.units} units ` +
    `(${stats.accelerated} accelerated), ${stats.cards} cards, ` +
    `${stats.quiz} quiz, ${stats.practice} practice, ` +
    `${stats.codeExercises} code exercises, ${stats.diagrams} diagrams, ` +
    `${stats.equations} display equations, ${stats.inlineSpans} inline spans`,
)
console.log(
  `quiz longest-answer rate: ${stats.longestAnswer}/${stats.quiz} ` +
    `(${((stats.longestAnswer / stats.quiz) * 100).toFixed(1)}%, chance ~25%); ` +
    `answer positions ${JSON.stringify(stats.positions)}`,
)
if (failures.length > 0) {
  console.error(`\n${failures.length} gate failure(s):`)
  for (const failure of failures.slice(0, 50)) console.error(`- ${failure}`)
  if (failures.length > 50) {
    console.error(`… and ${failures.length - 50} more`)
  }
  process.exit(1)
}
console.log('physics gates: all pass')
