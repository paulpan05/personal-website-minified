#!/usr/bin/env node
/**
 * Geography content gates. Run: node scripts/geography-gates.mjs
 * (add --self-test to also prove every gate fails on known-bad
 * mutations; the Playwright spec runs both).
 *
 * Gates: schema + derived counts, accelerated-hours arithmetic
 * (per-unit 0.65x rule, aggregate ratio/share), citation
 * coverage + resolution,
 * entry readability budgets, quiz cueing (longest-answer and
 * answer-position), example-geography balance, map manifest /
 * license allowlist / highlight resolution, lecture fingerprint
 * freshness, content-pin verification, and absence gates
 * (review-status disclosure, GADM, main-nav entry, no corpus
 * JSON bundled under src/lib/geography). Content is read from
 * public/geography-content/*.json (the externalized
 * static-asset corpus, loaded server-side via the ASSETS
 * binding — never imported); the platform fixture
 * (src/lib/geography/fixture.json) is gated only when no real
 * section files are present.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT_DIR = join(ROOT, 'public/geography-content')
const MAP_DATA_PATH = join(CONTENT_DIR, 'map-data.json')

const words = (s) => (typeof s === 'string' ? s.split(/\s+/).filter(Boolean).length : 0)
const bodyText = (v) =>
  typeof v === 'string' ? v : Array.isArray(v) ? v.join('\n\n') : ''

export function canonicalHash(value) {
  const canonical = (v) =>
    Array.isArray(v)
      ? v.map(canonical)
      : v && typeof v === 'object'
        ? Object.fromEntries(
            Object.keys(v)
              .sort()
              .map((k) => [k, canonical(v[k])]),
          )
        : v
  return createHash('sha256')
    .update(JSON.stringify(canonical(value)))
    .digest('hex')
}

export function loadSectionsFromDir(dir) {
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.json') && f !== 'map-data.json')
    .sort()
  const real = files.filter((f) => f !== 'fixture.json')
  if (real.length === 0 && dir === CONTENT_DIR) {
    // No synced corpus yet: gate the platform fixture.
    const fixture = JSON.parse(
      readFileSync(join(ROOT, 'src/lib/geography/fixture.json'), 'utf8'),
    )
    const meta =
      fixture.section && typeof fixture.section === 'object'
        ? fixture.section
        : fixture
    return [{ ...meta, slug: meta.slug || 'fixture', units: fixture.units ?? [], file: 'fixture.json' }]
  }
  const chosen = real.length > 0 ? real : files
  const bySlug = new Map()
  for (const file of chosen) {
    const data = JSON.parse(readFileSync(join(dir, file), 'utf8'))
    const meta = data.section && typeof data.section === 'object' ? data.section : data
    const slug = meta.slug || file.replace(/\.json$/, '')
    const units = Array.isArray(data.units) ? data.units : []
    if (bySlug.has(slug)) {
      // Split section files (e.g. Asia part 1/2) merge by slug.
      bySlug.get(slug).units.push(...units)
    } else {
      bySlug.set(slug, { ...meta, slug, units: [...units], file })
    }
  }
  return [...bySlug.values()].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

const LICENSE_OK =
  /public domain|cc0|cc by(?!-nc|-nd)|open government licen[cs]e|\bogl\b|natural earth|original|synthesis|cited|agency terms|free, full and open|diagram|schematic|terms/i
const LICENSE_BAD = /cc by-nc|cc by-nd|non-?commercial|no ?derivatives|all rights reserved/i

let basemapNames = null
function highlightResolves(region) {
  if (!basemapNames) {
    const mapData = JSON.parse(readFileSync(MAP_DATA_PATH, 'utf8'))
    const { basemap, aliases, points } = mapData
    basemapNames = { basemap, aliases, points }
  }
  const { basemap, aliases, points } = basemapNames
  const wanted = aliases[region] ?? region
  if (Array.isArray(points[wanted]) || Array.isArray(points[region])) return true
  return basemap.countries.some(
    (c) =>
      c.name === wanted ||
      c.long === wanted ||
      c.iso === wanted ||
      c.continent === wanted ||
      c.region === wanted ||
      c.subregion === wanted,
  )
}

const REGION_KEYWORDS = {
  'North America': ['United States', 'Canada', 'Mexico', 'North America'],
  Europe: ['Europe', 'France', 'Germany', 'United Kingdom', 'Spain', 'Italy', 'Poland', 'Netherlands'],
  Africa: ['Africa', 'Kenya', 'Nigeria', 'Ethiopia', 'Ghana', 'Sahel', 'Lagos', 'Nairobi'],
  Asia: ['Asia', 'China', 'India', 'Indonesia', 'Japan', 'Bangladesh', 'Dhaka', 'Mongolia'],
  'South America': ['South America', 'Brazil', 'Peru', 'Chile', 'Colombia', 'Lima'],
  Oceania: ['Oceania', 'Australia', 'New Zealand', 'Pacific Islands', 'Papua'],
}


let contestedRegistry = null
function loadContested(opts = {}) {
  if (opts.contested) return opts.contested
  if (!contestedRegistry) {
    contestedRegistry = JSON.parse(readFileSync(MAP_DATA_PATH, 'utf8')).contested
  }
  return contestedRegistry
}

export function contestedErrors(opts = {}) {
  const errors = []
  const registry = loadContested(opts)
  highlightResolves('Antarctica') // populate basemap cache
  const { basemap } = basemapNames
  const names = new Set(basemap.countries.map((c) => c.name))
  for (const entry of registry.polygons ?? []) {
    if (!names.has(entry.basemapName)) {
      errors.push(`contested registry: polygon ${entry.basemapName} not in basemap`)
    }
    if (entry.inheritHighlightFrom && !names.has(entry.inheritHighlightFrom)) {
      errors.push(`contested registry: ${entry.basemapName} inherits from unknown ${entry.inheritHighlightFrom}`)
    }
    if (!entry.label || !entry.note || !(entry.keywords?.length > 0)) {
      errors.push(`contested registry: polygon ${entry.basemapName} missing label/note/keywords`)
    }
  }
  for (const line of registry.claimLines ?? []) {
    if (!Array.isArray(line.points) || line.points.length < 2) {
      errors.push(`contested registry: claim line ${line.id} needs >=2 points`)
    }
    for (const [lon, lat] of line.points ?? []) {
      if (!(lon >= -180 && lon <= 180 && lat >= -90 && lat <= 90)) {
        errors.push(`contested registry: claim line ${line.id} point out of range ${lon},${lat}`)
      }
    }
    if (!line.label || !line.note || !(line.keywords?.length > 0)) {
      errors.push(`contested registry: claim line ${line.id} missing label/note/keywords`)
    }
  }
  for (const entry of registry.fillOverrides ?? []) {
    if (!Array.isArray(entry.points) || entry.points.length < 3) {
      errors.push(`contested registry: fill override ${entry.id} needs >=3 points`)
    }
    for (const [lon, lat] of entry.points ?? []) {
      if (!(lon >= -180 && lon <= 180 && lat >= -90 && lat <= 90)) {
        errors.push(`contested registry: fill override ${entry.id} point out of range ${lon},${lat}`)
      }
    }
    if (!names.has(entry.fillFrom) || !names.has(entry.neverFrom) || entry.fillFrom === entry.neverFrom) {
      errors.push(`contested registry: fill override ${entry.id} fillFrom/neverFrom must be distinct basemap names`)
    }
    if (!entry.label || !entry.note || !(entry.keywords?.length > 0)) {
      errors.push(`contested registry: fill override ${entry.id} missing label/note/keywords`)
    }
  }
  return errors
}

const joinLabel = (label) => String(label).replace(/\s*\([^)]*\)\s*$/, '').trim()
function chartJoins(label) {
  return highlightResolves(joinLabel(label))
}

// Round to 1 decimal, ties to even — the convention the content
// was generated with (5h x 0.65 = 3.25 -> 3.2, not 3.3).
const round1 = (x) => {
  const scaled = x * 10
  const floor = Math.floor(scaled)
  const diff = scaled - floor
  const rounded =
    diff > 0.5 + 1e-9 ? floor + 1
    : diff < 0.5 - 1e-9 ? floor
    : floor % 2 === 0 ? floor : floor + 1
  return rounded / 10
}

export function validateSections(sections, opts = {}) {
  const errors = []
  const stats = { sections: sections.length, units: 0, cards: 0, quiz: 0, maps: 0, practice: 0, acceleratedUnits: 0, hoursNormal: 0, hoursAccelerated: 0, thematic: { choroplethRendered: 0, choroplethDataAbsent: 0, flowRendered: 0, flowDataAbsent: 0, proportionalRendered: 0, cartogramDataAbsent: 0 } }
  errors.push(...contestedErrors(opts))
  const contestedKeywords = [
    ...loadContested(opts).polygons.flatMap((e) => e.keywords),
    ...loadContested(opts).claimLines.flatMap((e) => e.keywords),
    ...loadContested(opts).captionOnly.flatMap((e) => e.keywords),
  ]
  const unitIds = new Set()
  const quizItems = []
  const regionMentions = Object.fromEntries(Object.keys(REGION_KEYWORDS).map((k) => [k, 0]))

  for (const section of sections) {
    if (!section.slug || !section.title) errors.push(`section missing slug/title: ${section.file ?? '?'}`)
    if (!Array.isArray(section.units) || section.units.length === 0) {
      errors.push(`section ${section.slug}: no units`)
      continue
    }
    for (const unit of section.units) {
      stats.units += 1
      const at = `${section.slug}/${unit.id ?? '?'}`
      if (!unit.id || !unit.title) errors.push(`${at}: missing id/title`)
      if (unitIds.has(unit.id)) errors.push(`${at}: duplicate unit id`)
      unitIds.add(unit.id)

      // Accelerated-hours arithmetic: an accelerated unit costs
      // 0.65x its Normal hours (1-decimal), a non-accelerated
      // unit contributes exactly 0 accelerated hours. The flag
      // and the hours must agree, or the derived plan totals on
      // the hub silently misstate both plans.
      const { hoursNormal, hoursAccelerated } = unit
      if (!(typeof hoursNormal === 'number' && hoursNormal > 0)) {
        errors.push(`${at}: accelerated hours: hoursNormal ${hoursNormal} (need a positive number)`)
      } else if (typeof hoursAccelerated !== 'number' || !(hoursAccelerated >= 0)) {
        errors.push(`${at}: accelerated hours: hoursAccelerated ${hoursAccelerated} (need a number >= 0)`)
      } else {
        stats.hoursNormal += hoursNormal
        stats.hoursAccelerated += hoursAccelerated
        if (unit.accelerated) {
          stats.acceleratedUnits += 1
          const expected = round1(0.65 * hoursNormal)
          if (Math.abs(hoursAccelerated - expected) > 0.05) {
            errors.push(`${at}: accelerated hours ${hoursAccelerated} != round1(0.65 x ${hoursNormal}) = ${expected} (within 0.05)`)
          }
        } else if (hoursAccelerated !== 0) {
          errors.push(`${at}: accelerated hours ${hoursAccelerated} on a non-accelerated unit (need exactly 0)`)
        }
      }

      const entryWords = words(bodyText(unit.entry))
      if (entryWords < 80 || entryWords > 260) {
        errors.push(`${at}: entry ${entryWords} words (budget 80-260)`)
      }
      const sentences = bodyText(unit.entry).split(/[.!?]+/).filter((s) => s.trim())
      const sentenceWords = sentences.map(words)
      if (sentenceWords.length > 0) {
        const avg = sentenceWords.reduce((a, b) => a + b, 0) / sentenceWords.length
        const max = Math.max(...sentenceWords)
        if (avg > 32) errors.push(`${at}: entry avg sentence ${avg.toFixed(1)} words (budget <=32)`)
        if (max > 50) errors.push(`${at}: entry longest sentence ${max} words (budget <=50)`)
      }

      const study = Array.isArray(unit.study) ? unit.study : []
      const studyWords = study.reduce((n, s) => n + words(bodyText(s.body ?? s.text ?? s.paragraphs)), 0)
      if (study.length < 4) errors.push(`${at}: study has ${study.length} sections (need >=4)`)
      if (studyWords < 500 || studyWords > 2200) {
        errors.push(`${at}: study ${studyWords} words (budget 500-2200)`)
      }
      if (!Array.isArray(unit.concepts) || unit.concepts.length < 4) {
        errors.push(`${at}: concepts ${unit.concepts?.length ?? 0} (need >=4)`)
      }

      const sourceIds = new Set((unit.sources ?? []).map((s) => s.id))
      if (sourceIds.size < 2) errors.push(`${at}: sources ${sourceIds.size} (need >=2)`)
      const checkCited = (item, label) => {
        const refs = [
          ...(Array.isArray(item.sourceRefs) ? item.sourceRefs : []),
          ...(item.sourceRef ? [item.sourceRef] : []),
        ]
        if (refs.length === 0 && !item.synthesis) {
          errors.push(`${at}: ${label} has no sourceRefs and no synthesis label`)
        }
        for (const ref of refs) {
          if (ref !== 'synthesis' && !sourceIds.has(ref)) {
            errors.push(`${at}: ${label} cites unknown source ${ref}`)
          }
        }
      }
      study.forEach((s, i) => checkCited(s, `study[${i}]`))

      const maps = Array.isArray(unit.maps) ? unit.maps : []
      stats.maps += maps.length
      if (maps.length < 1) errors.push(`${at}: no maps (need >=1)`)
      for (const map of maps) {
        for (const field of ['id', 'title', 'dataSource', 'license', 'attribution', 'projection', 'normalization', 'classBreaks', 'claim']) {
          if (!map[field]) errors.push(`${at}: map ${map.id ?? '?'} missing ${field}`)
        }
        if (map.license && (LICENSE_BAD.test(map.license) || !LICENSE_OK.test(map.license))) {
          errors.push(`${at}: map ${map.id} license not allowlisted: ${map.license}`)
        }
        const highlights = Array.isArray(map.highlightRegions) ? map.highlightRegions : []
        const chart = Array.isArray(map.chartData) ? map.chartData : []
        if (highlights.length === 0 && chart.length === 0) {
          errors.push(`${at}: map ${map.id} has neither highlightRegions nor chartData`)
        }
        for (const region of highlights) {
          if (!highlightResolves(region)) {
            errors.push(`${at}: map ${map.id} highlightRegion does not resolve in basemap: ${region}`)
          }
        }
        // Renderer-consumed fields must resolve / be usable, or
        // the figure would silently drop them: pointMarkers and
        // display-name keys join against the basemap exactly
        // like highlights (MapFigure also throws at render).
        const pointMarkers = Array.isArray(map.pointMarkers) ? map.pointMarkers : []
        for (const region of pointMarkers) {
          if (!highlightResolves(region)) {
            errors.push(`${at}: map ${map.id} pointMarker does not resolve in basemap: ${region}`)
          }
        }
        for (const field of ['displayNames', 'highlightDisplayNames']) {
          const names = map[field]
          if (names === undefined) continue
          if (!names || typeof names !== 'object' || Array.isArray(names)) {
            errors.push(`${at}: map ${map.id} ${field} is not an object`)
            continue
          }
          for (const [key, value] of Object.entries(names)) {
            if (!highlightResolves(key)) {
              errors.push(`${at}: map ${map.id} ${field} key does not resolve in basemap: ${key}`)
            }
            if (typeof value !== 'string' || !value.trim()) {
              errors.push(`${at}: map ${map.id} ${field}[${key}] is empty`)
            }
          }
        }
        for (const field of ['altText', 'boundaryNote', 'boundaryPolicy', 'accessibility', 'chartNote']) {
          if (map[field] !== undefined && (typeof map[field] !== 'string' || !map[field].trim())) {
            errors.push(`${at}: map ${map.id} ${field} is present but empty`)
          }
        }
        checkCited(map, `map ${map.id}`)
        // Dashed-claim honesty: an authored override asserting a
        // dashed claim line for a place the renderer has no
        // overlay entry for would make the caption claim a line
        // that is not drawn. Generic policy boilerplate naming
        // covered places is fine; a specific Override must be
        // covered by contested.json.
        for (const field of ['boundaryNote', 'boundaryPolicy']) {
          const boundaryText = String(map[field] ?? '')
          const segments = boundaryText.split(/override:/i).slice(1)
          for (const segment of segments) {
            const override = segment.toLowerCase()
            if (/dashed/.test(override) && !contestedKeywords.some((k) => override.includes(k))) {
              errors.push(`${at}: map ${map.id} override asserts a dashed claim with no contested-registry entry (renderer cannot draw it): ${segment.trim().slice(0, 140)}`)
            }
          }
        }
        // Thematic joinability: count rendered vs data-absent so
        // a spec naming a dataset without joinable values is a
        // visible data-join commission, not fabricated shading.
        const joined = chart.filter((d) => chartJoins(d.label)).length
        const schematic =
          chart.length > 1 &&
          (chart.every((d) => d.value === 1) ||
            chart.every((d) => String(d.unit ?? '').includes('schematic category')))
        if (map.kind === 'choropleth') {
          if (!schematic && joined >= 2) stats.thematic.choroplethRendered += 1
          else stats.thematic.choroplethDataAbsent += 1
        } else if (map.kind === 'flow') {
          const arcs = chart.filter((d) => {
            const parts = String(d.label).split(/\s*(?:→|->)\s*/)
            return parts.length === 2 && parts.every((part) => chartJoins(part))
          }).length
          // A flow label naming endpoints that do not resolve is
          // a spec error, not a silent drop.
          for (const d of chart) {
            const parts = String(d.label).split(/\s*(?:→|->)\s*/)
            if (parts.length === 2 && !parts.every((part) => chartJoins(part))) {
              errors.push(`${at}: map ${map.id} flow endpoint does not resolve in basemap: ${d.label}`)
            }
          }
          if (arcs > 0) stats.thematic.flowRendered += 1
          else stats.thematic.flowDataAbsent += 1
        } else if (
          map.kind === 'diagram' &&
          /cartogram|proportional/i.test(`${map.title} ${map.normalization}`)
        ) {
          if (!schematic && joined >= 3) stats.thematic.proportionalRendered += 1
          else if (/cartogram/i.test(map.title)) stats.thematic.cartogramDataAbsent += 1
        }
        // Duplicate joinable chart labels would shade/symbolise
        // one place with two values.
        if (map.kind === 'choropleth' || map.kind === 'diagram') {
          const seen = new Set()
          for (const d of chart) {
            const key = joinLabel(d.label)
            if (chartJoins(d.label) && seen.has(key)) {
              errors.push(`${at}: map ${map.id} duplicate joinable chart label: ${d.label}`)
            }
            seen.add(key)
          }
        }
      }

      const cards = Array.isArray(unit.cards) ? unit.cards : []
      stats.cards += cards.length
      if (cards.length < 6 || cards.length > 16) errors.push(`${at}: cards ${cards.length} (budget 6-16)`)
      cards.forEach((c, i) => {
        if (!c.front || !c.back) errors.push(`${at}: card[${i}] missing front/back`)
        checkCited(c, `card[${i}]`)
      })

      const quiz = Array.isArray(unit.quiz) ? unit.quiz : []
      stats.quiz += quiz.length
      if (quiz.length < 4 || quiz.length > 14) errors.push(`${at}: quiz ${quiz.length} (budget 4-14)`)
      quiz.forEach((q, i) => {
        quizItems.push(q)
        if (!Array.isArray(q.options) || q.options.length < 3) errors.push(`${at}: quiz[${i}] options <3`)
        const answer = q.answerIndex ?? q.answer
        if (!(answer >= 0 && answer < (q.options?.length ?? 0))) errors.push(`${at}: quiz[${i}] answerIndex out of range`)
        if (!q.explanation) errors.push(`${at}: quiz[${i}] missing explanation`)
        checkCited(q, `quiz[${i}]`)
      })

      const practice = Array.isArray(unit.practice) ? unit.practice : []
      stats.practice += practice.length
      if (practice.length < 1) errors.push(`${at}: no practice`)
      practice.forEach((p, i) => {
        if (!p.prompt) errors.push(`${at}: practice[${i}] missing prompt`)
        if (
          p.kind === 'deterministic' &&
          !(typeof p.checkerSpec === 'string' && p.checkerSpec) &&
          p.checkerSpec?.expected === undefined &&
          !p.modelAnswer
        ) {
          errors.push(`${at}: practice[${i}] deterministic without checkerSpec or modelAnswer`)
        }
        if (p.kind !== 'deterministic' && !p.rubric && !p.modelAnswer) {
          errors.push(`${at}: practice[${i}] rubric practice without rubric/modelAnswer`)
        }
        checkCited(p, `practice[${i}]`)
      })

      if (!unit.code && !unit.codeReason) {
        errors.push(`${at}: code is null without codeReason`)
      }

      // Example-geography balance (aggregate; regional sections are
      // exempt from the per-section reading because they are about
      // one region by design).
      const text = `${bodyText(unit.entry)} ${study.map((s) => bodyText(s.body ?? s.text)).join(' ')}`
      for (const [region, keywords] of Object.entries(REGION_KEYWORDS)) {
        for (const keyword of keywords) {
          regionMentions[region] += text.split(keyword).length - 1
        }
      }
    }
  }

  // Accelerated plan shape (aggregate; the one-unit platform
  // fixture is exempt, like the quiz-cueing budget below): the
  // Accelerated plan is a substantial subset of units at a
  // substantially lower total cost, not a relabelled Normal plan
  // or a token handful of units.
  stats.hoursNormal = round1(stats.hoursNormal)
  stats.hoursAccelerated = round1(stats.hoursAccelerated)
  if (stats.units >= 20 && stats.hoursNormal > 0) {
    const ratio = stats.hoursAccelerated / stats.hoursNormal
    const share = stats.acceleratedUnits / stats.units
    stats.acceleratedHoursRatio = Number(ratio.toFixed(3))
    stats.acceleratedUnitShare = Number(share.toFixed(3))
    if (ratio < 0.28 || ratio > 0.35) {
      errors.push(`accelerated hours: derived Accelerated/Normal ratio ${ratio.toFixed(3)} (${stats.hoursAccelerated}h / ${stats.hoursNormal}h, budget 0.28-0.35)`)
    }
    if (share < 0.4 || share > 0.55) {
      errors.push(`accelerated hours: accelerated unit share ${share.toFixed(3)} (${stats.acceleratedUnits}/${stats.units} units, budget 0.40-0.55)`)
    }
  }

  // Quiz cueing: correct answer must not be guessable by length
  // or position. Definitions (build/whole-set-validation.md):
  // length = characters of the option string as stored;
  // uniqueLongest = items where SOME option is uniquely longest;
  // keyUniqueLongest = subset where that option is the key.
  // quizLongestShare uses ALL items as denominator;
  // quizLongestConditionalShare uses uniqueLongest items only
  // (chance = 25% for 4 options). Never report one as the other.
  if (quizItems.length >= 20) {
    let longest = 0
    let uniqueLongest = 0
    let tiedLongest = 0
    let keyTiedLongest = 0
    let uniqueShortest = 0
    let keyUniqueShortest = 0
    const positions = new Map()
    for (const q of quizItems) {
      const answer = q.answerIndex ?? q.answer
      const lengths = q.options.map((o) => [...String(o)].length)
      const max = Math.max(...lengths)
      const min = Math.min(...lengths)
      if (lengths.filter((l) => l === max).length === 1) {
        uniqueLongest += 1
        if (lengths[answer] === max) longest += 1
      } else {
        tiedLongest += 1
        if (lengths[answer] === max) keyTiedLongest += 1
      }
      if (lengths.filter((l) => l === min).length === 1) {
        uniqueShortest += 1
        if (lengths[answer] === min) keyUniqueShortest += 1
      }
      positions.set(answer, (positions.get(answer) ?? 0) + 1)
    }
    const longestShare = longest / quizItems.length
    const conditionalShare = uniqueLongest ? longest / uniqueLongest : 0
    stats.quizUniqueLongest = uniqueLongest
    stats.quizKeyUniqueLongest = longest
    stats.quizTiedLongest = tiedLongest
    stats.quizKeyTiedLongest = keyTiedLongest
    stats.quizUniqueShortest = uniqueShortest
    stats.quizKeyUniqueShortest = keyUniqueShortest
    stats.quizLongestShare = Number(longestShare.toFixed(3))
    stats.quizLongestConditionalShare = Number(conditionalShare.toFixed(3))
    if (longestShare > 0.45) {
      errors.push(`quiz cueing: correct answer is uniquely longest in ${(longestShare * 100).toFixed(0)}% of all items (budget <=45%)`)
    }
    if (conditionalShare > 0.35) {
      errors.push(`quiz cueing: uniquely longest option is the key in ${(conditionalShare * 100).toFixed(0)}% of unique-longest items (chance 25%, budget <=35%)`)
    }
    const maxPosition = Math.max(...positions.values()) / quizItems.length
    stats.quizMaxPositionShare = Number(maxPosition.toFixed(3))
    if (maxPosition > 0.5) {
      errors.push(`quiz cueing: one answer position holds ${(maxPosition * 100).toFixed(0)}% (budget <=50%)`)
    }
  }

  const totalMentions = Object.values(regionMentions).reduce((a, b) => a + b, 0)
  stats.regionMentions = regionMentions
  if (totalMentions >= 40 && !opts.skipExampleBalance) {
    const naEu = (regionMentions['North America'] + regionMentions.Europe) / totalMentions
    stats.northAmericaEuropeShare = Number(naEu.toFixed(3))
    if (naEu > 0.65) {
      errors.push(`example geography: North America+Europe ${(naEu * 100).toFixed(0)}% of region mentions (budget <=65%)`)
    }
  }

  return { errors, stats }
}

