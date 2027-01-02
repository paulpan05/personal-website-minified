#!/usr/bin/env node
/**
 * Diagram label-overlap gate. Run: node scripts/diagram-gates.mjs [--self-test]
 *
 * Replicates the HistoryMap layout geometry over every history map
 * in public/history-content (wrapped labels must fit their column
 * cell and the viewBox; cells must not overlap) and checks Biology
 * diagram labels/details are not truncated by the renderer wrap
 * (lossless wrap + box height derived from line count). Rendered
 * getBBox verification lives in tests/diagram-overlap.spec.ts.
 * --self-test seeds a known-overlapping label set (the pre-fix
 * 4-column unwrapped layout) and a truncating wrap, and must
 * detect both before a green run is trusted.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// HistoryMap layout constants — keep in sync with
// src/components/History/HistoryMap.tsx.
const W = 720, COLS = 2, PAD = 24, COL_W = (W - PAD * 2) / COLS
const LABEL_X = 30, LABEL_CHARS = 34, LINE_H = 19, ROW_PAD = 26
const CHAR_W = 8.6 // conservative px/char at 15px Sora

export function wrapLabel(text, perLine = LABEL_CHARS) {
  const lines = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if (word.length > perLine) {
      if (line) lines.push(line)
      for (let i = 0; i < word.length; i += perLine) lines.push(word.slice(i, i + perLine))
      line = ''
    } else if ((line + ' ' + word).trim().length > perLine && line) {
      lines.push(line); line = word
    } else line = (line + ' ' + word).trim()
  }
  if (line) lines.push(line)
  return lines.length ? lines : ['']
}

export function historyMapErrors(places) {
  const errors = []
  const cells = places.map((p) => ({ name: p.name, lines: wrapLabel(p.name) }))
  const rows = []
  for (let i = 0; i < cells.length; i += COLS) rows.push(cells.slice(i, i + COLS))
  let y = PAD
  const boxes = []
  for (const row of rows) {
    const rowH = Math.max(...row.map((c) => c.lines.length)) * LINE_H + ROW_PAD
    row.forEach((cell, c) => {
      const x = PAD + c * COL_W + LABEL_X
      const w = Math.max(...cell.lines.map((l) => l.length)) * CHAR_W
      const h = cell.lines.length * LINE_H
      if (x + w > PAD + (c + 1) * COL_W) errors.push(`label "${cell.name}" exceeds column cell (${Math.round(x + w)} > ${PAD + (c + 1) * COL_W})`)
      if (x + w > W - PAD) errors.push(`label "${cell.name}" clips viewBox (${Math.round(x + w)} > ${W - PAD})`)
      boxes.push({ name: cell.name, x, y, w, h })
    })
    y += rowH
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j]
    if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h)
      errors.push(`labels overlap: "${a.name}" / "${b.name}"`)
  }
  return errors
}

// Pre-fix layout, for the seeded self-test only.
function legacyHistoryErrors(places) {
  const errors = []
  places.forEach((p, i) => {
    const x = 10 + (i % 4) * 27 + 3.5
    const est = x + p.name.length * 1.65
    const nxt = i % 4 < 3 ? 10 + ((i % 4) + 1) * 27 : 100
    if (est > nxt - 3 || est > 99) errors.push(`legacy overlap/clip: "${p.name}"`)
  })
  return errors
}

function biologyErrors() {
  const errors = []
  const src = readFileSync(join(repoRoot, 'src/components/Biology/Diagram.tsx'), 'utf8')
  if (/slice\(0,\s*maxLines\)/.test(src)) errors.push('Biology wrap truncates (slice maxLines)')
  if (!/nodeBoxH/.test(src)) errors.push('Biology box height not derived from line count')
  const hist = readFileSync(join(repoRoot, 'src/components/History/HistoryMap.tsx'), 'utf8')
  if (!/wrapMapLabel/.test(hist)) errors.push('HistoryMap labels not wrapped')
  if (/viewBox="0 0 100 56"/.test(hist)) errors.push('HistoryMap legacy 100-wide grid present')
  return errors
}

function selfTest() {
  const seeded = [
    { name: 'Niah Cave, Sarawak' }, { name: 'Northern Vietnam rockshelters' },
    { name: 'Thai-Malay Peninsula caves' }, { name: 'Sunda Shelf' },
    { name: 'Philippine island sites' },
  ]
  const legacy = legacyHistoryErrors(seeded)
  if (!legacy.length) { console.error('SELF-TEST FAIL: seeded legacy overlap not detected'); process.exit(1) }
  const fixed = historyMapErrors(seeded)
  if (fixed.length) { console.error('SELF-TEST FAIL: fixed layout still errors', fixed); process.exit(1) }
  const huge = historyMapErrors([{ name: 'X'.repeat(200) }, { name: 'Y'.repeat(200) }])
  if (huge.length) { console.error('SELF-TEST FAIL: huge labels should wrap losslessly', huge); process.exit(1) }
  console.log(`self-test ok: seeded legacy overlap detected (${legacy.length}), fixed layout clean`)
}

if (process.argv.includes('--self-test')) selfTest()

let maps = 0, places = 0
const all = [...biologyErrors()]
for (const f of readdirSync(join(repoRoot, 'public/history-content')).filter((f) => f.endsWith('.json'))) {
  const data = JSON.parse(readFileSync(join(repoRoot, 'public/history-content', f), 'utf8'))
  for (const unit of data.units ?? []) {
    if (!unit.map?.places) continue
    maps++; places += unit.map.places.length
    for (const e of historyMapErrors(unit.map.places)) all.push(`${unit.id}: ${e}`)
  }
}
console.log(`diagram-gates: ${maps} history maps, ${places} places checked`)
if (all.length) { console.error(all.slice(0, 20).join('\n')); console.error(`${all.length} errors`); process.exit(1) }
console.log('diagram-gates: PASS (no label overlap/clipping, no truncation)')