export function absenceErrors() {
  const errors = []
  // Patterns assembled from fragments so this gate file itself
  // does not contain the banned literals.
  const disclosure = new RegExp(
    ['needs[- ]review', 'not[- ]human[- ]reviewed', 'not yet owner-reviewed', 'AI-' + 'generated', 'AI-' + 'drafted'].join('|'),
    'i',
  )
  const gadm = new RegExp('G' + 'ADM')
  const scanDirs = [
    'src/lib/geography',
    'src/components/Geography',
    'src/app/geography',
  ]
  for (const dir of scanDirs) {
    const abs = join(ROOT, dir)
    if (!existsSync(abs)) continue
    const walk = (d) => {
      for (const entry of readdirSync(d, { withFileTypes: true })) {
        const path = join(d, entry.name)
        if (entry.isDirectory()) walk(path)
        else if (/\.(ts|tsx|json|md)$/.test(entry.name)) {
          const text = readFileSync(path, 'utf8')
          if (disclosure.test(text)) errors.push(`absence: review-status disclosure in ${path.slice(ROOT.length + 1)}`)
          if (gadm.test(text)) errors.push(`absence: banned boundary dataset reference in ${path.slice(ROOT.length + 1)}`)
        }
      }
    }
    walk(abs)
  }
  // Externalization absence gate: no content corpus may creep
  // back into the Worker bundle. Only the small platform
  // fixture and lecture manifest may live as JSON here.
  const libDir = join(ROOT, 'src/lib/geography')
  for (const entry of readdirSync(libDir, { withFileTypes: true })) {
    if (
      entry.isFile() &&
      entry.name.endsWith('.json') &&
      !['fixture.json', 'lecture-manifest.json'].includes(entry.name)
    ) {
      errors.push(`absence: corpus JSON bundled in src/lib/geography/${entry.name} (externalize to public/geography-content)`)
    }
    if (entry.isDirectory()) {
      errors.push(`absence: unexpected directory src/lib/geography/${entry.name} (corpus belongs in public/geography-content)`)
    }
  }
  const nav = readFileSync(join(ROOT, 'src/components/SiteNav/SiteNav.tsx'), 'utf8')
  if (/geography/i.test(nav)) errors.push('absence: Geography appears in main nav (Sites Hub only)')
  return errors
}

export function fingerprintErrors(sections) {
  const errors = []
  const manifestPath = join(ROOT, 'src/lib/geography/lecture-manifest.json')
  if (!existsSync(manifestPath)) return errors
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  const units = new Map()
  for (const section of sections) {
    for (const unit of section.units) units.set(unit.id, unit)
  }
  const entries = Array.isArray(manifest.units)
    ? manifest.units.map((e) => [e.unitId, e])
    : Object.entries(manifest.units ?? {})
  for (const [unitId, entry] of entries) {
    const unit = units.get(unitId)
    if (!unit) {
      errors.push(`lecture manifest: unknown unit ${unitId}`)
      continue
    }
    for (const [tier, tierEntry] of Object.entries(entry.tiers ?? {})) {
      if (tierEntry.sourceHash && tierEntry.sourceHash !== canonicalHash(unit)) {
        errors.push(`lecture fingerprint: ${unitId} ${tier} rendered from stale source`)
      }
    }
  }
  return errors
}

function selfTest() {
  const failures = []
  const base = loadSectionsFromDir(CONTENT_DIR)
  const clone = () => JSON.parse(JSON.stringify(base))
  const expectFail = (label, mutate) => {
    const sections = clone()
    mutate(sections)
    const { errors } = validateSections(sections, { skipExampleBalance: false })
    if (errors.length === 0) failures.push(`mutation not caught: ${label}`)
  }
  const expectFailMatching = (label, pattern, mutate) => {
    const sections = clone()
    mutate(sections)
    const { errors } = validateSections(sections, { skipExampleBalance: false })
    if (!errors.some((e) => pattern.test(e))) {
      failures.push(`mutation not caught: ${label}`)
    }
  }
  const firstUnit = (s, accelerated) => {
    for (const section of s) {
      const unit = section.units.find((u) => Boolean(u.accelerated) === accelerated)
      if (unit) return unit
    }
    throw new Error(`no ${accelerated ? 'accelerated' : 'non-accelerated'} unit to mutate`)
  }
  expectFailMatching('accelerated hours at 0.45x instead of 0.65x', /accelerated hours .* != round1/, (s) => {
    const unit = firstUnit(s, true)
    unit.hoursAccelerated = round1(0.45 * unit.hoursNormal)
  })
  expectFailMatching('non-accelerated unit with accelerated hours > 0', /accelerated hours .* non-accelerated unit/, (s) => {
    firstUnit(s, false).hoursAccelerated = 1
  })
  expectFailMatching('accelerated flag flipped off, hours kept', /accelerated hours .* non-accelerated unit/, (s) => {
    firstUnit(s, true).accelerated = false
  })
  expectFailMatching('accelerated flag flipped on, hours still 0', /accelerated hours .* != round1/, (s) => {
    firstUnit(s, false).accelerated = true
  })
  expectFail('entry too short', (s) => { s[0].units[0].entry = 'Too short.' })
  expectFail('missing citation', (s) => { delete s[0].units[0].cards[0].sourceRefs; delete s[0].units[0].cards[0].synthesis })
  expectFail('unknown source ref', (s) => { s[0].units[0].cards[0].sourceRefs = ['no-such-source'] })
  expectFail('map license banned', (s) => { s[0].units[0].maps[0].license = 'CC BY-NC 4.0' })
  expectFail('map missing attribution', (s) => { s[0].units[0].maps[0].attribution = '' })
  expectFail('highlight unresolvable', (s) => { s[0].units[0].maps[0].highlightRegions = ['Atlantis'] })
  expectFail('pointMarker unresolvable', (s) => { s[0].units[0].maps[0].pointMarkers = ['Atlantis'] })
  expectFail('displayNames key unresolvable', (s) => { s[0].units[0].maps[0].displayNames = { Atlantis: 'Atlantis' } })
  expectFail('altText empty', (s) => { s[0].units[0].maps[0].altText = '  ' })
  expectFail('dashed override without registry entry', (s) => {
    s[0].units[0].maps[0].boundaryNote =
      'Override: the Falkland Islands are shown with a dashed claim line.'
  })
  expectFail('flow endpoint unresolvable', (s) => {
    const map = s[0].units[0].maps[0]
    map.kind = 'flow'
    map.chartData = [{ label: 'Kenya → Atlantis', value: 3, unit: 'people' }]
  })
  expectFail('duplicate joinable chart label', (s) => {
    const map = s[0].units[0].maps[0]
    map.kind = 'choropleth'
    map.chartData = [
      { label: 'Kenya', value: 3, unit: 'x' },
      { label: 'Kenya', value: 4, unit: 'x' },
    ]
  })
  {
    // Registry mutations: unknown polygon / degenerate claim line.
    const registry = JSON.parse(JSON.stringify(loadContested()))
    registry.polygons[0].basemapName = 'Atlantis'
    if (contestedErrors({ contested: registry }).length === 0) {
      failures.push('mutation not caught: contested polygon not in basemap')
    }
    const registry2 = JSON.parse(JSON.stringify(loadContested()))
    registry2.claimLines[0].points = [[999, 0]]
    if (contestedErrors({ contested: registry2 }).length === 0) {
      failures.push('mutation not caught: claim line point out of range')
    }
    const registry3 = JSON.parse(JSON.stringify(loadContested()))
    if (registry3.fillOverrides?.[0]) registry3.fillOverrides[0].fillFrom = 'Atlantis'
    if (!registry3.fillOverrides?.[0] || contestedErrors({ contested: registry3 }).length === 0) {
      failures.push('mutation not caught: fill override fillFrom not in basemap')
    }
  }
  expectFail('quiz answer out of range', (s) => { s[0].units[0].quiz[0].answerIndex = 99 })
  expectFail('duplicate unit id', (s) => { s[0].units.push(JSON.parse(JSON.stringify(s[0].units[0]))) })
  expectFail('deterministic without checker', (s) => {
    const p = s[0].units[0].practice.find((x) => x.kind === 'deterministic') ?? s[0].units[0].practice[0]
    p.kind = 'deterministic'; delete p.checkerSpec; delete p.modelAnswer
  })
  expectFail('quiz longest-answer cueing', (s) => {
    // Make the correct option uniquely longest in every quiz
    // item in the registry. (Mutating one replicated unit was
    // enough for the fixture but is diluted below the cueing
    // budget once the real 202-unit content syncs.)
    for (const section of s) {
      for (const unit of section.units) {
        for (const q of unit.quiz ?? []) {
          const answer = q.answerIndex ?? q.answer
          q.options = q.options.map((o, i) => (i === answer ? `${o} — the complete and detailed correct statement` : 'No'))
        }
      }
    }
  })
  return failures
}

/** Content pin (src/lib/geography/meta.ts) must match the
 * corpus files byte for byte; drift means the registry was not
 * regenerated after a corpus edit. */
export function pinErrors() {
  const errors = []
  const meta = readFileSync(join(ROOT, 'src/lib/geography/meta.ts'), 'utf8')
  const pinMatch = meta.match(/GEOGRAPHY_CONTENT_PIN: ContentPin = (\{[\s\S]*?\n\})/)
  if (!pinMatch) return ['pin: GEOGRAPHY_CONTENT_PIN not found in meta.ts']
  const pin = JSON.parse(pinMatch[1])
  const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.json'))
  for (const file of files) {
    const slug = file.replace(/\.json$/, '')
    const entry = pin.sections[slug]
    if (!entry) {
      errors.push(`pin: ${file} not in GEOGRAPHY_CONTENT_PIN (regenerate registry)`)
      continue
    }
    const bytes = readFileSync(join(CONTENT_DIR, file))
    const hash = createHash('sha256').update(bytes).digest('hex')
    if (hash !== entry.sha256 || bytes.length !== entry.bytes) {
      errors.push(`pin: ${file} hash/bytes drift (regenerate registry)`)
    }
  }
  for (const slug of Object.keys(pin.sections)) {
    if (!files.includes(`${slug}.json`)) {
      errors.push(`pin: ${slug}.json pinned but missing from public/geography-content`)
    }
  }
  return errors
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) {
  const sections = loadSectionsFromDir(CONTENT_DIR)
  const { errors, stats } = validateSections(sections)
  const all = [...errors, ...absenceErrors(), ...fingerprintErrors(sections), ...pinErrors()]
  console.log('geography gates:', JSON.stringify(stats))
  if (process.argv.includes('--self-test')) {
    const failures = selfTest()
    if (failures.length > 0) {
      console.error('mutation self-test failures:\n' + failures.join('\n'))
      process.exit(1)
    }
    console.log('mutation self-test: all known-bad variants caught')
  }
  if (all.length > 0) {
    console.error(`geography gates FAILED (${all.length}):\n` + all.slice(0, 60).join('\n'))
    if (all.length > 60) console.error(`…and ${all.length - 60} more`)
    process.exit(1)
  }
  console.log('geography gates: PASS')
}
